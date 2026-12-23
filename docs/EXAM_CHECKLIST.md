# TaskFlow Examination Checklist

Tick an item only after it has been verified. Record the evidence (test entry, commit hash, screenshot or live URL) beside it.

**Current status:** Phases 1 (initialization), 2 (database), 3 (REST API), 4 (API testing), 5 (frontend) and 6 (integration testing) complete. Evidence for the API is in TEST_RESULTS, Phases 3 and 4. Evidence for the frontend is in Phases 5 and 6. Not deployed yet.

## A. Backend and database

### Server setup, CORS, environment variables and clean structure
- [x] Express application is separate from the frontend (`backend/`, `frontend/`)
- [x] Clean folder structure (see README)
- [x] CORS allows the configured frontend origin (TEST_RESULTS, Phase 1)
- [x] Configuration is read from environment variables (`backend/src/config/env.js`)
- [x] `.env.example` contains placeholders only
- [x] `GET /api/health` works (TEST_RESULTS, Phase 1)

### CRUD endpoints working and tested
- [x] `GET /api/tasks`
- [x] `GET /api/tasks/:id`
- [x] `POST /api/tasks`
- [x] `PUT /api/tasks/:id`
- [x] `PATCH /api/tasks/:id`
- [x] `DELETE /api/tasks/:id`
- [x] Every endpoint tested in Postman (screenshots 03 and 10 to 17)

### Status codes, validation and error handling
- [x] 200 for retrieval, update and deletion
- [x] 201 for creation
- [x] 400 for invalid request data
- [x] 404 for a missing resource
- [x] 500 for an unexpected server or database error
- [x] Server validates title, description, priority, dueDate and status
- [x] Impossible calendar dates (such as 2026-02-30) are rejected
- [x] try/catch blocks and centralized error handler
- [x] Every response is JSON with a consistent structure

### Cloud database connection and persistence
- [x] Supabase `tasks` table matches the data model (TEST_RESULTS, Phase 2)
- [x] Only Express connects to Supabase (`backend/src/config/supabase.js`)
- [x] `dueDate` mapping between API and database verified
- [x] Records persist after a server restart

## B. Frontend

### List, add, edit and delete through the REST API
- [x] Fetch and list all tasks
- [x] Create a task
- [x] Edit a task with a pre-filled form
- [x] Delete a task after confirmation
- [x] No Supabase SDK or privileged credentials in the frontend

### Search/filter and special features
- [x] Search by title
- [x] Filter by status
- [x] One-click Pending/Done toggle
- [x] Pending task count

### Components, validation, states and responsive design
- [x] At least three reusable components
- [x] Form validation before requests are sent
- [x] Loading messages
- [x] Friendly API error messages
- [x] Retry for a failed initial fetch
- [x] Empty states
- [x] Responsive on mobile, tablet and desktop (checked at 360, 768 and 1280 px)

### Optional, after all mandatory items
- [x] Summary cards
- [x] Priority filter
- [x] Completion percentage

### Integration (TEST_RESULTS, Phase 6)
- [x] Create, edit, toggle and delete confirmed directly in Supabase
- [x] Changes persist after a browser refresh
- [x] Invalid forms send no request, and backend validation errors are displayed
- [x] Repeated clicks do not create duplicates
- [x] Dates do not change between time zones
- [x] Production build works locally with the backend start command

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
- [x] At least five meaningful commits (target: seven or more)
- [x] Commit: initialization
- [x] Commit: database
- [x] Commit: backend
- [x] Commit: frontend
- [x] Commit: integration
- [x] Commit: testing
- [ ] Commit: documentation
- [ ] README complete
- [x] No secrets in the repository or its history (TEST_RESULTS, Phase 6; check again before submission)
- [x] Pushed to GitHub. URL: <https://github.com/AbduLRafaY87/TaskFlow>

### Documentation files
- [x] `docs/API.md`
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
