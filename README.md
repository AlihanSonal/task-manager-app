# Task Manager API

Node.js + Express REST API: create tasks, assign them to someone, track task state.
Data is stored in a JSON file (no database): `src/data/tasks.json`.

## Run
```bash
npm install
npm run dev     # or: npm start / node src/server.js
```
Base URL: `http://localhost:3000/api`

## Structure
```
src/
  server.js / app.js    entry point, middleware + routers
  routes/               taskRoutes, reportRoutes (handlers are written inside the routes)
  middleware/           logger, validateTask
  models/               Task class (fields + status default)
  filters/              filtering, sorting, search, paging
  utils/                fileHelper (read/write JSON)
  config/               constants, file path
  data/                 tasks.json
```
Request flow: `logger -> route -> (validateTask) -> JSON file`.

## Task fields
| Field | Rules |
|---|---|
| title | required, not empty, max 150 chars |
| description | required, not empty, max 2000 chars |
| priority | required: `low`, `medium`, `high` |
| assignee | required, not empty (a name, e.g. `"musa"`) |
| status | optional: `todo` (default), `in_progress`, `done` |
| id, createdAt | set by the server |

## Task endpoints
| Method | URL | Notes |
|---|---|---|
| POST | /tasks | body: title, description, priority, assignee, status (optional) |
| GET | /tasks | `?status=todo&priority=high&sort=createdAt&page=1&limit=10` |
| GET | /tasks/search?keyword=backend | search in title and description (case-insensitive), supports `page` and `limit` |
| GET | /tasks/assignee/musa | tasks of one assignee (case-insensitive), supports `page` and `limit` |
| GET | /tasks/:id | |
| PUT | /tasks/:id | same body as POST (title, description, priority, assignee required) |
| DELETE | /tasks/:id | |

`GET /tasks` options: filter `status`, `priority`; sort `sort=priority` (most urgent first) or `sort=createdAt` (newest first);
paging `page` (default 1) and `limit` (default 10, max 100). Invalid query values are ignored / fall back to defaults.

List response: `{ "pagination": { "page", "limit", "totalItems", "totalPages" }, "data": [...] }`

## Reports
| Method | URL | Returns |
|---|---|---|
| GET | /reports/completed | `{ total, data }`: all tasks with status `done` |
| GET | /reports/pending | `{ total, breakdown: {todo, in_progress}, data }`: tasks not done yet, most urgent first |
| GET | /reports/summary | totals, count by status and priority, completion rate (%), workload per assignee (total / completed / pending) |

## Other
`GET /api/health`
