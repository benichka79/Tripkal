# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

Tripkal is a full-stack travel booking web application (flights, hotels, car rentals). Single Express server serves both the API backend and a Vite-powered React SPA frontend in middleware mode. Uses PostgreSQL (Neon serverless) via Drizzle ORM and the Amadeus API for flight data.

### Node version

Requires Node.js 20. Use `nvm use 20` before running any commands. The `.replit` config specifies `nodejs-20`.

### Key commands

See `package.json` scripts:

- `npm run dev` — Start dev server (Express + Vite HMR) on port 3000
- `npm run build` — Production build (Vite client + esbuild server)
- `npm run check` — TypeScript type checking
- `npm run db:push` — Push Drizzle schema to database

### Pre-existing TypeScript errors

`server/services/amadeus.service.ts` and `server/services/amadeus.ts` contain corrupted/incomplete code and will fail `npm run check`. These files are **not imported** by any other module and do not affect the application.

### Environment variables

The `.env` file at the repo root contains:

- `DATABASE_URL` — Neon PostgreSQL connection string
- `AMADEUS_CLIENT_ID`, `AMADEUS_CLIENT_SECRET`, `AMADEUS_ENV` — Amadeus API credentials (test mode)

### Dev server notes

- The dev server listens on **port 3000** (not 5000 as in `.replit` config).
- Vite runs in middleware mode inside Express, so there is only a single process to start.
- No database connection is required for the server to start; the Amadeus API routes work independently.
- The Amadeus API test credentials in `.env` may expire or become rate-limited; API endpoint errors do not prevent the app from starting.

### No lint tool configured

There is no ESLint or Prettier configured in this project. The only static analysis command is `npm run check` (TypeScript's `tsc`).

### No automated tests

There are no test frameworks or test scripts configured in this project.
