# Screenshot Checklist

Capture real screenshots only. Hide all keys and passwords. Suggested folder: `docs/screenshots/`.

## Phase 1: capture now
- [x] `01-project-structure.png`: VS Code file explorer showing `frontend/`, `backend/`, `database/` and `docs/`
- [x] `02-backend-running.png`: terminal after `npm run dev` in `backend/`
- [x] `03-health-endpoint.png`: Postman, `GET http://localhost:5000/api/health`, showing 200 and the JSON
- [x] `04-frontend-running.png`: browser at `http://localhost:5173`
- [x] `05-frontend-build.png`: terminal after `npm run build` in `frontend/`
- [x] `06-first-commit.png`: terminal after `git log --oneline`

## Phase 2: capture now
- [x] `07-supabase-table.png`: Supabase Table Editor showing `tasks` with the sample records
- [x] `08-supabase-schema-run.png`: SQL Editor after running `schema.sql` (running it again is safe)
- [x] `09-database-check.png`: terminal after `npm run db:check` succeeds

Never capture the API Keys page or `backend/.env`.

## Phase 3: capture now in Postman
Each screenshot must show the method, URL, body, status code and response.
- [x] `10-get-all-tasks.png`: `GET /api/tasks`, 200
- [x] `11-post-task.png`: `POST /api/tasks`, 201
- [x] `12-get-one-task.png`: `GET /api/tasks/:id`, 200
- [x] `13-put-task.png`: `PUT /api/tasks/:id`, 200
- [x] `14-patch-status.png`: `PATCH /api/tasks/:id` with `{"status":"Done"}`, 200
- [x] `15-delete-task.png`: `DELETE /api/tasks/:id`, 200
- [x] `16-validation-error.png`: `POST` with a blank title and date `2026-02-30`, 400
- [x] `17-task-not-found.png`: `GET` the deleted task's id, 404

## Phase 4: API evidence for the PDF
Use the imported **TaskFlow API** collection. For single requests, open the **Body** tab where there is a body, and show the method, URL, status code and JSON response.

### New
- [ ] `18-postman-collection-run.png`: Collection Runner summary showing the collection name, 68 passed and 0 failed
- [ ] `19-impossible-date.png`: request 07, body with `2026-02-30`, 400 and the `dueDate` error
- [ ] `20-malformed-id.png`: request 10, URL ending in `not-a-uuid`, 400
- [ ] `21-unknown-route.png`: request 19, `/api/unknown`, 404 JSON
- [ ] `22-automated-tests.png`: terminal after `npm test`, showing the test names with `pass 10` and `fail 0`

### Recommended retakes
- [ ] `14-patch-status.png`: request 14, showing the body `{"status":"Done"}` and 200 (the current image hides the body)
- [ ] `16-validation-error.png`: request 04, showing the body without a title and 400 (the current image hides the body)

### Already captured
Screenshots 03, 10 to 13, 15 and 17 cover health, list, create, get, update, delete and task not found.

## Phase 5: capture now in the browser
Run the backend and frontend, then open `http://localhost:5173`.
- [x] `23-dashboard.png`: headline, progress ring and timeline
- [ ] `24-add-task.png`: Add Task form **filled in** (the current picture shows an empty form)
- [ ] `25-form-validation.png`: messages after submitting an empty form
- [ ] `26-edit-task.png`: Edit Task form pre-filled
- [ ] `27-delete-confirmation.png`: dialog showing the task title
- [ ] `28-status-toggle.png`: a task just marked done, with the message and the Pending and Done columns
- [ ] `29-search-filter.png`: search text and a filter with matching tasks
- [ ] `30-no-matches.png`: search with no results
- [ ] `31-loading.png`: "Loading…" message (method below)
- [ ] `32-load-error.png`: friendly error with Retry (method below)
- [ ] `33-mobile.png`: phone layout (DevTools > device toolbar, Ctrl+Shift+M)
- [ ] `34-task-columns.png`: Pending and Done columns with the filters above them
- [ ] `35-timeline-overdue.png`: timeline with an overdue task (optional; 23 already shows one)
- [ ] `36-supabase-persistence.png`: a task created in TaskFlow, visible in the Supabase Table Editor (hide keys)

### Loading state with network throttling
1. Open TaskFlow in Chrome and press **F12**, then open the **Network** tab.
2. Tick **Disable cache**. Change **No throttling** to **3G** (called **Slow 3G** in some versions).
3. Refresh. When "Loading…" appears, take the screenshot.
4. If it passes too quickly, add a custom throttling profile with a latency of 5000 ms.
5. Change the option back to **No throttling**.

The development site loads many files and starts slowly with throttling. Wait for the page to appear; "Loading…" follows.

### Error state with request blocking
1. Open the **Network** tab and refresh so that the requests are listed.
2. Right-click the `tasks` request that has the type **fetch**, then choose **Block request URL** (it may be inside a **Block requests** menu).
3. Refresh. The friendly error and the **Retry** button appear. Take the screenshot.
4. Remove the block in the panel that opened (**Network request blocking** or **Request conditions**).
5. Click **Retry**. The tasks return.

Red errors in the Console are expected during this test. Stopping the backend with Ctrl+C gives the same screen.

## Later phases
- [ ] Render and Vercel deployments, and the live application
- [ ] GitHub repository and commit history
