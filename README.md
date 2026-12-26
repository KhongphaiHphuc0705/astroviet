# AstroViet

> A modern, scalable Western Astrology platform built with Clean Architecture (Backend) and Feature-Sliced Design (Frontend), designed to generate accurate natal charts via Swiss Ephemeris and Vietnamese interpretations.

![Node.js](https://img.shields.io/badge/Node.js-22.x-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Express](https://img.shields.io/badge/Express-4.x-lightgrey)
![React](https://img.shields.io/badge/React-18.x-61DAFB)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16%2F17-blue)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748)
![License](https://img.shields.io/badge/License-AGPL--3.0--only-blue)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)

---

## Overview

AstroViet is an astrology platform focused on **Western Astrology** for Vietnamese users.

The project provides:

- Accurate natal chart calculations using Swiss Ephemeris (`swisseph-wasm`)
- Vietnamese chart interpretations (252 curated subjects)
- Static prerendered Vietnamese Knowledge Base for SEO (15 core articles)
- Clean, OpenAPI-documented REST API with in-memory rate limiting
- Modular Clean Architecture backend + Feature-Sliced Design frontend

The backend is designed as a **Modular Monolith**, allowing future evolution if necessary.

---

## Features

### Implemented (MVP)

- **Natal Chart Calculation & Viewer**
  - Swiss Ephemeris (`swisseph-wasm@0.1.0`, C core `2.10.03`, `1800–2399 CE`)
  - Placidus & Whole Sign House Systems (with 66.5° high-latitude policy)
  - Major Aspects, Chart Patterns, Chiron, Lilith (optional), Lunar Nodes (optional)
  - Unknown birth time support (no houses/angles) & interactive SVG Chart Wheel
- **Vietnamese Interpretation Engine**
  - 252 published Vietnamese interpretations (`PlanetInSign`, `AngleInSign`, `PlanetInHouse`)
  - Version-pinned chart snapshots with idempotent content seeding
- **User & Birth Profile Management**
  - Registration, Login, Logout, JWT Access Token + HTTP-only Refresh Token Rotation
  - Birth Profile CRUD with GeoNames location autocomplete (with short-lived TTL cache) and historical timezone resolution (`geo-tz`)
- **Public Landing Page & Knowledge Base (MVP)**
  - Public Vietnamese Landing Page (`/`) with static Light/Dark chart preview, session-aware CTAs, self-hosted `1200×630` Open Graph image (`public/og/astroviet-landing-1200x630.png`), and dedicated prerendered `dist/landing.html`
  - 15 Vietnamese astrology articles across 5 categories (`fundamentals`, `planets`, `signs`, `houses`, `aspects`)
  - Build-time Static Prerender SSR (`18` prerendered HTML files: `landing.html` + `17` Knowledge Base files, plus neutral `index.html`, `sitemap.xml` with `17` URLs, and `robots.txt`) with `KB-P01..P11` / `LP-P01..P06` validation and hydration verification
- **Security & API Hardening**
  - In-memory rate limiting across sensitive endpoints (`HTTP 429` + `RATE_LIMIT_EXCEEDED` + `Retry-After`)
  - Environment-configurable Express `TRUST_PROXY` (defaults to `false`)
  - Helmet headers, strict CORS, RFC 7807 `application/problem+json` errors, OpenAPI 3.1 + Swagger UI

### Planned (Post-MVP / v1.1+)

- Guest Chart Flow (`/chart/new`, `/chart/:id`)
- Aspect Interpretations & Summary Reports
- Synastry, Composite, Transit, Progression & Solar Return Charts
- Automated Password Reset, Email Verification & Google OAuth
- AI-Assisted Interpretations & Chart Sharing
- Multi-language Support
- Shared Rate-Limit Store (Redis) & Observability

---

## Technology Stack

### Backend (`backend/`)

- Node.js 22 LTS · TypeScript 5
- Express 4 · Helmet · CORS · Compression
- PostgreSQL 16/17 · Prisma ORM (multi-schema: `identity`, `astrology`, `content`)
- `swisseph-wasm` · `geo-tz` · GeoNames API
- Zod 4 · `@asteasolutions/zod-to-openapi` 9 · Swagger UI
- Pino · JWT · bcrypt · Vitest · Supertest · Docker

### Frontend (`frontend/`)

- React 18 · TypeScript 5 · Vite 6
- Tailwind CSS 3 · Lucide React
- React Router 7 · TanStack Query 5 · Zustand 5
- React Hook Form · Zod 4 · `react-markdown`
- Static Prerender SSR (`entry-server.tsx`, `scripts/prerender.mjs`, `scripts/verify-hydration.mjs`)
- Vitest · Testing Library · `vitest-axe` · MSW · Playwright E2E

### Infrastructure

- Docker & Docker Compose
- GitHub Actions (`backend-ci.yml`, `frontend-ci.yml`)
- OpenAPI 3.1 & Swagger UI (`/docs`)

---

## Project Architecture

This repository is a monorepo with two independent npm packages (`backend/` and `frontend/` — there is no root `package.json`; run `npm` commands inside each package directory):

```text
astroviet/
├── backend/                     # Modular Monolith (Clean Architecture: domain / application / infrastructure / presentation)
│   ├── prisma/                  # Multi-schema Prisma models, migrations, 252 Vietnamese interpretations
│   └── src/
│       ├── config/              # Env validation (Zod 4), TRUST_PROXY, RATE_LIMIT_ENABLED
│       ├── docs/                # OpenAPI 3.1 generator & Swagger UI routes
│       ├── health/              # /live, /ready, /health
│       ├── shared/              # RFC 7807 errors, Pino logger, validation & rate-limit middlewares
│       └── modules/
│           ├── identity/        # Auth, JWT, Refresh Token rotation
│           ├── birth-profile/   # Birth profiles, GeoNames (cached) & geo-tz
│           └── chart/           # Swiss Ephemeris engine, natal charts & interpretation lookup
├── frontend/                    # Feature-Sliced Design (FSD)
│   ├── scripts/                 # Static prerender & hydration verification scripts
│   └── src/
│       ├── app/                 # Routing, providers, styles
│       ├── features/            # auth, birth-profile, chart, knowledge-base (15 MD articles), landing
│       ├── pages/               # Home (Landing), auth, legal, app/profiles, app/charts, app/settings, knowledge
│       ├── widgets/             # AppLayout, AuthLayout, MarketingLayout, UserMenu
│       ├── shared/              # API client + 429-safe refresh coordinator, stores, UI primitives
│       └── prerender/           # SSR entry & validation (KB-P01..P11, LP-P01..P06)
└── docs/                        # Product, API, architecture, database, frontend, legal & sprint specs
```

---

## Security & Rate Limiting Behavior

Backend applies an in-memory fixed-window rate limiter (single-process MVP store; counters reset on restart and are not shared across multiple replicas — tracked as `KG-S6-07`):

| Group           | Endpoint                       | Key                           | Limit           |
| --------------- | ------------------------------ | ----------------------------- | --------------- |
| Sensitive Auth  | `POST /api/v1/auth/login`      | Client IP + normalized email  | 10 req / 15 min |
| Registration    | `POST /api/v1/auth/register`   | Client IP                     | 5 req / 1 hour  |
| Token Refresh   | `POST /api/v1/auth/refresh`    | Client IP                     | 60 req / 15 min |
| Natal Chart     | `POST /api/v1/charts/natal`    | Client IP (+ user ID if auth) | 30 req / 1 min  |
| Location Search | `GET /api/v1/locations/search` | Client IP                     | 30 req / 1 min  |

- Exceeding a limit returns **HTTP `429 Too Many Requests`** (`application/problem+json`, `errorCode: "RATE_LIMIT_EXCEEDED"`) with a **`Retry-After`** header (seconds).
- Health probes (`/live`, `/ready`, `/health`) are exempt.
- Express `trust proxy` is controlled by `TRUST_PROXY` and defaults to `false` (ignoring untrusted `X-Forwarded-For` headers when directly exposed; set `TRUST_PROXY=1` behind a single reverse proxy).
- GeoNames search queries are cached in-memory with a short TTL (`10` minutes, bounded `500` entries) while still resolving historical timezones per requested birth date.

---

## Getting Started

### Prerequisites

- Node.js 22 LTS (`>=22.18.0`)
- Docker & Docker Compose (for PostgreSQL)

### Backend Setup (`backend/`)

```bash
cd backend
npm install
cp .env.example .env
docker compose up -d postgres
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run prisma:seed:content
npm run generate:openapi
npm run dev
```

Swagger UI is available at `http://localhost:3000/docs`.

### Frontend Setup (`frontend/`)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### Testing, Linting & Auditing

Always run commands inside `backend/` or `frontend/` separately:

```bash
# Inside backend/ or frontend/
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
npm audit --omit=dev
```

---

## Development Workflow

Current implementation roadmap:

- ✅ Sprint 0 — Infrastructure
- ✅ Sprint 1 — Identity Module
- ✅ Sprint 2 — Birth Profile
- ✅ Sprint 3 — Chart Engine (Swiss Ephemeris)
- ✅ Sprint 4 — Interpretation Engine (252 Vietnamese entries)
- ✅ Frontend Sprints F1–F6 — Core App, Birth Profiles, Chart Viewer, Interpretations & Knowledge Base
  - **Knowledge Base MVP đã hoàn tất ở Frontend Sprint F6. Backend/CMS không thuộc phạm vi MVP.**
- 🚧 Sprint 6 — Pre-Deploy Hardening & Production Readiness (`v0.6.0` target)

---

## Known Issues & Notes

- **House Calculation (High Latitude):** The house calculation uses an explicit pre-check latitude threshold of `66.5°` instead of reading a library signal, as extreme latitudes degenerate silently in `swisseph-wasm`. See `high-latitude-policy.ts`.
- **Swiss Ephemeris Licensing (AGPL Dual-License):** `swisseph-wasm@0.1.0` (`GPL-3.0-or-later`, wrapping Swiss Ephemeris C `2.10.03`) is used under Astrodienst AG's dual-licensing model (**AGPL** vs **Professional License**). **AGPL (`AGPL-3.0-only`) has been chosen prior to go-live**: monetization does not automatically trigger a paid license, provided the entire project remains under AGPL (or a compatible license) with public Corresponding Source. A Professional License from Astrodienst AG is only required if closing the source code. _(Technical review, not legal advice.)_ See [docs/legal/swisseph-license-record.md](./docs/legal/swisseph-license-record.md).
- **In-Memory Rate Limit (`KG-S6-07`):** Suitable for single-instance MVP deployment; if multi-replica backend scaling is chosen at hosting decision (M5/M6), migrate to a shared store (e.g., Redis).

---

## Source Code & Corresponding Source (AGPL-3.0 §13)

The complete Corresponding Source for AstroViet is maintained in this monorepo:

- **Repository:** https://github.com/KhongphaiHphuc0705/astroviet
- **Backend source:** [`backend/`](./backend) (Node.js / TypeScript API, Prisma schema & migrations, Swiss Ephemeris integration)
- **Frontend source:** [`frontend/`](./frontend) (React / TypeScript web application & Knowledge Base prerender pipeline)

---

## License

Copyright (c) 2026 Hoang Hai Phuc (AstroViet).

- **Source Code:** Licensed under the **GNU Affero General Public License v3.0 (`AGPL-3.0-only`)**. See [LICENSE](./LICENSE) for the full license text.
- **Editorial Content:** Vietnamese chart interpretations (252 entries, configurable via `CONTENT_DIR`) and Knowledge Base articles (15 articles) are **All Rights Reserved** by default, separated from source code licensing. See [CONTENT_LICENSE.md](./CONTENT_LICENSE.md) and [docs/legal/content-license-record.md](./docs/legal/content-license-record.md).
- **Third-Party Software, Data & Fonts:** See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md), [docs/legal/swisseph-license-record.md](./docs/legal/swisseph-license-record.md), and [docs/legal/dependency-license-inventory.md](./docs/legal/dependency-license-inventory.md).

---

## Author

Developed by **Hoang Hai Phuc**

GitHub: https://github.com/KhongphaiHphuc0705
