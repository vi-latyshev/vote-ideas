# Структура проекта

## Обзор структуры проекта

Проект организован как **монорепо** с использованием Yarn workspaces, что обеспечивает:

- Единое управление зависимостями
- Совместное использование кода между пакетами
- Атомарные коммиты и деплойменты
- Изоляцию между frontend и backend

```
vote-ideas/
├── backend/           # Node.js API сервер
│   ├── src/           # Исходный код TypeScript
│   ├── config/        # Конфигурационные файлы JSON
│   └── package.json   # Зависимости и скрипты
├── frontend/          # React приложение
│   ├── src/           # Исходный код React/TypeScript
│   ├── public/        # Статические файлы
│   └── package.json   # Зависимости и скрипты
├── docs/              # Документация
├── nginx/             # Конфигурация reverse proxy
└── package.json       # Корневые зависимости и скрипты
```

## Yarn Workspaces

Конфигурация в корневом `package.json`:

```json
{
  "workspaces": ["frontend", "backend"],
  "scripts": {
    "build": "yarn workspaces foreach -A run build",
    "lint": "yarn workspaces foreach -Apt run lint",
    "compose:up": "docker compose up -d --build"
  }
}
```

**Преимущества:**
- Команды выполняются параллельно во всех workspace'ах
- Централизованное управление версиями зависимостей
- Возможность переиспользования private пакетов

## Соглашения по коду

### Структура файлов

**Backend:**
```
src/
├── domain/           # Бизнес-логика (чистая)
│   ├── config.ts     # Конфигурация домена
│   ├── errors.ts     # Домен-специфичные ошибки
│   ├── kernel.ts     # Ядро домена
│   ├── ports/        # Интерфейсы репозиториев
│   ├── services/     # Сервисы бизнес-логики
│   └── services.ts   # Композиция сервисов
├── infrastructure/   # Внешние зависимости
│   ├── config.ts     # Конфигурация инфраструктуры
│   ├── entities/     # Сущности БД (TypeORM)
│   ├── services/     # Реализации репозиториев
│   └── types/        # Типы инфраструктуры
└── presentation/     # Презентационный слой
    ├── controllers/  # HTTP контроллеры
    ├── dto/          # Data Transfer Objects
    └── errors/       # HTTP ошибки
```

**Frontend:**
```
src/
├── components/       # React компоненты
├── api/             # HTTP клиент и API функции
├── types.ts         # Глобальные типы
├── HttpError.ts     # Обработка HTTP ошибок
└── App.tsx          # Главный компонент
```
