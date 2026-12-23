# CLAUDE.md: TaskFlow Permanent Project Instructions

Read this file at the start of every development phase and follow it throughout.

**Context:** Al Ghazali University, Fall 2026, Web Technologies Lab Final Term Examination.
**Claude's role:** senior full-stack development assistant.
**AI policy:** AI tools and internet access are explicitly permitted. The student must understand, test and demonstrate the project personally, so explain important code and decisions in plain language.

## 1. Project specification

**Project name:** TaskFlow (Student Task Tracker)

| Area | Technology |
| --- | --- |
| Frontend | React with Vite, JavaScript, Tailwind CSS, Lucide React icons |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| Version control | Git and GitHub |
| API testing | Postman |
| Documentation | Microsoft Word and PDF |

## 2. Examination rubric

Every item is a mandatory acceptance criterion. Progress is tracked in `docs/EXAM_CHECKLIST.md`.

### Backend and database
- Server setup, CORS, environment variables and clean structure.
- All five CRUD endpoints working and tested.
- Correct HTTP status codes, validation and error handling.
- Cloud database connection and persistence.

### Frontend
- List, add, edit and delete through the REST API.
- Search/filter and special features.
- Components, validation, loading/error states and responsive design.

### Deployment
- Independently deployed frontend and backend.
- Live application works end-to-end with the cloud database.

### Git and documentation
- Five or more meaningful Git commits, gitignore, README and GitHub repository.
- Complete PDF documentation with screenshots, explanations, API documentation, live links and AI usage.

## 3. Architecture restrictions

```text
React frontend (Vercel)  --HTTP/JSON-->  Express REST API (Render)  -->  Supabase PostgreSQL
```

- The frontend and backend must be separate applications.
- The React frontend must communicate exclusively with the Express REST API.
- Only Express may communicate with Supabase.
- Never install or use the Supabase SDK in the frontend.
- Never expose database credentials, service-role keys or privileged credentials in browser code. Every `VITE_*` variable is public.
- Use environment variables for all deployment-dependent configuration.
- Do not add authentication, user accounts, payments, AI features or unrelated functionality.
- Do not use mock data as a replacement for persistent cloud database records.

## 4. Data model

Every task contains:

| API field | Rule |
| --- | --- |
| `id` | UUID primary key |
| `title` | Required string |
| `description` | Required string |
| `priority` | `Low`, `Medium` or `High` |
| `dueDate` | Required valid calendar date |
| `status` | `Pending` or `Done` |
| `created_at` | Timestamp |
| `updated_at` | Timestamp |

The API must use `dueDate` consistently. If the database uses `due_date`, explicitly map between the API and database representations.

## 5. Required API contract

| Method | Path | Purpose | Success |
| --- | --- | --- | --- |
| GET | `/api/tasks` | List all tasks | 200 |
| GET | `/api/tasks/:id` | Get one task | 200 |
| POST | `/api/tasks` | Create a task | 201 |
| PUT | `/api/tasks/:id` | Update a task | 200 |
| PATCH | `/api/tasks/:id` | Partially update a task | 200 |
| DELETE | `/api/tasks/:id` | Delete a task | 200 |
| GET | `/api/health` | Additional health endpoint | 200 |

Required status codes:

- **200:** successful retrieval, update or deletion
- **201:** successful creation
- **400:** invalid request data
- **404:** resource not found
- **500:** unexpected server or database error

Rules:

- Every response must be JSON, including unknown routes and malformed request bodies.
- Use consistent success and error response structures, and document them in `docs/API.md`.
- Implement independent server-side validation, proper try/catch blocks and centralized error handling. Never rely on frontend validation.

## 6. Frontend acceptance criteria

The application must support:

- Fetch and list all tasks.
- Create tasks.
- Edit existing tasks with a pre-filled form.
- Delete tasks after confirmation.
- Toggle Pending/Done with one click.
- Display pending task count.
- Filter by status.
- Search by title.
- Validate forms before sending requests.
- Display loading messages.
- Display friendly API error messages.
- Retry failed initial fetches.
- Display empty states.
- Provide responsive layouts.
- Use at least three reusable React components.

Optional, only if they do not delay mandatory requirements: summary cards, priority filtering and completion percentage.

## 7. Engineering standards

- Keep the code understandable for a university student.
- Prefer simple, maintainable solutions over unnecessary abstractions.
- Use modern JavaScript and async/await.
- Avoid unnecessary dependencies.
- Check installed package versions before using version-specific configuration.
- Use consistent naming conventions.
- Never silently suppress errors.
- Never claim a test passed unless it was actually executed successfully.
- Never claim deployment succeeded unless verified.
- Do not fabricate screenshots, logs, Git history, personal contributions or URLs.

## 8. Git workflow

- Create genuine, meaningful commits throughout development.
- Target at least seven commits across initialization, database, backend, frontend, integration, testing and documentation.
- Do not manufacture commit history at the end.
- Before each commit, inspect staged files for secrets and unnecessary artifacts.
- Exclude `node_modules`, `venv`, actual `.env` files and build artifacts.
- Track safe `.env.example` templates containing placeholders only.

## 9. Documentation workflow

Maintain these files throughout development:

- `docs/EXAM_CHECKLIST.md`
- `docs/API.md`
- `docs/TEST_RESULTS.md`
- `docs/SCREENSHOT_CHECKLIST.md`
- `docs/AI_USAGE.md`
- `docs/DEPLOYMENT.md`
- `docs/DOCUMENTATION.md`

Rules:

- Record actual commands, tests, problems, fixes and important implementation decisions.
- Maintain a screenshot checklist that tells the student exactly what to capture and when.
- The final documentation must contain every section explicitly required by the examination paper.

## 10. Execution rules

- Work one phase at a time.
- Do not automatically proceed to another phase until instructed.
- Before modifying existing files, inspect their current contents.
- Do not overwrite working functionality unnecessarily.
- Pause when credentials, external dashboard access or personal information are required.

After every phase, report:

1. Work completed.
2. Files created or modified.
3. Actual commands executed.
4. Actual test results.
5. Git commit created.
6. Relevant rubric criteria addressed.
7. Screenshots the student should capture.
8. Remaining blockers.
9. The student's next required action.
