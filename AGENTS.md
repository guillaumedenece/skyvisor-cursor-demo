## Cursor Cloud specific instructions

This is an npm workspaces monorepo with two services: **backend** (Express API, port 4000) and **frontend** (React/Vite SPA, port 5173). See `README.md` for full docs.

### Key commands

| Action | Command |
|--------|---------|
| Install deps | `npm install` (from root) |
| Dev (both) | `npm run dev` |
| Dev backend only | `npm run dev:backend` |
| Dev frontend only | `npm run dev:frontend` |
| Lint (frontend) | `npm -w frontend run lint` |
| Test (backend) | `npm -w backend run test` |
| Build | `npm run build` |

### Notes

- No database or external services required; fruit data is in-memory.
- Frontend defaults to `VITE_API_BASE=http://localhost:4000`; override via `frontend/.env` if needed.
- The backend Express app is exported from `backend/src/app.ts` for testability; `backend/src/index.ts` only calls `app.listen`.
