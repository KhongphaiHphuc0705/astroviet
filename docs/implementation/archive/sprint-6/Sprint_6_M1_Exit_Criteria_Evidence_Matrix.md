# Sprint 6 · M1 — Exit Criteria & Evidence Matrix

| Trường                    | Giá trị                                                                                                                                                                                                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Milestone                 | Sprint 6 · M1 — Licensing, Compliance & Security Hardening                                                                                                                                                                                                           |
| Parent Plan               | `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` (v1.3)                                                                                                                                                                                    |
| Milestone Plan            | `Sprint_6_M1_Licensing_Compliance_Security_Hardening_Plan.md` (v1.2 — **đã xoá khi đóng M1** tại `f997809` theo Parent Plan §10 DoD #5)                                                                                                                              |
| Branch / Baseline Git     | `dev@6d0b196` → **`dev@f997809`** (matching `main@e5de655` / tag `v0.5.0`; 16 commits `591c341..f997809` + M1 review fixup commit)                                                                                                                                   |
| Verified CI Runs          | **Backend CI (#488):** [48298076398](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48298076398) (`f997809`, PASS) · **Frontend CI (#401):** [48298076541](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48298076541) (`f997809`, PASS) |
| Last Updated              | 2026-12-09 (M1 Review Corrections)                                                                                                                                                                                                                                   |
| Environment (Local Agent) | Windows · Node `v22.18.0` · npm `10.9.3` · Docker PostgreSQL `postgres:16-alpine` (`postgres-test` on `:5432`)                                                                                                                                                       |
| Current Milestone Status  | `READY FOR OWNER SIGN-OFF` — All M1 tasks (`S6.1.0`–`S6.1.13`) + M1 review fixes implemented; CI `#488` (BE) & `#401` (FE+E2E) PASS at `f997809`                                                                                                                     |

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

| Chain / Package                                                                                                      | Severity                      | Direct / Transitive                                                | Required Fix (Breaking)                                                                                                                                                                                       | Exposure & Production Impact                                                                                                                           | Status (`D-S6-M1-07`)                                |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `vitest` (`2.1.9`), `@vitest/coverage-v8` (`2.1.9`), `tinypool`                                                      | **Critical** (3)              | Direct (`vitest`, `@vitest/coverage-v8`) + transitive (`tinypool`) | Major upgrade `vitest@^4.1.12` + `@vitest/coverage-v8@^4.1.12` _(cùng bản FE; Owner đã mô phỏng lockfile: giảm 14 → 5 moderate, không cần lên `5.x`; vẫn là major `2→4` có thể cần chỉnh `vitest.config.ts`)_ | Dev/CI test runner only; Vitest UI server is never started; never handles untrusted external input; excluded from `dist/` and production Docker image. | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |
| `vite` (via `vitest`)                                                                                                | **High** (1)                  | Transitive (via `vitest`)                                          | Major upgrade `vitest@^4.1.12`                                                                                                                                                                                | Internal Vite runner inside Vitest only; dev server never exposed; excluded from production.                                                           | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |
| `@vitest/mocker`, `esbuild`, `vite-node`, `test-exclude`, `glob`, `minimatch` (via `vitest` / `@vitest/coverage-v8`) | **Moderate** (6)              | Transitive (via `vitest` / `@vitest/coverage-v8`)                  | Major upgrade `vitest@^4.1.12` / `@vitest/coverage-v8@^4.1.12`                                                                                                                                                | Test runner & coverage tooling only; excluded from production.                                                                                         | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |
| `eslint` (`8.57.0`), `file-entry-cache`, `flat-cache`, `rimraf`, `glob`                                              | **Moderate** (5 incl. `glob`) | Direct (`eslint`) + transitive                                     | Major upgrade `eslint@9/10` (flat config migration from `.eslintrc.cjs`)                                                                                                                                      | Static linter on trusted repo files only; excluded from production.                                                                                    | `ACCEPTED GAP` (`KG-S6-08` — pending Owner sign-off) |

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

## 6. S6.1.9, S6.1.10 & S6.1.11 — Rate Limiting, Configurable `trust proxy` & GeoNames TTL Cache

### 6.1 S6.1.9 — In-Memory Rate Limiting (`D-S6-12`, `D-S6-M1-01`, `D-S6-M1-02`, `KG-S6-07`)

- **Backend implementation (zero new npm dependencies):**
  - `backend/src/shared/errors/app-error.ts`: added `TooManyRequestsError` (`statusCode = 429`, `errorCode = ErrorCode.RATE_LIMIT_EXCEEDED`, optional `retryAfterSeconds`) matching `REST_API_Specification.md` §8/§9.
  - `backend/src/shared/middlewares/error-handler.middleware.ts`: emits `Retry-After` HTTP header on `TooManyRequestsError` responses alongside RFC7807 `application/problem+json`.
  - `backend/src/shared/middlewares/rate-limit.middleware.ts`: bounded (`maxKeys = 10_000`) in-memory fixed-window limiter with composite key support and injectable clock (`now`). Configured 5 endpoint groups wired via `composition-root.ts` into `auth.routes.ts`, `chart.routes.ts`, `location.routes.ts` (with `/live`, `/ready`, `/health` exempt):
    1. `POST /api/v1/auth/login`: `10 req / 15 min` — keyed by `IP` + normalized `email` (RAM only).
    2. `POST /api/v1/auth/register`: `5 req / 1 hour` — keyed by `IP`.
    3. `POST /api/v1/auth/refresh`: `60 req / 15 min` — keyed by `IP`.
    4. `POST /api/v1/charts/natal`: `30 req / 1 min` — keyed by `IP` + `userId` (`req.user.sub` when authenticated).
    5. `GET /api/v1/locations/search`: `30 req / 1 min` — keyed by `IP`.
  - **OpenAPI updated (`auth.openapi.ts`, `chart.openapi.ts`, `location-search.openapi.ts`):** all 5 endpoints document HTTP `429` (`application/problem+json`, `ProblemDetails`) with `Retry-After` response header; verified programmatically against regenerated `backend/openapi.json`.
  - **Known Gap (`KG-S6-07`):** in-memory counters reset on process restart and are not shared across multiple workers/replicas (`D-S6-12`; revisit in M5/M6 if multi-replica host chosen).
- **Frontend implementation:**
  - `frontend/src/shared/lib/error-messages.ts`: added Vietnamese message for `RATE_LIMIT_EXCEEDED` (`"Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút."`) and registered as known business error.
  - `frontend/src/shared/api/client.ts`: parses `Retry-After` header onto `ApiError.retryAfter`.
  - `frontend/src/shared/api/auth-refresh-coordinator.ts`: enforces cooldown (`rateLimitedUntil` driven by `retryAfter` or 5s fallback) when `/api/v1/auth/refresh` returns `429`, preventing refresh retry loops across concurrent or subsequent 401s.
  - `frontend/src/pages/auth/login/page.tsx`: renders `RATE_LIMIT_EXCEEDED` clearly via existing `Alert` + `getErrorMessage`.

### 6.2 S6.1.10 — Configurable `trust proxy` (`TRUST_PROXY` Env)

- `backend/src/config/env.config.ts`: added `parseTrustProxy(raw?: string)` and `TRUST_PROXY` env field (default: `false` — never trusts spoofed `X-Forwarded-For` when directly exposed; supports `false`/`0`, `true`, hop counts `1`/`2`, or subnet presets like `loopback`). Also added `RATE_LIMIT_ENABLED` (default: `true`; set `'false'` in `vitest.config.ts` for legacy unrelated API tests while dedicated rate-limit API tests explicitly pass `rateLimitEnabled: true`).
- `backend/src/app.ts`: replaced hardcoded `app.set('trust proxy', 1)` with `app.set('trust proxy', config.TRUST_PROXY)`.
- `backend/.env.example`: documented `TRUST_PROXY` values per deployment topology and `RATE_LIMIT_ENABLED`.

### 6.3 S6.1.11 — GeoNames Short-Lived In-Memory TTL Cache (`D-S6-M1-03`)

- `backend/src/modules/birth-profile/infrastructure/adapters/geonames-location-search.adapter.ts`: added bounded LRU + TTL in-memory cache (`cacheTtlMs = 10 min`, `cacheMaxEntries = 500`, keyed by normalized `query.trim().toLowerCase().replace(/\s+/g, ' ')`) caching raw validated `GeoNameItem[]` responses so repeated searches reuse GeoNames HTTP results while still resolving `timezoneProvider.resolveHistorical(coordinates, dateContext)` accurately per caller's `dateContext`. Errors are never cached.

### 6.4 Post-`S6.1.9–S6.1.11` Quality & Test Gate Results (Local Agent Execution)

| Package     | Gate / Command                                                     | Result            | Details                                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `backend/`  | `npm run format:check` (`prettier --check .`)                      | **PASS** (exit 0) | `All matched files use Prettier code style!`                                                                                                                                   |
| `backend/`  | `npm run lint` (`eslint . --ext .ts`)                              | **PASS** (exit 0) | 0 errors, 3 pre-existing warnings in `jwt-token.adapter.ts`                                                                                                                    |
| `backend/`  | `npm run typecheck` & `npm run build` & `npm run generate:openapi` | **PASS** (exit 0) | Clean; all 5 endpoints verified with `429` + `Retry-After` in `openapi.json`                                                                                                   |
| `backend/`  | Full `npm test` (w/ Docker `postgres-test`)                        | **PASS** (exit 0) | **109/109 files, 789/789 tests PASS** (+3 new test files, +23 tests: `trust-proxy.config`, `rate-limit.middleware`, `rate-limit-and-trust-proxy.api`, +4 GeoNames cache tests) |
| `frontend/` | `npm run format:check` (`prettier --check .`)                      | **PASS** (exit 0) | `All matched files use Prettier code style!`                                                                                                                                   |
| `frontend/` | `npm run lint` (`eslint .`) & `npm run typecheck`                  | **PASS** (exit 0) | 0 errors, 0 warnings                                                                                                                                                           |
| `frontend/` | `npm run build` (incl. SSR prerender `KB-P01..P11`)                | **PASS** (exit 0) | 11/11 `PRERENDER OK`                                                                                                                                                           |
| `frontend/` | Full `npx vitest run --maxWorkers=2` (single run)                  | **PASS** (exit 0) | **176/176 files, 1,520/1,520 tests PASS** (+3 tests: `error-messages`, `client` 429 + refresh cooldown, `LoginPage` 429 Alert)                                                 |

---

## 7. S6.1.1, S6.1.2 & S6.1.4 — Licensing, Provenance Audit & Third-Party Notices

### 7.1 S6.1.1 — `LICENSE` & SPDX Alignment (`D-S6-17`, `D-S6-19`)

- Added verbatim official SPDX/FSF **GNU Affero General Public License v3.0 (`AGPL-3.0-only`)** text to root `LICENSE` (`34,020` bytes, 235 lines).
- Added `"license": "AGPL-3.0-only"` to both `backend/package.json` and `frontend/package.json` (repo has no root `package.json`).
- Updated `README.md` License section from MIT to `AGPL-3.0-only` with `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)` (`D-S6-19`) and working links to `LICENSE` and `THIRD_PARTY_NOTICES.md`.

### 7.2 S6.1.2 — Provenance Audit & Production Dependency License Inventory

- Completed `docs/legal/swisseph-license-record.md` (removed blocking status; recorded technical review disclaimer — not legal advice — and Astrodienst AG's dual-licensing model: **AGPL** vs **Professional License**; explicitly recorded that **AGPL (`AGPL-3.0-only`) has been chosen prior to go-live** and monetization does not automatically trigger a paid license so long as the entire project stays under AGPL/compatible with public source):
  - Verified `swisseph-wasm@0.1.0` (`GPL-3.0-or-later`, Copyright (C) 2024 prolaxu), tarball `LICENSE`, WASM artifacts (`wasm/swisseph.wasm`, `wasm/swisseph.js`, `wasm/swisseph.data`).
  - Verified runtime C library version via `swe.version()`: **`2.10.03`**.
  - Verified bundled ephemeris files in `wasm/swisseph.js`: `/sweph/sepl_18.se1`, `/sweph/semo_18.se1`, `/sweph/seas_18.se1` (`1800–2399 CE`, NASA JPL DE431-derived).
  - Verified **0 DE441 binary files** in repo (only 5 small JSON golden reference fixtures queried from NASA JPL Horizons API, public domain, test-only).
- Created `docs/legal/dependency-license-inventory.md` auditing **281/281 production packages** (`153` backend + `128` frontend):
  - **Backend (153):** `MIT` (127), `BSD-3-Clause` (10), `ISC` (7), `Apache-2.0` (4), `Unlicense` (2), `BSD-2-Clause` (1), `0BSD` (1), `GPL-3.0-or-later` (1: `swisseph-wasm@0.1.0`). **0 incompatible or unknown licenses.**
  - **Frontend (128):** `MIT` (126), `ISC` (2). **0 flagged licenses.**
  - **Static asset remediation (`KG-S6-09` — RESOLVED):** `frontend/src/assets/background/pngtree-15731971.jpg` was **removed from `HEAD`**, replaced in `AuthLayout` with an original pure-CSS celestial backdrop, and **purged from full git history** across `main`, `dev`, and tags `v0.3.0`/`v0.4.0`/`v0.5.0` via `git filter-repo --invert-paths` (after confirming neither Pngtree Free nor Premium permits raw asset redistribution in a public repo; `git rev-list --objects --branches --tags` confirms **0** matches).

### 7.3 S6.1.4 — Public Corresponding Source Paths & `THIRD_PARTY_NOTICES.md`

- Verified monorepo remote `https://github.com/KhongphaiHphuc0705/astroviet` contains both `backend/` and `frontend/` source trees; added explicit **Source Code & Corresponding Source (AGPL-3.0 §13)** section in `README.md` pointing directly to `backend/` and `frontend/`.
- Created root `THIRD_PARTY_NOTICES.md` covering `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)`, Swiss Ephemeris (Astrodienst AG), `swisseph-wasm` (`GPL-3.0-or-later`), NASA JPL Horizons test fixtures, GeoNames (`CC-BY-4.0`), `geo-tz` (`MIT`) / `timezone-boundary-builder` (OpenStreetMap `ODbL-1.0`), self-hosted web fonts (`Newsreader`, `Inter`, `IBM Plex Mono` under `OFL-1.1`), notable Apache-2.0/BSD libraries, and the pending `pngtree-15731971.jpg` asset verification notice.

### 7.4 S6.1.3 — Shared Legal Footer (`AGPL-3.0 §13` & GeoNames `CC-BY 4.0`, `D-S6-M1-04`)

- Created shared presentational component `frontend/src/shared/ui/SiteFooter/index.tsx` using centralized URLs in `frontend/src/shared/config/constants.ts` (`SOURCE_REPO_URL`, `GEONAMES_URL`). No new routes added.
- Wired `SiteFooter` into all 3 shared layouts (`MarketingLayout` with `"Kiến thức"` leading link inside `<nav aria-label="Chân trang">`, `AppLayout`, and `AuthLayout` with `variant="overlay"`).
- Tests added & verified locally:
  - `SiteFooter.test.tsx` (4/4 PASS, including `vitest-axe` 0 violations in both `default` and `overlay` variants)
  - `AppLayout.test.tsx` (17/17 PASS), `MarketingLayout.test.tsx` (12/12 PASS, preserving `KB-U-nav-3` & `KB-U-nav-6`), `AuthLayout.test.tsx` (1/1 PASS), `entry-server.test.tsx` (10/10 PASS)
  - Added Playwright E2E smoke check in `frontend/e2e/layout.spec.ts` (pending Owner E2E run).
  - Full `frontend` `npm run build` + SSR prerender (`KB-P01..KB-P11` 11/11 `PRERENDER OK`) PASS.

### 7.5 S6.1.5 — README & Roadmap Synchronization (`D-S6-09`, `KG-F6-24`)

- Fully synced root `README.md`:
  - Removed `(Planned)` from Frontend stack; aligned badges (`Express-4.x`, `React-18.x`, `AGPL-3.0-only`) and actual monorepo architecture (`backend/` + `frontend/`).
  - Documented 5-group in-memory rate limiting behavior (`429` + `RATE_LIMIT_EXCEEDED` + `Retry-After`), `TRUST_PROXY` default `false`, and GeoNames TTL cache; removed `Rate Limiting` from Planned roadmap.
  - Added exact Knowledge Base roadmap statement per `D-S6-09`: _"Knowledge Base MVP đã hoàn tất ở Frontend Sprint F6. Backend/CMS không thuộc phạm vi MVP."_
  - Resolved `KG-F6-24` (root `README.md` MIT/missing `LICENSE`/outdated Sprint 5 Knowledge Base roadmap) and linked `docs/legal/content-license-record.md`.

### 7.6 S6.1.6 — Content License Record (`D-S6-10`, `D-S6-16`, `D-S6-19`)

- Created `docs/legal/content-license-record.md` covering:
  - Scope: 252 Vietnamese chart interpretations (`backend/prisma/content/interpretations.vi.json`, `v1.0`, `Hybrid`), 15 Vietnamese KB articles (`frontend/src/features/knowledge-base/content/**/*.md`), and third-party datasets/assets.
  - Provenance & ownership (`D-S6-16`, `D-S6-19`): Owner confirmation (2026-12-08) that no third-party works were copied; `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)`; cautious `Hybrid` scope (reserving rights strictly to AstroViet's editorial selection/arrangement/editing).
  - Default **All Rights Reserved** (`D-S6-10`) and explicit coexistence terms with `AGPL-3.0-only` code in the public monorepo (seed/build distribution permissions vs no unauthorized republication; clean separation for AGPL code forks).
    - Future Creative Commons option notes (`CC-BY-NC-SA-4.0` / `CC-BY-SA-4.0`) and `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` flags for independent legal enforcement review.
- Added low-cost technical & licensing separation mitigations for `KG-S6-10` (deferring paid private content repo until justified):
  - Created root `CONTENT_LICENSE.md` explicitly separating editorial content (`All Rights Reserved`) from `AGPL-3.0-only` code.
  - Added top-level `_license` field to `backend/prisma/content/interpretations.vi.json` and allowed optional non-empty `_license` in strict `InterpretationContentFileSchema`.
  - Added non-rendering CommonMark license header (`[//]: # "..."`) to the top of all 15 Knowledge Base Markdown files (`frontend/src/features/knowledge-base/content/**/*.md`), preserving 0 lint violations (L1–L6) and clean SSR HTML output.
  - Externalized seed path resolution via `CONTENT_DIR` (`resolveInterpretationContentPath`, precedence `--file` > `CONTENT_DIR` > `prisma/content`) in `backend/prisma/seed-content.ts`, `backend/src/config/env.config.ts`, `backend/.env.example`, and contract/E2E content readers.

### 7.7 S6.1.12 — CI Production Dependency Audit Warning Gate & Dependabot (`D-S6-M1-05`)

- `.github/workflows/backend-ci.yml`: added non-blocking warning-only step `Security Audit (Production Dependencies — Warning Only)` (`continue-on-error: true`, running `npm audit --omit=dev --audit-level=high` and emitting `::warning::` annotation on findings).
- `.github/workflows/frontend-ci.yml`:
  - Added matching non-blocking warning-only step `Security Audit (Production Dependencies — Warning Only)` (`working-directory: frontend`, `continue-on-error: true`).
  - Added explicit `TRUST_PROXY=false` and `RATE_LIMIT_ENABLED=false` to the real-backend E2E `.env` block so sequential Playwright E2E specs registering users from `127.0.0.1` do not hit the 5 req/hour IP registration rate limit.
- `.github/dependabot.yml`: added grouped weekly minor/patch Dependabot updates for `/backend` and `/frontend` (plus monthly `github-actions`), targeting `dev` with `[chore]` commit prefix matching `commitlint`.
- Local validation: all 3 YAML files parsed cleanly with `yaml`; both `backend/` and `frontend/` `npm audit --omit=dev --audit-level=high` exited `0` (`found 0 vulnerabilities`).

### 7.8 S6.1.13 — Milestone M1 Closure Deliverables

- Created Sprint 6 Known Gaps Registry: `docs/implementation/archive/sprint-6/Sprint_6_Known_Gaps_Registry.md` (tracking `KG-S6-07`, `KG-S6-08`, `KG-S6-09`, upcoming `KG-S6-01..06`, and closing `KG-F6-24` & `KG-F6-08`).
- Removed temporary milestone plan file `docs/implementation/Sprint_6_M1_Licensing_Compliance_Security_Hardening_Plan.md` per Parent Plan §10 DoD #5 (only permanent archive artifacts retained in `docs/implementation/archive/sprint-6/`).

### 7.9 Complete M1 Commit Index (`dev` Branch — Post-`git filter-repo` Purge)

> **History Rewrite Note (`KG-S6-09`):** Purging `frontend/src/assets/background/pngtree-15731971.jpg` via `git filter-repo` rewrote commit SHAs across `main`, `dev`, and tags `v0.3.0`/`v0.4.0`/`v0.5.0`. Pre-purge SHAs are preserved in parentheses for traceability to GitHub Actions runs `#488`/`#401` (`f997809`).

| Commit (Post-Purge)   | Task(s)                                 | Description                                                                                                                                                                                                                                                     |
| --------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `7e6d8fc` (`591c341`) | Pre-`S6.1.0`, `S6.1.7`, FE `S6.1.7b`    | Remove empty root lockfile and upgrade non-breaking deps                                                                                                                                                                                                        |
| `dae17c8` (`37d99f1`) | `S6.1.8`                                | Atomic backend upgrade `zod` v3→v4 (`4.6.7`) & `zod-to-openapi` v7→v9 (`9.1.0`)                                                                                                                                                                                 |
| `4203ccd` (`45b44af`) | Docs                                    | Add Sprint 6 plans and M1 Evidence Matrix (`S6.1.7b`, `S6.1.8`)                                                                                                                                                                                                 |
| `fe8f037` (`1c707e5`) | `S6.1.10`                               | Make Express `trust proxy` configurable via `TRUST_PROXY` env (default `false`)                                                                                                                                                                                 |
| `f3d4a76` (`d4e402b`) | `S6.1.9`                                | Add in-memory rate limiting (5 endpoint groups, OpenAPI 429) & FE 429 refresh guard                                                                                                                                                                             |
| `ee422df` (`ad0acdd`) | `S6.1.11`                               | Add short-lived LRU + TTL cache for GeoNames location search                                                                                                                                                                                                    |
| `a2a9648` (`317fe39`) | Docs                                    | Update M1 Evidence Matrix for `S6.1.9`–`S6.1.11`                                                                                                                                                                                                                |
| `88ad025` (`bbf7002`) | `S6.1.1`                                | Add verbatim AGPL-3.0-only `LICENSE` and package SPDX fields                                                                                                                                                                                                    |
| `2596557` (`58a8506`) | `S6.1.2`                                | Complete Swiss Ephemeris provenance audit and 281-pkg production license inventory                                                                                                                                                                              |
| `a3430d1` (`72959b9`) | `S6.1.4`                                | Add `THIRD_PARTY_NOTICES.md` and monorepo Corresponding Source paths in `README.md`                                                                                                                                                                             |
| `984b2e5` (`2f90715`) | Docs                                    | Update M1 Evidence Matrix for `S6.1.1`, `S6.1.2`, `S6.1.4`                                                                                                                                                                                                      |
| `b5df578` (`310105f`) | `S6.1.3`                                | Add shared `SiteFooter` (AGPL §13 "Mã nguồn" + GeoNames CC-BY) across 3 layouts                                                                                                                                                                                 |
| `5b0e77a` (`df7c0ef`) | `S6.1.5`                                | Sync root `README.md` with MVP architecture, rate limiting, `D-S6-09` & `KG-F6-24`                                                                                                                                                                              |
| `75aa349` (`d85146b`) | `S6.1.6`                                | Add `docs/legal/content-license-record.md` (`D-S6-10`, `D-S6-16`, `D-S6-19`)                                                                                                                                                                                    |
| `b2a8a14` (`a16750c`) | Docs                                    | Update M1 Evidence Matrix for `S6.1.3`, `S6.1.5`, `S6.1.6`                                                                                                                                                                                                      |
| `64e7cfb` (`f997809`) | `S6.1.12`, `S6.1.13`                    | CI warning-only `npm audit` gate, E2E rate-limit env, `.github/dependabot.yml`, Known Gaps Registry, Matrix & removal of temp M1 plan                                                                                                                           |
| _(HEAD on `dev`)_     | M1 Review Fixes + `KG-S6-09`/`KG-S6-10` | Fix Swiss Ephemeris AGPL dual-license wording, add CI `#488`/`#401`, bump Plan `v1.3`, fix `KG-S6-08`, replace `pngtree` img & purge git history (`KG-S6-09` RESOLVED), add `CONTENT_LICENSE.md` + JSON `_license` + KB MD headers + `CONTENT_DIR` (`KG-S6-10`) |

### 7.10 GitHub Actions CI Verification (`dev@f997809`)

| Workflow                            | Run #  | Commit    | Status   | Evidence URL                                                             |
| ----------------------------------- | ------ | --------- | -------- | ------------------------------------------------------------------------ |
| **Backend CI** (`backend-ci.yml`)   | `#488` | `f997809` | **PASS** | https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48298076398 |
| **Frontend CI** (`frontend-ci.yml`) | `#401` | `f997809` | **PASS** | https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48298076541 |

---

## 8. Milestone Exit Criteria Tracker (`EC-S6-01` .. `EC-S6-05*`)

| EC             | Tiêu chí                                                                                  | Lệnh / Bằng chứng                                                                            | Người chạy                                           | Trạng thái                                        | Ghi chú tiến độ                                                                                                                                                                                                                                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **EC-S6-01**   | `LICENSE` AGPL-3.0; SPDX nhất quán; README đúng; liên kết mã nguồn + attribution trong UI | `ls LICENSE`; `grep license` trong 2 `package.json`; test footer; CI `#401`; ảnh chụp footer | Agent + CI `#401` · Owner visual pending             | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`      | `S6.1.1`, `S6.1.3`, `S6.1.4`, `S6.1.5` PASS cục bộ & CI `#401` (gồm E2E footer smoke); repo GitHub đã xác nhận Public. Chỉ còn xác nhận thị giác ảnh chụp footer từ Owner.                                                                                                                                                |
| **EC-S6-02**   | Provenance audit hoàn tất; record hết blocking; kiểm kê giấy phép                         | Nội dung `swisseph-license-record.md`; bảng kiểm kê; `content-license-record.md`             | Agent (local PASS) · Owner + Legal pending           | `PASS WITH KNOWN GAPS` _(pending Owner sign-off)_ | Đã sửa đúng mô hình dual-license Astrodienst (AGPL vs Professional License; chọn AGPL trước go-live), 281/281 prod deps = 0 xung đột, xoá `pngtree-15731971.jpg` khỏi `HEAD` (`KG-S6-09` còn lịch sử git), và gắn cảnh báo tư vấn pháp lý trước go-live cho seed JSON `All Rights Reserved` trong repo AGPL (`KG-S6-10`). |
| **EC-S6-03**   | `npm audit --omit=dev` từng package sạch critical/high có bản sửa; OQ-S6-09 giải quyết    | Log audit BE, FE, root; CI `#488` & `#401`                                                   | Agent + CI `#488`/`#401` · Owner sign-off `KG-S6-08` | `PASS WITH KNOWN GAPS` _(pending Owner sign-off)_ | BE `npm audit --omit=dev` = **0**, FE `npm audit` = **0**, bước CI warning audit (`S6.1.12`) xanh trên cả `#488` & `#401`. `KG-S6-08` đã cập nhật đúng lộ trình nâng `vitest@^4.1.12` (giảm 14 → 5 moderate `eslint@8`).                                                                                                  |
| **EC-S6-04**   | Rate limit cho 5 nhóm endpoint, 429 + `Retry-After`; `trust proxy` đúng                   | Kết quả test BE; test FE 429; OpenAPI diff; CI `#488` & `#401`                               | Agent + CI `#488` & `#401`                           | **`PASS`**                                        | `S6.1.9`–`S6.1.11` xanh cục bộ & xác minh trên GitHub Actions CI Backend `#488` và Frontend `#401` (`f997809`).                                                                                                                                                                                                           |
| **EC-S6-05\*** | Toàn bộ lint/typecheck/format/build/test BE+FE không thấp hơn baseline S6.1.0             | Log đầy đủ trước/sau; CI `#488` & `#401`                                                     | Agent + CI `#488` & `#401`                           | **`PASS`**                                        | Verified green on GitHub Actions at `f997809`: **Backend CI `#488`** (109/109 files, 789/789 tests w/ Postgres) & **Frontend CI `#401`** (full unit/component suite, SSR prerender build, real-backend Playwright E2E). Re-run local checks after M1 review fixes.                                                        |

\*Tiêu chí regression chung cấp milestone M1 (không thuộc danh sách `EC-S6` cấp sprint).

---

## 9. Owner Sign-Off & Closure Checklist (Before Merging `dev` → `main` & Starting M2)

- [x] Commit & push `S6.1.12` (`.github/workflows/*`, `.github/dependabot.yml`) và `S6.1.13` (`Sprint_6_Known_Gaps_Registry.md`, Matrix, xoá plan tạm M1) lên `dev` (`f997809`).
- [x] Ghi lại GitHub Actions CI run URLs xanh trên `f997809`: **Backend CI `#488`** (`48298076398`) và **Frontend CI `#401`** (`48298076541`, gồm full FE tests + SSR build + Playwright E2E real-backend + bước audit cảnh báo `S6.1.12`).
- [x] Xác nhận repo GitHub đang ở chế độ Public (đáp ứng AGPL §13); thay `pngtree-15731971.jpg` bằng nền CSS thuần trong `AuthLayout` và xoá sạch khỏi lịch sử git bằng `git filter-repo` (`KG-S6-09` RESOLVED).
- [x] Triển khai lớp giảm thiểu chi phí thấp `KG-S6-10` (`CONTENT_LICENSE.md`, `_license` trong JSON seed, ghi chú đầu 15 bài KB, biến `CONTENT_DIR`) và gom toàn bộ chỉnh sửa review M1 vào 1 commit trên `dev`.
- [ ] Xác nhận GitHub Actions CI (`backend-ci.yml` + `frontend-ci.yml`) xanh sau khi force-push lịch sử đã làm sạch & commit review M1.
- [ ] Owner xác nhận thị giác (ảnh chụp footer có `"Mã nguồn"` & `"GeoNames"`) và ghi nhận kế hoạch tư vấn pháp lý trước go-live (`KG-S6-10`).
- [ ] Owner sign-off cuối cùng cho `KG-S6-08`, đóng M1 (`PASS WITH KNOWN GAPS`) và merge `dev` → `main` trước khi mở **Sprint 6 · M2 (Privacy & Legal Minimum)**.
