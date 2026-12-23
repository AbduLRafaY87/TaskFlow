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

The 500 response has not been tested yet.
