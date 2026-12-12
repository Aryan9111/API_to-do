# Collaborative To-Do List REST API

A modular REST API built with Node.js, Express 5, MongoDB, and Mongoose.

## Requirements
- Node.js 20 or later
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman or the REST Client extension in VS Code

## Installation
1. Open this folder in VS Code.
2. Install dependencies:

   ```powershell
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` in `.env`.

### Local MongoDB example
`MONGODB_URI=mongodb://127.0.0.1:27017/collaborative_todo`

### MongoDB Atlas example
Replace the value with your own Atlas connection string. Do not commit `.env` or share database credentials.

5. Start the API:

   ```powershell
   npm run dev
   ```

6. Visit `http://localhost:3000/` or test requests using Postman / `api.http`.

## Endpoints
| Method | Path | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Replace writable task fields |
| DELETE | `/api/tasks/:id` | Delete task |

## Example request body
```json
{
  "title": "Complete project",
  "description": "Test all endpoints",
  "isCompleted": false,
  "dueDate": "2026-12-20T12:00:00.000Z"
}
```

`title` is required, trimmed, and limited to 100 characters. `description` is optional. `isCompleted` defaults to `false`; `dueDate` defaults to `null`. Mongoose creates `createdAt` and `updatedAt`.

## Status codes
- `200`: successful read, update, or delete
- `201`: task created
- `400`: invalid input, invalid ID, or invalid JSON
- `404`: task or route not found
- `500`: unexpected server/database error

## Project layers
- `config/database.js`: MongoDB connection
- `models/Task.js`: task schema and timestamps
- `routes/tasks.js`: CRUD endpoints and input validation
- `middleware/notFound.js`: unknown route response
- `middleware/errorHandler.js`: centralized JSON error responses
- `server.js`: app setup and startup

## Screenshots and demonstration
Capture genuine screenshots of:
1. Project structure in VS Code.
2. Task schema and route implementation.
3. Successful POST response (201).
4. GET all and completed filter responses (200).
5. GET one, PUT update, and DELETE responses.
6. Invalid input (400) and missing task (404).
7. MongoDB Compass showing persisted task documents.

Record a 3–5 minute screen walkthrough showing database connection, all five CRUD operations, validation, filtering, and error responses. Save screenshots in `screenshots/`.

## Production-readiness note
This assignment implementation covers the specified CRUD, persistence, validation, and error-handling requirements. Before deploying a real collaborative service, add authentication, per-user/team authorization, rate limiting, CORS policy, HTTPS, request logging/monitoring, backups, automated tests, and secure secret management. The current assignment API does not yet implement user accounts or collaboration permissions.
