# Tester

A small full-stack TypeScript demo app: an **Express** JSON API and a **Vite + React** client that share types. It powers a tiny message board so you can exercise a real end-to-end flow (create a record via the API and see it render in the UI).

## Stack

- **Client:** React 19 + Vite + TypeScript
- **Server:** Express 5 + TypeScript (run with `tsx`)
- **Tooling:** ESLint (flat config), `tsc` typecheck, Vitest + Supertest

## Requirements

- Node.js >= 20

## Getting started

```bash
npm ci        # install dependencies (use `npm install` for first-time lockfile refresh)
npm run dev   # start API (:3001) and client (:5173) together
```

Open http://localhost:5173. The Vite dev server proxies `/api/*` to the Express server.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Run the API and client dev servers concurrently |
| `npm run dev:server` | Run only the API (`:3001`) with watch/reload |
| `npm run dev:client` | Run only the Vite client (`:5173`) |
| `npm run build` | Build the client to `dist/client` |
| `npm start` | Serve the built client + API on a single port (`:3001`, production mode) |
| `npm run typecheck` | Type-check with `tsc --noEmit` |
| `npm run lint` | Lint with ESLint |
| `npm test` | Run the Vitest suite |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness probe (`{ status, uptimeSeconds }`) |
| `GET` | `/api/messages` | List messages |
| `POST` | `/api/messages` | Create a message (`{ author, text }`) |

## Project layout

```
src/
  client/   React app (Vite root)
  server/   Express app + in-memory store
  shared/   Types shared by client and server
tests/      Vitest unit + API tests
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: `npm ci` on install and both dev servers via `terminals`.
