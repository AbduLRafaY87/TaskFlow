# TaskFlow API

Local base URL: `http://localhost:5000`

Requests with a body must use the header `Content-Type: application/json`. Every response is JSON.

## Endpoints

| Method | Path | Purpose | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/health` | Check that the server is running | 200 | |
| GET | `/api/tasks` | List all tasks, newest first | 200 | 500 |
| GET | `/api/tasks/:id` | Get one task | 200 | 400, 404, 500 |
| POST | `/api/tasks` | Create a task | 201 | 400, 500 |
| PUT | `/api/tasks/:id` | Replace all editable fields | 200 | 400, 404, 500 |
| PATCH | `/api/tasks/:id` | Change some fields | 200 | 400, 404, 500 |
| DELETE | `/api/tasks/:id` | Delete a task | 200 | 400, 404, 500 |

## Response structure

| Result | Body |
| --- | --- |
| One record | `{"success": true, "data": {...}}` |
| Collection | `{"success": true, "data": [...]}` |
| Deletion | `{"success": true, "message": "...", "data": {...}}` |
| Error | `{"success": false, "message": "..."}` |
| Validation error | `{"success": false, "message": "Validation failed", "errors": {"field": "..."}}` |

## Task fields

| Field | Rule | Client can set it |
| --- | --- | --- |
| `id` | UUID | No |
| `title` | String, not blank; spaces at the ends are removed | Yes |
| `description` | String, not blank; spaces at the ends are removed | Yes |
| `priority` | `Low`, `Medium` or `High` (case-sensitive) | Yes |
| `dueDate` | Real calendar date, `YYYY-MM-DD` | Yes |
| `status` | `Pending` or `Done` (case-sensitive) | Yes |
| `created_at` | Timestamp | No |
| `updated_at` | Timestamp, changed on every update | No |

POST, PUT and PATCH reject any field the client cannot set and any unknown field.

## GET /api/health

Does not check the database.

**200**

```json
{ "success": true, "data": { "status": "ok", "timestamp": "2026-12-23T05:24:00.000Z" } }
```

## GET /api/tasks

**200.** `data` is an empty array when there are no tasks.

```json
{
  "success": true,
  "data": [
    {
      "id": "eebf7865-9439-4ebb-93f6-766e5c8caf53",
      "title": "Prepare lab demo",
      "description": "Practise the presentation",
      "priority": "High",
      "dueDate": "2026-12-28",
      "status": "Pending",
      "created_at": "2026-12-23T05:24:01.521532+00:00",
      "updated_at": "2026-12-23T05:24:01.521532+00:00"
    }
  ]
}
```

Supabase returns at most 1,000 rows per request by default, so a longer list would need pagination.

## GET /api/tasks/:id

**200:** `data` is the matching task, in the format shown above.

## POST /api/tasks

`title`, `description`, `priority` and `dueDate` are required. `status` is optional and defaults to `Pending`.

```json
{
  "title": "Prepare lab demo",
  "description": "Practise the presentation",
  "priority": "High",
  "dueDate": "2026-12-28"
}
```

**201:** `data` is the record created in the database, including its `id` and timestamps.

**400**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "title": "title is required",
    "dueDate": "dueDate must be a real calendar date in YYYY-MM-DD format"
  }
}
```

## PUT /api/tasks/:id

All five editable fields are required, including `status`.

```json
{
  "title": "Prepare lab demo",
  "description": "Practise twice",
  "priority": "Medium",
  "dueDate": "2026-12-29",
  "status": "Pending"
}
```

**200:** `data` is the updated task.

## PATCH /api/tasks/:id

Send one or more editable fields. An empty object is rejected.

```json
{ "status": "Done" }
```

**200:** `data` is the updated task.

## DELETE /api/tasks/:id

**200:** `data` is the task that was deleted.

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "id": "eebf7865-9439-4ebb-93f6-766e5c8caf53",
    "title": "Prepare lab demo",
    "description": "Practise the presentation",
    "priority": "High",
    "dueDate": "2026-12-28",
    "status": "Pending",
    "created_at": "2026-12-23T05:24:01.521532+00:00",
    "updated_at": "2026-12-23T05:24:04.014910+00:00"
  }
}
```

## Common errors

| Status | When | `message` |
| --- | --- | --- |
| 400 | A field is invalid, missing, unknown or protected | `Validation failed` (with `errors`) |
| 400 | The id is not a UUID | `Task ID must be a valid UUID` |
| 400 | The body is not valid JSON | `Request body contains invalid JSON` |
| 400 | The request is otherwise unreadable, or its body is over 100 KB | `The request is invalid or too large` |
| 404 | The UUID is valid but no task has it | `Task not found` |
| 404 | The route does not exist | `Route not found: GET /api/example` |
| 500 | Unexpected server or database error | `Something went wrong on the server. Please try again later.` |

## CORS

Browsers may read responses only from the origins in `FRONTEND_URL`. Separate several origins with commas. CORS is a browser rule, not authentication: tools such as Postman are not restricted by it.

## Testing the API

### Postman collection
`docs/TaskFlow.postman_collection.json` contains 19 requests with automatic checks.

1. Start the backend: run `npm run dev` in `backend/`.
2. In Postman, select **Import** and choose `docs/TaskFlow.postman_collection.json`.
3. Select the **TaskFlow API** collection, then **Run**.
4. Keep the requests in their original order with 1 iteration, and select **Run TaskFlow API**.
5. All 68 checks should pass.

To send one request at a time, open it and select **Send**. Run request 03 first because it saves the new task's id for the later requests. Finish with request 16, which deletes the task.

| Variable | Purpose | Default |
| --- | --- | --- |
| `baseUrl` | Backend address; change it to test the deployed API | `http://localhost:5000` |
| `taskId` | Id of the created task | Set by request 03 |
| `missingTaskId` | Valid UUID that no task uses | `00000000-0000-4000-8000-000000000000` |

### Automated test

```powershell
cd backend
npm test
```

This starts its own servers on ports 5055 and 5056, so the development server can stay running. It uses the database in `backend/.env`, creates one temporary task and deletes it at the end.
