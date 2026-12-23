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

## Phase 4: API testing (2026-12-23)

Run by Claude Code against the real Supabase database. No backend defects were found.

### Postman collection
Run with Newman, Postman's command-line runner, against `http://localhost:5000`: **19 requests, 68 checks, 0 failures.** The student has not yet run it in the Postman application.

| No. | Request | Actual status | Result |
| --- | --- | --- | --- |
| 01 | Health check | 200 | Pass |
| 02 | Get all tasks | 200 | Pass |
| 03 | Create a valid task | 201 | Pass |
| 04 | Create with missing title | 400 | Pass |
| 05 | Create with empty description | 400 | Pass |
| 06 | Create with invalid priority | 400 | Pass |
| 07 | Create with impossible date | 400 | Pass |
| 08 | Get the created task | 200 | Pass |
| 09 | Get a nonexistent task | 404 | Pass |
| 10 | Get a malformed UUID | 400 | Pass |
| 11 | Fully update the task | 200 | Pass |
| 12 | Update with invalid data | 400 | Pass |
| 13 | Update a nonexistent task | 404 | Pass |
| 14 | Toggle status to Done | 200 | Pass |
| 15 | Send an empty PATCH | 400 | Pass |
| 16 | Delete the created task | 200 | Pass |
| 17 | Get the deleted task | 404 | Pass |
| 18 | Delete a nonexistent task | 404 | Pass |
| 19 | Request an unknown route | 404 | Pass |

### Automated test (`npm test` in `backend/`)
**10 tests, 10 passed, 0 failed.**

- **Persistence: tested.** A temporary task was created, the backend process was stopped and started again, and the same task was retrieved with 200. It was then deleted.
- **500 response: tested, not only inspected.** A second server was started with a fake Supabase key. Supabase rejected the request, and the API returned 500 with only the general message. The real data was not touched.

The task list was identical before and after both runs.

## Phase 5: Frontend (2026-12-23)

Run by Claude Code in a browser at `http://localhost:5173`, connected to the Express API and the real Supabase database. Not yet repeated by the student.

| Test | Result |
| --- | --- |
| Page loads five real tasks from `GET /api/tasks` | Pass |
| Empty form: three field messages, no request sent, first invalid field focused | Pass |
| Add: one `POST`, form closes, task appears first, counts update | Pass |
| Edit: form pre-filled, `PUT` sent, list updates | Pass |
| Toggle: one `PATCH`, status and counts change only after the response | Pass |
| Delete: title shown, Cancel keeps the task, `DELETE` removes it after confirmation | Pass |
| Two immediate clicks on save, toggle and delete send one request | Pass (failed at first, then fixed) |
| Search ignores letter case; status and priority filters combine | Pass |
| Counts ignore filters, and filtering sends no requests | Pass |
| No-match state and Clear filters | Pass |
| Loading message, load error with Retry, and empty list | Pass |
| Failed save keeps the entered values; failed toggle or delete keeps the task | Pass |
| Backend field error is shown beside the field | Pass |
| Keyboard: Enter submits, Tab stays out of the page behind, Escape closes, focus returns | Pass |
| 360 px wide: no horizontal overflow, even with very long text | Pass |
| 768 px and 1280 px wide: layout correct | Pass |
| `npm run lint` | Exit code 0 |
| `npm run build` | Exit code 0 |

**How failures were tested:** the load error used a copy of the frontend pointed at an address with no server. The loading and empty states, and the failed save, toggle and delete, used simulated responses in the browser. The real database was not changed by them.

**Problem during testing:** the first run created a duplicate temporary task. The cause was fixed, both temporary tasks were deleted, and the full run was repeated with 32 of 32 checks passing. The five sample tasks remain.

## Frontend redesign (2026-12-23)

Run by Claude Code in a browser against the Express API and the real Supabase database.

| Test | Result |
| --- | --- |
| Phase 5 feature checks repeated on the new design, plus new checks for the headline, timeline and columns: 27 checks | 26 passed at first |
| Keyboard focus follows a card to the other column | Failed at first; passed after the fix (simulated API response) |
| Headline changes for pending, overdue and due-today tasks | Pass |
| Timeline shows days left and overdue tasks, and opens the edit form | Pass |
| Loading, load error and empty list in the new design | Pass |
| 360, 768 and 1280 px wide; no horizontal overflow at 360 px with very long text | Pass |
| Priority colours checked for colour-blind users | Pass; amber and aqua have low contrast on white, so they always have a text label |
| `npm run lint` and `npm run build` | Exit code 0 |

After the focus fix, the focus check, lint and build were repeated, but not all 27 checks. The temporary task was deleted.

## Phase 6: end-to-end integration testing (2026-12-23)

### Tests executed by Claude Code

"Dev" is the development site on port 5173. "Production build" is the output of `vite build`, served on port 5174, with a second backend started by `npm start` on port 5001. Both used the real Supabase database. "SQL" means the record was also read directly in Supabase.

| Requirement | Evidence | Result |
| --- | --- | --- |
| Initial load retrieves database records | Dev: the page listed the same 6 tasks as the API | Pass |
| Create a task, and it appears in Supabase | Dev and SQL: every field was correct; 7 records | Pass |
| Task persists after a refresh | Dev | Pass |
| Edit a task, and the database changes | Dev and SQL: title, description, priority and date changed; `updated_at` moved forward | Pass |
| Pending to Done | Dev and SQL | Pass |
| Done to Pending | Dev and SQL | Pass |
| Summary counts (total/pending/done) | 6/4/2, then 7/5/2 after create, 7/4/3 when done, 7/5/2 when pending again | Pass |
| Search for an existing and a nonexistent task | Production build | Pass |
| Filter Pending and Done | Production build: 5 and 2 tasks | Pass |
| Combine search and filters | Production build | Pass |
| Cancel a deletion | Production build: task kept, no request sent | Pass |
| Confirm a deletion, then refresh | Production build and SQL: no test records left | Pass |
| Empty and whitespace-only title, empty description, missing date | Production build | Pass |
| Invalid priority and status | Production build: options were changed in the page to simulate tampering | Pass |
| Invalid forms send no request | Production build: 0 requests | Pass |
| Backend validation error is shown in the form | Production build: valid form data was changed after leaving the form; the real backend returned 400 | Pass |
| Three quick clicks on submit | Production build: one POST and one task | Pass |
| Error state and Retry | Production build: the test backend was really stopped, then restarted | Pass |
| Loading state | Production build: "Loading…" during a real request | Pass |
| Empty state | Checked earlier the same day in the redesign with a simulated empty list; not repeated | Pass |
| Responsive layout | No horizontal overflow at 360 and 768 px; the form fits at 360 px; 1280 px viewed | Pass |

### Technical checks

| Check | Result |
| --- | --- |
| Console on a clean load of the production build | No messages |
| Supabase key in Git history, or `.env` ever committed | None found |
| Supabase in the frontend source or production bundle | None found |
| `localhost` in the frontend source | None. The API address comes only from `VITE_API_URL`; a build without the variable contains no localhost address |
| `localhost` in the backend source | Only the default CORS origin in `env.js`, so `FRONTEND_URL` must be set on Render |
| Dates in 8 time zones from UTC-11 to UTC+14, 801 dates each | No date moved to another day |
| Backend `npm test` | 10 of 10 passed |
| Backend start command `npm start` with other environment values | Pass |
| `npm run lint` and `npm run build` | Exit code 0 |

The first time zone run was invalid because Git Bash did not pass the time zone names to Node.js. It was repeated correctly, and only the second run is reported.

### Defects found and fixed

| Defect | Fix | Retest |
| --- | --- | --- |
| A task already deleted in another tab could not be removed: the dialog showed "Task not found" and the card stayed | A 404 response to a delete request now removes the card | Pass. Other delete errors still keep the task |
| The date field cut off the year next to the calendar icon | The date column is wider | Pass |

After the delete fix, the delete, error, loading, retry and layout checks were run on the new build. The other tests were not repeated.

### Manual tests for the student (not yet done)

- [ ] Create, edit, toggle and delete a task personally in Chrome
- [ ] Find a new task in the Supabase Table Editor
- [ ] Capture the loading state with network throttling
- [ ] Capture the error state with request blocking
- [ ] Open the live site on a real phone (after deployment)
