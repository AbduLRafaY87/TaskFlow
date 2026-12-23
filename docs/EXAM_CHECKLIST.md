# TaskFlow Examination Checklist

Tick an item only after it has been verified. Record the evidence (test entry, commit hash, screenshot or live URL) beside it.

**Current status:** Phases 1 (initialization) and 2 (database) complete. Task API not started.

## A. Backend and database

### Server setup, CORS, environment variables and clean structure
- [x] Express application is separate from the frontend (`backend/`, `frontend/`)
- [x] Clean folder structure (see README)
- [x] CORS allows the configured frontend origin (TEST_RESULTS, Phase 1)
- [x] Configuration is read from environment variables (`backend/src/config/env.js`)
- [x] `.env.example` contains placeholders only
- [x] `GET /api/health` works (TEST_RESULTS, Phase 1)

### CRUD endpoints working and tested
- [ ] `GET /api/tasks`
- [ ] `GET /api/tasks/:id`
- [ ] `POST /api/tasks`
- [ ] `PUT /api/tasks/:id`
- [ ] `PATCH /api/tasks/:id`
- [ ] `DELETE /api/tasks/:id`
- [ ] Every endpoint tested in Postman

### Status codes, validation and error handling
- [ ] 200 for retrieval, update and deletion
- [ ] 201 for creation
- [ ] 400 for invalid request data
- [ ] 404 for a missing resource
- [ ] 500 for an unexpected server or database error
- [ ] Server validates title, description, priority, dueDate and status
- [ ] Impossible calendar dates (such as 2026-02-30) are rejected
- [ ] try/catch blocks and centralized error handler
- [ ] Every response is JSON with a consistent structure

### Cloud database connection and persistence
- [x] Supabase `tasks` table matches the data model (TEST_RESULTS, Phase 2)
- [x] Only Express connects to Supabase (`backend/src/config/supabase.js`)
- [ ] `dueDate` mapping between API and database verified
- [ ] Records persist after a server restart

## B. Frontend

### List, add, edit and delete through the REST API
- [ ] Fetch and list all tasks
- [ ] Create a task
- [ ] Edit a task with a pre-filled form
- [ ] Delete a task after confirmation
- [ ] No Supabase SDK or privileged credentials in the frontend

### Search/filter and special features
- [ ] Search by title
- [ ] Filter by status
- [ ] One-click Pending/Done toggle
- [ ] Pending task count

### Components, validation, states and responsive design
- [ ] At least three reusable components
- [ ] Form validation before requests are sent
- [ ] Loading messages
- [ ] Friendly API error messages
- [ ] Retry for a failed initial fetch
- [ ] Empty states
- [ ] Responsive on mobile, tablet and desktop

### Optional, after all mandatory items
- [ ] Summary cards
- [ ] Priority filter
- [ ] Completion percentage

## C. Deployment
- [ ] Backend deployed on Render. URL: _pending_
- [ ] Frontend deployed on Vercel. URL: _pending_
- [ ] Production environment variables configured on both hosts
- [ ] Production CORS verified
- [ ] Create, read, update and delete verified on the live application
- [ ] Live data confirmed in Supabase and after a page refresh

## D. Git and documentation

### Git and GitHub
- [x] Repository initialized
- [x] `.gitignore` excludes `node_modules`, `venv`, `.env` files and build artifacts
- [ ] At least five meaningful commits (target: seven or more)
- [x] Commit: initialization
- [x] Commit: database
- [ ] Commit: backend
- [ ] Commit: frontend
- [ ] Commit: integration
- [ ] Commit: testing
- [ ] Commit: documentation
- [ ] README complete
- [ ] No secrets in the repository or its history
- [ ] Pushed to GitHub. URL: _pending_

### Documentation files
- [ ] `docs/API.md`
- [ ] `docs/TEST_RESULTS.md`
- [ ] `docs/SCREENSHOT_CHECKLIST.md`
- [ ] `docs/AI_USAGE.md`
- [ ] `docs/DEPLOYMENT.md`
- [ ] `docs/DOCUMENTATION.md`

### Final Word and PDF document
- [ ] Every section required by the examination paper is present
- [ ] Genuine screenshots
- [ ] Explanations
- [ ] API documentation
- [ ] Live links and GitHub link
- [ ] Honest AI usage statement
- [ ] Exported to PDF and checked

## E. Demonstration readiness (student)
- [ ] I can explain the request flow from React to Express to Supabase
- [ ] I can explain each endpoint and its status codes
- [ ] I can explain validation and error handling
- [ ] I can run the project locally
- [ ] I have personally tested the live application

## F. Information needed from the student
- [ ] Examination paper, or its exact list of required documentation sections
- [ ] Submission deadline and required file naming
- [ ] Name, roll number and section for the cover page
- [ ] Access to Supabase, GitHub, Render and Vercel accounts (never paste secrets into chat)
