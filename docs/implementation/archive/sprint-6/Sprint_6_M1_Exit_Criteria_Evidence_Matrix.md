# Sprint 6 · M1 — Exit Criteria & Evidence Matrix

| Trường                    | Giá trị                                                                                                                                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone                 | Sprint 6 · M1 — Licensing, Compliance & Security Hardening                                                                                                                                                                      |
| Parent Plan               | `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` (v1.2)                                                                                                                                               |
| Milestone Plan            | `docs/implementation/Sprint_6_M1_Licensing_Compliance_Security_Hardening_Plan.md` (v1.2)                                                                                                                                        |
| Branch / Baseline Git     | `dev@6d0b196` (matching `main@e5de655` / tag `v0.5.0`); `S6.1.0`/`S6.1.7`/FE `S6.1.7b` committed at `dev@591c341`                                                                                                               |
| Last Updated              | 2026-12-09                                                                                                                                                                                                                      |
| Environment (Local Agent) | Windows · Node `v22.18.0` · npm `10.9.3` · Docker PostgreSQL `postgres:16-alpine` (`postgres-test` on `:5432`)                                                                                                                  |
| Current Milestone Status  | `IN PROGRESS` — `S6.1.0`, `S6.1.7`, `S6.1.7b`, and `S6.1.8` implemented & verified locally (full BE 106/106 tests w/ Postgres PASS; `npm audit --omit=dev` = 0 on both BE & FE); awaiting Owner review & commit before `S6.1.9` |

**Allowed Status Values (per M1 Plan §5):**
`PASS` · `PASS WITH KNOWN GAPS` · `ACCEPTED GAP` · `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`

> **Verification Attribution Rule:** Local agent execution and Owner/CI confirmation are recorded separately. Commands requiring PostgreSQL, Prisma DB connectivity, Docker, or GitHub Actions CI are explicitly marked `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` until Owner/CI logs are attached.

---

## 1. Pre-S6.1.0 Prerequisite (`D-S6-20` / `OQ-S6-13`)

| Check                                                  | Result                                                           | Evidence                                                                                           |
| ------------------------------------------------------ | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Branch check                                           | Working on `dev` at `6d0b196`                                    | `git rev-parse --abbrev-ref HEAD` → `dev`                                                          |
| Delete empty root `package-lock.json` (`packages: {}`) | **DONE**                                                         | `git status -s` shows `D package-lock.json`; `Test-Path package-lock.json` → `False`               |
| Root `package.json` presence                           | None (monorepo uses separate `backend/` & `frontend/` manifests) | Confirmed absent; all `npm` commands must be executed inside `backend/` and `frontend/` separately |

---

## 2. S6.1.0 — Baseline Re-Audit (Pre-Upgrade Snapshot on `dev@6d0b196`)

Captured **before** any `S6.1.7` dependency changes. Resolves `OQ-S6-09` (the previous `0 vulnerabilities` report in external `Summary.md` came from running `npm audit` at repo root against the empty root `package-lock.json`, which has now been deleted per `D-S6-20`; `Summary.md` is not stored inside this git repository).

### 2.1 Baseline Gate Summary (Separated by Package)

| Package                                    | `node -v` / `npm -v`  | `format:check`          | `lint`                                                                         | `typecheck`       | `build`                                                                                                                      | `test` (Local Agent)                                                                                                                                                                                                                                                                                                                                                         | `npm audit --omit=dev`                                 | `npm audit` (Full incl. devDeps)                         |
| ------------------------------------------ | --------------------- | ----------------------- | ------------------------------------------------------------------------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------- |
| **Root (`/`)**                             | `v22.18.0` / `10.9.3` | N/A (no `package.json`) | N/A                                                                            | N/A               | N/A                                                                                                                          | N/A                                                                                                                                                                                                                                                                                                                                                                          | N/A (empty `package-lock.json` deleted per `D-S6-20`)  | N/A                                                      |
| **`backend/`** (`astroviet-backend@0.4.0`) | `v22.18.0` / `10.9.3` | **PASS** (exit 0)       | **PASS** (exit 0; 0 errors, 3 pre-existing warnings in `jwt-token.adapter.ts`) | **PASS** (exit 0) | **PASS** (exit 0)                                                                                                            | **Partial (DB-free only):** `tests/unit` + `tests/golden` = **84/84 files, 611/611 tests PASS**. Total backend test files = 106 (`83 unit + 1 golden + 15 api + 7 integration`). DB-backed `tests/api/*` (14 files) & `tests/integration/*` (7 files) failed locally (`Can't reach database server at localhost:5432` — Docker Desktop not running) → **Owner/CI required**. | **6 vulnerabilities** (1 critical, 4 high, 1 moderate) | **31 vulnerabilities** (8 critical, 6 high, 17 moderate) |
| **`frontend/`** (`frontend@0.5.0`)         | `v22.18.0` / `10.9.3` | **PASS** (exit 0)       | **PASS** (exit 0; 0 errors, 0 warnings)                                        | **PASS** (exit 0) | **PASS** (exit 0; 2,357 client + 64 SSR modules; 17 HTML + `sitemap.xml` + `robots.txt`; `KB-P01..P11` 11/11 `PRERENDER OK`) | Reference baseline from `dev@6d0b196` / F6.7 CI #392: **176 files / 1,517 tests PASS** (full local run executed post-`S6.1.7` in §3.3 below)                                                                                                                                                                                                                                 | **6 vulnerabilities** (0 critical, 4 high, 2 moderate) | **25 vulnerabilities** (4 critical, 8 high, 13 moderate) |

### 2.2 Baseline Target Package Versions (`npm ls`) & Audit Breakdown

#### Backend (`backend/`) — Baseline `npm ls` & `--omit=dev` Audit (6 vulnerabilities)

| Package                          | Baseline Resolved Version (`npm ls`) | Direct / Transitive                        | Baseline `--omit=dev` Severity                         | Scope in M1            |
| -------------------------------- | ------------------------------------ | ------------------------------------------ | ------------------------------------------------------ | ---------------------- |
| `express`                        | `4.22.2`                             | Direct (`^4.21.0`)                         | Transitive parent of `proxy-addr`, `body-parser`, `qs` | `S6.1.7`               |
| `proxy-addr`                     | `2.0.7`                              | Transitive (via `express`)                 | **Critical** (1)                                       | `S6.1.7`               |
| `body-parser`                    | `1.20.6`                             | Transitive (via `express`)                 | **High** (1)                                           | `S6.1.7`               |
| `compression`                    | `1.8.1`                              | Direct (`^1.7.4`)                          | **High** (1)                                           | `S6.1.7`               |
| `qs`                             | `6.15.3`                             | Transitive (via `express` / `body-parser`) | **Moderate** (1)                                       | `S6.1.7`               |
| `zod`                            | `3.25.76`                            | Direct (`^3.23.8`)                         | **High** (1)                                           | `S6.1.8` (major v3→v4) |
| `@asteasolutions/zod-to-openapi` | `7.3.4`                              | Direct (`^7.3.0`)                          | **High** (1, via `zod`)                                | `S6.1.8` (major v7→v9) |

#### Frontend (`frontend/`) — Baseline `npm ls` & `--omit=dev` Audit (6 vulnerabilities)

| Package            | Baseline Resolved Version (`npm ls`) | Direct / Transitive                     | Baseline `--omit=dev` Severity | Scope in M1 |
| ------------------ | ------------------------------------ | --------------------------------------- | ------------------------------ | ----------- |
| `axios`            | `1.19.0`                             | Direct (`^1.19.0`)                      | **High** (1)                   | `S6.1.7`    |
| `follow-redirects` | `1.16.0`                             | Transitive (via `axios`)                | **High** (1)                   | `S6.1.7`    |
| `react-router-dom` | `7.18.2`                             | Direct (`^7.18.2`)                      | **Moderate** (1)               | `S6.1.7`    |
| `react-router`     | `7.18.2`                             | Transitive (via `react-router-dom`)     | **High** (1)                   | `S6.1.7`    |
| `zod`              | `4.4.3`                              | Direct (`^4.4.3`)                       | **High** (1)                   | `S6.1.7`    |
| `fast-uri`         | `3.1.8`                              | Override (`overrides.fast-uri: ^3.1.8`) | **Moderate** (1)               | `S6.1.7`    |

---

## 3. S6.1.7 — Non-Breaking Production Dependency Upgrades

**Constraints Observed:**

- No `--force` used; zero `devDependencies` modified (deferred to `S6.1.7b`).
- Backend `zod` (`3.25.76`) and `@asteasolutions/zod-to-openapi` (`7.3.4`) untouched (deferred to `S6.1.8`).
- Zero application source files (`backend/src/**`, `frontend/src/**`) modified.

### 3.1 Package Version Diff (`npm ls` Before vs After)

| Package Scope | Package Name                     | Before (`S6.1.0`) | After (`S6.1.7`)        | Manifest Change                           |
| ------------- | -------------------------------- | ----------------- | ----------------------- | ----------------------------------------- |
| `backend/`    | `express`                        | `4.22.2`          | **`4.22.3`**            | `^4.21.0` → `^4.22.3`                     |
| `backend/`    | `proxy-addr`                     | `2.0.7`           | **`2.0.8`**             | Transitive updated (`npm update`)         |
| `backend/`    | `body-parser`                    | `1.20.6`          | **`1.20.9`**            | Transitive updated (`npm update`)         |
| `backend/`    | `compression`                    | `1.8.1`           | **`1.8.2`**             | `^1.7.4` → `^1.8.2`                       |
| `backend/`    | `qs`                             | `6.15.3`          | **`6.16.2`**            | Transitive updated (`npm update`)         |
| `backend/`    | `zod`                            | `3.25.76`         | `3.25.76` _(unchanged)_ | Deferred to `S6.1.8`                      |
| `backend/`    | `@asteasolutions/zod-to-openapi` | `7.3.4`           | `7.3.4` _(unchanged)_   | Deferred to `S6.1.8`                      |
| `frontend/`   | `axios`                          | `1.19.0`          | **`1.22.0`**            | `^1.19.0` → `^1.22.0`                     |
| `frontend/`   | `follow-redirects`               | `1.16.0`          | **`1.16.3`**            | Transitive updated (`npm install`)        |
| `frontend/`   | `react-router-dom`               | `7.18.2`          | **`7.18.7`**            | `^7.18.2` → `^7.18.7`                     |
| `frontend/`   | `react-router`                   | `7.18.2`          | **`7.18.7`**            | Transitive updated (`npm install`)        |
| `frontend/`   | `zod`                            | `4.4.3`           | **`4.6.7`**             | `^4.4.3` → `^4.6.7`                       |
| `frontend/`   | `fast-uri`                       | `3.1.8`           | **`3.1.9`**             | `overrides.fast-uri`: `^3.1.8` → `^3.1.9` |

### 3.2 Audit Comparison (Before vs After `S6.1.7`)

| Package     | Command                | Before (`S6.1.0`)                        | After (`S6.1.7`)                                                                | S6.1.7 AC Check                                              |
| ----------- | ---------------------- | ---------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `backend/`  | `npm audit --omit=dev` | **6** (1 critical, 4 high, 1 moderate)   | **2** (0 critical, 2 high: `zod`, `@asteasolutions/zod-to-openapi`, 0 moderate) | **MET** (only `S6.1.8` items remain; 0 critical, 0 moderate) |
| `backend/`  | `npm audit` (full)     | **31** (8 critical, 6 high, 17 moderate) | **27** (7 critical, 4 high, 16 moderate)                                        | Reference only (`S6.1.7b` covers remaining devDeps)          |
| `frontend/` | `npm audit --omit=dev` | **6** (0 critical, 4 high, 2 moderate)   | **0** (`found 0 vulnerabilities`, exit 0)                                       | **MET** (0 critical, 0 high, 0 moderate)                     |
| `frontend/` | `npm audit` (full)     | **25** (4 critical, 8 high, 13 moderate) | **19** (4 critical, 4 high, 11 moderate)                                        | Reference only (`S6.1.7b` covers remaining devDeps)          |

### 3.3 Post-`S6.1.7` Quality & Test Gate Results (Local Agent Execution)

| Package     | Gate / Command                                                               | Result                                                                          | Details                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `backend/`  | `npm run format:check` (`prettier --check .`)                                | **PASS** (exit 0)                                                               | `All matched files use Prettier code style!`                                                                                                                                                                                                                                                                                                                                                                  |
| `backend/`  | `npm run lint` (`eslint . --ext .ts`)                                        | **PASS** (exit 0)                                                               | 0 errors, 3 pre-existing `import/no-named-as-default-member` warnings in `jwt-token.adapter.ts`                                                                                                                                                                                                                                                                                                               |
| `backend/`  | `npm run typecheck` (`tsc --noEmit`)                                         | **PASS** (exit 0)                                                               | Clean                                                                                                                                                                                                                                                                                                                                                                                                         |
| `backend/`  | `npm run build` (`tsc -p tsconfig.json`)                                     | **PASS** (exit 0)                                                               | Clean                                                                                                                                                                                                                                                                                                                                                                                                         |
| `backend/`  | `npx vitest run tests/unit tests/golden tests/api/app.test.ts`               | **PASS** (exit 0)                                                               | **85/85 files, 613/613 tests PASS** (`tests/api/app.test.ts` exercises Express/compression/body-parser/proxy-addr middleware stack without DB)                                                                                                                                                                                                                                                                |
| `backend/`  | Full `npm test` (incl. 14 DB-backed `tests/api/*` + 7 `tests/integration/*`) | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`**                                | PostgreSQL (`localhost:5432`) unavailable in local sandbox (Docker Desktop stopped). Owner/CI must confirm full `npm test` with Postgres. Dedicated IP/`trust proxy` tests will be added and executed in `S6.1.10`.                                                                                                                                                                                           |
| `frontend/` | `npm run format:check` (`prettier --check .`)                                | **PASS** (exit 0)                                                               | `All matched files use Prettier code style!`                                                                                                                                                                                                                                                                                                                                                                  |
| `frontend/` | `npm run lint` (`eslint .`)                                                  | **PASS** (exit 0)                                                               | 0 errors, 0 warnings                                                                                                                                                                                                                                                                                                                                                                                          |
| `frontend/` | `npm run typecheck`                                                          | **PASS** (exit 0)                                                               | `tsconfig.app.json` + `tsconfig.node.json` clean                                                                                                                                                                                                                                                                                                                                                              |
| `frontend/` | `npm run build`                                                              | **PASS** (exit 0)                                                               | 2,379 client + 64 SSR modules; 17 HTML + `sitemap.xml` + `robots.txt`; `KB-P01..P11` **11/11 PASS**, `PRERENDER OK` _(note: Rollup logs 2 harmless `@__PURE__` comment placement notices from `zod@4.6.7` upstream dist)_                                                                                                                                                                                     |
| `frontend/` | `npm test` + `--maxWorkers=2` recovery run                                   | **176/176 files PASS across 2 runs** _(single-run CI confirmation recommended)_ | Run 1 (`npm test`, default Windows parallel forks): **165/176 files passed** (1,429 tests); 11 files hit Windows CPU/fork contention (7 `[vitest-pool-runner]: Timeout waiting for worker to respond` + 4 `findByRole`/`axe` timeout failures). Run 2 (`npx vitest run --maxWorkers=2` on all 11 files): **11/11 files, 169/169 tests PASS** (exit 0). Zero functional regressions across all 176 test files. |

---

## 4. S6.1.7b — DevDependencies Vulnerability Triage (`D-S6-M1-07` / `KG-S6-08`)

**Policy (`D-S6-M1-07`):** Upgrade non-breaking devDependencies; for test/lint tools requiring semver-major upgrades, record `ACCEPTED GAP` (`KG-S6-08`) with exposure rationale unless the tool runs on untrusted external input in CI.

### 4.1 Frontend (`frontend/`) — Full `npm audit` Post-`591c341`

- Commit `591c341` upgraded non-breaking devDependencies (`vitest` `4.1.10` → `4.1.12`, `@vitest/coverage-v8` `4.1.10` → `4.1.12`, `eslint-plugin-boundaries` `7.1.0` → `7.4.5`, `vite` `6.0.3` → `6.4.6`, `typescript-eslint` `8.65.0` → `8.75.0`).
- **Result (`npm audit` full):** **`found 0 vulnerabilities`** (0 critical, 0 high, 0 moderate, 0 low). All 4 baseline criticals (`eslint-plugin-boundaries`, `@boundaries/elements`, `cross-spawn`, `handlebars`) resolved.

### 4.2 Backend (`backend/`) — Full `npm audit` Triage (Post-`591c341` & Post-`S6.1.8`)

After non-breaking lockfile updates in `591c341` (eliminating `cross-spawn`, `handlebars`, `eslint-plugin-boundaries`) and `S6.1.8` (eliminating production `zod` & `@asteasolutions/zod-to-openapi`), **14 dev-only vulnerabilities** remain (3 critical, 1 high, 10 moderate). **Zero** non-breaking fixes remain (`isSemVerMajor: true` for all 14).

| Chain / Package                                                                                                      | Severity                        | Direct / Transitive                                                | Required Fix (Breaking)                                                     | Exposure & Production Impact                                                                                                                           | Status (`D-S6-M1-07`)                                |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `vitest` (`2.1.9`), `@vitest/coverage-v8` (`2.1.9`), `tinypool`                                                      | **Critical** (3)                | Direct (`vitest`, `@vitest/coverage-v8`) + transitive (`tinypool`) | Major upgrade `vitest@5.1.2` + `@vitest/coverage-v8@5.1.2`                  | Dev/CI test runner only; Vitest UI server is never started; never handles untrusted external input; excluded from `dist/` and production Docker image. | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |
| `vite` (via `vitest`)                                                                                                | **High** (1)                    | Transitive (via `vitest`)                                          | Major upgrade `vitest@5.1.2`                                                | Internal Vite runner inside Vitest only; dev server never exposed; excluded from production.                                                           | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |
| `@vitest/mocker`, `esbuild`, `vite-node`, `test-exclude`, `glob`, `minimatch` (via `vitest` / `@vitest/coverage-v8`) | **Moderate** (6)                | Transitive (via `vitest` / `@vitest/coverage-v8`)                  | Major upgrade `vitest@5.1.2` / `@vitest/coverage-v8@5.1.2`                  | Test runner & coverage tooling only; excluded from production.                                                                                         | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |
| `eslint` (`8.57.0`), `file-entry-cache`, `flat-cache`, `rimraf`, `glob`                                              | **Moderate** (4, `glob` shared) | Direct (`eslint`) + transitive                                     | Major upgrade `eslint@10.16.0` (flat config migration from `.eslintrc.cjs`) | Static linter on trusted repo files only; excluded from production.                                                                                    | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |

---

## 5. S6.1.8 — Backend Major Upgrade: `zod` v3→v4 & `@asteasolutions/zod-to-openapi` v7→v9

**Constraints Observed (`D-S6-08`):**

- Executed as an isolated change set (ready for single revertible commit on `dev`).
- Baseline snapshots captured **before** upgrade:
  - OpenAPI 3.1.0 baseline (`openapi.json` & `openapi.yaml`)
  - Validation error shape samples across 10 schema cases (`login`, `register`, `birthProfile`, `birthProfileId`, `locationSearch`, `createNatalChart`, `createNatalChartQuery`, `listChartsQuery`)
  - Full backend test baseline with Docker PostgreSQL (`postgres-test` on `:5432`): **106/106 files, 766/766 tests PASS** (105/106 in initial run + 1/1 `register.api.test.ts` rerun without concurrent FE eslint contention).

### 5.1 Package Upgrades (`backend/`)

| Package                          | Before (`S6.1.7`) | After (`S6.1.8`)                    | Manifest Range       |
| -------------------------------- | ----------------- | ----------------------------------- | -------------------- |
| `zod`                            | `3.25.76`         | **`4.6.7`** _(matches `frontend/`)_ | `^3.23.8` → `^4.6.7` |
| `@asteasolutions/zod-to-openapi` | `7.3.4`           | **`9.1.0`**                         | `^7.3.0` → `^9.1.0`  |

### 5.2 Backend Source Code Changes (8 files)

| File                                                                                   | Zod v4 Migration Change                                                                                                           |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `backend/src/config/env.config.ts`                                                     | `z.nativeEnum(Environment)` → `z.enum(Environment)`; `result.error.format()` → `z.treeifyError(result.error)`                     |
| `backend/src/modules/chart/infrastructure/content/interpretation-content.validator.ts` | `parseResult.error.errors` → `parseResult.error.issues`; `error.code === 'invalid_enum_value'` → `error.code === 'invalid_value'` |
| `backend/src/modules/chart/presentation/mappers/chart-response.mapper.ts`              | `z.record(z.unknown())` → `z.record(z.string(), z.unknown())`                                                                     |
| `backend/src/shared/http/problem-details.ts`                                           | `z.nativeEnum(ErrorCode)` → `z.enum(ErrorCode)`; `z.record(z.any())` → `z.record(z.string(), z.any())`                            |
| `backend/src/shared/http/warning.schema.ts`                                            | `z.record(z.any())` → `z.record(z.string(), z.any())`                                                                             |
| `backend/src/shared/middlewares/validate-body.middleware.ts`                           | `ZodSchema` → `z.ZodType`; `result.error.flatten()` → `z.flattenError(result.error)`                                              |
| `backend/src/shared/middlewares/validate-params.middleware.ts`                         | `ZodSchema` → `z.ZodType`; `result.error.flatten()` → `z.flattenError(result.error)`; `result.data as Request['params']`          |
| `backend/src/shared/middlewares/validate-query.middleware.ts`                          | `ZodSchema` → `z.ZodType`; `result.error.flatten()` → `z.flattenError(result.error)`; `result.data as Request['query']`           |

_(Regenerated `backend/openapi.json` and `backend/openapi.yaml` via `npm run generate:openapi`.)_

### 5.3 Contract Verification (OpenAPI Diff, Validation Error Shape, Swagger UI)

1. **OpenAPI 3.1.0 Diff (Baseline vs Post-`S6.1.8`):**
   - **0 breaking changes** across all endpoints, parameters, request/response schemas, and `required` arrays.
   - Only 2 non-breaking, fully explainable differences:
     1. `UserResponse.properties.createdAt`: gained `"format": "date-time"` (from `z.date()` — strictly more accurate OpenAPI 3.1.0 output from `zod-to-openapi@9.1.0`).
     2. Non-semantic key reordering of 4 schema definitions in `components.schemas` (`RegisterResponse`/`UserResponse`, `BirthProfileResponse`/`Warning`, `SearchLocationsResponse`/`LocationSuggestion`, `ChartResponse`/`InterpretationResponse`) due to parent-before-child traversal in `zod-to-openapi@9.1.0`.
2. **Validation Error Shape Diff:**
   - Error envelope `{ formErrors: string[], fieldErrors: Record<string, string[]> }` and RFC7807 `ProblemDetails` (`errorCode: "MALFORMED_REQUEST"`, mapped by `frontend/src/shared/lib/error-messages.ts`) are **100% preserved**.
   - All custom Vietnamese & English error messages (`Email không hợp lệ`, `Mật khẩu không được để trống`, `ID không hợp lệ`, `Invalid date format (YYYY-MM-DD)`, `Date must be in YYYY-MM-DD format`, etc.) are **100% identical**.
   - Only Zod's built-in default English fallback strings updated to Zod v4 standard phrasing (e.g., `"Invalid UUID"` vs `"Invalid uuid"`) — not relied upon by FE.
3. **Swagger UI Verification:**
   - `GET /docs/` → `200 OK` (renders `AstroViet API Docs` + Swagger UI bundle).
   - `GET /docs/swagger-ui-init.js` → `200 OK` (embeds regenerated `"openapi": "3.1.0"` document).

### 5.4 Post-`S6.1.8` Audit & Quality Gate Results (Local Agent Execution)

| Package     | Gate / Command                                                                      | Result                                           | Details                                                                                                                    |
| ----------- | ----------------------------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `backend/`  | `npm audit --omit=dev`                                                              | **PASS** (exit 0)                                | **`found 0 vulnerabilities`** (0 critical, 0 high, 0 moderate)                                                             |
| `backend/`  | `npm audit` (full)                                                                  | **14 dev-only**                                  | 3 critical, 1 high, 10 moderate — all triaged as `ACCEPTED GAP` (`KG-S6-08`) in §4.2                                       |
| `backend/`  | `npm run format:check` (`prettier --check .`)                                       | **PASS** (exit 0)                                | `All matched files use Prettier code style!`                                                                               |
| `backend/`  | `npm run lint` (`eslint . --ext .ts`)                                               | **PASS** (exit 0)                                | 0 errors, 3 pre-existing `import/no-named-as-default-member` warnings in `jwt-token.adapter.ts`                            |
| `backend/`  | `npm run typecheck` (`tsc --noEmit`)                                                | **PASS** (exit 0)                                | Clean                                                                                                                      |
| `backend/`  | `npm run build` (`tsc -p tsconfig.json`)                                            | **PASS** (exit 0)                                | Clean                                                                                                                      |
| `backend/`  | `npm run generate:openapi`                                                          | **PASS** (exit 0)                                | `openapi.json` & `openapi.yaml` regenerated cleanly                                                                        |
| `backend/`  | Full `npm test` (w/ Docker `postgres-test`)                                         | **PASS** (exit 0)                                | **106/106 files, 766/766 tests PASS** (all unit, golden JPL, 15 API, and 7 integration suites green)                       |
| `frontend/` | `npm audit --omit=dev` & `npm audit` (full)                                         | **PASS** (exit 0)                                | **`found 0 vulnerabilities`** (both prod and full)                                                                         |
| `frontend/` | `npm run lint` (`eslint .`)                                                         | **PASS** (exit 0)                                | 0 errors, 0 warnings                                                                                                       |
| `frontend/` | `npm run format:check` (`prettier --check .`)                                       | **PASS** (exit 0)                                | `All matched files use Prettier code style!`                                                                               |
| `frontend/` | `npm run typecheck`                                                                 | **PASS** (exit 0)                                | `tsconfig.app.json` + `tsconfig.node.json` clean                                                                           |
| `frontend/` | E2E real-backend (`npm run test:e2e`) & rollback test (`git revert` on temp branch) | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** | Pending Owner commit of `S6.1.8`, temp-branch `git revert` check, and Playwright real-backend E2E + GitHub Actions CI run. |

---

## 6. Milestone Exit Criteria Tracker (`EC-S6-01` .. `EC-S6-05*`)

| EC             | Tiêu chí                                                                                  | Lệnh / Bằng chứng                                                                 | Người chạy                              | Trạng thái                                   | Ghi chú tiến độ                                                                                                                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **EC-S6-01**   | `LICENSE` AGPL-3.0; SPDX nhất quán; README đúng; liên kết mã nguồn + attribution trong UI | `ls LICENSE`; `grep license` trong 2 `package.json`; test footer; ảnh chụp footer | Agent + Owner                           | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Chưa thực hiện (`S6.1.1`, `S6.1.3`, `S6.1.4`, `S6.1.5`)                                                                                                                                                                      |
| **EC-S6-02**   | Provenance audit hoàn tất; record hết blocking; kiểm kê giấy phép                         | Nội dung `swisseph-license-record.md`; bảng kiểm kê; `content-license-record.md`  | Agent + Owner                           | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Chưa thực hiện (`S6.1.2`, `S6.1.6`)                                                                                                                                                                                          |
| **EC-S6-03**   | `npm audit --omit=dev` từng package sạch critical/high có bản sửa; OQ-S6-09 giải quyết    | Log audit BE, FE, root; `npm ls`                                                  | Agent (local PASS) · Owner/CI pending   | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | `OQ-S6-09`, `S6.1.7`, `S6.1.7b`, `S6.1.8` hoàn tất cục bộ: **BE `npm audit --omit=dev` = 0**, **FE `npm audit` (full & prod) = 0**, BE devDeps triaged (`KG-S6-08`). Chờ Owner review & xác nhận `KG-S6-08` + CI.            |
| **EC-S6-04**   | Rate limit cho 5 nhóm endpoint, 429 + `Retry-After`; `trust proxy` đúng                   | Kết quả test BE; test FE 429; OpenAPI diff                                        | CI + Owner                              | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Chưa thực hiện (`S6.1.9`, `S6.1.10`, `S6.1.11`)                                                                                                                                                                              |
| **EC-S6-05\*** | Toàn bộ lint/typecheck/format/build/test BE+FE không thấp hơn baseline S6.1.0             | Log đầy đủ trước/sau; CI run                                                      | Agent (local PASS) · CI + Owner pending | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Sau `S6.1.8`: BE lint/format/typecheck/build/openapi PASS + **full `npm test` 106/106 files, 766/766 tests PASS** w/ Postgres; FE lint/format/typecheck PASS. Chờ Owner commit, FE real-backend E2E & GitHub Actions CI run. |

\*Tiêu chí regression chung cấp milestone M1 (không thuộc danh sách `EC-S6` cấp sprint).

---

## 7. Pending Next Steps (After Owner Review)

1. Owner reviews `S6.1.7b` triage (`KG-S6-08`) and `S6.1.8` changes (uncommitted on `dev`), approves OpenAPI diff (§5.3), optionally runs real-backend E2E + temp-branch `git revert` check, and commits `S6.1.8` as an atomic commit (plus the Sprint 6 docs/matrix).
2. Next tasks per M1 Plan §6:
   - **`S6.1.9` (`[BE][FE]`):** In-memory rate limiting for 5 endpoint groups + HTTP 429 (`RATE_LIMITED`, `Retry-After`) + FE error messages & refresh loop guard.
   - **`S6.1.10` (`[BE]`):** Make `trust proxy` env-configurable (default disabled) + `X-Forwarded-For` spoofing tests.
   - **`S6.1.11` (`[BE]`):** GeoNames lookup caching / Known Gap evaluation.
