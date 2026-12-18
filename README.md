# ASCEND

**Learn. Understand. Build.**

An interactive learning platform that takes you from your first AI concept to
building real-world AI projects — a living knowledge map, not a course.

## Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript** + **Tailwind CSS v4**
- **shadcn/ui** (Base UI under the hood, not Radix) for primitives
- **Framer Motion** for animation, **React Three Fiber / drei** for the one
  place 3D earns its keep (the landing page's knowledge-map visualization)
- **Prisma 6** + **SQLite** for local dev (zero install — schema is written to
  be Postgres-portable, so production is a one-line datasource swap)
- **NextAuth v5** (Credentials provider, JWT sessions) for auth

## Getting started

```bash
npm install
cp .env.example .env        # fill in AUTH_SECRET (see the comment in .env.example)
npm run db:push             # create the local SQLite database from the schema
npm run db:seed             # seed levels, concepts, skill test, arena, careers, projects
npm run dev
```

Open http://localhost:3000. Sign up for an account, or promote a user to
admin directly in the DB (`role: "ADMIN"` on the `User` row) to access
`/admin`.

## Content model

Nearly everything a student sees — concepts, explanations, arena challenges,
skill test questions, career paths, project templates — is database-driven
(see `prisma/schema.prisma`) and editable from `/admin` without touching
frontend code. The `prisma/seed*.ts` scripts are the reference implementation
of that content and a good template for adding more.

SQLite has no native enum or array-column type, so enum-like fields (role,
status, difficulty, etc.) are plain `String` columns validated against the
TS unions in `src/lib/constants.ts`, and list fields are JSON strings parsed
via helpers in `src/lib/content-types.ts`. This keeps the schema portable —
switching `DATABASE_URL` to a Postgres connection string is the only change
needed to move off SQLite.

The course outline (21 modules, their sections and lesson order) lives in
`prisma/curriculum.ts`. Topics without lesson text are saved as unpublished
concepts and listed as "Coming soon" on `/learn`. Run
`npx tsx prisma/seed.ts` after changing it. The project guides it links to are in
`prisma/course-projects.ts`; run `npx tsx prisma/seed-projects.ts` after changing
those. Practice questions for the older lessons are in
`prisma/lessons/extra-questions.txt`.

## Project structure

```
prisma/               schema + seed scripts
src/app/               routes (App Router)
  (auth)/               login, signup, password reset — shared auth layout
  (app)/                the authenticated product shell (sidebar/topbar)
  admin/                admin panel (role-gated)
  skill-test/, career/  public, unauthenticated funnel pages
src/components/
  ui/                  shadcn primitives
  marketing/           landing page
  layout/               app shell, nav
  concept/, visualizers/  the concept-card system + interactive visualizers
  arena/, roadmap/, skill-test/, projects/, admin/   feature UI
src/lib/
  auth.ts, auth.config.ts   NextAuth (split for edge-safe middleware)
  roadmap-engine.ts          rule-based roadmap generator
  skill-test-engine.ts        scoring/analysis
  actions/, queries/          server actions + data-fetching per feature
```

## Hosting (Vercel + Neon Postgres)

Your computer keeps using SQLite. Vercel runs `scripts/vercel-build.mjs`, which
makes a Postgres copy of `prisma/schema.prisma`, builds the app, applies
`prisma/migrations` and loads the course content. Accounts and progress are kept,
but seeded lessons edited in the online `/admin` are replaced by the files on
the next deploy.

Vercel needs `DATABASE_URL` and `DATABASE_URL_UNPOOLED` (both added by the Neon
integration) and `AUTH_SECRET`.

After changing `prisma/schema.prisma`, add a migration in `prisma/migrations`
as well as running `npm run db:push` locally.

## Known local-dev tradeoffs

- **SQLite on your computer, Postgres online.** Chosen for zero-setup local dev.
- **Password reset has no email provider wired up.** On your computer the reset
  link is shown on screen. Online, resets are switched off until a real provider
  (e.g. Resend) is added.
