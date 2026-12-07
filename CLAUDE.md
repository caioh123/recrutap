# CLAUDE.md

This file guides Claude Code (claude.ai/code) when it works in this repository.

## Overview

Recrutap is a recruiting/ATS app for tech recruiters. Users manage companies, jobs, and candidates, link candidates to jobs, schedule interviews, and invite new users. It is a monorepo with two independent npm projects and no root `package.json`:

- `backend/`: Express 4 + TypeScript REST API, Prisma 6 on PostgreSQL, JWT auth, Zod validation.
- `frontend/recrutap/`: React 18 + Vite + TypeScript SPA, styled-components, Formik + Yup, axios, react-router-dom v7.

UI text and many error messages are in Portuguese (pt-BR). Code identifiers are in English.

## Commands

Run all commands from inside the relevant project directory.

### Backend (`backend/`)
```bash
npm run dev          # ts-node src/app.ts (no hot reload; nodemon is installed but not wired up)
npm run build        # tsc -> dist/
npm start            # node dist/app.js
npm test             # jest (ts-jest); matches only **/__tests__/**/*.test.ts
npx jest src/routes/companies/__tests__/company.service.test.ts   # single test file
npx prisma generate  # regenerate the client after editing prisma/schema.prisma
npx prisma db push   # sync the schema to the DB (there is no migrations folder)
docker compose up    # app on :3000 + postgres:17 on :5432 (db tech_recruiter_db, admin/admin123)
```
Environment: `DATABASE_URL`, `JWT_SECRET` (falls back to `"supersecret"`), and `PORT` (default 3000), loaded with dotenv. Docker reads `.env.production`.

### Frontend (`frontend/recrutap/`)
```bash
npm run dev      # Vite dev server
npm run build    # tsc -b && vite build
npm run lint     # eslint
npm test         # jest + jsdom + @testing-library/react
npx jest src/pages/CandidateForm/candidateForm.test.tsx   # single test file
```
The API base URL is hardcoded to `http://localhost:3000` in `src/services/api.ts`.

## Backend architecture

There are three layers per resource: **route → controller → service**, plus plain TS types in `models/`.

- `src/app.ts`: Express setup (cors, body-parser JSON), mounts `src/routes/index.ts` at `/`.
- `src/routes/index.ts`: resource prefixes: `/jobs`, `/candidates`, `/relate` (job↔candidate links), `/companies`, `/interviews`, `/auth`, `/invites`, `/users`, `/dashboard`.
- `src/routes/<resource>/<resource>.ts`: each route wraps the role guard inline:
  `(req, res, next) => authMiddleware(["admin","recruiter"])(req as any, res, next)`. Most endpoints allow both roles. Some company routes are `["admin"]` only. `/auth/signin`, `/auth/signup`, and `/invites/validate/:token` / `/invites/accept` are the public-facing flow.
- `src/middlewares/authorization.ts`: `authMiddleware(roles)` reads `Authorization: Bearer <jwt>`, verifies it with `JWT_SECRET`, checks `role`, and sets `req.user` (`{id, email, role, name}`). The global type augmentation is in `src/@types/express/index.d.ts`.
- `src/controllers/*Controller.ts`: classes whose methods return `Promise<any>`. Zod schemas are defined at the top of each controller and `.parse(req.body)` runs inside try/catch. Errors are logged and returned as `res.status(500).json({ error })`. A list endpoint returns 204 when it is empty.
- `src/services/*Service.ts`: classes that do Prisma queries. Most create their own `new PrismaClient()`. `CompanyService` accepts an optional injected client for testing (see `src/routes/companies/__tests__/company.service.test.ts`, which mocks Prisma). Follow that pattern when you add tests. A few controllers (e.g. `dashboardController`) query Prisma directly.
- List endpoints such as `GET /jobs` and `GET /candidates` accept query-string filters (city, seniority, salary, companyId, education, status, language, …). These are parsed in the service into a Prisma `where` object.

### Data model (`backend/prisma/schema.prisma`)
`User` (role: `"admin" | "recruiter"`) creates `Job`s, `Candidate`s, and `Invites`. `Company` 1→N `Job`. `JobCandidate` is the many-to-many join (composite PK `jobId+candidateId`, with `status` and `interviewAt`). `Interview` belongs to a candidate and a job. All IDs are UUID strings. Status/priority/seniority fields are free-form strings, not enums. When you change a model, keep `prisma/schema.prisma`, `src/models/<x>.ts`, the controller's Zod schema, and the frontend form constants in sync.

## Frontend architecture (`frontend/recrutap/src`)

- `main.tsx` wraps the app in the styled-components `ThemeProvider` (`styles/theme.ts`, typed by `styles/theme.d.ts`) and `GlobalStyles`.
- `App.tsx`: `AuthProvider` → `BrowserRouter` → `Layout` (it shows `Sidebar` on every route except `/`, which is the login page). Routes: `/dashboard`, `/candidates`, `/candidates/find`, `/candidates/:id`, `/candidates/:id/edit`, `/candidate-form`, `/jobs`, `/jobs/find`, `/job/:id`, `/job/:id/edit`, `/job-form`. There are no route guards. The `user` passed to `Layout` is a hardcoded placeholder.
- `services/api.ts`: a shared axios instance. A request interceptor adds `Bearer` from `localStorage["tokenjwt"]`. On a 401 it clears the token and redirects to `/`. Pages mostly call `api.get/post/put` directly instead of going through service wrappers.
- `context/AuthContext.tsx`: `useAuth()` exposes `token/login/logout/isAuthenticated` and persists the token to `localStorage["tokenjwt"]`.
- `pages/<Page>/index.tsx` + `styles.ts`: each page owns a styled-components file. Multi-tab forms (e.g. `CandidateForm` with Data/Job/Interview/Notes/Blacklist tabs) keep sub-tabs in subfolders. Some of these folders are literally named `dataTab.tsx/` and `jobTab.tsx/`. Form field definitions live in `constants.ts(x)`, and Yup schemas live in `schema.ts`.
- `components/shared/`: generic primitives (button, input, select, checkbox, tabs, tag, pagination, typography, …). `components/ui/`: composite widgets (dataTable, modal, sidebar, searchPanel, inviteForm, createCompanyModal, …). Each is `index.tsx` + `styles.ts`.
- Icons come from `lucide-react`. Use theme colors and spacing through `props.theme` instead of hardcoded values.
- Tests render components inside `<ThemeProvider theme={theme}>`. Jest uses ts-jest for TS and babel-jest for JS.

## Conventions
- Adding a backend resource: model type in `models/`, service class, controller class with a Zod schema, a router file in `routes/<name>/` with `authMiddleware`, and registration in `routes/index.ts`.
- Adding a frontend page: `pages/<Name>/index.tsx` + `styles.ts`, a route in `App.tsx`, and a link in `components/ui/sidebar` if it needs navigation.
