# AstroViet Editorial Content License (`All Rights Reserved`)

Copyright (c) 2026 Hoang Hai Phuc (AstroViet). All Rights Reserved.

---

## 1. Scope — Editorial Content Covered by This Notice

This license notice applies exclusively to **AstroViet editorial content assets** maintained in this repository, separated from the software source code governed by [LICENSE](./LICENSE) (`AGPL-3.0-only`):

1. **Vietnamese Natal Chart Interpretation Bank (252 entries):**
   - Path: `backend/prisma/content/interpretations.vi.json` (or any directory configured via `CONTENT_DIR`)
   - Language: Vietnamese (`vi`), Version `1.0`, `contentSource: "Hybrid"`
2. **Vietnamese Astrology Knowledge Base (15 articles):**
   - Path: `frontend/src/features/knowledge-base/content/**/*.md`
   - Categories: `fundamentals`, `planets`, `signs`, `houses`, `aspects`

Rights are reserved over AstroViet's editorial authorship, curation, selection, structure, and presentation. In accordance with project policy (`D-S6-16`), for `Hybrid` (tool-assisted) editorial content, AstroViet does not claim exclusive rights beyond AstroViet's editorial curation, editing, and arrangement.

---

## 2. Separation from Source Code License (`AGPL-3.0-only`)

- **Software Source Code:** All application source code, astronomical calculation logic, database schemas, migrations, seed scripts (`backend/prisma/seed.ts`, `backend/prisma/seed-content.ts`), prerender pipelines, and UI components are licensed under **`AGPL-3.0-only`** (see [LICENSE](./LICENSE)).
- **Third-Party Assets & Data:** Ephemeris data, GeoNames place data, timezone boundaries, and self-hosted fonts remain subject to their respective upstream licenses (see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)).
- **Fork & Self-Hosting Independence:** The AstroViet application architecture decouples the software engine from editorial content. Downstream users exercising rights under `AGPL-3.0-only` may freely replace the editorial files with their own content by pointing `CONTENT_DIR` to an external interpretation directory and substituting their own Knowledge Base Markdown files.

---

## 3. Permitted Use vs. Prohibited Use

### Permitted without additional permission

- Storing, building, prerendering, and seeding these files within official AstroViet CI/CD pipelines and deployments.
- Inspecting and running these files locally solely to build, test, or verify the AstroViet repository.

### Prohibited without prior written permission from the Copyright Owner

- Copying, republishing, redistributing, scraping, or incorporating the 252 Vietnamese interpretation entries or 15 Knowledge Base articles (in whole or in substantial part) into any other website, application, publication, dataset, or commercial service.
- Removing or obscuring copyright and license notices embedded in the JSON seed (`_license`) or Knowledge Base Markdown files.

---

## 4. Technical Notice & Legal Reference

- Detailed provenance, boundary analysis, and pre-go-live legal review notes (including the interaction between `AGPL-3.0-only` / Astrodienst Swiss Ephemeris terms and co-located `All Rights Reserved` seed data) are tracked in [docs/legal/content-license-record.md](./docs/legal/content-license-record.md) (§5) and `KG-S6-10`.
- This file is a technical licensing boundary notice and does **not** constitute independent legal advice.
