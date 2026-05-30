# WorkFlow

AI-powered employee accountability and task management backed by PostgreSQL.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and fill in PostgreSQL or Neon, Gemini, Twilio, and JWT values.

For Neon/Vercel, set:

```bash
DATABASE_URL="postgresql://neondb_owner:YOUR_PASSWORD@YOUR_HOST/neondb?sslmode=require&channel_binding=require"
PGSSL=true
```

For local PostgreSQL, leave `DATABASE_URL` empty and use `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, and `PGDATABASE`.

3. Create the database, tables, triggers, and seeded managers:

```bash
npm run db:setup
```

Seeded manager logins:

- `akash` / `akash`
- `shiva` / `shiva`

4. Run the API and frontend:

```bash
npm run dev:server
npm run dev
```

The frontend runs on `http://localhost:5173` and the API on `http://localhost:4000`.

## Database

The setup script creates the local PostgreSQL database `"Task-Management-System"` when using local PG variables. When `DATABASE_URL` is set, it connects to the existing Neon database and creates/updates these tables:

- `users`
- `tasks`
- `work_logs`
- `task_attachments`
- `audit_logs`
- `password_otps`

It also installs update timestamp triggers and task completion trigger logic.

## Clone Local Data To Neon

After you paste the full Neon connection string into `DATABASE_URL`, run:

```bash
pg_dump "$LOCAL_DATABASE_URL" --clean --if-exists --no-owner | psql "$DATABASE_URL"
npm run db:setup
```

Use `LOCAL_DATABASE_URL` like:

```bash
postgresql://postgres:Lucky_%40%2310@127.0.0.1:5432/Task-Management-System
```
