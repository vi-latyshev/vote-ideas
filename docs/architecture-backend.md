# Архитектура бэкенда и база данных

## Обзор архитектуры

Backend приложения построен по принципам **Clean Architecture** с четким разделением на слои:

```
┌─────────────────────────────────────────────────────────────┐
│                    Presentation Layer                       │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Controllers (Fastify)                  │    │
│  │  - IdeaController                                   │    │
│  │  - DTOs (IdeaResponseDto, VoteResponseDto)          │    │
│  └─────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│                     Domain Layer                            │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Business Logic                         │    │
│  │  - VoteService (основная бизнес-логика)             │    │
│  │  - Domain entities (Idea, Vote)                     │    │
│  │  - Business rules (лимит голосов, проверки)         │    │
│  └─────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│                Infrastructure Layer                         │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              External Concerns                      │    │
│  │  - Database (TypeORM + PostgreSQL)                  │    │
│  │  - HTTP Server (Fastify)                            │    │
│  │  - Repositories (IdeaRepository, VoteRepository)    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Domain Layer (Бизнес-логика)

### Основные компоненты

**VoteService** - центральный сервис бизнес-логики:
- Управляет процессом голосования
- Проверяет лимиты (максимум 10 разных идей на IP)
- Обрабатывает транзакции для атомарности операций

**Сущности предметной области:**
```typescript
interface Idea {
  readonly id: number;
  readonly title: string;
  readonly description: string | null;
  readonly votesCount: number;
}

interface Vote {
  readonly id: number;
  readonly ideaId: number;
  readonly ipAddress: string;
}
```

**Порты (интерфейсы репозиториев):**
- `IdeaRepository` - операции с идеями (поиск, обновление счетчика голосов)
- `VoteRepository` - операции с голосами (проверка голосования, подсчет уникальных идей)

### Бизнес-правила

1. **Лимит голосов на IP**: Максимум 10 разных идей на один IP-адрес
2. **Запрет повторного голосования**: Один IP не может голосовать за одну идею дважды
3. **Атомарность операций**: Все операции голосования выполняются в транзакции

## Infrastructure Layer (Внешние зависимости)

### База данных

**TypeORM + PostgreSQL:**
- Сущности: `Idea` и `Vote` таблицы
- Миграции для управления схемой БД
- Connection pooling и конфигурация через переменные окружения

**Конфигурация БД:**
```typescript
interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
  logging: boolean;
}
```

### HTTP Server

**Fastify 5.x:**
- Высокопроизводительный веб-фреймворк
- Встроенная поддержка TypeScript
- Graceful shutdown и обработка сигналов

**Структура серверов:**
- **Основной сервер** (`/api`) - публичный API для голосования
- **Management сервер** (`/manage`) - административные операции

## Presentation Layer (Контроллеры)

### Основные контроллеры

**IdeaController:**
- `GET /api/ideas` - получение списка идей с информацией о голосовании
- `POST /api/ideas/:id/vote` - голосование за идею

**Особенности:**
- Определение IP-адреса клиента для отслеживания голосов
- Валидация входных данных (ID идеи)
- Обработка ошибок с соответствующими HTTP статусами

## Управление транзакциями

Все операции голосования выполняются в рамках транзакции:

```typescript
await databaseService.executeInTransaction(async (transactionManager) => {
  // 1. Получить идею
  const idea = await ideaRepository.findById({ transactionManager, data: { id: ideaId } });

  // 2. Проверить, голосовал ли уже IP за эту идею
  const hasVoted = await voteRepository.hasIpVotedForIdea({
    transactionManager,
    data: { ideaId, ipAddress }
  });

  // 3. Проверить лимит голосов для IP
  const distinctCount = await voteRepository.getDistinctIdeasVotedCount({
    transactionManager,
    data: { ipAddress }
  });

  // 4. Обновить счетчик голосов для идеи
  await ideaRepository.upsetVote({ transactionManager, data: { id: ideaId } });

  // 5. Добавить запись о голосе
  await voteRepository.addVote({ transactionManager, data: { ideaId, ipAddress } });
});
```

## Миграции базы данных

Проект использует TypeORM миграции для управления схемой БД:

### Работа с миграциями

**Локальная разработка:**
```bash
# Генерация новой миграции
yarn workspace backend run typeorm:migration:generate --name=UpdateIdeaEntity
```

## Конфигурация

### Структура конфигурации

Конфигурация организована по слоям:

```typescript
// Infrastructure слой
interface InfrastructureConfig {
  services: {
    database: DatabaseConfig;
  };
}

// Domain слой
interface DomainConfig extends InfrastructureConfig {
  services: {
    voteService: {
      maxDistinctIdeasPerIp: number;
    };
  };
}
```

### Загрузка конфигурации

- **Базовая конфигурация** из `config/default.json`
- **Окружение-специфичная** из `config/{environment}.json` (development, prod)
- **Переменные окружения** переопределяют любые настройки

## Обработка ошибок

Система имеет структурированную обработку ошибок:

```typescript
// Домен-специфичные ошибки
export class AlreadyVotedError extends Error {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message);
    this.name = 'AlreadyVotedError';
    this.details = details;
  }
}

// HTTP ошибки
export class HttpError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details?: Record<string, unknown>;
}
```

**Маппинг ошибок:**
- `AlreadyVotedError` → HTTP 409 Conflict
- `IdeaNotFoundError` → HTTP 404 Not Found
- `LimitVotesReachedError` → HTTP 429 Too Many Requests
