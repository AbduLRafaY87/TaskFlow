# Test Results

Only tests that were actually executed are recorded here.

## Phase 1: Project initialization (2026-12-23)

Environment: Windows 10, Node.js 24.20.0, npm 11.19.0. Run by Claude Code with a temporary script; not yet repeated by the student or in Postman.

| Test | Expected | Actual | Result |
| --- | --- | --- | --- |
| Backend `npm install` | Installs | 77 packages, 0 vulnerabilities | Pass |
| Frontend `npm install` | Installs | Installed; `npm audit` found 0 vulnerabilities | Pass |
| Backend `npm start` | Server starts | Listening on port 5000 | Pass |
| Backend `npm run dev` (PORT=5001) | Server starts | Listening on port 5001 | Pass |
| `GET /api/health` | 200 JSON | 200 JSON | Pass |
| Request with frontend origin | CORS header present | `Access-Control-Allow-Origin: http://localhost:5173` | Pass |
| `GET /api/nope` | 404 JSON | 404 JSON | Pass |
| `POST /api/health` with malformed JSON | 400 JSON | 400 JSON | Pass |
| Frontend `npm run dev` | Page served | 200 on port 5173; page displayed in browser | Pass |
| Frontend `npm run build` | Build succeeds | Exit code 0 | Pass |
| Frontend `npm run preview` | Build served | 200 on port 4173 | Pass |
| Frontend `npm run lint` | No errors | Exit code 0 | Pass |

The 500 response was not tested in this phase; see Phase 3.

## Phase 2: Database (2026-12-23)

### Local SQL tests
`schema.sql` and `seed.sql` were run by Claude Code on a temporary local PostgreSQL engine (PGlite 0.6.4, PostgreSQL 19.0), **not** on Supabase.

| Test | Actual | Result |
| --- | --- | --- |
| Run both files twice | No errors, five rows, no duplicates | Pass |
| Default id, status and timestamps | Generated; status `Pending` | Pass |
| Empty, whitespace-only and null title | Rejected | Pass |
| Empty, whitespace-only and null description | Rejected | Pass |
| Invalid and missing priority | Rejected | Pass |
| Missing due date, and `2026-02-30` | Rejected | Pass |
| Invalid status | Rejected | Pass |
| Update a task | `updated_at` advanced, `created_at` unchanged | Pass |
| RLS | Enabled with no policies | Pass |
| `anon` and `authenticated` read | Permission denied (42501) | Pass |
| `service_role` insert, update and delete | Succeeded | Pass |

### Server configuration tests (`npm run db:check`)

| Test | Actual | Result |
| --- | --- | --- |
| `SUPABASE_URL` missing | Clear error, exit code 1 | Pass |
| `SUPABASE_SERVICE_ROLE_KEY` missing | Clear error, exit code 1 | Pass |
| Publishable key used | Clear error, exit code 1 | Pass |

### Cloud database (Supabase, PostgreSQL 17)
Run by Claude Code through the backend's own Supabase client. The first `npm run db:check` failed with `PGRST205` because the table had not been created. It passed after `schema.sql` and `seed.sql` were run.

| Test | Actual | Result |
| --- | --- | --- |
| `npm run db:check` | Connected and returned 5 tasks | Pass |
| Insert without id or status | UUID generated; status `Pending` | Pass |
| Empty and whitespace-only title | Rejected (23514) | Pass |
| Whitespace-only description | Rejected (23514) | Pass |
| Null description and null due date | Rejected (23502) | Pass |
| Invalid priority and invalid status | Rejected (23514) | Pass |
| Due date `2026-02-30` | Rejected (22008) | Pass |
| Update a task | `updated_at` advanced, `created_at` unchanged | Pass |
| Privileges | `service_role` has access; `anon` and `authenticated` have none | Pass |
| RLS | Enabled with no policies | Pass |

The temporary test row was deleted, leaving the five seed tasks. The Supabase security advisor gave one informational notice, "RLS Enabled No Policy". This is intentional because only the server may access the table.

## Phase 3: REST API (2026-12-23)

Claude Code started the backend on port 5010 and sent real HTTP requests to it, using one temporary task in the Supabase database. **63 checks ran and all passed.** The same checks passed again in a second run on the same day.

| Request | Expected and actual | Result |
| --- | --- | --- |
| `GET /api/health` | 200 | Pass |
| `GET /api/tasks` | 200, array, newest first, `dueDate` used | Pass |
| `GET /api/tasks` with no tasks (stand-in database server) | 200, empty array | Pass |
| `GET /api/tasks/:id` existing / unknown / malformed id | 200 / 404 / 400 | Pass |
| `POST /api/tasks` valid, without status | 201, text trimmed, status `Pending` | Pass |
| `POST` missing, empty, whitespace-only or wrong-type fields | 400 | Pass |
| `POST` invalid priority or status | 400 | Pass |
| `POST` with `2026-02-30`, `2027-02-29` or another date format | 400 | Pass |
| `POST` leap day `2028-02-29` | 201 | Pass |
| `POST` protected or unknown field, array body or no body | 400 | Pass |
| `POST` malformed JSON, or body over 100 KB | 400 | Pass |
| `PUT` complete task / incomplete task | 200 / 400 | Pass |
| `PUT` unknown / malformed id | 404 / 400 | Pass |
| `PATCH {"status":"Pending"}` | 200, other fields unchanged | Pass |
| `PATCH` empty, protected, unknown or invalid fields | 400 | Pass |
| `PATCH` unknown / malformed id | 404 / 400 | Pass |
| `DELETE` existing / already deleted / malformed id | 200 / 404 / 400 | Pass |
| Unknown route or unsupported method | 404 JSON | Pass |
| Database error (server started with an invalid key) | 500, generic message, key not logged | Pass |
| Read the task after restarting the server | 200, data still present | Pass |
| CORS: configured origins / other origin / PATCH preflight | Allowed / no header / allowed | Pass |

The temporary task was deleted. The five sample tasks were identical before and after the run.

### Student testing in Postman (2026-12-23)
The student sent these requests to `http://localhost:5000`. Evidence is in `docs/screenshots/`.

| Request | Actual status | Screenshot |
| --- | --- | --- |
| `GET /api/health` | 200 | 03 |
| `GET /api/tasks` | 200 | 10 |
| `POST /api/tasks` | 201 | 11 |
| `GET /api/tasks/:id` | 200 | 12 |
| `PUT /api/tasks/:id` | 200 | 13 |
| `PATCH /api/tasks/:id` | 200 | 14 |
| `DELETE /api/tasks/:id` | 200 | 15 |
| `POST /api/tasks` without a valid title | 400 | 16 |
| `GET /api/tasks/:id` after deletion | 404 | 17 |
