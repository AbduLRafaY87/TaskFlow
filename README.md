# TaskFlow: Student Task Tracker

TaskFlow is a full-stack web application for students to create, organise and complete their tasks. It is a Web Technologies Lab final term project (Al Ghazali University, Fall 2026).

> **Status:** The database, REST API and task interface work locally. Deployment is not done yet.

## Architecture

```text
React frontend (Vercel)  --HTTP/JSON-->  Express REST API (Render)  -->  Supabase PostgreSQL
```

The frontend and backend are separate applications. The browser only talks to the Express API, and only Express holds the Supabase credentials.

| Part | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, Tailwind CSS, Lucide React |
| Backend | Node.js, Express, cors, dotenv, Supabase JavaScript client |
| Database | Supabase PostgreSQL |

## Features

- Add, edit and delete tasks, with confirmation before deletion
- Mark a task as done or pending with one click
- See total, pending and completed counts, and the percentage finished
- See upcoming deadlines on a two-week timeline
- Search by title and filter by status and priority
- Clear validation, loading, error and empty states
- Responsive layout for mobile and desktop

## Folder structure

```text
backend/
  src/
    config/        Environment configuration
    controllers/   Request handling and database queries
    middleware/    404 and error handling
    routes/        URL definitions
    scripts/       Database connection check
    utils/         Converts between database and API fields
    validators/    Request validation
  tests/           Automated API tests
    app.js         Express setup
    server.js      Starts the server
frontend/
  src/
    components/    Reusable React components
    services/      Calls to the REST API
    utils/         Form validation, dates and shared options
    App.jsx        Main page and task state
database/          SQL files
docs/              Project documentation
```

## Local setup

Requires Node.js 22.12 or newer.

### Backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Follow [database/README.md](database/README.md) to create the table and fill in the Supabase values, then run `npm run db:check`.

Check it at <http://localhost:5000/api/health>.

### Frontend

In a second terminal, starting from the project folder:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open <http://localhost:5173>.

## API

The API provides create, read, update and delete operations at `/api/tasks`. See [docs/API.md](docs/API.md) for every endpoint, rule and example, and for how to run the Postman collection.

## Environment variables

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `PORT` | API port |
| `backend/.env` | `SUPABASE_URL` | Supabase project URL |
| `backend/.env` | `SUPABASE_SERVICE_ROLE_KEY` | Secret database key, used only by the backend |
| `backend/.env` | `FRONTEND_URL` | Origins allowed by CORS, separated by commas |
| `frontend/.env` | `VITE_API_URL` | Backend address (public) |

Never commit `.env` files. Only the `.env.example` templates are tracked.

## Scripts

| Folder | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API and restart it on changes |
| `backend` | `npm start` | Start the API |
| `backend` | `npm run db:check` | Test the Supabase connection |
| `backend` | `npm test` | Run the automated API tests |
| `frontend` | `npm run dev` | Start the development server |
| `frontend` | `npm run build` | Create the production build |
| `frontend` | `npm run preview` | Serve the production build locally |
| `frontend` | `npm run lint` | Check code quality |
