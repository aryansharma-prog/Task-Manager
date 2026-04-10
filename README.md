# Task Manager

A simple full-stack Task Manager built with React (frontend) and Node.js/Express (backend).

## Features

- Create, view, update, and delete tasks
- Mark tasks as completed / incomplete
- Edit task titles inline
- Filter tasks: All / Active / Completed
- Loading and error states throughout
- In-memory storage (no database required)

## Tech Stack

- **Frontend:** React 18, plain CSS
- **Backend:** Node.js, Express, UUID

---

## Setup & Running

### Prerequisites

- Node.js >= 16

---

### 1. Backend

```bash
cd backend
npm install
npm start
```

Server starts at `http://localhost:5000`.

For development with auto-reload:

```bash
npm run dev
```

---

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

App opens at `http://localhost:3000`. API requests proxy to `localhost:5000` automatically (configured in `package.json`).

---

## API Reference

| Method | Endpoint       | Description                          |
|--------|----------------|--------------------------------------|
| GET    | /tasks         | Returns all tasks. Accepts `?status=completed\|incomplete` |
| POST   | /tasks         | Creates a task. Body: `{ title: string }` |
| PATCH  | /tasks/:id     | Updates a task. Body: `{ completed?: boolean, title?: string }` |
| DELETE | /tasks/:id     | Deletes a task.                      |

### Task object

```json
{
  "id": "uuid-v4",
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2025-01-01T10:00:00.000Z"
}
```

---

## Assumptions & Trade-offs

- **In-memory storage** — tasks reset on server restart. The store module (`backend/store/taskStore.js`) is isolated, so swapping in a DB (e.g. SQLite, MongoDB) is straightforward without touching route logic.
- **No auth** — out of scope for this exercise.
- **Proxy setup** — the `"proxy"` field in `frontend/package.json` handles CORS in development. For production you'd configure CORS origins explicitly or serve the built frontend from the same Express server.
- **CSS only** — no component library used. Keeps bundle lean and demonstrates layout/styling fundamentals directly.
