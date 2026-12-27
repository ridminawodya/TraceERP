# TraceERP

**Every number explained, replayed and verified.**

TraceERP is the accounting and access-control core of an ERP. It shows where each balance came from, what the books looked like on any date, and who was allowed to do what.

![Trial balance](docs/trial-balance.png)

## Features

- **Double-entry ledger:** unbalanced journals are rejected, and the database blocks changes to posted entries.
- **Separation of duties:** the person who creates a journal cannot post it.
- **Role-based access control:** permissions are checked on the server, and users cannot grant permissions they lack.
- **Balances as of any date:** view the trial balance for a past day.
- **Explain this number:** click an account to see every entry behind it, with its creator and poster.
- **Reversals:** corrections are new entries, so history is kept (API only).
- **Audit log:** append-only record of accounting and administration changes.
- **Multi-company:** data is separated by company in the application and ledger relationships.

| Drill-down | Limited staff view |
|---|---|
| ![Drill-down](docs/drill-down.png) | ![Staff view](docs/staff-view.png) |

## Architecture

```mermaid
flowchart LR
  UI[React + Vite] -->|REST, bearer token| Auth
  subgraph API[NestJS API]
    Auth[Session guard] --> Perm[Permission guard] --> Ctl[Controllers]
  end
  Ctl -->|Prisma| DB[(PostgreSQL on Supabase<br/>constraints and triggers)]
```

## Design decisions

- **Rules in the database:** triggers protect posted entries and the audit log, even if application code has a bug.
- **Hashed secrets:** passwords use Argon2, and only a SHA-256 hash of each session token is stored.
- **Decimal money:** amounts are stored as `numeric(18,2)`, not floating point.

## Tech stack

React, TypeScript, Vite, NestJS, Prisma 7, PostgreSQL (Supabase).

## Getting started

You need Node.js 24.15 or newer and a PostgreSQL database.

Create `backend/.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/postgres"
```

Start the API:

```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
npm run start:dev
```

Start the web app in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### First-time setup

Register a company with `POST /auth/register`:

```json
{ "companyName": "Demo Traders", "email": "admin@example.com", "password": "choose-a-long-password" }
```

Accounts, fiscal periods, users and roles are currently created through the API. A second user is needed because nobody can post their own journal.

## Tests

API tests cover authentication, permissions, balancing, self-posting and company separation.

Create `backend/.env.test` with the `DATABASE_URL` of a **separate** test database, then run:

```bash
cd backend
npm run test:rules
```

## Limitations and roadmap

This is a portfolio project and is not ready for production.

- [ ] Login rate limiting and protected registration
- [ ] Row-level security and a restricted database user
- [ ] Management screens for accounts, periods, users and roles
- [ ] Branch-level permissions and approval limits
- [ ] Supplier invoices and payments
- [ ] Visual approval workflow builder
- [ ] AI invoice capture and fraud checks
