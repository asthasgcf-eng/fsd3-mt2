# Campus Event Registration System

A full-stack application for managing campus events and registering students. The frontend is a React/Vite single-page app; the backend is a REST API built with Express, Mongoose, and MongoDB.

## Features

- Dashboard with event and registration totals.
- Create, search, list, and delete events.
- Register a student for an event and show the event on each registration.
- Server-side validation for required fields, valid event references, duplicate registrations, and event capacity.
- Responsive interface with loading and error states.

## Project structure

```text
frontend/                 React + Vite application
  src/components/         Navbar and reusable forms/lists
  src/pages/              Dashboard, Events, and Registrations
  src/services/           Fetch API clients
backend/                  Express + Mongoose API
  config/                 MongoDB connection
  controllers/            Request handlers
  middleware/             Central error handler
  models/                 Event and Registration schemas
  routes/                 REST endpoints
```

## Requirements

- Node.js 20.19 or newer and npm
- MongoDB (local or MongoDB Atlas)

## Run locally

1. Create a MongoDB database named `CampusEventDB`. A local MongoDB server can use the URI below; Atlas users should use their connection string.
2. In `backend/`, copy `.env.example` to `.env` and set `MONGODB_URI` and, if needed, `PORT`.
3. In `frontend/`, copy `.env.example` to `.env` and set `VITE_API_URL` to the backend URL (default `http://localhost:5000/api`).
4. Open two terminals:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

5. Open the Vite URL printed in the frontend terminal (normally `http://localhost:5173`).

The backend health check is `GET http://localhost:5000/api/health`.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/events` | List events; optional `?search=title` |
| `POST` | `/api/events` | Create an event |
| `DELETE` | `/api/events/:id` | Delete an event (returns `409` if students are registered) |
| `GET` | `/api/registrations` | List registrations with populated event details |
| `POST` | `/api/registrations` | Register a student for an event |

Event fields: `title`, `description`, `category` (`Workshop`, `Seminar`, `Hackathon`, `Competition`), `venue`, `eventDate`, and `maxParticipants`.

Registration fields: `studentName`, `rollNumber`, `email`, `department`, and `eventId`. A roll number can register only once for a given event. Event capacity is enforced by the API.

## Deployment on Render

Deploy the backend and frontend as separate Render services from this repository:

1. **Backend Web Service**: set the root directory to `backend`, build command to `npm install`, and start command to `npm start`. Add `MONGODB_URI` (a MongoDB Atlas URI for a hosted deployment), `NODE_ENV=production`, and `FRONTEND_URL` (the deployed frontend origin) as environment variables.
2. **Frontend Static Site**: set root directory to `frontend`, build command to `npm install && npm run build`, and publish directory to `dist`. Add `VITE_API_URL` with the deployed backend URL followed by `/api` (for example `https://your-api.onrender.com/api`) before building.
3. In the backend `FRONTEND_URL`, use the exact deployed frontend origin. Redeploy the frontend after changing its `VITE_API_URL`.

Do not commit `.env` files, MongoDB credentials, or `node_modules`. Use the included `.env.example` files as templates.

## Before submission

Replace the placeholder name and roll number in the footer in `frontend/src/App.jsx`, then verify both services run and push the `frontend/`, `backend/`, and this README to the `fsd3-mt2` GitHub repository.
