# API спецификация

## Обзор API

Backend предоставляет REST API для системы голосования за идеи. API разделено на два сервера:

- **Основной сервер** - публичный API для голосования (`/api`)
- **Management сервер** - административные операции (`/manage`)

## Базовые URL

### Разработка
- **Основной сервер**: http://localhost:4000/api
- **Management сервер**: http://localhost:4001/manage

### Продакшен (Docker)
- **Основной сервер**: http://localhost/api
- **Management сервер**: http://localhost/manage

## Общие заголовки

### Request Headers
```
Content-Type: application/json
X-Forwarded-For: <client-ip>  # Автоматически добавляется Nginx
```

### Response Headers
```
Content-Type: application/json
X-RateLimit-Limit: 10        # Максимум голосов на IP
X-RateLimit-Remaining: 5     # Оставшиеся голоса
```

## Эндпоинты

### Получение списка идей

**GET /api/ideas**

Возвращает список всех идей с информацией о голосовании для текущего IP адреса.

#### Параметры запроса

Нет параметров.

#### Успешный ответ (200)

```json
[
  {
    "id": 1,
    "title": "Добавить темную тему",
    "description": "Пользователи просили темную тему для лучшего опыта использования",
    "votesCount": 15,
    "alreadyVoted": false
  },
  {
    "id": 2,
    "title": "Интеграция с Slack",
    "description": "Автоматическая отправка уведомлений в Slack канал",
    "votesCount": 8,
    "alreadyVoted": true
  }
]
```

#### Поля ответа

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | `number` | Уникальный идентификатор идеи |
| `title` | `string` | Заголовок идеи |
| `description` | `string \| null` | Подробное описание идеи |
| `votesCount` | `number` | Количество голосов за идею |
| `alreadyVoted` | `boolean` | Голосовал ли текущий IP за эту идею |

#### Коды ошибок

- **200** - Успешное получение списка идей
- **500** - Внутренняя ошибка сервера

---

### Голосование за идею

**POST /api/ideas/{id}/vote**

Голосование за конкретную идею по её ID. Система отслеживает голоса по IP адресу.

#### Параметры пути

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `id` | `number` | Да | ID идеи для голосования |

#### Тело запроса

Нет тела запроса (пустое тело).

#### Успешный ответ (201)

```json
{
  "ok": true
}
```

#### Коды ошибок

| Код | Описание | Детали |
|-----|----------|---------|
| **201** | Голос успешно добавлен | - |
| **400** | Неверный ID идеи | `{"name": "HttpError", "message": "Invalid idea id"}` |
| **404** | Идея не найдена | `{"name": "IdeaNotFoundError", "message": "Idea not found"}` |
| **409** | Пользователь уже голосовал | `{"name": "AlreadyVotedError", "message": "Already voted"}` |
| **429** | Достигнут лимит голосов | `{"name": "LimitVotesReachedError", "message": "Limit votes reached", "details": {"maxVotes": 10}}` |
| **500** | Внутренняя ошибка сервера | - |

#### Детали ошибок

##### 400 Bad Request - HttpError
```json
{
  "code": "HttpError",
  "message": "Invalid idea id",
  "statusCode": 400
}
```

##### 404 Not Found - IdeaNotFoundError
```json
{
  "name": "IdeaNotFoundError",
  "message": "Idea not found",
  "statusCode": 404,
  "details": {
    "ideaId": 999
  }
}
```

##### 409 Conflict - AlreadyVotedError
```json
{
  "name": "AlreadyVotedError",
  "message": "Already voted",
  "statusCode": 409,
  "details": {
    "ideaId": 1,
  }
}
```

##### 429 Too Many Requests - LimitVotesReachedError
```json
{
  "name": "LimitVotesReachedError",
  "message": "Limit votes reached",
  "statusCode": 429,
  "details": {
    "maxVotes": 10,
    "ideaId": 5
  }
}
```

## Лимиты и ограничения

### Голосование

- **Максимум 10 разных идей** на один IP адрес
- **Одноразовое голосование** за каждую идею
- **Отслеживание по IP** адресу клиента
