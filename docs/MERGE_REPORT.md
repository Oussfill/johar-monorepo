# JOHAR Merge Report

Unification of the local **global-trade-expo** Next.js app with the remote
[`oussfill/johar-platform`](https://github.com/oussfill/johar-platform) monorepo
into a single Turbo monorepo (`johar-monorepo`).

- **Branch:** `feat/merge-johar-platform`
- **Design identity:** Hybrid — light/bronze public site, dark/gold `/platform` console.

## Architecture

```
apps/
  web/     Next.js 16 (React 19, Tailwind CSS 4) — public expo site + /platform console
  api/     NestJS 10 + TypeORM + PostgreSQL — unified REST API (/api/v1, Swagger /docs)
packages/
  shared/  Shared TypeScript types + unified i18n (expo / platform)
  ui/      Design tokens (tokens.css) + UI primitives
infra/     docker-compose (PostgreSQL + Redis)
```

## Milestones

| Milestone | Status | Commit |
|---|---|---|
| M0 — branch, backups, baseline checks | done | `ce4583e` |
| M1 — monorepo structure & dependencies | done | `842fb20` |
| M2 — design tokens & unified i18n | done | `a4db514` |
| M3 — PostgreSQL + unified API (remove Prisma/SQLite) | done | `4eeda9e` |
| M4 — migrate admin console into `/platform` | done | `8bd6d68` |
| M5 — public site branding unified to JOHAR | done | `3e1dd85` |
| M6 — dead-code removal + lint cleanup | done | `26dc46f` |
| M7 — testing & docs | done | — |

## Verification

| Check | Result |
|---|---|
| `npm run typecheck` | 5/5 packages pass |
| `npm run lint` | 0 errors, 0 warnings |
| `npm run test --workspace=@johar/api` | 13 suites, 109 tests pass |

## Known limitations

- **`next build` on Windows Application Control machines:** the Tailwind v4 native
  binary (`@tailwindcss/oxide-win32-x64-msvc`) is blocked when loaded inside the
  Turbopack worker process (`An Application Control policy has blocked this file`).
  This is an OS security-policy restriction, not a code defect. Run the build on a
  machine that permits the binary (or allow-list it).
- **Integration tests** (`npm run test:integration --workspace=@johar/api`) require
  PostgreSQL + Redis: `docker compose -f infra/docker-compose.yml up -d`.
- **Legacy Supabase** module remains in `apps/api/src/supabase` and can be removed
  once the last data dependencies are migrated.
- **Mock providers** (email/SMS/payments/KYC) are wired for local development and
  must be replaced with real adapters before production.

## Run locally

```bash
npm install
docker compose -f infra/docker-compose.yml up -d
npm run dev:api   # http://localhost:4000
npm run dev:web   # http://localhost:3000
```