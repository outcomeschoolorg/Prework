# OS Frontend (React + Redux + Tailwind)

Frontend scaffold for the `OS-Backend-` Node API in this repo.

## Features

- Public pages:
  - Account-gated 200-question assessment flow parsed from provided PDF text export (`public/assessment_extracted_lines.txt`)
  - Strict 4-hour countdown with auto-submit when timer ends
  - Back navigation icon (`← Back`) for revisiting previous questions
  - Instant final result screen with student full name, 5 core trait scores, pass status, and time taken
  - Screenshot advisory note for admission application and personal record
  - Career quiz form (`/CareerQuiz`)
  - Volunteer form (`/volunteers`)
  - Contact form (`/contact`)
  - Blogs/events listing (`/getBlog`, `/getEvent`)
  - Mindset companion page
- Auth:
  - Register (`/userRegister`)
  - Login (`/login`) with token persistence
- Admin dashboard (protected):
  - User lists + delete (student/instructor/management)
  - Student assessment summary visibility from saved profile fields
  - Blog/event create, edit, delete
  - Volunteer/career quiz/contact listing + delete

## Setup

1. Install dependencies:

```bash
cd OS-Frontend
npm install
```

2. Configure environment:

```bash
cp .env.example .env
```

3. Start app:

```bash
npm run dev
```

## Environment

- Local development uses `.env` (copy `.env.example` to `.env`); its default backend URL is `http://localhost:5001`.
- Production builds use `.env.production`, configured for `https://os-backend-pjbn.onrender.com`.
- Set `VITE_API_BASE_URL` in the frontend hosting provider's build environment if you manage production variables there.

## Backend integration notes

- Authorization header sends raw token from `/login` as required by backend middleware.
- Some backend routes are inconsistent and may fail until fixed server-side:
  - `DELETE /deleteVolunteer/:_id` route uses `_id`, controller expects `id`
  - `GET /deleteInstructor/:_id` is used for deletion
  - `DELETE /getInstructorDetails/:id` is defined for fetching details
