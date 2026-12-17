# JOHAR — Unified Monorepo

Global Gold & Jewelry Digital Infrastructure Platform + **JOHAR Expo 2027** public site.

This repository is the result of merging the local `global-trade-expo` Next.js application with
the remote [`oussfill/johar-platform`](https://github.com/oussfill/johar-platform) monorepo.

## Structure

```
apps/
  web/        Next.js 16 (React 19, Tailwind CSS 4) — public expo site + platform console
  api/        NestJS 10 + TypeORM + PostgreSQL — unified REST API (/api/v1)
packages/
  shared/     Shared TypeScript types and domain services
  ui/         Unified design tokens and UI primitives (M2)
infra/        Local development infrastructure (PostgreSQL, Redis)
```

## Requirements

- Node.js >= 20

## Setup

```bash
npm install
# Postgres + Redis for the API
docker compose -f infra/docker-compose.yml up -d
```

Environment files (see `.env.example` in each app):

- `apps/web/.env` — Next.js public site URL and API base URL
- `apps/api/.env` — API admin secret, PostgreSQL connection, providers

## Commands

| Command | Description |
|---|---|
| `npm run dev:web` | Start Next.js on http://localhost:3000 |
| `npm run dev:api` | Start NestJS API on http://localhost:4000 (Swagger at `/docs`) |
| `npm run dev` | Run every workspace dev task with Turborepo |
| `npm run build` | Build all workspaces |
| `npm run typecheck` | TypeScript check all workspaces |
| `npm run lint` | Lint all workspaces |
| `npm test` | Run workspace tests |
| `npm run db:migrate` | Run API database migrations |

> Ports: **web 3000 · API 4000 · PostgreSQL 5432 · Redis 6379**.

## Migration status

Executed milestone by milestone (see `docs/` once planning docs are added):

- [x] M0 — branch, backups, baseline checks
- [x] M1 — monorepo structure & dependencies
- [x] M2 — design tokens & unified i18n
- [x] M3 — PostgreSQL + unified API (remove Prisma/SQLite)
- [x] M4 — migrate admin console into `/platform`
- [x] M5 — public site integration & unified JOHAR branding
- [x] M6 — cleanup & dead-code removal (0 lint warnings)
- [x] M7 — testing (109 API unit tests) & docs

See `docs/MERGE_REPORT.md` for the full merge summary and verification notes.
