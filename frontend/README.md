# Satyam — AI / ML Portfolio Frontend

A dark, responsive React + Vite portfolio with a streaming AI chat widget connected to the FastAPI backend.

## Requirements
- Node.js 18+
- The FastAPI backend running locally

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, if copying the environment file:

```powershell
Copy-Item .env.example .env
```

Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Backend connection

By default, the frontend calls:

- `GET http://127.0.0.1:8000/profile`
- `POST http://127.0.0.1:8000/chat`

To use a different backend URL, edit `.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Restart Vite after changing `.env`.

## Important
- Keep the Groq API key only in the backend `.env`. Never put it in this frontend project.
- The backend CORS configuration should allow `http://localhost:5173`.
- The frontend sends chat requests as JSON and reads the plain-text streaming response.
- The profile page uses the backend `/profile` response where possible, with a local fallback for the known portfolio details.
