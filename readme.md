# Swynex Internship – Task Management REST API

A task-management REST API built with Node.js, Express and SQLite. This version adds API-key protection for write operations, stronger request validation, and consistent JSON errors.

## Features

- `GET /health` health check
- `GET /api/tasks` list tasks (public)
- `GET /api/tasks/:id` get one task (public)
- `POST /api/tasks` create a task (API key required)
- `PUT /api/tasks/:id` update a task (API key required)
- `DELETE /api/tasks/:id` delete a task (API key required)
- SQLite persistence in `data/tasks.db`
- Request validation and centralized error handling

## Requirements

- Node.js 20 or newer
- npm

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and set a private API key:

```env
PORT=3000
NODE_ENV=development
API_KEY=replace-this-with-a-long-random-secret
```

Use a long, unique secret. Never commit `.env`; it is excluded by `.gitignore`.

Start the development server:

```bash
npm run dev
```

Or run:

```bash
npm start
```

The API listens on `http://localhost:3000`.

## Authentication

Write endpoints require the `x-api-key` HTTP header. Read endpoints and `/health` are public.

Example header:

```http
x-api-key: replace-this-with-a-long-random-secret
```

Missing or invalid keys return HTTP `401` with:

```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "A valid x-api-key header is required."
  }
}
```

## Test the API with curl

Health check:

```bash
curl http://localhost:3000/health
```

List tasks:

```bash
curl http://localhost:3000/api/tasks
```

Try creating a task without a key (expected `401`):

```bash
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Write API docs\"}"
```

Create a task with a key (expected `201`):

```bash
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -H "x-api-key: replace-this-with-a-long-random-secret" -d "{\"title\":\"Write API docs\",\"description\":\"Document protected routes\",\"completed\":false}"
```

Get task 1:

```bash
curl http://localhost:3000/api/tasks/1
```

Update task 1 (expected `200`):

```bash
curl -X PUT http://localhost:3000/api/tasks/1 -H "Content-Type: application/json" -H "x-api-key: replace-this-with-a-long-random-secret" -d "{\"completed\":true}"
```

Delete task 1 (expected `200`):

```bash
curl -X DELETE http://localhost:3000/api/tasks/1 -H "x-api-key: replace-this-with-a-long-random-secret"
```

Replace the example key in requests with the value configured in your local `.env`.

## Validation rules

- `title`: required on create, string, 1–120 non-whitespace characters.
- `description`: optional string, maximum 1000 characters.
- `completed`: optional boolean; defaults to `false`.
- Unknown fields are rejected.
- Updates must contain at least one supported field.
- IDs must be positive integers.
- JSON request bodies are limited to 10 KB.

## Consistent error format

Errors use this shape:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed.",
    "details": [
      { "field": "title", "message": "Title is required and must be a non-empty string." }
    ]
  }
}
```

Common status codes: `400` invalid JSON or validation error, `401` missing/invalid API key, `404` route/task not found, and `500` unexpected server error.

## Persistence

Tasks are stored in `data/tasks.db`. The database and table are created automatically on first start. The `data/` directory is ignored by Git so local task data is not committed.

## Project structure

```text
src/
├── controllers/
│   ├── health.controller.js
│   └── task.controller.js
├── db/
│   └── database.js
├── middleware/
│   ├── apiKeyAuth.js
│   └── errorHandler.js
├── routes/
│   ├── health.routes.js
│   └── task.routes.js
└── server.js
```

## Submission

GitHub repository: https://github.com/Cybergang007/swynex-intern-task1
