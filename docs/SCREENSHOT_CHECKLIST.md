# Screenshot Checklist

Capture real screenshots only. Hide all keys and passwords. Suggested folder: `docs/screenshots/`.

## Phase 1: capture now
- [x] `01-project-structure.png`: VS Code file explorer showing `frontend/`, `backend/`, `database/` and `docs/`
- [x] `02-backend-running.png`: terminal after `npm run dev` in `backend/`
- [ ] `03-health-endpoint.png`: Postman, `GET http://localhost:5000/api/health`, showing 200 and the JSON (retake: the 200 status is not visible)
- [ ] `04-frontend-running.png`: browser at `http://localhost:5173` (retake without the WhatsApp tab and profile photo)
- [x] `05-frontend-build.png`: terminal after `npm run build` in `frontend/`
- [x] `06-first-commit.png`: terminal after `git log --oneline`

## Phase 2: capture now
- [ ] `07-supabase-table.png`: Supabase Table Editor showing `tasks` with the sample records
- [ ] `08-supabase-schema-run.png`: SQL Editor after running `schema.sql` (running it again is safe)
- [ ] `09-database-check.png`: terminal after `npm run db:check` succeeds

Never capture the API Keys page or `backend/.env`.

## Later phases
- [ ] Postman: each task endpoint, plus 400 and 404 examples
- [ ] Application: list, add, edit, delete confirmation, status toggle, search and filter
- [ ] Application: validation, loading, error and empty states
- [ ] Application: mobile and desktop layouts
- [ ] Render and Vercel deployments, and the live application
- [ ] GitHub repository and commit history
