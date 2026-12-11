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

- Tasks are stored in an array, ids go up by 1.
- I used Vite, not CRA . `npm start` runs it on port 3000.
- State and API calls are in `App`, other components get them as props.
- Filter works on the frontend, backend returns all tasks.
- Carousel: no library. The list is rendered twice in a row and moved with CSS `transform`. When the first half passes, the animation starts again, so it looks endless. Hover pauses it, so you can click buttons. With 1 task there is no animation.
- Edit and delete use a dialog.
- Plain CSS, variables are in `index.css`.
- Dark mode (bonus): header button toggles `dark` class on `<html>`.

## AI Usage

I used an AI assistant (Claude) for planning, explanations and help with writing parts of the code. I reviewed and tested the code myself.

## Time Spent

| Part                  | Time   |
| --------------------- | ------ |
| Backend               | 40m    |
| Frontend              | 1h 20m |
| Styling               | 25m    |
| Testing and Debugging | 15m    |
