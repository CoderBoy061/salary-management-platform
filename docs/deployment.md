# Deployment Guide

## Frontend (Netlify)
1. Connect repository to Netlify.
2. Set build command: `npm --workspace frontend run build`.
3. Set publish directory: `frontend/dist`.
4. Add env var: `VITE_API_BASE_URL=https://<your-backend-domain>/api`.

## Backend (Render)
1. Create a new Web Service on Render from repository.
2. Root directory: `backend`.
3. Build command: `npm install && npm run build`.
4. Start command: `npm run start`.
5. Add env vars:
   - `DATABASE_URL=<Neon postgres url>`
   - `PORT=4000`
6. Optional predeploy seed: run `npm run db:sync` and `npm run seed` once using Render shell.

## Database (Neon)
1. Create PostgreSQL 16 database.
2. Copy connection string with SSL.
3. Use `sslmode=require`.

## Health Check
- Backend health endpoint: `/health`
