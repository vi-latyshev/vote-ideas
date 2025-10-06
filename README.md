# Vote Ideas - Монорепо

Система для голосования за идеи с использованием современных веб-технологий.

## Обзор архитектуры

Проект организован как монорепо с использованием Yarn workspaces и включает:

- **Backend**: REST API на Fastify 5.x с TypeScript
- **Frontend**: React приложение с TypeScript и Tailwind CSS
- **Database**: PostgreSQL с TypeORM
- **Reverse Proxy**: Nginx

## Технологии

### Backend
- **Fastify 5.6.1** - высокопроизводительный веб-фреймворк для Node.js
- **TypeScript** - типизированный JavaScript
- **TypeORM** - ORM для работы с базами данных
- **PostgreSQL** - реляционная база данных
- **Docker** - контейнеризация

### Frontend
- **React** - библиотека для пользовательского интерфейса
- **TypeScript** - типизация
- **Tailwind CSS 3.4.1** - утилитарные стили, тёмная тема по умолчанию (indigo акцент)
- **Docker** - контейнеризация

## Быстрый запуск

### Разработка с Docker

```bash
# Установка зависимостей
yarn install

# Запуск всех сервисов в Docker контейнерах
yarn compose:up

# Заполнение тестовых данных
yarn compose:seed

# Остановка сервисов
yarn compose:down
```

После запуска:
- **Frontend**: http://localhost (через Nginx)
- **Backend API**: http://localhost/api
- **Backend Management**: http://localhost/manage

### Локальная разработка

```bash
# Установка зависимостей
yarn install

# Запуск только базы данных локально
yarn db:up

# Запуск backend в режиме разработки
yarn workspace backend run dev

# Остановка базы данных
yarn db:down
```

## Структура проекта

```
├── backend/          # Серверная часть
│   ├── src/          # Исходный код
│   ├── config/       # Конфигурационные файлы
│   └── Dockerfile    # Docker образ
├── frontend/         # Клиентская часть
│   ├── src/          # Исходный код React
│   └── Dockerfile    # Docker образ
├── docker-compose.yml # Оркестрация контейнеров
├── nginx/            # Конфигурация обратного прокси
└── docs/             # Подробная документация
```

## Документация

Подробная документация доступна в папке [`docs/`](./docs/):

- **[Структура проекта](./docs/structure.md)** - описание структуры проекта
- **[Архитектура бэкенда и БД](./docs/architecture-backend.md)** - слои приложения, сервисы, транзакции, миграции
- **[API спецификация](./docs/api.md)** - эндпоинты, ответы, ошибки

## Разработка

### Основные команды

```bash
# Сборка проекта
yarn build

# Линтинг
yarn lint
yarn lint:fix

# Линтинг конкретного workspace
yarn workspace backend run lint
```
