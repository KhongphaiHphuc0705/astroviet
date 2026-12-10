# Third-Party Notices & Attributions

**AstroViet**
Copyright (c) 2026 Hoang Hai Phuc (AstroViet)

AstroViet source code is licensed under the **GNU Affero General Public License v3.0 (`AGPL-3.0-only`)**. See [LICENSE](./LICENSE) for the full license text.

This project incorporates or interacts with the following third-party software, datasets, and assets. Their respective licenses and notices are preserved below.

---

## 1. Astronomical Calculations & Ephemeris

### Swiss Ephemeris (Astrodienst AG)

- **Website:** https://www.astro.com/swisseph/
- **Copyright:** Copyright Astrodienst AG, Dammstrasse 23, CH-8702 Zollikon, Switzerland
- **License:** Swiss Ephemeris Dual License — **AGPL** (open-source: requires the entire project under AGPL or a compatible license with public Corresponding Source; monetization is permitted under AGPL) or **Professional License** from Astrodienst AG (for closed-source/proprietary distribution). AstroViet has selected **AGPL (`AGPL-3.0-only`)** prior to public go-live.
- **Usage in AstroViet:** Underlying C library (`2.10.03`) and bundled JPL DE431-derived ephemeris files (`sepl_18.se1`, `semo_18.se1`, `seas_18.se1`, covering `1800–2399 CE`) accessed via `swisseph-wasm`. See [docs/legal/swisseph-license-record.md](./docs/legal/swisseph-license-record.md).

### `swisseph-wasm` (`0.1.0`)

- **Repository:** https://github.com/prolaxu/swisseph-wasm
- **Copyright:** Copyright (C) 2024 prolaxu
- **License:** `GPL-3.0-or-later` (combined with AstroViet under GPLv3 §13 / AGPLv3 §13).

### NASA JPL Horizons Reference Coordinates (Test Fixtures Only)

- **Source:** NASA Jet Propulsion Laboratory (JPL) Horizons System — DE441 (`https://ssd.jpl.nasa.gov/api/horizons.api`)
- **License:** Public Domain (U.S. Government work). Used exclusively as small JSON reference fixtures in automated golden tests (`backend/tests/fixtures/golden/`); no DE441 binary files are distributed.

---

## 2. Geographic & Timezone Data

### GeoNames

- **Website:** https://www.geonames.org/
- **License:** Creative Commons Attribution 4.0 International (`CC-BY-4.0`)
- **Usage in AstroViet:** Birth location search autocomplete (`GET /api/v1/locations/search`). Attribution is provided here and in the web application UI footer (task `S6.1.3`).

### `geo-tz` (`8.1.8`) & `timezone-boundary-builder`

- **Repository:** https://github.com/evansiroky/node-geo-tz · https://github.com/evansiroky/timezone-boundary-builder
- **Copyright:** Copyright Evan Siroky (`geo-tz`, `MIT` License)
- **Data Attribution:** Timezone boundary data is derived from OpenStreetMap contributors via `timezone-boundary-builder`, licensed under the **Open Database License (`ODbL-1.0`)** (https://opendatacommons.org/licenses/odbl/).

---

## 3. Self-Hosted Web Fonts (`frontend/public/fonts/`)

All bundled web fonts are distributed under the **SIL Open Font License 1.1 (`OFL-1.1`)** (https://openfontlicense.org/):

- **Newsreader** — Copyright 2020 The Newsreader Project Authors (Production Type), `OFL-1.1`
- **Inter** — Copyright 2020 The Inter Project Authors (Rasmus Andersson), `OFL-1.1`
- **IBM Plex Mono** — Copyright 2017 IBM Corp., `OFL-1.1`

---

## 4. Notable Apache-2.0 & BSD Production Libraries

A complete inventory of all 281 production packages (`backend/` + `frontend/`) is maintained in [docs/legal/dependency-license-inventory.md](./docs/legal/dependency-license-inventory.md). Notable non-MIT/ISC production packages include:

- **Apache-2.0:** `@prisma/client` (`5.22.0`), `swagger-ui-dist` (`5.32.8`), `ecdsa-sig-formatter` (`1.0.11`), `@scarf/scarf` (`1.4.0`)
- **BSD-2-Clause:** `dotenv` (`16.6.1`)
- **BSD-3-Clause:** `qs` (`6.16.2`), `pbf` (`3.3.0`), `ieee754` (`1.2.1`), `buffer-equal-constant-time` (`1.0.1`), `shapefile` (`0.6.6`), `array-source` (`0.0.4`), `file-source` (`0.6.1`), `path-source` (`0.1.3`), `slice-source` (`0.4.1`), `stream-source` (`0.3.5`)
- **Unlicense / 0BSD:** `robust-predicates` (`3.0.3`), `text-encoding` (`0.6.4`), `tslib` (`2.8.1`)

---

## 5. Removed Third-Party Asset Notice (`KG-S6-09` — Resolved)

- `frontend/src/assets/background/pngtree-15731971.jpg` has been **removed from `HEAD`**, replaced in `AuthLayout` with an original pure-CSS gradient backdrop, and **purged from full git history** across `main`, `dev`, and release tags (`v0.3.0`, `v0.4.0`, `v0.5.0`) via `git filter-repo --invert-paths` (0 matching objects across all branches and tags). No third-party stock image is shipped or redistributed by this repository.
