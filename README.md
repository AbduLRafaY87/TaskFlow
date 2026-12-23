# TaskFlow: Student Task Tracker

TaskFlow is a full-stack web application for students to create, organise and complete their tasks. It is a Web Technologies Lab final term project (Al Ghazali University, Fall 2026).

> **Status:** Project setup and the cloud database are complete. The task API and task interface are not implemented yet.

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

## Folder structure

```text
backend/
  src/
    config/        Environment configuration
    controllers/   Request handling
    middleware/    404 and error handling
    routes/        URL definitions
    scripts/       Database connection check
    app.js         Express setup
    server.js      Starts the server
frontend/
  src/
    components/    Reusable React components
    services/      Calls to the REST API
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

## Environment variables

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `PORT` | API port |
| `backend/.env` | `SUPABASE_URL` | Supabase project URL |
| `backend/.env` | `SUPABASE_SERVICE_ROLE_KEY` | Secret database key, used only by the backend |
| `backend/.env` | `FRONTEND_URL` | Origin allowed by CORS |
| `frontend/.env` | `VITE_API_URL` | Backend address (public) |

Never commit `.env` files. Only the `.env.example` templates are tracked.

## Scripts

| Folder | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API and restart it on changes |
| `backend` | `npm start` | Start the API |
| `backend` | `npm run db:check` | Test the Supabase connection |
| `frontend` | `npm run dev` | Start the development server |
| `frontend` | `npm run build` | Create the production build |
| `frontend` | `npm run preview` | Serve the production build locally |
| `frontend` | `npm run lint` | Check code quality |
