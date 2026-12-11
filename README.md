# Task Manager App

Task manager app with React frontend and Express.js backend.
Tasks are stored in memory, so they reset when the server restarts.

## Backend Setup

1. `cd backend`
2. `npm install`
3. `npm start` (runs on port 4000)

## Frontend Setup

1. `cd frontend`
2. `npm install`
3. `npm start` (runs on port 3000)

Start the backend first.

## API

Base URL: `http://localhost:4000/api`

### Task Model

```js
{
  id: number,
  title: string,
  description: string,
  completed: boolean,
  createdAt: Date,
  priority: 'low' | 'medium' | 'high'
}
```

### Endpoints

| Method | Endpoint                | Description              | Status        |
| ------ | ----------------------- | ------------------------ | ------------- |
| GET    | `/api/tasks`            | Get all tasks            | 200           |
| POST   | `/api/tasks`            | Create a new task        | 201, 400      |
| PUT    | `/api/tasks/:id`        | Update a task            | 200, 400, 404 |
| DELETE | `/api/tasks/:id`        | Delete a task            | 204, 400, 404 |
| PATCH  | `/api/tasks/:id/toggle` | Toggle completion status | 200, 400, 404 |

### Request Body (POST / PUT)

```json
{
  "title": "Prepare presentation",
  "description": "Slides for Monday meeting",
  "priority": "high"
}
```

- `title` is required
- `priority` must be `low`, `medium` or `high`

`id`, `createdAt` and `completed` are set by the server. POST, PUT and PATCH return the full task.

## Assumptions and Design Decisions

- Data is kept in an array in memory, no database.
- IDs are auto-incremented numbers.
- Carousel is built without any carousel library.
- Plain CSS only.

## Time Spent

| Part                  | Time |
| --------------------- | ---- |
| Backend               | 40m  |
| Frontend              | 1h 20m |
| Styling               | TBD  |
| Testing and Debugging | TBD  |
