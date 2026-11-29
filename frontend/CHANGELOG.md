# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.0] - 2026-11-29

Initial release of the AstroViet Knowledge Base (Sprint F6: `F6.0`–`F6.7`, Frontend-only MVP).

**Known Limitations:**

- **`KG-F6-19` (Production Domain & `PRERENDER_STRICT`):** Production domain is not yet configured; production deploy pipelines must set `VITE_SITE_URL=https://<domain>` and `PRERENDER_STRICT=true` so prerendered canonical/sitemap URLs do not fall back to `http://localhost:5173`.
- **`KG-F6-20` (Hosting / Nginx URL Mapping):** Web server routing for flat prerendered HTML (`/knowledge`, `/knowledge/`, `/knowledge/<slug>`, and true HTTP 404 handling for unknown slugs) has not been verified on a staging Nginx environment yet (`D-F6-H`).
- **`KG-F6-21` (Hydration Gate Automation):** Local Chromium hydration verification (`npm run verify:hydration`, passed 5/5 across all 15 articles) is not automated in GitHub Actions CI (`D-F6-P2b`).
- **`KG-F6-14` (Screen Reader Audio & Global Tokens):** Live Windows Narrator/NVDA audio announcements on Knowledge Base routes have not been manually tested yet (`vitest-axe` passed with 0 violations across Listing and all 15 articles); global Design System token contrast (`Button primary` / `--color-text-muted`) remains outside Sprint F6 scope.
- **`KG-F6-07` / MVP Scope:** Social `og:image`, article search, pagination, and CMS are intentionally excluded from MVP (`D-F6-D1`, `D-F6-OWN-2`).

### Added

- **Knowledge Base (Sprint F6 — MVP, Frontend-only)**:
  - **Public Routes & UI (`/knowledge`, `/knowledge/:slug`)**:
    - Trang danh sách `/knowledge` (`KnowledgeListPage` / `KnowledgeListView`): hiển thị danh sách bài viết dạng thẻ (`ArticleCard`), bộ lọc 5 danh mục + `"Tất cả"` (`CategoryFilter`, giữ state cục bộ), đếm số bài đang hiển thị và trạng thái rỗng theo chủ đề (`"Chưa có bài viết trong chủ đề này"` + nút `"Xem tất cả bài viết"` reset filter).
    - Trang chi tiết `/knowledge/:slug` (`KnowledgeDetailPage` / `KnowledgeArticleView`): cột đọc `max-w-[65ch]`, tiêu đề/metadata, trạng thái không tìm thấy bài (`ArticleNotFound` với `robots="noindex"`) và trạng thái lỗi nạp bài có nút `"Thử lại"`.
    - Mở rộng `shared/ui/EmptyState` với prop tùy chọn `headingLevel?: "h2" | "h3"` (mặc định `"h3"`) để bảo toàn thứ tự heading.
  - **Content Bank, Manifest & Markdown Security Pipeline**:
    - 15 bài viết chiêm tinh tiếng Việt chính thức (5 danh mục × 3 bài: Khái niệm cơ bản, Hành tinh, Cung, Nhà, Góc chiếu) bằng Markdown thuần CommonMark (không dùng `remark-gfm`, không chèn ảnh MVP) đã được Product Owner phê duyệt.
    - `manifest.ts` tĩnh và `knowledgeContentService` nạp nội dung lazy theo từng bài qua `import.meta.glob` (`?raw`), kèm các bộ kiểm thử toàn vẹn `validateManifest` (`KB-U03b`), parity 2 chiều manifest ↔ file (`KB-U27`), content lint L1–L6 (`KB-U29`), và kiểm thử thuật ngữ (`KB-U22`/`KB-U23` + chuẩn hóa tên hành tinh/nút/điểm góc).
    - `MarkdownRenderer` sử dụng `react-markdown@10.1.0` (ghim exact), bật `skipHtml`, cấm `dangerouslySetInnerHTML`, chính sách URL chỉ cho phép `https:` (link ngoài với `target="_blank" rel="noopener noreferrer"`) và `/knowledge/*` (link nội bộ), và màu link `text-accent-secondary`.
  - **Navigation, SEO, Build-time Prerender & Conditional Hydration**:
    - Tích hợp liên kết `"Kiến thức"` vào Navbar (desktop + mobile drawer, dùng `NavLink`) và Footer (`<nav aria-label="Chân trang">`) của `MarketingLayout` (`D-F6-N1`).
    - Hook dùng chung `shared/hooks/usePageMeta.ts` quản lý `<title>`, `meta description`, `canonical`, tối thiểu Open Graph (không `og:image`), và `robots` kèm cleanup khi đổi route; bổ sung `seo.ts` và `siteUrl.ts`.
    - Pipeline prerender tĩnh build-time tích hợp vào `npm run build` (`build:prerender` với `src/prerender/entry-server.tsx` và `scripts/prerender.mjs`) sinh 17 file HTML (`dist/knowledge.html`, `dist/knowledge/index.html`, 15 `dist/knowledge/<slug>.html`), `dist/sitemap.xml` (16 URL công khai, không bao gồm `/`) và `dist/robots.txt`, kèm tự kiểm `KB-P01..KB-P11`.
    - Conditional client hydration (`src/app/hydrate.ts`, bật mặc định sau cổng kiểm chứng cục bộ; công tắc tắt `VITE_ENABLE_HYDRATION=false` rơi trực tiếp về `createRoot`) và script kiểm chứng cục bộ `npm run verify:hydration` (`scripts/verify-hydration.mjs`).
    - Biến môi trường mới: `VITE_SITE_URL`, `PRERENDER_STRICT`, và `VITE_ENABLE_HYDRATION`.
  - **Quality Assurance & Tests**:
    - Bổ sung unit/integration test (`vitest-axe` cho Listing và toàn bộ 15 bài thật, kiểm thử prerender/validate/hydrate/terminology — tổng 176 files / 1.517 tests) và mở rộng Playwright E2E `e2e/knowledge-base.spec.ts` lên 13 tests (tổng 73 E2E / 10 files).

### Changed

- **Aspect Type Vietnamese Labels (Sprint F6 / F6.0b)**:
  - Cập nhật 3 nhãn góc chiếu tiếng Việt trong `ASPECT_TYPE_LABELS` (`features/chart/model/labels.ts`) theo nhãn do Owner duyệt: Conjunction ("Hợp" → "Trùng tụ"), Square ("Vuông chiếu" → "Vuông góc"), và Opposition ("Đối xung" → "Đối đỉnh"). Sextile ("Lục hợp") và Trine ("Tam hợp") giữ nguyên.
  - Cập nhật các component AspectBadge, AspectLegend, và các unit test liên quan.
  - Ghi nhận 5 nhãn góc chiếu chuẩn vào UI Specification §12.11 làm nguồn chuẩn duy nhất.

## [0.4.0] - 2026-11-09

Initial release of the Natal Chart Interpretation Experience (Sprint F5: `FE-S5.1`–`FE-S5.7`).

**Known Limitations:**

- **KG-F5-01 (Moon boundary precision):** In charts with unknown birth time, Backend provides no uncertainty signal for the Moon, so Frontend does not render a separate Moon-specific boundary warning.
- **KG-F5M4-01 / AC-27 (Screen reader audio):** Windows Narrator live-region announcement audio is an Accepted Gap; semantic live-region structure is verified via Chromium accessibility tree.
- **Cross-browser scope:** Automated E2E test suite currently runs on Chromium desktop; not yet tested on Safari/Firefox.
- **Interpretation domain scope:** Release 1.0 focuses on `PlanetInSign`, `PlanetInHouse`, and `AngleInSign` (Ascendant); standalone aspect and house cusp interpretations are not included in this release.

### Added

- **Natal Chart Interpretation Experience (`FE-S5.1`–`FE-S5.7`)**:
  - **CI Seed Content & Contract Probe Integration (`FE-S5.1` / M1)**:
    - Integration of CI seed pipeline for Vietnamese interpretation texts (`interpretations.vi.json`, 252 items).
    - Contract validation probe asserting `interpretationVersion === "1.0"` and 21 standard natal items.
  - **Pure Interpretation Domain ViewModel & Parsing (`FE-S5.2` / M2)**:
    - `interpretation.ts`: strictly decoupled domain parser mapping backend `ChartResponse.interpretations` into typed view models (`PlanetInSign`, `PlanetInHouse`, `AngleInSign`).
    - Deterministic item key generation, sorting (Sun, Moon, Ascendant first, then inner and outer planets), and frozen configuration structures (`Object.freeze` on `INTERPRETATION_GROUP_SPECS`).
  - **Interpretation Panel & Collapsible UI (`FE-S5.3` / M3)**:
    - Accessible collapsible panel (`InterpretationPanel`) with jump navigation overview (`InterpretationOverview`), category grouping ("Cốt lõi" pre-expanded, "Các hành tinh"), individual item cards (`InterpretationItem`), and disclaimer note within overview.
  - **Cross-Component Selection Synchronization (`FE-S5.4` / M4)**:
    - Unified bidirectional selection between SVG Wheel, Data Tables, and Interpretation Panel.
    - Contextual jump links ("Đọc diễn giải" on selected objects, "Xem trên biểu đồ" inside interpretation cards) preserving focus recovery to source elements.
  - **Degraded States & Error Resilience (`FE-S5.5` / M5)**:
    - Graceful degradation for charts with unknown birth time (`isHouseDataAvailable=false`): suppresses house interpretations with explanatory note while keeping sign interpretations intact.
    - Fault-tolerant parsing with unmapped item isolation, non-blocking fallback views, and silent client error reporting (`reportError`).
  - **Responsive Layout & Accessibility Hardening (`FE-S5.6` / M6)**:
    - Responsive adaptation across mobile cards, tablet single-column, and desktop two-column layouts.
    - Plain-text readability typography: local `max-w-[65ch]` width constraint on `<dd>`, 14px body text, target 45–80 chars/line on desktop viewports.
    - Semantic accessibility tree verification (`role="region"`, `<ul>` list structure, `aria-expanded`, `aria-controls`), focus rings, and color contrast verification.
    - `prefers-reduced-motion` support for chart route and interpretation disclosures (D-M6-07 a).
  - **End-to-End Testing & Regression Suite (`FE-S5.7` / M7)**:
    - Real Backend E2E test suite (`interpretation.spec.ts`, 12 tests) covering standard calculation with seed verification (Scenario A) and degraded state with unknown birth time (Scenario B), accompanied by full suite regression verification (60 tests total across the project).

### Changed

- Refined responsive header and user menu layout for small mobile screens (<640px).

## [0.3.0] - 2026-10-28

### Added

- **Sprint F4 Completion — Core Natal Chart Calculation, Visualization & Viewer Experience (`FE-S4.1`–`FE-S4.11`)**
- **Chart API Integration & Query Hooks (`FE-S4.1`)**:
  - API client methods for calculating (`createNatalChart`), retrieving (`getChart`), and listing charts (`listCharts`).
  - React Query hooks (`useChartQuery`, `useChartsQuery`, `useCreateNatalChartMutation`) with cache seeding and automatic invalidation.
- **Pure Astrology Domain ViewModel (`FE-S4.2`)**:
  - `chartViewModel.ts`: strictly decoupled, immutably frozen (`deepFreeze`) view model mapping backend `ChartResponse` to render geometry.
  - Tolerance for future interpretation enhancements (`interpretations: []`, optional `tone`, null `interpretationVersion`).
- **Calculate Flow & Chart Viewer Shell (`FE-S4.3`)**:
  - Modal dialog `CalculateChartDialog` to trigger natal chart calculation directly from any Birth Profile card ("Tính lá số" button).
  - Route `/app/charts/:chartId` with comprehensive loading skeleton (`ChartViewerSkeleton`).
  - Graceful degradation with `HouseDataNotice` for charts with unknown birth time (`isHouseDataAvailable=false`).
  - Vietnamese error mapping and retry actions for network and not-found (404) states.
- **SVG Chart Wheel Foundation (`FE-S4.4`)**:
  - Pure SVG vector rendering with mathematical precision: 12 zodiac ring (`ZodiacLayer`), house division ring (`HouseLayer`), and 4 angle markers ASC/DSC/MC/IC (`AngleLayer`).
  - Coordinate system anchored at 0° Aries, counterclockwise rotation.
- **Planet & Aspect Rendering Engine (`FE-S4.5` & `FE-S4.6`)**:
  - Dynamic aspect line drawing (`AspectLayer`) supporting 5 standard aspect types (Conjunction, Opposition, Trine, Square, Sextile) with harmonious/tense stroke patterns.
  - Interactive planet placement (`PlanetLayer`) with single-lane two-tier radius (`Tier A` / `Tier B`) label collision resolution (`labelLayout.ts`).
  - Accessible semantics: SVG container `role="group"`, planet buttons (`role="button"`, `aria-pressed`).
- **Data Tables & Synchronized Inspection (`FE-S4.7` & `FE-S4.8`)**:
  - Semantic tables for Planets (`PlanetTable`), Houses (`HouseTable`), and Aspects (`AspectTable`).
  - Unified two-way selection sync across Wheel, Tables, and `SelectionDetail` panel via `selection.ts`.
  - Aspect filtering by selected planet with dismissal chip (`AspectFilterChip`).
  - Mobile responsive card views (`role="list"`) replacing wide tables on small viewports.
- **Responsive Layout & Accessibility Hardening (`FE-S4.9`)**:
  - Three-tier layout based on viewport: Mobile stacked cards, Tablet single-column, Desktop two-column using `@container (min-width: 1010px)` with sticky left column gated by `@media (min-height: 1000px)`.
  - Centered mobile wheel viewport (`useLayoutEffect`) with touch controls and zoom capability (1×–3× via `ChartZoomControls`), supporting native browser pinch-to-zoom.
  - Internal skip link ("Chuyển tới bảng dữ liệu") and keyboard-accessible interaction flows.
  - System-wide `motion-reduce:transition-none` honoring `prefers-reduced-motion`.
  - Zero `vitest-axe` accessibility violations across desktop and mobile modes.
- **Saved Charts Management (`FE-S4.11`)**:
  - Dashboard route `/app/charts` listing saved charts with pagination (`pageSize = 12`) and user profile name correlation.
  - Navigation links added to desktop header and mobile drawer.
- **Integration & E2E Testing (`FE-S4.10`)**:
  - Comprehensive Playwright E2E suite (`chart.spec.ts`) covering full user calculation journey (Scenario 1) and degraded unknown birth time (Scenario 2) against real Backend.
  - 130 test files with 1049 tests passing (100% automated test pass rate).

### Changed

- **Marketing Layout Header Navigation & Anti-Flicker (`UX / Product Navigation`)**:
  - Added dedicated navigation buttons to public `MarketingLayout` header and mobile drawer: "Đăng nhập" (ghost button -> `/login`) and "Đăng ký" (primary button -> `/register`) when unauthenticated, and "Vào ứng dụng" (primary button -> `/app`) when authenticated.
  - Origin: Owner requested direct header navigation to eliminate having to manually type `/login` in the browser URL bar.
  - Anti-flicker hardening: Buttons strictly render when `status === "unauthenticated"` or `status === "authenticated"`, avoiding flashing during initial `status === "resolving"` session bootstrap. Verified by dedicated unit test.

## [0.2.0] - 2026-10-03

### Added

- **Sprint F3 Completion**
- Birth Profile CRUD Flow: fully functional interface for listing, creating, editing, and deleting birth profiles.
- Intuitive 2-step Birth Form following UI Spec §12.1.
- Location Search field with debouncing, integrated with Swiss Ephemeris timezone resolution.
- Playwright E2E tests for the Birth Profile CRUD flow.
- Added comprehensive unit and component tests ensuring >90% coverage for the new module.

## [0.1.0] - 2026-09-21

### Added

- **Sprint F1 & F2 Completion**
- Initial scaffold with Feature-Sliced Design (FSD) architecture.
- Frontend Design System and core UI components (TailwindCSS, React Hook Form, Zod).
- Full Authentication flow integration with local Backend:
  - User Registration UI & logic
  - User Login UI & logic
  - Session Bootstrap & Refresh Token Coordinator
  - Logout flow
- Vitest configuration with comprehensive component and unit tests (Coverage > 90%).
- Playwright E2E configuration and authentication end-to-end tests.
