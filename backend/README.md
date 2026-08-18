# MediCore API (backend)

ASP.NET Core 8 Web API for the MediCore hospital management platform.
EF Core (code-first) + SQL Server, JWT auth, role-based access control.

> **Note on this handoff:** this source was written outside of Visual
> Studio (no NuGet access in the authoring environment), so it has **not**
> been compiled here. It follows standard ASP.NET Core 8 conventions and
> should build cleanly once restored — but do a `dotnet build` as your
> first step and fix any small package-version mismatches for your SDK.

## Prerequisites

- .NET 8 SDK
- SQL Server (LocalDB, a Docker container, or a full instance) — Express edition is enough for development
- `dotnet-ef` tool: `dotnet tool install --global dotnet-ef`

## Setup

1. **Connection string** — edit `appsettings.json`:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost,1433;Database=MediCoreDb;User Id=sa;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
   }
   ```
2. **JWT secret** — replace `Jwt:Key` in `appsettings.json` with a long random string (32+ chars). Don't commit a real secret to source control; use `dotnet user-secrets` or environment variables in anything beyond local dev.
3. **Restore & build:**
   ```bash
   dotnet restore
   dotnet build
   ```
4. **Create the database:**
   ```bash
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```
   This also seeds five departments, four doctors, and one staff login
   (`admin` / `admin123` — change this before anything public-facing).
5. **Run it:**
   ```bash
   dotnet run
   ```
   Swagger UI opens at `https://localhost:5001/swagger` in development mode.

## Connecting the React frontend

In `frontend/.env`:
```
VITE_API_BASE_URL=https://localhost:5001/api
```
Then in `frontend/src/api/client.js`, set `USE_MOCK = false`. No other
frontend changes are needed — the mock functions already return data
shaped like these endpoints.

## API overview

| Endpoint | Method | Auth | Purpose |
|---|---|---|---|
| `/api/auth/login` | POST | — | Staff login → JWT |
| `/api/departments` | GET | — | List departments + rooms (architecture) |
| `/api/departments/{id}` | GET | — | One department, with machines |
| `/api/departments` | POST/PUT/DELETE | Admin | Manage departments |
| `/api/doctors` | GET | — | List/filter doctors (department, availableNow, is24x7, search) |
| `/api/doctors/{id}/availability` | PUT | Staff | Toggle live availability |
| `/api/doctors` | POST/PUT/DELETE | Admin | Manage doctors |
| `/api/machines` | GET | — | List/filter equipment |
| `/api/machines/{id}/status` | PUT | Admin | Update machine status |
| `/api/appointments` | POST | — | Book online or register offline/walk-in |
| `/api/appointments` | GET | Staff | Appointment queue |
| `/api/appointments/{id}/status` | PUT | Staff | Confirm / complete / cancel |
| `/api/pharmacy/medicines` | GET | Staff | Stock levels |
| `/api/pharmacy/dispense` | POST | Staff | Record a dispense, decrement stock |
| `/api/pharmacy/low-stock` | GET | Staff | Reorder list |
| `/api/admin/summary` | GET | Staff | Dashboard counters |

## Roles

`SuperAdmin` (full access) → `DepartmentAdmin` (their department's doctors/machines) → `Reception` (appointments, availability toggles, pharmacy dispense). Assign roles via the `StaffUser.Role` enum when creating staff accounts.

## What's a scaffold vs. production-ready

This gives you a real, working structure — models, relationships, JWT auth,
role checks, and a full CRUD surface. Before going live you'd still want to:
- Add FluentValidation or DataAnnotations for stricter request validation
- Add a `StaffUsersController` (with `[Authorize(Roles = "SuperAdmin")]`) to create/manage staff accounts — right now the only account is the seeded admin
- Add pagination on list endpoints once data grows
- Add integration tests
- Move secrets out of `appsettings.json` into a proper secret store (Azure Key Vault, AWS Secrets Manager, etc.)
