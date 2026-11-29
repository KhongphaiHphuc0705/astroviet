# Sprint F6 — Closure Report (Knowledge Base MVP)

> **Sprint:** F6 — Knowledge Base (MVP, Frontend-only) (`F6.0`, `F6.0b`, `F6.1`–`F6.7`)  
> **Release Version:** `0.5.0` (Frontend — bump `0.4.0 → 0.5.0` theo phê duyệt Owner `D-F6.7-01`, `CHANGELOG.md` `[0.5.0] - 2026-11-29`; Backend giữ nguyên độc lập)  
> **Closure Date:** 2026-11-29  
> **Branch:** `dev`  
> **Latest Commits (`dev`):** `ac3413f` (code/content F6.6), `fdb2299` (hydration 15 bài), `09b6412` (Matrix F6.6), `34a14c1` (UI/Arch Spec), `1c15272` (ảnh đóng `KG-F6-09`), `5150f62` (CHANGELOG/README & bump `0.5.0`), `9cf4e62` (hồ sơ F6.7 docs-only)  
> **Evidence CI Link:** [Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (**Success** trên commit bump `5150f62`, xác nhận bởi Owner; tiếp nối [Frontend CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950) trên `ac3413f`; `9cf4e62` chỉ sửa `docs/` nên không chạy CI)  
> **Evidence Directory:** `docs/implementation/archive/sprint-f6/`  
> **Proposed Sprint Conclusion:** **`PASS WITH KNOWN GAPS`** *(CI `#392` đã xác nhận Success; chờ Owner ký duyệt cuối cùng)*

---

## 1. Mục tiêu Sprint F6 *(Câu 1)*

Xây dựng tính năng **Knowledge Base** (Thư viện kiến thức chiêm tinh phương Tây bằng tiếng Việt) ở phạm vi MVP, hoàn toàn phía Frontend, cho phép người dùng vãng lai (Guest) và người dùng đã đăng nhập duyệt danh sách, lọc theo 5 chủ đề và đọc 15 bài viết dạng Markdown tĩnh trong repository, kèm **build-time prerender** cho SEO (HTML tĩnh, metadata, `sitemap.xml`, `robots.txt`) và **conditional client hydration** mà không thay đổi mô hình CSR mặc định của toàn bộ ứng dụng và không phát sinh API/CMS Backend.

---

## 2. Phạm vi Knowledge Base MVP đã Thống nhất *(Câu 2)*

- **Frontend-only, không CMS/Backend:** Toàn bộ bài viết là file `.md` tĩnh trong `frontend/src/features/knowledge-base/content/<category>/<slug>.md` quản lý qua Git/PR cùng `manifest.ts` tĩnh (`D-F6-01..04`).
- **Nội dung & biên tập:** **15 bài viết chính thức** (5 danh mục PRD FR-12 × 3 bài: Khái niệm cơ bản, Hành tinh, Cung, Nhà, Góc chiếu), soạn bằng Markdown thuần CommonMark (**không** cài `remark-gfm` theo cổng `D-F6-G`, **không** chèn ảnh minh họa ở MVP theo `D-F6.6-09`), đã chuẩn hóa đồng nhất 5 nhãn góc chiếu chuẩn (`F6.0b`: `Trùng tụ`, `Lục hợp`, `Vuông góc`, `Tam hợp`, `Đối đỉnh`) và được Product Owner phê duyệt `15/15 Approved`.
- **Trải nghiệm UI/UX:**
  - `/knowledge`: lưới thẻ responsive (`1 → 2 → 3` cột), bộ lọc 5 danh mục + `"Tất cả"` (state cục bộ, **không** phân trang và **không** tìm kiếm ở MVP — `D-F6-08`/`D-F6-OWN-2`), đếm số bài hiển thị, empty state có nút reset filter.
  - `/knowledge/:slug`: cột đọc `max-w-[65ch]`, `MarkdownRenderer` an toàn (`react-markdown@10.1.0` exact, `skipHtml`, cấm `dangerouslySetInnerHTML`, URL allow-list `https:` & `/knowledge/*`), `ArticleNotFound` (`robots="noindex"`), và trạng thái lỗi nạp có nút `"Thử lại"`.
  - Điều hướng tối giản trên `MarketingLayout`: 1 link `"Kiến thức"` ở Navbar (desktop + mobile drawer) và Footer (`<nav aria-label="Chân trang">`) — deviation có chủ đích so với UI Spec §11 (`D-F6-N1`).
- **SEO, Prerender & Hydration:** Ngoại lệ hẹp build-time prerender (`D-F6-K`, `D-F6-P1..P5b`) tích hợp vào `npm run build` sinh 17 HTML (`knowledge.html`, `knowledge/index.html`, 15 bài) + `sitemap.xml` (16 URL, không `/`) + `robots.txt` + tự kiểm `KB-P01..P11`; client sử dụng conditional `hydrateRoot` (`src/app/hydrate.ts`, bật mặc định sau khi cổng `verify:hydration` PASS 5/5; kill-switch `VITE_ENABLE_HYDRATION=false`).

---

## 3. Tiến trình Milestone & Sprint-Level Traceability (`F6.0`–`F6.7`) *(Câu 3, `D-F6.7-07`)*

| Milestone | Phạm vi chính | Evidence Matrix / Artifact | Phạm vi AC / Cổng chính | Trạng thái |
| --- | --- | --- | --- | :---: |
| **F6.0** | Entry Gate & Quality Baseline (`23f965a`) | [Sprint_F6_F6.0_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.0_Exit_Criteria_Evidence_Matrix.md) | Baseline chất lượng & khóa `D-F6-A1` | **Completed** |
| **F6.0b** | Chuẩn hóa 3 nhãn góc chiếu (`ASPECT_TYPE_LABELS`, UI Spec §12.11) | [Sprint_F6_F6.0b_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.0b_Exit_Criteria_Evidence_Matrix.md) + bằng chứng F6.7 (`f6_0b_*.png`) | `F6-AC-L1..L6` (`F6-AC-L5` đã đóng `PASS` tại F6.7 ngày `2026-11-29` → `KG-F6-09 RESOLVED`) | **Completed** |
| **F6.1** | Audit & khóa RTM 40 tiêu chí + giải pháp xung đột `C1–C11` | [Sprint_F6_F6.1_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.1_Exit_Criteria_Evidence_Matrix.md) | `KB-AC-01..40` RTM, `C1..C11`, chuỗi cung ứng `react-markdown@10.1.0` | **Completed** |
| **F6.2** | Content Domain Model, Parity, Markdown Security & SEO Foundation (`f09ee7b`, [CI #360](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/44670609680)) | [Sprint_F6_F6.2_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.2_Exit_Criteria_Evidence_Matrix.md) | `KB-AC-07..12`, `14`, `20`, `22`, `23`, `25`, `33..35` | **Completed** |
| **F6.3** | Listing `/knowledge`, CategoryFilter 5 danh mục, EmptyState (`b0d1b16`, [CI #367](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/44899953679)) | [Sprint_F6_F6.3_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.3_Exit_Criteria_Evidence_Matrix.md) + 14 ảnh `f6_3_*.png` | `KB-AC-01`, `03`, `13`, `15..18` | **Completed with Known Gaps** (`KG-F6-14`) |
| **F6.4** | Detail `/knowledge/:slug`, 65ch, `usePageMeta`, Error/NotFound (`6e848aa`, [CI #374](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45009478491)) | [Sprint_F6_F6.4_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.4_Exit_Criteria_Evidence_Matrix.md) + ảnh `f6_4_*.png` | `KB-AC-02`, `04`, `05`, `19`, `21`, `24` | **Completed with Known Gaps** (`KG-F6-14`, `KG-F6-15`) |
| **F6.5** | Navbar/Footer, `siteUrl`/strict, Prerender P1, Hydration Gate (`cfdbd13`, [CI #383](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45356436764)) | [Sprint_F6_F6.5_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.5_Exit_Criteria_Evidence_Matrix.md) + `f6_5_hydration*.json` | `KB-AC-06`, `26..32`, `KB-P01..P11`, `KB-H01..H05` | **Completed with Known Gaps** (`KG-F6-19`, `20`, `21`) |
| **F6.6** | 15 bài chính thức, `KB-U22/U23/U03b`, `vitest-axe`, E2E 13 tests, Hydration 15 bài (`ac3413f`/`fdb2299`/`09b6412`, [CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950)) | [Sprint_F6_F6.6_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.6_Exit_Criteria_Evidence_Matrix.md), [Tracker](./Sprint_F6_Content_Approval_Tracker.md), `f6_6_hydration*.json`, 14 ảnh `f6_6_*.png` | `KB-AC-36..40`, `D-F6-G`, `15/15 Owner Approved` | **Completed with Known Gaps** (`KG-F6-14`, `21`, `23`) |
| **F6.7** | Đồng bộ UI Spec / Architecture / CHANGELOG / README, đóng `KG-F6-09` (`1c15272`), bump `0.5.0` (`5150f62`, [CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339)), Registry, Matrix F6.7, Closure Report (`9cf4e62`) | [Sprint_F6_F6.7_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.7_Exit_Criteria_Evidence_Matrix.md), [Registry](./Sprint_F6_Known_Gaps_Registry.md), tài liệu này | `R-01..R-16`, `DoD #16–#19`, `KG-F6-09` (`F6-AC-L5` PASS), CI `#392` Success | **Completed with Known Gaps** *(Chờ Owner sign-off)* |

---

## 4. Deliverables chính đã Bàn giao *(Câu 4)*

1. **Feature Knowledge Base (`frontend/src/features/knowledge-base/`):**
   - `index.ts`: public barrel của feature (không export `MarkdownRenderer`).
   - `model/`: `articleViewState.ts`, `categoryFilter.ts`, `contentFiles.ts`, `contentIntegrity.ts`, `formatDate.ts`, `knowledgeContentService.ts`, `manifest.ts` (15 bài), `markdownPolicy.ts`, `routes.ts`, `seo.ts`, `siteUrl.ts`, `types.ts`, `validateManifest.ts`, và toàn bộ unit test parity/lint/terminology/SEO/siteUrl.
   - `ui/`: `ArticleCard.tsx`, `ArticleNotFound.tsx`, `CategoryFilter.tsx`, `KnowledgeArticleHeader.tsx`, `KnowledgeArticleView.tsx`, `KnowledgeListView.tsx`, `MarkdownRenderer.tsx`.
   - `hooks/`: `query-keys.ts`, `useKnowledgeArticle.ts`, `useKnowledgeSiteUrl.ts`.
   - `content/`: 15 file `.md` (5 danh mục × 3 bài) đã duyệt `15/15 Approved` tại [Sprint_F6_Content_Approval_Tracker.md](./Sprint_F6_Content_Approval_Tracker.md).
2. **Routing, Layout, Shared Hook & UI:**
   - `src/pages/knowledge/page.tsx`, `src/pages/knowledge/detail/page.tsx`, cập nhật `src/app/router.tsx`.
   - `src/widgets/marketing-layout/index.tsx` (link `"Kiến thức"` desktop + mobile drawer + Footer `<nav aria-label="Chân trang">`).
   - `src/shared/hooks/usePageMeta.ts`, `src/shared/config/env.ts` (`VITE_SITE_URL` optional), `src/shared/ui/EmptyState` (`headingLevel?: "h2" | "h3"`).
   - `src/features/chart/model/labels.ts` (chuẩn hóa 3 nhãn góc chiếu `F6.0b`).
3. **Prerender & Conditional Hydration Pipeline:**
   - `src/prerender/{entry-server.tsx,marker.ts,validate.ts}`, `scripts/prerender.mjs`, `src/app/hydrate.ts`, `src/main.tsx`, `scripts/verify-hydration.mjs`.
   - Scripts `package.json`: `build` (tích hợp `build:prerender`), `build:prerender`, `verify:hydration`.
   - Dependency production duy nhất bổ sung: `react-markdown@10.1.0` (exact, 0 plugin GFM/HTML).
4. **Kiểm thử & Bằng chứng:**
   - **176 files / 1.517 unit & integration tests** (+33 tests trong F6.6, tổng toàn bộ test KB + prerender + hydrate + `vitest-axe` 15 bài + 47 tests nhãn góc chiếu).
   - **73 Playwright E2E tests / 10 files** (trong đó `e2e/knowledge-base.spec.ts` gồm 13 tests phủ Scenarios 1–5 & `KB-E09`).
   - Bộ ảnh chụp trực quan & báo cáo JSON lưu trữ tại `docs/implementation/archive/sprint-f6/evidence/` (gồm 6 ảnh `f6_0b_*.png` đóng `KG-F6-09`, ảnh `f6_3_*`, `f6_4_*`, `f6_5_*`, `f6_6_*`, và 4 file JSON hydration).
5. **Tài liệu Authoritative & Đóng Sprint:**
   - Cập nhật [Frontend_UI_Specification.md](../../../frontend/Frontend_UI_Specification.md) (§11.1, §11.2, §12.11, §13, §14.1, §18.3), [Frontend_Architecture_Specification.md](../../../frontend/Frontend_Architecture_Specification.md) (§5.1, §5.1.1, §5.4), [frontend/CHANGELOG.md](../../../../frontend/CHANGELOG.md) (`[0.5.0] - 2026-11-29`), [frontend/README.md](../../../../frontend/README.md) (§2–§18), và [Sprint_F6_Implementation_Plan.md](../../Sprint_F6_Implementation_Plan.md).
   - Hoàn thiện [Sprint_F6_Known_Gaps_Registry.md](./Sprint_F6_Known_Gaps_Registry.md), [Sprint_F6_F6.7_Exit_Criteria_Evidence_Matrix.md](./Sprint_F6_F6.7_Exit_Criteria_Evidence_Matrix.md), và báo cáo này.

---

## 5. Đối chiếu Acceptance Criteria (`KB-AC-01`–`40`) & DoD §15.1 (`#1`–`#22`) *(Câu 5)*

### 5.1 Tổng hợp `KB-AC-01`–`KB-AC-40`
- **KB-AC-01..06** (Guest access, `MarketingLayout`, NotFound, Navbar/Footer): **Completed** (Matrix F6.3, F6.4, F6.5, F6.6; `KB-E01/E02/E08/E09`).
- **KB-AC-07..12, 14, 20, 22, 23, 25, 33..35** (Manifest, parity, XSS/Markdown security, heading hierarchy, URL policy, alt/lazy image): **Completed** (Matrix F6.2, F6.6; `KB-U01..U17`, `KB-U27`, `KB-U29`).
- **KB-AC-13, 15..18** (Responsive grid 1→2→3, lọc 5 danh mục + Tất cả, EmptyState, không search/pagination): **Completed** (Matrix F6.3, F6.6; `KB-E04/E05/E11`, `KB-U13/U14`).
- **KB-AC-19, 21, 24** (Single `h1`, cột đọc `65ch`, heading/a11y): **Completed with Known Gaps** (Matrix F6.4, F6.6; `KB-E06/E13`, đo `65ch = 560,6 px`, `vitest-axe` 0 vi phạm; Narrator thực tế giữ ở `KG-F6-14`).
- **KB-AC-26..32** (Title, description, canonical, sitemap, robots, HTML prerender, không phá route CSR): **Completed with Known Gaps** (Matrix F6.5, F6.6; `KB-P01..P11` 11/11 PASS, hydration 5/5 PASS; domain production & staging Nginx giữ ở `KG-F6-19`/`KG-F6-20`).
- **KB-AC-36..40** (`vitest-axe` 15 bài, E2E 13 tests, hồi quy F4/F5, CI): **Completed with Known Gaps** (Matrix F6.6/F6.7; `1.517/1.517` unit tests PASS cục bộ, 13/13 E2E KB PASS cục bộ, [Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) trên `5150f62` & [CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950) trên `ac3413f` đã xác nhận Success; Narrator giữ ở `KG-F6-14`).

### 5.2 Bảng đối chiếu từng dòng Definition of Done (`Sprint_F6_Implementation_Plan.md` §15.1 `#1`–`#22`)

| # | Điều kiện DoD (§15.1) | Nguồn Evidence | Trạng thái | Ghi chú / Tồn dư |
| :-: | --- | --- | :---: | --- |
| **1–2** | Yêu cầu truy vết được; tôn trọng quyết định đã duyệt | RTM F6.1 (`KB-AC-01..40`), Matrix F6.0–F6.7, Bảng `D-F6-*` (Mục 7) | **Completed** | Toàn bộ quyết định và deviation đều được ghi nhận tường minh |
| **3** | Route hoạt động cho Guest | `e2e/knowledge-base.spec.ts` (`KB-E01/E02`), Matrix F6.3/F6.4/F6.6, [CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (`5150f62`) & [CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950) (`ac3413f`) | **Completed** | E2E PASS cục bộ và trên CI `#392` (Success) |
| **4** | Manifest ↔ file nhất quán | `validateManifest.test.ts` (`KB-U03b`), `contentIntegrity.test.ts` (`KB-U04/U05/U27`) | **Completed** | 15/15 bài khớp 2 chiều, 0 mồ côi |
| **5** | Render Markdown an toàn | `MarkdownRenderer.test.tsx` (`KB-U10..U12`, `22/22`), E2E `Scenario H` | **Completed** | `skipHtml`, 0 `dangerouslySetInnerHTML`, URL allow-list |
| **6** | Năm bộ lọc hoạt động | `CategoryFilter.test.tsx`, `KnowledgeListView.test.tsx`, E2E `KB-E04/E05` | **Completed** | 5 danh mục × 3 bài, reset `"Tất cả"` = 15 bài |
| **7** | Trang bài dễ đọc, responsive | Đo `65ch` (`560,6 px`), 0 tràn ngang 40/40 tổ hợp, 14 ảnh `f6_6_*.png`, E2E `KB-E13` | **Completed with Known Gaps** | 26/40 tổ hợp không chụp ảnh riêng (đều đã kiểm 0 overflow lập trình) — ghi tại `KG-F6-14` |
| **8** | Điều hướng tích hợp | `MarketingLayout.test.tsx` (`KB-U-nav-1..6`), E2E `KB-E09`, ảnh `f6_5_nav_*.png` | **Completed** | Deviation có chủ đích so với UI Spec §11 đã ghi nhận (`D-F6-N1`) |
| **9** | Đầu ra SEO sinh theo chiến lược đã duyệt | `npm run build` (`KB-P01..P11` 11/11 PASS, `PRERENDER OK`, 17 HTML + sitemap + robots) | **Completed** | Đã đồng bộ tham chiếu F6 plan §15.1 `#9` từ `P01..P08` → `P01..P11` |
| **10–11** | Unit/E2E pass | Full Vitest **176/176 files / 1.517/1.517 tests PASS** (`2026-11-29`); 73 E2E / 10 files PASS trên [CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (`5150f62`) | **Completed** | E2E kèm Backend/Postgres thật PASS trên CI `#392` |
| **12** | A11y hoàn tất và ghi lại (phần không kiểm = Known Gap) | `vitest-axe` 0 vi phạm (Listing + 15 bài + NotFound), contrast 2 theme (`7,61:1`/`5,99:1`), bàn phím `KB-AC-24` | **Completed with Known Gaps** | Windows Narrator/NVDA thủ công và token Design System toàn cục ghi tại `KG-F6-14` (`OPEN`) |
| **13–15** | Hồi quy, production build, CI gates | 0 diff `features/chart`/`auth`/`birth-profile`/`backend`, `npm run build` PASS, `format:check`/`lint`/`typecheck` PASS, [CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (`5150f62`) **Success** | **Completed** | Commit `9cf4e62` chỉ sửa `docs/` nên không kích hoạt workflow CI |
| **16** | Tài liệu cập nhật | UI Spec, Architecture Spec, `CHANGELOG.md`, `frontend/README.md` (Matrix F6.7) | **Completed** | 100% đối chiếu trước/sau, `format:check` PASS, 0 link gãy |
| **17** | Known Gaps / rủi ro dư | [Sprint_F6_Known_Gaps_Registry.md](./Sprint_F6_Known_Gaps_Registry.md) (23 gaps có phân loại) | **Completed** | 1 `OPEN`, 7 `DEFERRED`, 7 `ACCEPTED`, 8 `RESOLVED`, 0 `Bug-defect` |
| **18–19** | Evidence Matrix + Closure Report | Matrix `F6.0`–`F6.7` + tài liệu này | **Completed** | Đầy đủ truy vết toàn sprint (`D-F6.7-07`) |
| **20** | F6.0b: nhãn góc chiếu đổi đúng, không hồi quy | `labels.test.ts` + `AspectBadge` + `AspectLegend` + `AspectTable` (**47/47 PASS**), 0 nhãn cũ, **6 ảnh `f6_0b_*.png` PASS (`F6-AC-L5`)** | **Completed** | `KG-F6-09` đã chính thức đóng **`RESOLVED`** ngày `2026-11-29` |
| **21** | Cổng hydration có bằng chứng | `f6_6_hydration_report.json` & `f6_6_hydration_fallback_report.json` (`fdb2299`, 15 bài, 36 lượt/chế độ, `passed: true` 5/5) | **Completed with Known Gaps** | Không chạy tự động trong CI (`KG-F6-21`, `D-F6-P2b`) |
| **22** | `PRERENDER_STRICT`/`resolveSiteUrl` có test; Known Gap chưa ép tự động | `siteUrl.test.ts` (14/14), `validate.test.ts` (14/14), CLI test `KB-P11`, `KG-F6-19` | **Completed with Known Gaps** | Chưa ép tự động do chưa có domain/pipeline deploy (`KG-F6-19` `DEFERRED`) |

---

## 6. Quality Gates & Kết quả Xác minh Cuối *(Câu 6)*

Thực thi cục bộ trên nhánh `dev` (ngày `2026-11-29`, Node `v22.18.0`, npm `10.9.3`, nền commit `09b6412` + thay đổi F6.7 docs & version `0.5.0`):
- **Prettier (`npm --prefix frontend run format:check`):** PASS (`All matched files use Prettier code style!`).
- **ESLint (`npm --prefix frontend run lint`):** PASS (0 errors, 0 warnings).
- **TypeScript (`npm --prefix frontend run typecheck`):** PASS (`tsc.app` + `tsc.node`, 0 errors).
- **Unit & Integration (`npm --prefix frontend test`):** **176/176 files — 1.517/1.517 tests PASS** (chạy full suite ở baseline `T1.1`, 0 dòng thay đổi trong `frontend/src/**` ở F6.7; chạy lại xác nhận **32/32 files — 325/325 tests PASS** gồm KB + prerender + hydrate + 47 aspect-label tests ở `T6.3`).
- **Production Build & Prerender (`npm --prefix frontend run build`):** PASS sau bump `0.5.0` — 2.357 client modules + 64 SSR modules, 0 warning, 17 HTML + `sitemap.xml` (16 URL) + `robots.txt`, **`KB-P01..P11` 11/11 PASS (`PRERENDER OK`)**.
- **Playwright E2E Suite & GitHub Actions CI:** `CI=1 npx playwright test --list` = **73 tests trong 10 files**; 29/29 standalone E2E PASS cục bộ (gồm 13/13 `knowledge-base.spec.ts`); toàn bộ 73 E2E (kèm Backend/Postgres thật) và mọi cổng CI đạt **Success** trên **[Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339)** (commit bump `5150f62`, xác nhận bởi Owner; tiếp nối [Frontend CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950) trên `ac3413f`). Commit `9cf4e62` chỉ sửa `docs/` nên không kích hoạt workflow CI.
- **Hydration Gate (`npm run verify:hydration` & `--fallback`, `fdb2299`):** PASS 5/5 trên đủ 15 bài (36 lượt/chế độ, max CLS `0.0021` desktop / `0.0032` mobile, `h1Removed: false`, 0 lỗi).
- **Visual QA bổ sung `KG-F6-09` (`2026-11-29`, `1c15272`):** PASS trên 4 viewport `320`/`375`/`768`/`1280px` (`0` overflow, `0` truncated badges, 6 ảnh `f6_0b_*.png`; hướng dẫn tái lập ghi tại Matrix F6.7 §6.1).

---

## 7. Nhật ký Quyết định Kiến trúc & Biên tập Cuối cùng (`D-F6-*`) *(Câu 7)*

| Nhóm / ID | Nội dung quyết định đã áp dụng | Trạng thái & Deviation ghi nhận |
| --- | --- | --- |
| **D-F6-OWN-1..4, D-F6-01..15** | Frontend-only, `.md` + `import.meta.glob` lazy (`?raw`), manifest TS, `react-markdown@10.1.0` exact, 5 danh mục, chỉ lọc (không search/pagination), cột đọc `65ch`, link `"Kiến thức"` Navbar/Footer, CSR mặc định + prerender KB, Git-based không CMS | Đã triển khai 100% |
| **D-F6-G** | Cổng đánh giá `remark-gfm` trên đủ 15 bài thật (`F6.6.4`) | **Trường hợp A — KHÔNG cài `remark-gfm`** (CommonMark thuần, 15/15 bài pass L4) |
| **D-F6-P1..P5b, A1..A4, F6.5-01..11** | Pipeline P1 (`entry-server.tsx` + `scripts/prerender.mjs` tích hợp `npm run build`), `VITE_SITE_URL` + `PRERENDER_STRICT` (strict cấm `http:`, `localhost`, IP nội bộ & tên miền RFC 2606/6761), `main.tsx` gọi nhánh có điều kiện `src/app/hydrate.ts`, cổng hydration cục bộ (`D-F6-P2b`, không đổi CI) | **Deviations ghi nhận:** (1) xuất **cả hai** `dist/knowledge.html` và `dist/knowledge/index.html` (`D-F6-P5b`/`A3`/`D-F6.5-01`/`D-F6.7-06`) để `vite preview` phục vụ đúng `/knowledge`; (2) sau F6.5.8 & F6.6.7 PASS 5/5, Owner chốt **bật mặc định hydration** (giữ kill-switch `VITE_ENABLE_HYDRATION=false`); (3) `.prettierrc` thêm `endOfLine: "auto"` (`cfdbd13`) |
| **D-F6-S1, D-F6-D1, D-F6-H** | Sitemap 16 URL (không `/`), `robots.txt` (`Disallow: /app/` + `Sitemap`); chấp nhận không `og:image` MVP; Nginx/staging chuyển sang Deploy Readiness | Đã triển khai; `KG-F6-07`/`19`/`20`/`22` ghi trong Registry |
| **D-F6-N1, D-F6-U1, D-F6-X1** | Navbar/Footer tối giản (deviation có chủ đích §11); toàn bộ copy UI tiếng Việt chuẩn; typography cục bộ không chạm token toàn cục | Đã triển khai; cập nhật as-built UI Spec §11, §13, §14.1, §18.3 |
| **D-F6-L1..L3, D-F6-A5..A6** | Đổi 3 nhãn góc chiếu (`Trùng tụ`, `Vuông góc`, `Đối đỉnh`), nguồn chuẩn duy nhất UI Spec §12.11, test `KB-U22/U23` | Đã triển khai; `F6-AC-L5` (`KG-F6-09`) đóng `RESOLVED` tại F6.7 |
| **D-F6-C1/C2, D-F6.6-01..12** | 15 tiêu đề đã chốt (11 theo `D-F6-C1` + 4 đầy đủ cho `#8/#10/#13/#15`), glossary bổ sung, không ảnh MVP, 5 batch duyệt Tracker | **Deviation ghi nhận:** khung độ dài tham khảo ~500–900 từ được **vượt có chủ ý** lên `883–1.723` từ (`wc -w`, `D-F6.6-04`) và đã được Owner phê duyệt `15/15 Approved` |
| **D-F6-K, D-F6-R, D-F6-V** | Cập nhật Architecture §5.1 (`§5.1.1` + ghi chú `§5.4`); quy ước đặt tên Closure/Registry/Matrix; cập nhật thực tế tag `v0.4.0` đã tồn tại (`8eaa72c`) | Đã triển khai tại F6.7 |
| **D-F6.7-01..10** | Bump `0.4.0 → 0.5.0` (`2026-11-29`); README Phương án A; UI Spec §11 Phương án A; Arch §5.1.1 + §5.4; mô tả cả 2 file `knowledge.html` & `knowledge/index.html`; truy vết theo tiền lệ F5; giữ `Sprint_F6_Implementation_Plan.md` trong `docs/implementation/` & xoá plan tạm `F6.6`/`F6.7`; không sửa `README.md` gốc (`KG-F6-24`); đóng `KG-F6-09` trước closure | Đã triển khai tại F6.7 (chờ Owner sign-off `D-F6.7-10`) |

---

## 8. Phạm vi Defer sang các Đợt Sau *(Câu 8)*

- Tìm kiếm (Search) và phân trang (`Pagination`) cho Knowledge Base (hoãn v1.1 — `D-F6-OWN-2`).
- CMS / Admin quản trị bài viết / Backend API cho Knowledge Base.
- Hình ảnh minh họa trong bài viết & xác minh CLS ảnh (`KG-F6-03`, `D-F6.6-09`); thẻ `og:image` (`KG-F6-07`, `D-F6-D1`); `remark-gfm` (`D-F6-G`); heading `#anchor` (`KG-F6-04`); icon & nhãn SR cho link ngoài (`KG-F6-05`).
- Thiết kế đầy đủ Navbar (`Natal Chart`/`Transit`/`Synastry`/Language/Theme/Drawer focus trap) và Footer 3 cột (`D-F6-N1`, Backlog UI Spec §11).
- Hạ tầng deploy production: tên miền + ép `PRERENDER_STRICT=true` (`KG-F6-19`), cấu hình Nginx `try_files` & 404 thật trên staging (`KG-F6-20`), tự động hóa `verify:hydration` trong CI (`KG-F6-21`).

---

## 9. Tóm tắt Known Gaps Còn Mở / Hoãn *(Câu 9)*

Chi tiết đầy đủ nằm tại [Sprint_F6_Known_Gaps_Registry.md](./Sprint_F6_Known_Gaps_Registry.md) (**23 gaps** theo dõi; **0 `Bug-defect`**):
- **`OPEN` (1):** `KG-F6-14` — chưa chạy QA trình đọc màn hình thực tế bằng Windows Narrator/NVDA trên KB; token toàn cục `Button primary` / `--color-text-muted` thuộc Design System ngoài phạm vi F6.
- **`DEFERRED` (7):** `KG-F6-03` (ảnh vật lý), `KG-F6-05` (icon/SR link ngoài), `KG-F6-19` (domain production & `PRERENDER_STRICT` ở deploy), `KG-F6-20` (staging/Nginx `try_files`), `KG-F6-21` (tự động hóa hydration trong CI), `KG-F6-23` (6 chỗ `"Natal Chart"` bare trong 5 bài), `KG-F6-24` (`README.md` gốc ngoài phạm vi F6).
- **`ACCEPTED` (7):** `KG-F6-04`, `KG-F6-06`, `KG-F6-07`, `KG-F6-08`, `KG-F6-15`, `KG-F6-18`, `KG-F6-22`.
- **`RESOLVED` (8):** `KG-F6-01`, `KG-F6-02`, **`KG-F6-09` (vừa đóng `2026-11-29`)**, `KG-F6-10`, `KG-F6-11`, `KG-F6-12`, `KG-F6-13`, `KG-F6-16`.

---

## 10. Blocker & Residual Risks *(Câu 10)*

- **P1 Blocker kỹ thuật:** **0**.
- **Rủi ro dư cần lưu ý trước khi mở traffic production:**
  1. **Rủi ro canonical `localhost` lọt vào production (`KG-F6-19`):** Build mặc định chạy non-strict; nếu pipeline deploy không đặt `PRERENDER_STRICT=true` và `VITE_SITE_URL=https://<domain>`, artifact sẽ mang canonical `http://localhost:5173`.
  2. **Rủi ro định tuyến Nginx (`KG-F6-20`):** Chưa có cấu hình Nginx được kiểm thử trên staging. Nếu máy chủ không ánh xạ đúng `/knowledge` → `dist/knowledge.html`, `/knowledge/` → `dist/knowledge/index.html` (hoặc 301 về canonical `/knowledge`), và `/knowledge/<slug>` → `dist/knowledge/<slug>.html`, các trang đã prerender có thể rơi về SPA shell `index.html`; ngoài ra ở MVP slug lạ rơi về `dist/index.html` dạng soft-404 (HTTP 200 kèm `robots="noindex"`), cần cấu hình trả HTTP 404 thật khi dựng staging.
  3. **Hồi quy hydration không bị CI chặn (`KG-F6-21`):** Cần chạy lại `npm run verify:hydration` cục bộ mỗi khi sửa `MarketingLayout` hoặc kiến trúc KB cho tới khi tự động hóa trong CI.
  4. **Trình đọc màn hình Narrator/NVDA & đa trình duyệt (`KG-F6-14`, `KG-F5-07`, `KG-F5M4-03`):** Chưa kiểm thử trực tiếp âm thanh Narrator và chưa có E2E tự động trên Safari/Firefox.

---

## 11. Hành động Bắt buộc của Product Owner Trước khi Release / Deploy *(Câu 11)*

1. **Nghiệm thu & Sign-off F6.7:** Review các tài liệu hiệu đính cuối (CI **[Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339)** trên `5150f62` đã xác nhận Success) và ký chấp nhận 1 gap `OPEN` (`KG-F6-14`) + 7 gap `DEFERRED` để chính thức đóng Sprint F6 ở trạng thái **`PASS WITH KNOWN GAPS`**.
2. **Commit hiệu đính & Dọn gọn (`D-F6.7-08`):** Plan tạm `Sprint_F6.6_*` (đã xoá tại `34a14c1`) và `Sprint_F6.7_*` (thêm tạm tại `34a14c1`, đã xoá tại `9cf4e62`) đã không còn trên `HEAD`, trong khi `Sprint_F6_Implementation_Plan.md` được giữ nguyên; sau khi kiểm tra CI xanh trên commit chạm `frontend/CHANGELOG.md` & `frontend/README.md`, tiến hành merge.
3. **Phát hành phiên bản `v0.5.0`:** Thực hiện PR/merge `dev` → `main` và gắn Git annotated tag `v0.5.0` trên commit release.
4. **Deploy Readiness (trước khi public production):** Cung cấp tên miền thật, thiết lập `VITE_SITE_URL=https://<domain>` + `PRERENDER_STRICT=true` trong pipeline deploy production, và kiểm chứng cấu hình Nginx đáp ứng đủ 4 yêu cầu ánh xạ URL & HTTP 404 tại `Frontend_Architecture_Specification.md` §5.1.1 trên staging (`KG-F6-20`).

---

## 12. Trạng thái Version & Kết luận Đóng Sprint *(Câu 12)*

- **Trạng thái Version:** Đã bump Frontend **`0.4.0 → 0.5.0`** (minor — bổ sung tính năng người dùng mới Knowledge Base, không breaking change, đúng tiền lệ F3 `0.2.0` → F4 `0.3.0` → F5 `0.4.0`) theo phê duyệt `D-F6.7-01`, đồng bộ trên:
  - [frontend/package.json](../../../../frontend/package.json) (`0.5.0`)
  - [frontend/package-lock.json](../../../../frontend/package-lock.json) (`version` gốc & `packages[""].version` = `0.5.0`)
  - [frontend/CHANGELOG.md](../../../../frontend/CHANGELOG.md) (`## [0.5.0] - 2026-11-29` + `## [Unreleased]` trống)
  - Backend giữ nguyên phiên bản độc lập (`0` thay đổi).
- **Kết luận đề xuất:** **`PASS WITH KNOWN GAPS`** *(Pending Owner Final Sign-off)*.
  - *Cơ sở:* Toàn bộ mục tiêu MVP, 15/15 bài viết (`Approved`), pipeline prerender `KB-P01..P11`, cổng hydration 15 bài, trực quan `KG-F6-09` (`F6-AC-L5`), [Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (`5150f62` — Success) và đồng bộ tài liệu authoritative đã hoàn tất với 0 `Bug-defect`; còn 1 `OPEN` (`KG-F6-14`) và 7 `DEFERRED` (hạ tầng deploy/CI/nợ biên tập ngoài scope) chờ Owner chính thức ký duyệt để đóng Sprint F6.
