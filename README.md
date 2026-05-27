# Salary Management Monorepo

## Stack
- Backend: Node.js, Express, TypeScript, Sequelize, SQLite, Jest
- Frontend: React, TypeScript, Ant Design, Vite, Vitest

## Run
1. `npm install`
2. `cp backend/.env.example backend/.env`
3. `npm --workspace backend run db:sync`
4. `npm --workspace backend run seed`
5. `npm run dev`


## Debug mode
- Backend inspect mode: `npm --workspace backend run debug`
- Open `chrome://inspect` in Chrome and attach to `localhost:9229`.

## Testing
- `npm run test`

## System Design
See docs in `docs/system-design.md`.

## TDD and Commit Strategy
Use small commits in this sequence:
1. failing test
2. minimal implementation
3. refactor

## Notes
- Seed script inserts in batches for performance.
- Country and jobTitle indexes support salary insights queries.


## Deployment
See docs/deployment.md for Netlify + Render + Neon steps.

