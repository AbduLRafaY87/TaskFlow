# Screenshot Checklist

Capture real screenshots only. Hide all keys and passwords. Suggested folder: `docs/screenshots/`.

## Phase 1: capture now
- [x] `01-project-structure.png`: VS Code file explorer showing `frontend/`, `backend/`, `database/` and `docs/`
- [x] `02-backend-running.png`: terminal after `npm run dev` in `backend/`
- [ ] `03-health-endpoint.png`: Postman, `GET http://localhost:5000/api/health`, showing 200 and the JSON (retake: the response no longer has a `message` field since Phase 3)
- [x] `04-frontend-running.png`: browser at `http://localhost:5173`
- [x] `05-frontend-build.png`: terminal after `npm run build` in `frontend/`
- [x] `06-first-commit.png`: terminal after `git log --oneline`

## Phase 2: capture now
- [x] `07-supabase-table.png`: Supabase Table Editor showing `tasks` with the sample records
- [ ] `08-supabase-schema-run.png`: SQL Editor after running `schema.sql` (running it again is safe) (current image shows `seed.sql`; retake with `schema.sql`)
- [x] `09-database-check.png`: terminal after `npm run db:check` succeeds

Never capture the API Keys page or `backend/.env`.

## Phase 3: capture now in Postman
Each screenshot must show the method, URL, body, status code and response.
- [ ] `10-get-all-tasks.png`: `GET /api/tasks`, 200
- [ ] `11-post-task.png`: `POST /api/tasks`, 201
- [ ] `12-get-one-task.png`: `GET /api/tasks/:id`, 200
- [ ] `13-put-task.png`: `PUT /api/tasks/:id`, 200
- [ ] `14-patch-status.png`: `PATCH /api/tasks/:id` with `{"status":"Done"}`, 200
- [ ] `15-delete-task.png`: `DELETE /api/tasks/:id`, 200
- [ ] `16-validation-error.png`: `POST` with a blank title and date `2026-02-30`, 400
- [ ] `17-task-not-found.png`: `GET` the deleted task's id, 404

## Later phases
- [ ] Application: list, add, edit, delete confirmation, status toggle, search and filter
- [ ] Application: validation, loading, error and empty states
- [ ] Application: mobile and desktop layouts
- [ ] Render and Vercel deployments, and the live application
- [ ] GitHub repository and commit history
