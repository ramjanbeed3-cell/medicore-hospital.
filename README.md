# MediCore — Hospital & Healthcare Management System

A full-stack hospital management platform: a patient-facing site showing
real-time doctor availability, department/equipment status, and an
admin panel for staff — built on React (frontend) and ASP.NET Core + SQL
Server (backend).

```
healthcare-project/
├── frontend/     React + Vite + Tailwind — patient site + admin dashboard
└── backend/      ASP.NET Core 8 Web API + EF Core + SQL Server
```

## Quick start (frontend only, no backend needed)

The frontend runs standalone against realistic mock data — good for
demoing the UI or deploying to Vercel/Netlify today, same as your other
portfolio projects.

```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Staff login demo credentials: `admin` / `admin123`.

## Running the full stack

See `backend/README.md` for backend setup (SQL Server + EF Core migrations).
Once the API is running, point the frontend at it — see the "Connecting
the React frontend" section in that README. Nothing else needs to change;
`frontend/src/api/client.js` was written so every page already calls
functions shaped like the real endpoints.

## What's covered

**Patient-facing**
- Live doctor availability by department, specialization, and 24×7 status
- Hospital architecture: floors, staff rooms, wards, diagnostic labs, the CRM/reception desk
- Equipment/machine registry with operational status
- Online appointment booking and offline/walk-in registration on one shared queue
- Facility gallery (photo placeholders — swap in real photography)

**Admin / staff**
- Role-based login (Super Admin, Department Admin, Reception)
- Appointment queue with status updates
- Equipment status board
- Pharmacy stock levels with reorder flags

## Design system

Colors, type (Fraunces + Inter + IBM Plex Mono), and the live "hospital
pulse" status strip on the homepage were designed specifically for this
brief rather than a generic template — see `frontend/tailwind.config.js`
for the token values if you want to reuse them elsewhere (e.g. in your
admin-only pages or a future mobile app).

## Deploying

- **Frontend:** deploy `frontend/` to Vercel/Netlify exactly like your other projects — set `VITE_API_BASE_URL` as an environment variable once the backend has a public URL.
- **Backend:** deploy to Azure App Service, a VM, or a container; point it at a real SQL Server (Azure SQL is the easiest managed option). Update `Jwt:Key` and the connection string for production, and don't commit real secrets.

## Honest status

The frontend has been built and verified in this environment (`npm run build`
succeeds). The backend source was written by hand without a live .NET SDK
or NuGet access in the authoring sandbox, so run `dotnet build` yourself
as a first step and expect to fix minor version-pinning issues for your
installed SDK.
