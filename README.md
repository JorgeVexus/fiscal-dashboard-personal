# Fiscal Dashboard Personal

Dashboard personal fiscal y administrativo para registrar ingresos freelance, clientes, proyectos, pagos, facturas emitidas externamente, declaraciones mensuales y documentos.

## Local setup

1. Copy `.env.local.example` to `.env`.
2. Run `npm install`.
3. Run `npm run db:push`.
4. Run `npm run db:seed`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Free-tier production notes

- Use Vercel Hobby for hosting.
- Use Neon free tier for Postgres.
- Set `DATABASE_URL` in Vercel to the Neon pooled connection string.
- Vercel builds run `prisma db push` automatically when `DATABASE_URL` is configured, so the first deploy can create the tables.
- For manual production schema sync, run `npm run db:push:prod` locally with the same production `DATABASE_URL`.
- Add Google OAuth and `ALLOWED_EMAIL` before making the app public.
- Add Vercel Blob token before real file uploads.

## Current MVP scope

- Local-first Prisma + SQLite development.
- Seed data included.
- Dashboard metrics and charts.
- CRUD-style creation forms for clients, projects, modules, payments, invoices, declarations and documents.
- Estimated RESICO ISR helper with tests.
- Document records use URL/path metadata locally; real Blob upload is prepared as a later integration.
