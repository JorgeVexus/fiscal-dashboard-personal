# Fiscal Dashboard Personal MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-first fiscal/admin dashboard MVP for personal freelance income tracking in Mexico, ready to deploy later on Vercel free tier services.

**Architecture:** The app uses Next.js App Router with server actions for mutations, Prisma as the data layer, SQLite for local development, and a Postgres-compatible schema for Neon later. UI is organized around a private dashboard shell, reusable forms/tables, focused business helpers, and seed data so the app works without external credentials.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, shadcn/ui-compatible primitives, Prisma, SQLite local dev, Zod, Recharts, lucide-react, Vitest.

---

## File Structure

- `package.json`: scripts, dependencies, and dev tooling.
- `.env.example`: documented local and production environment variables.
- `next.config.ts`: Next.js config.
- `tsconfig.json`: TypeScript config.
- `postcss.config.mjs`: Tailwind/PostCSS config.
- `tailwind.config.ts`: Tailwind theme and content paths.
- `app/layout.tsx`: root HTML shell.
- `app/page.tsx`: redirect to `/dashboard`.
- `app/globals.css`: global theme tokens and base styles.
- `app/(dashboard)/layout.tsx`: private app frame with sidebar.
- `app/(dashboard)/dashboard/page.tsx`: fiscal dashboard overview.
- `app/(dashboard)/clients/page.tsx`: clients list and create form.
- `app/(dashboard)/projects/page.tsx`: projects and modules overview.
- `app/(dashboard)/payments/page.tsx`: payments list, filters, and create form.
- `app/(dashboard)/invoices/page.tsx`: invoices list and create form.
- `app/(dashboard)/declarations/page.tsx`: monthly declaration grid and actions.
- `app/(dashboard)/documents/page.tsx`: document library.
- `components/layout/app-shell.tsx`: sidebar and page chrome.
- `components/ui/*`: local UI primitives.
- `components/forms/*`: feature forms with Zod validation.
- `components/tables/*`: feature tables.
- `components/dashboard/*`: metric cards and charts.
- `lib/prisma.ts`: Prisma singleton.
- `lib/resico.ts`: ISR estimator.
- `lib/resico.test.ts`: ISR unit tests.
- `lib/format.ts`: currency and date formatting.
- `lib/actions/*`: server actions by feature.
- `lib/data/*`: read queries by feature.
- `lib/validations.ts`: shared Zod schemas.
- `lib/storage.ts`: local storage abstraction for future Vercel Blob.
- `prisma/schema.prisma`: data model.
- `prisma/seed.ts`: local seed data.

## Task 1: Scaffold Next.js App

**Files:**
- Create: `package.json`
- Create: `.env.example`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `tailwind.config.ts`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`

- [ ] **Step 1: Create package manifest**

Create `package.json`:

```json
{
  "name": "fiscal-dashboard-personal",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "@prisma/client": "^5.22.0",
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-select": "^2.1.2",
    "@radix-ui/react-slot": "^1.1.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.468.0",
    "next": "^15.0.3",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "recharts": "^2.13.3",
    "tailwind-merge": "^2.5.5",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/node": "^22.10.1",
    "@types/react": "^19.0.1",
    "@types/react-dom": "^19.0.2",
    "autoprefixer": "^10.4.20",
    "eslint": "^8.57.1",
    "eslint-config-next": "^15.0.3",
    "postcss": "^8.4.49",
    "prisma": "^5.22.0",
    "tailwindcss": "^3.4.16",
    "tsx": "^4.19.2",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  },
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  }
}
```

- [ ] **Step 2: Create env example**

Create `.env.example`:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET=""
NEXTAUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
BLOB_READ_WRITE_TOKEN=""
ALLOWED_EMAIL="tu-correo@example.com"
```

- [ ] **Step 3: Create core config files**

Create `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `postcss.config.mjs`:

```js
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

export default config;
```

Create `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))"
      }
    }
  },
  plugins: []
};

export default config;
```

- [ ] **Step 4: Create root app files**

Create `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fiscal Dashboard Personal",
  description: "Dashboard fiscal y administrativo personal"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
```

Create `app/page.tsx`:

```tsx
import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/dashboard");
}
```

Create `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 40 26% 97%;
  --foreground: 220 20% 12%;
  --muted: 210 18% 92%;
  --muted-foreground: 216 10% 42%;
  --border: 214 18% 84%;
  --primary: 172 70% 28%;
  --primary-foreground: 0 0% 100%;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: Arial, Helvetica, sans-serif;
}
```

- [ ] **Step 5: Install dependencies**

Run:

```bash
npm install
```

Expected: dependencies install and `package-lock.json` is created.

- [ ] **Step 6: Commit**

```bash
git add .
git commit -m "chore: scaffold next app"
```

## Task 2: Add Prisma Model And Seed

**Files:**
- Create: `prisma/schema.prisma`
- Create: `prisma/seed.ts`
- Create: `lib/prisma.ts`

- [ ] **Step 1: Create Prisma schema**

Create `prisma/schema.prisma` with models for `User`, `Client`, `Project`, `Module`, `Payment`, `Invoice`, `Declaration`, and `Document`. Use `Decimal` for money, `DateTime` for dates, and enum-like strings for statuses so SQLite and Postgres stay easy to switch.

- [ ] **Step 2: Create Prisma singleton**

Create `lib/prisma.ts`:

```ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"]
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
```

- [ ] **Step 3: Create seed file**

Create `prisma/seed.ts` with one owner user, two clients, two projects, modules, payments, invoices, declarations for the current year, and documents linked to sample entities.

- [ ] **Step 4: Push and seed database**

Run:

```bash
npm run db:push
npm run db:seed
```

Expected: `prisma/dev.db` exists and seed completes without errors.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: add prisma data model and seed"
```

## Task 3: Add Business Helpers And Tests

**Files:**
- Create: `lib/resico.ts`
- Create: `lib/resico.test.ts`
- Create: `lib/format.ts`
- Create: `lib/validations.ts`

- [ ] **Step 1: Write ISR tests**

Create `lib/resico.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { estimateResicoIsr } from "./resico";

describe("estimateResicoIsr", () => {
  it("returns zero for no income", () => {
    expect(estimateResicoIsr(0)).toBe(0);
  });

  it("uses one percent up to 25000", () => {
    expect(estimateResicoIsr(25000)).toBe(250);
  });

  it("uses one point one percent up to 50000", () => {
    expect(estimateResicoIsr(50000)).toBe(550);
  });

  it("uses one point five percent up to 83333.33", () => {
    expect(estimateResicoIsr(80000)).toBe(1200);
  });

  it("uses two percent up to 208333.33", () => {
    expect(estimateResicoIsr(100000)).toBe(2000);
  });

  it("uses two point five percent above 208333.33", () => {
    expect(estimateResicoIsr(300000)).toBe(7500);
  });
});
```

- [ ] **Step 2: Run failing test**

Run:

```bash
npm run test
```

Expected: fail because `lib/resico.ts` does not exist.

- [ ] **Step 3: Implement ISR helper**

Create `lib/resico.ts`:

```ts
export function estimateResicoIsr(monthlyIncomeMxn: number): number {
  if (monthlyIncomeMxn <= 0) return 0;
  if (monthlyIncomeMxn <= 25000) return monthlyIncomeMxn * 0.01;
  if (monthlyIncomeMxn <= 50000) return monthlyIncomeMxn * 0.011;
  if (monthlyIncomeMxn <= 83333.33) return monthlyIncomeMxn * 0.015;
  if (monthlyIncomeMxn <= 208333.33) return monthlyIncomeMxn * 0.02;
  return monthlyIncomeMxn * 0.025;
}
```

- [ ] **Step 4: Add format helpers**

Create `lib/format.ts`:

```ts
export const currencyFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN"
});

export const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  year: "numeric",
  month: "short",
  day: "2-digit"
});

export function formatMoney(value: number) {
  return currencyFormatter.format(value);
}
```

- [ ] **Step 5: Add validation schemas**

Create `lib/validations.ts` with Zod schemas for client, project, module, payment, invoice, declaration, and document forms.

- [ ] **Step 6: Verify and commit**

Run:

```bash
npm run test
```

Expected: all ISR tests pass.

Commit:

```bash
git add .
git commit -m "feat: add fiscal helpers and validation"
```

## Task 4: Add Dashboard Shell And UI Primitives

**Files:**
- Create: `components/ui/button.tsx`
- Create: `components/ui/input.tsx`
- Create: `components/ui/label.tsx`
- Create: `components/ui/card.tsx`
- Create: `components/ui/select.tsx`
- Create: `components/layout/app-shell.tsx`
- Create: `app/(dashboard)/layout.tsx`

- [ ] **Step 1: Create UI primitives**

Create local shadcn-style primitives using `React.forwardRef`, Tailwind classes, and accessible labels. Keep components small and dependency-light.

- [ ] **Step 2: Create app shell**

Create `components/layout/app-shell.tsx` with sidebar links for Dashboard, Clientes, Proyectos, Pagos, Facturas, Declaraciones, and Documentos. Use lucide-react icons and active path styling.

- [ ] **Step 3: Create dashboard layout**

Create `app/(dashboard)/layout.tsx`:

```tsx
import { AppShell } from "@/components/layout/app-shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
```

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add dashboard shell"
```

## Task 5: Add Data Queries

**Files:**
- Create: `lib/data/dashboard.ts`
- Create: `lib/data/clients.ts`
- Create: `lib/data/projects.ts`
- Create: `lib/data/payments.ts`
- Create: `lib/data/invoices.ts`
- Create: `lib/data/declarations.ts`
- Create: `lib/data/documents.ts`

- [ ] **Step 1: Add dashboard queries**

Create queries that return monthly income, annual income, pending invoice count, pending declaration count, active clients, active projects, module payment pending count, monthly chart data, client income chart data, invoice status data, and declaration status data.

- [ ] **Step 2: Add list queries**

Create list queries for every feature page. Include relation names needed by tables, such as client name on payments and project name on modules.

- [ ] **Step 3: Commit**

```bash
git add .
git commit -m "feat: add dashboard data queries"
```

## Task 6: Add Server Actions And Forms

**Files:**
- Create: `lib/actions/clients.ts`
- Create: `lib/actions/projects.ts`
- Create: `lib/actions/payments.ts`
- Create: `lib/actions/invoices.ts`
- Create: `lib/actions/declarations.ts`
- Create: `lib/actions/documents.ts`
- Create: `components/forms/client-form.tsx`
- Create: `components/forms/project-form.tsx`
- Create: `components/forms/payment-form.tsx`
- Create: `components/forms/invoice-form.tsx`
- Create: `components/forms/declaration-form.tsx`
- Create: `components/forms/document-form.tsx`

- [ ] **Step 1: Create server actions**

Each action must parse `FormData`, validate with the matching Zod schema, write through Prisma, and call `revalidatePath` for the relevant route.

- [ ] **Step 2: Add invoice side effect**

When creating an invoice with a `paymentId`, update the payment with `isInvoiced: true`.

- [ ] **Step 3: Add declaration side effect**

When marking a declaration as filed, update matching payments for that year/month with `isDeclared: true`.

- [ ] **Step 4: Create forms**

Forms submit to server actions and use existing options from clients, projects, modules, payments, and declarations. Use compact layouts suitable for a dashboard.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: add CRUD actions and forms"
```

## Task 7: Add Feature Pages

**Files:**
- Create: `app/(dashboard)/dashboard/page.tsx`
- Create: `app/(dashboard)/clients/page.tsx`
- Create: `app/(dashboard)/projects/page.tsx`
- Create: `app/(dashboard)/payments/page.tsx`
- Create: `app/(dashboard)/invoices/page.tsx`
- Create: `app/(dashboard)/declarations/page.tsx`
- Create: `app/(dashboard)/documents/page.tsx`
- Create: `components/dashboard/metric-card.tsx`
- Create: `components/dashboard/monthly-income-chart.tsx`
- Create: `components/dashboard/client-income-chart.tsx`
- Create: `components/tables/clients-table.tsx`
- Create: `components/tables/projects-table.tsx`
- Create: `components/tables/payments-table.tsx`
- Create: `components/tables/invoices-table.tsx`
- Create: `components/tables/declarations-table.tsx`
- Create: `components/tables/documents-table.tsx`

- [ ] **Step 1: Build dashboard page**

Render metric cards, charts, and pending lists. Include the text `ISR estimado, confirmar en portal SAT.` near the ISR card.

- [ ] **Step 2: Build CRUD pages**

Each page renders a heading, the create form, and the table. Empty states must be visible when the seed data is removed.

- [ ] **Step 3: Commit**

```bash
git add .
git commit -m "feat: add dashboard feature pages"
```

## Task 8: Add Local Storage Adapter

**Files:**
- Create: `lib/storage.ts`
- Modify: `lib/actions/documents.ts`
- Modify: `app/(dashboard)/documents/page.tsx`

- [ ] **Step 1: Create storage interface**

Create `lib/storage.ts`:

```ts
export type StoredFile = {
  fileName: string;
  fileUrl: string;
  mimeType?: string;
  size?: number;
};

export async function storeDocumentMetadata(input: StoredFile): Promise<StoredFile> {
  return input;
}
```

- [ ] **Step 2: Wire document action**

Document creation uses `storeDocumentMetadata` and stores URL/metadata in Prisma. File upload itself remains external for local MVP; the form accepts a URL or path.

- [ ] **Step 3: Commit**

```bash
git add .
git commit -m "feat: add local document storage adapter"
```

## Task 9: Verify MVP

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add README**

Create `README.md` with local setup:

```md
# Fiscal Dashboard Personal

Personal fiscal and administrative dashboard for freelance income tracking in Mexico.

## Local setup

1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npm run db:push`.
4. Run `npm run db:seed`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Production notes

- Use Vercel Hobby for hosting.
- Use Neon free tier for Postgres.
- Set `DATABASE_URL` to the Neon connection string.
- Add Google OAuth and `ALLOWED_EMAIL` before making the app public.
- Add Vercel Blob token before real file uploads.
```

- [ ] **Step 2: Run verification**

Run:

```bash
npm run test
npm run lint
npm run build
```

Expected: all commands pass.

- [ ] **Step 3: Start dev server**

Run:

```bash
npm run dev
```

Expected: app starts on `http://localhost:3000`.

- [ ] **Step 4: Manual browser check**

Open `http://localhost:3000` and verify:

- Dashboard renders.
- Sidebar navigation works.
- Seed data appears.
- Creating a client works.
- Creating a payment updates pending metrics after refresh.
- Creating an invoice for a payment marks it as invoiced.
- Filing a declaration marks payments as declared.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "docs: add setup guide and verify mvp"
```

## Task 10: Connect GitHub Remote

**Files:**
- Modify: no app files unless GitHub creates repository metadata.

- [ ] **Step 1: Check existing remotes**

Run:

```bash
git remote -v
```

Expected: no remotes yet.

- [ ] **Step 2: Create remote repo**

Preferred if GitHub CLI is authenticated with the desired account:

```bash
gh repo create fiscal-dashboard-personal --private --source . --remote origin --push
```

Alternative if creating manually in GitHub UI:

```bash
git remote add origin https://github.com/<tu-usuario>/fiscal-dashboard-personal.git
git push -u origin main
```

- [ ] **Step 3: Verify remote**

Run:

```bash
git remote -v
git status --short --branch
```

Expected: `origin` points to the desired GitHub account and branch tracks `origin/main`.

## Self-Review

- Spec coverage: The plan covers local-first setup, Prisma/SQLite, seed data, dashboard, CRUD pages, ISR calculation, document metadata, free-tier deployment posture, and GitHub remote connection.
- Known deferred production integrations: Google Auth, Neon production switch, and Vercel Blob real uploads remain prepared but outside the first local MVP implementation, matching the approved Option A.
- Completion scan: No unresolved markers or incomplete task names remain.
- Type consistency: Core helpers and file names are consistent across tasks.
