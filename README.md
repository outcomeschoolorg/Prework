# Outcome School Prework Assessment Platform

Full-stack assessment platform for `www.prework.outcomeschool.org`.

## Stack

- Frontend: React, Redux Toolkit, Tailwind CSS, React Router, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), JWT auth

## Core Features Implemented

- Student account registration and login (assessment is protected behind auth)
- Timed assessment window: strict 4-hour limit
- Back navigation (`← Back`) to review previous question pages
- Instant final result after submit with:
  - Student full name
  - Total score and pass/fail
  - Scores across 5 core areas
  - Completion duration in hours/minutes
  - Screenshot instruction for admission record
- Persistent storage of users, attempts, answers, and results in MongoDB
- Admin/superuser-only endpoints and dashboard view for assessment records
- Question seeding script loads the extracted 200-question dataset mapped to 5 core areas

## Project Structure

- `preworkBackend`: Express API + MongoDB models + scoring logic
- `preworkFrontend`: React app with Redux state management

## Backend Setup

1. `cd preworkBackend`
2. `cp .env.example .env`
3. Update `.env` values.
4. Install dependencies: `npm install`
5. Seed 200 questions from the provided PDF dataset: `npm run seed`
6. (Optional) Create superuser:
   - `npm run create-admin -- "Admin Name" admin@outcomeschool.org StrongPassword123`
7. Run API: `npm run dev`

API runs at `http://localhost:5000` by default.

## Frontend Setup

1. `cd preworkFrontend`
2. `cp .env.example .env`
3. Install dependencies: `npm install`
4. Run app: `npm run dev`

Frontend runs at `http://localhost:5173` by default.

## Important Backend Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/assessment/start`
- `GET /api/assessment/attempt/:attemptId/page?page=1`
- `PUT /api/assessment/attempt/:attemptId/answer`
- `POST /api/assessment/attempt/:attemptId/submit`
- `GET /api/assessment/result/:attemptId`
- `GET /api/admin/dashboard` (admin/superuser)
- `GET /api/admin/results` (admin/superuser)

## Deployment Notes for `www.prework.outcomeschool.org`

- Build frontend and host behind the subdomain (Vercel, Netlify, Nginx, etc.).
- Deploy backend on a server with MongoDB access.
- Set frontend `VITE_API_URL` to your production API base URL.
- Set backend `CLIENT_URL` to `https://www.prework.outcomeschool.org`.
- Use HTTPS and secure JWT secret in production.

## Question Dataset

- Extracted questions file: `preworkBackend/src/seed/questions.json`
- Seed loader: `preworkBackend/src/seed/seedQuestions.js`
- Dataset includes exactly 200 questions (40 per core area).
- Option scores per question are mapped from the PDF's embedded answer-key table (`A/B/C/D` weighted values).

## Next Iteration Ready

The structure is prepared for additional acceptance criteria:

- stricter anti-cheating rules
- multi-question pagination
- per-section pass thresholds
- admin CSV export and filtering
- email notifications
