# Incident Management System

A full‑stack Incident Management application with a Node.js/Express + MongoDB backend and a React (CRA) + Tailwind frontend.

- भाषा: Hindi + English (bilingual)
- Monorepo layout: `backend` (API) and `frontend` (Web UI)

## Folder Structure / फ़ोल्डर संरचना

```
D:\incident-managment
├─ backend
│  ├─ server.js
│  ├─ routes\...
│  ├─ models\...
│  ├─ middleware\...
│  ├─ package.json
│  └─ config.env (local env file; do not commit secrets)
├─ frontend
│  ├─ src\...
│  ├─ public\...
│  ├─ package.json
│  └─ config.env (local env file for React)
└─ README.md
```

## Prerequisites / पूर्व आवश्यकताएँ
- Node.js 18+ and npm
- MongoDB database (Atlas या self‑hosted)

## Setup & Run (Development) / सेटअप और चलाएँ (डेवलपमेंट)

1) Install dependencies / डिपेंडेंसी इंस्टॉल करें

```bash
# from project root
cd backend && npm install
cd ../frontend && npm install
```

2) Configure environment / एनवायरनमेंट सेट करें

- Create `backend/config.env` with values (example below) and NEVER commit real secrets.
- Create `frontend/config.env` to point the UI to the API base URL.

Example `backend/config.env` (sample only — replace with your own, keep private):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
NODE_ENV=development
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_app_password
```

Example `frontend/config.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

3) Start services / सर्विसेज़ स्टार्ट करें

In two terminals:
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm start
```
- Backend default: `http://localhost:5000`
- API base: `http://localhost:5000/api`
- Frontend default (CRA): `http://localhost:3000`

## Available Scripts / उपलब्ध स्क्रिप्ट्स

Backend (`backend/package.json`):
- `npm run dev` — start with nodemon (development)
- `npm start` — start with node (production‑like)

Frontend (`frontend/package.json`):
- `npm start` — run CRA dev server
- `npm run build` — production build
- `npm test` — run tests

## Environment Variables / एनवायरनमेंट वेरिएबल्स

Backend uses:
- `PORT` — server port
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — JWT signing secret
- `NODE_ENV` — environment name
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` — SMTP settings for emails

Frontend uses:
- `REACT_APP_API_URL` — base API URL used by the React app

Security note / सुरक्षा नोट:
- Do NOT commit real secrets to git. Use `.env`/`config.env` locally and add them to `.gitignore`.
- For production (e.g., GitHub Actions/Render/Vercel), set environment variables via platform settings.

## Production Build Tips / प्रोडक्शन टिप्स
- Build frontend: `cd frontend && npm run build` and serve the static files via any host.
- Run backend with `npm start` and set all required env vars.
- Configure `REACT_APP_API_URL` to point to your deployed backend API.

## Tech Stack / टेक स्टैक
- Backend: Node.js, Express, Mongoose, JSON Web Tokens, Nodemailer
- Frontend: React (CRA), React Router, Axios, Tailwind CSS

## License
ISC © Mohd Rihan
