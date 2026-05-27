# Salary Management Monorepo

## Stack
- Backend: Node.js, Express, TypeScript, Sequelize, PostgreSQL (Neon), Jest
- Frontend: React, TypeScript, Ant Design, Vite, Vitest

## Deployed Links
- Frontend: https://salary-management-portal.netlify.app
- Backend: https://salary-management-platform-448g.onrender.com
- Health: https://salary-management-platform-448g.onrender.com/health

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

## Submission Artifacts
See [docs/submission-artifacts.md](docs/submission-artifacts.md) for:
- planning and design notes
- architecture overview
- trade-off explanations
- AI workflow notes
- performance considerations

## TDD and Commit Strategy
Use small commits in this sequence:
1. failing test
2. minimal implementation
3. refactor

## Commit Story
Suggested incremental commit narrative:
1. Initialize monorepo structure and scripts
2. Add backend tests and implement insight service
3. Build backend CRUD and salary insight APIs
4. Integrate Sequelize with Neon-ready configuration
5. Add seed script with 10,000 batched inserts
6. Build frontend employee and insights experience
7. Introduce Redux Toolkit state management
8. Add pagination, search, and loading improvements
9. Add structured logging for observability
10. Finalize deployment and submission docs

## Notes
- Seed script inserts in batches for performance.
- Country and jobTitle indexes support salary insights queries.


## Deployment
See docs/deployment.md for Netlify + Render + Neon steps.

