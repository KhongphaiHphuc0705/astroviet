# Sprint F6 — Milestone F6.7 Exit Criteria Evidence Matrix

> **Sprint:** F6 — Knowledge Base (MVP, Frontend-only)  
> **Milestone:** F6.7 — Documentation Alignment, Version Gate & Sprint Closure  
> **Target Version:** `0.5.0` (đã bump `0.4.0 → 0.5.0` theo phê duyệt Owner `D-F6.7-01` trên `frontend/package.json`, `frontend/package-lock.json` và `frontend/CHANGELOG.md` `[0.5.0] - 2026-11-29`)  
> **Execution Date:** 2026-11-29  
> **Branch:** `dev`  
> **Baseline Commit (F6.7.1):** `09b6412` (commit chạm `frontend/**` trước F6.7: `ac3413f`; các commit F6.7 đã ghi nhận: `34a14c1` UI/Arch Spec, `1c15272` ảnh đóng `KG-F6-09`, `5150f62` CHANGELOG/README & bump `0.5.0`, `9cf4e62` hồ sơ F6.7 docs-only)  
> **Evidence CI Link:** [Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (**Success** trên commit bump `5150f62`, xác nhận bởi Owner; tiếp nối [Frontend CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950) trên `ac3413f`; `9cf4e62` chỉ sửa `docs/` nên không kích hoạt workflow CI)  
> **Status:** **READY FOR OWNER SIGN-OFF — `PASS WITH KNOWN GAPS`**

---

## 1. Phạm vi & Phân tách Bằng chứng (Implementation F6.0–F6.6 vs Documentation F6.7)

Milestone F6.7 đóng vai trò đồng bộ tài liệu authoritative với hiện thực sau F6.6, chốt kiểm chứng trực quan tồn đọng **`KG-F6-09` (`F6-AC-L5`)** theo chỉ thị Owner, thực hiện bump version `0.5.0` (`T3.3`), chuẩn hóa Known Gaps Registry, và hoàn thiện hồ sơ đóng Sprint F6:
- **Bằng chứng Implementation (`F6.0`–`F6.6`):** Kế thừa nguyên vẹn từ 8 Evidence Matrix đã đóng (`F6.0`, `F6.0b`, `F6.1`, `F6.2`, `F6.3`, `F6.4`, `F6.5`, `F6.6`), [Sprint_F6_Content_Approval_Tracker.md](./Sprint_F6_Content_Approval_Tracker.md) (`15/15 Approved`), và 2 báo cáo hydration 15 bài (`f6_6_hydration_report.json` & `f6_6_hydration_fallback_report.json` @ `fdb2299`). F6.7 **không** thay đổi mã nguồn `frontend/src/**`, test, 15 bài `.md`, `backend/**`, workflow CI hay `playwright.config.ts`.
- **Bằng chứng Documentation & Closure (`F6.7`):** Ghi nhận đầy đủ tại bảng baseline/gate (Mục 2), RTM `R-01..R-16` (Mục 3), đối chiếu nguyên văn Trước/Sau từng mục Spec/Architecture (Mục 4), kiểm chứng `README`/`CHANGELOG`/Version (Mục 5), và bằng chứng chụp ảnh Chromium đóng `KG-F6-09` (`F6-AC-L5`) (Mục 6).

---

## 2. Baseline Verification (`T1.1` @ `09b6412`) & Final Gate Verification (`T6.3`, `2026-11-29`)

| Hạng mục | Lệnh thực hiện | Kết quả Baseline (`T1.1`, `09b6412`, `v0.4.0`) | Kết quả Final Gate (`T6.3`, sau F6.7 + bump `v0.5.0`) | Trạng thái |
| --- | --- | --- | --- | :-: |
| **Runtime & Env** | `node -v`, `npm -v`, `.env` vs `.env.example` | Node `v22.18.0`, npm `10.9.3`; `.env` khớp `.env.example` (`VITE_API_BASE_URL`, `VITE_SITE_URL`) | Không đổi | **PASS** |
| **Format Check (`frontend/`)** | `npm --prefix frontend run format:check` | `All matched files use Prettier code style!` (exit 0) | `All matched files use Prettier code style!` (phủ `CHANGELOG.md`, `README.md`, `package.json` — exit 0) | **PASS** |
| **ESLint (`frontend/`)** | `npm --prefix frontend run lint` | `eslint .` — 0 errors, 0 warnings (exit 0) | `eslint .` — 0 errors, 0 warnings (exit 0) | **PASS** |
| **Typecheck (`frontend/`)** | `npm --prefix frontend run typecheck` | `tsc.app` & `tsc.node` — 0 errors (exit 0) | `tsc.app` & `tsc.node` — 0 errors (exit 0) | **PASS** |
| **Unit / Integration Tests** | `npm --prefix frontend test` / targeted KB + labels | **Full suite: 176/176 files — 1.517/1.517 tests PASS** (`339.85s`, exit 0) | **0 thay đổi mã nguồn** (`git diff -- frontend/src` rỗng); tái xác nhận **32/32 files — 325/325 tests PASS** (`knowledge-base` + `prerender` + `hydrate` + 47 aspect-label tests, `78.31s`, exit 0) | **PASS** |
| **Production Build + Prerender** | `npm --prefix frontend run build` | Client 2.357 modules + SSR 64 modules; 17 HTML + `sitemap.xml` (16 URL) + `robots.txt`; `KB-P01..P11` 11/11 PASS (`PRERENDER OK`) | Chạy lại sau bump `v0.5.0`: Client 2.357 + SSR 64 modules; 17 HTML + `sitemap.xml` + `robots.txt`; **`KB-P01..P11` 11/11 PASS (`PRERENDER OK`)** | **PASS** |
| **Playwright E2E List** | `CI=1 npx playwright test --list` | **73 tests trong 10 files** (exit 0) | Không đổi (`frontend/e2e/` 0 thay đổi) | **PASS** |
| **Version & Tag Audit** | `package.json`, `package-lock.json`, `git show-ref --tags` | `0.4.0` (đồng bộ 3 vị trí); tag `v0.4.0` (`8eaa72c`) & `v0.3.0` (`37b556f`) tồn tại | Bump `0.5.0` đồng bộ 3 vị trí (`package.json`, `package-lock.json` × 2) + `CHANGELOG.md` `[0.5.0] - 2026-11-29`; tag `v0.5.0` thuộc hành động Owner | **PASS** |
| **Tracker & 15 Articles SHA** | `git log -1 -- <file>` đối chiếu Tracker | **15/15 `Approved`**, 15/15 file `.md` khớp SHA 100% (7 bài @ `ac3413f`, 8 bài @ `776fe0b..734d0e4`) | Không đổi (`0` thay đổi nội dung `.md`) | **PASS** |
| **Hydration Reports (15 bài)** | Kiểm 2 file JSON tại `./evidence/` | `f6_6_hydration_report.json` & `f6_6_hydration_fallback_report.json`: `passed: true`, `articleCount: 15`, `KB_H01..H05` 5/5 `true` (`gitShortSha: "1166147"`, `gitDirty: true` — đã commit sau đó tại `ac3413f` & `fdb2299`) | Không đổi | **PASS** |
| **CI Run (Commit `frontend/**`)** | URL CI do Owner xác nhận | [Frontend CI #389](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/45969922950) (`ac3413f`, tiếp nối `#388` trên `a4128f7`) | **[Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) — `Success`** trên commit bump `5150f62` (xác nhận bởi Owner). Commit `9cf4e62` chỉ sửa `docs/` nên không kích hoạt workflow CI (`paths: frontend/**, backend/**`) | **PASS** |

---

## 3. Requirements Traceability Matrix (`R-01`–`R-16`)

| ID | Nguồn | Yêu cầu | Expected | Actual | Evidence Location | Status | Outstanding / Notes |
| --- | --- | --- | --- | --- | --- | :-: | --- |
| **R-01** | Prompt §5.1 / `D-F6-N1` | UI Spec §11 phản ánh Navbar/Footer tối giản có chủ đích | Giữ thiết kế đích, thêm ghi chú as-built & đánh dấu phần chưa làm là `BACKLOG` (`D-F6.7-04` A) | Đã bổ sung khối "Ghi chú triển khai thực tế — As-built (Sprint F6, `D-F6-N1`)" cho cả §11.1 & §11.2, khớp nguyên văn `MarketingLayout/index.tsx` | Mục 4.1 & [Frontend_UI_Specification.md](../../../frontend/Frontend_UI_Specification.md) (§11.1–§11.2) | **PASS** | Không |
| **R-02** | Prompt §5.1 | UI Spec §13 hàng 13–14 phản ánh `/knowledge`, `/knowledge/:slug` đã triển khai | Đổi trạng thái sang `Đã triển khai`, bỏ `Pagination`, mô tả bộ lọc 5 danh mục & cột đọc 65ch | Đã cập nhật hàng 13 (`F6.3`), hàng 14 (`F6.4`) và thêm ghi chú public + prerender | Mục 4.1 & [Frontend_UI_Specification.md](../../../frontend/Frontend_UI_Specification.md) (§13) | **PASS** | Không |
| **R-03** | Prompt §5.1 | UI Spec §14.1 cây route đúng `router.tsx` | Đưa `/knowledge` & `/knowledge/:slug` vào dưới `MarketingLayout`, xoá khỏi Backlog F5+ | Đã cập nhật cây route khớp `routesConfig` (xác nhận `/dev/style-guide` có thật trong `router.tsx:162-174`) | Mục 4.1 & [Frontend_UI_Specification.md](../../../frontend/Frontend_UI_Specification.md) (§14.1) | **PASS** | Không |
| **R-04** | Prompt §5.1 | UI Spec §18.3 không mô tả tìm kiếm KB không tồn tại | Thay bằng empty state danh mục & thêm hàng Not Found slug khớp copy `D-F6-U1` | Đã thay hàng tìm kiếm bằng 2 hàng khớp `KnowledgeListView.tsx` & `ArticleNotFound.tsx` | Mục 4.1 & [Frontend_UI_Specification.md](../../../frontend/Frontend_UI_Specification.md) (§18.3) | **PASS** | Không |
| **R-05** | Prompt §5.1 / `D-F6-L3` | UI Spec §12.11 không bị F6 làm sai lệch | Không sửa §12.11; 0 nhãn cũ ngoài alias/fixtures; 47 test nhãn pass | §12.11 không đổi; `git grep` 0 rò rỉ; **4/4 files / 47/47 tests PASS** (`T2.5`) | Log `T2.5` & [Frontend_UI_Specification.md](../../../frontend/Frontend_UI_Specification.md) (§12.11) | **PASS** | `KG-F6-09` (`F6-AC-L5`) đã đóng `RESOLVED` ở Mục 6 |
| **R-06** | `D-F6-K` | Architecture §5.1 ghi ngoại lệ prerender KB, không mô tả sai toàn app | Giữ CSR mặc định + thêm ngoại lệ hẹp cho `/knowledge*` | Đã cập nhật §5.1 (chuyển `"CSR thuần túy"` → `"CSR làm chiến lược mặc định"`) và bổ sung **§5.1.1** + ghi chú **§5.4** (`D-F6.7-05`) | Mục 4.2 & [Frontend_Architecture_Specification.md](../../../frontend/Frontend_Architecture_Specification.md) (§5.1, §5.1.1, §5.4) | **PASS** | Không |
| **R-07** | Prompt §5.2 `#1–#8` | Đủ 8 điểm bắt buộc tại Architecture §5.1.1 | Phủ đủ 8 điểm, cơ chế fallback hydration đúng `hydrate.ts`, layout 2 file (`D-F6.7-06`), `VITE_SITE_URL`/`PRERENDER_STRICT` | Đủ 8/8 điểm kèm trích dẫn đúng `entry-server.tsx`, `scripts/prerender.mjs`, `hydrate.ts`, `knowledge.html` + `knowledge/index.html` | Mục 4.2 & [Frontend_Architecture_Specification.md](../../../frontend/Frontend_Architecture_Specification.md) (§5.1.1) | **PASS** | Không |
| **R-08** | Prompt §5.3 | Frontend CHANGELOG ghi đủ Knowledge Base (`Added`) & nhãn góc chiếu (`Changed`) | Đúng thực tế, không ghi fix Backend `9161d49` hay tính năng chưa có, `format:check` xanh | Đã cập nhật đầy đủ và chuyển sang `## [0.5.0] - 2026-11-29` kèm `## [Unreleased]` trống theo `D-F6.7-01`; `format:check` PASS | Mục 5 & [CHANGELOG.md](../../../../frontend/CHANGELOG.md) | **PASS** | Không |
| **R-09** | Prompt §5.4 | `frontend/README.md`: hướng dẫn thực hành, env, prerender, workflow bài viết | Mọi lệnh khớp `package.json`, không CMS, sửa §17.3/§17.7 & link gãy, `format:check` xanh | Đã cập nhật §2, §3, §6, §8, §11, thêm §12 (KB workflow), sửa §18 (Known Limitations); **14/14 lệnh** khớp `package.json`, **7/7 link tương đối** tồn tại; `format:check` PASS | Mục 5 & [README.md](../../../../frontend/README.md) | **PASS** | Phần chi tiết F4–F5 giữ tóm tắt theo Phương án A (`D-F6.7-03`) |
| **R-10** | Prompt §5.5 | Known Gaps Registry F6 cập nhật theo evidence, đủ phân loại | Kiểm 5 chủ đề §5.5, thêm phân loại bắt buộc, đóng `KG-F6-09` bằng evidence thật, không tự đóng gap thiếu bằng chứng | Đã cập nhật đủ **23 gaps**: 1 `OPEN` (`KG-F6-14`), 7 `DEFERRED` (gồm `KG-F6-23`, `KG-F6-24`), 7 `ACCEPTED`, 8 `RESOLVED` (gồm `KG-F6-09`), kèm mục trỏ tới Registry F5 | [Sprint_F6_Known_Gaps_Registry.md](./Sprint_F6_Known_Gaps_Registry.md) | **PASS** | Chờ Owner sign-off chấp nhận 1 `OPEN` + 7 `DEFERRED` |
| **R-11** | Prompt §5.6 | Evidence Matrix F6.7 + truy vết toàn sprint, không evidence giả | Tách biệt implementation vs docs evidence; truy vết F6.0–F6.7 trong Closure Report (`D-F6.7-07`) | Đã lập Matrix F6.7 (tài liệu này) và mục Sprint-level Traceability (F6.0–F6.7, `KB-AC-01..40`, `DoD #1..#22`) trong Closure Report; CI `#392` (`5150f62`) đã xác nhận Success | Tài liệu này & [Sprint_F6_Closure_Report.md](./Sprint_F6_Closure_Report.md) | **PASS** | Không |
| **R-12** | Prompt §5.7 | F6 Closure Report trả lời đủ 12 câu, kết luận minh bạch | Đủ 12 câu, 5 trạng thái từng hạng mục, đề xuất `PASS WITH KNOWN GAPS` không tự chọn `PASS` | Đã lập đầy đủ 12 mục, bảng `D-F6-*` cuối, bảng DoD `#1–#22` và đề xuất `PASS WITH KNOWN GAPS` chờ Owner ký duyệt | [Sprint_F6_Closure_Report.md](./Sprint_F6_Closure_Report.md) | **PASS** | Chờ Owner ký duyệt kết luận cuối |
| **R-13** | Prompt §5.8 | Cổng version `OWNER_APPROVAL_REQUIRED` | Chỉ bump khi Owner duyệt; đồng bộ `package.json`, `package-lock.json` (×2), `CHANGELOG.md`; tag/release của Owner | Owner duyệt bump `0.4.0 → 0.5.0` (`2026-11-29`, commit `5150f62`); đã đồng bộ `pkgVersion: "0.5.0"`, `lockRoot: "0.5.0"`, `lockPkg: "0.5.0"` và `CHANGELOG.md` `[0.5.0] - 2026-11-29` (kèm khối `Known Limitations`); chưa tạo tag/release | Mục 5.3 & `git show --stat 5150f62` | **PASS** | Tag `v0.5.0` & merge `main` là hành động của Owner |
| **R-14** | F6 plan §15.1 `#1–#22` | Đối chiếu từng dòng DoD §15 | Toàn bộ 22 điều kiện có nguồn evidence & trạng thái rõ ràng | Đã đối chiếu chi tiết từng dòng trong Closure Report Mục 5 kèm CI `#392` (`5150f62`) Success; đồng bộ `#9` từ `KB-P01…P08` → `KB-P01…P11` trong F6 plan (`T6.4`) | [Sprint_F6_Closure_Report.md](./Sprint_F6_Closure_Report.md) (Mục 5) | **PASS** | `KG-F6-14` (`#7`, `#12`) và `KG-F6-19/20/21` ghi rõ tình trạng |
| **R-15** | Prompt §4–§9 | Decision Log đồng bộ & bảo toàn | Đồng bộ trạng thái `D-F6-V` (tag `v0.4.0` có), `D-F6.7-01..10`, bảo toàn Decision Log theo `D-F6.7-08` | Đã đồng bộ [Sprint_F6_Implementation_Plan.md](../../Sprint_F6_Implementation_Plan.md) (giữ lại trong `docs/implementation/` theo `D-F6.7-08`) và nhúng bảng `D-F6-*` đầy đủ trong Closure Report | [Sprint_F6_Implementation_Plan.md](../../Sprint_F6_Implementation_Plan.md) & [Sprint_F6_Closure_Report.md](./Sprint_F6_Closure_Report.md) | **PASS** | Plan tạm F6.6 đã xoá tại `34a14c1`; plan tạm F6.7 được thêm tạm tại `34a14c1` và xoá tại `9cf4e62` (không còn tồn tại trên `HEAD`) |
| **R-16** | Prompt §9 | Không mâu thuẫn chéo giữa tài liệu & link hợp lệ | 0 mâu thuẫn Spec↔Arch↔README↔CHANGELOG↔Registry↔Closure; 100% link tương đối tồn tại; kiểm `git diff --check` | Đã kiểm chéo toàn bộ tài liệu (gồm chỉnh nhất quán yêu cầu Nginx và danh sách file KB), kiểm tự động 100% link tương đối (`missing: 0`); `git diff --check` chỉ cảnh báo các khoảng trắng cuối dòng (2 dấu cách) làm Markdown line-break có chủ đích trong khối blockquote header, 0 conflict marker và 0 lỗi trắng thừa trong mã nguồn | Mục 7 (`T6.1`–`T6.3`) | **PASS** | Ngoại lệ trailing whitespace Markdown blockquote header đã ghi rõ |

---

## 4. Bảng Đối chiếu Nguyên văn Trước / Sau (`F6.7.2`)

### 4.1 `docs/frontend/Frontend_UI_Specification.md`

| Section | Trước khi sửa (Baseline `09b6412`) | Sau khi sửa (`F6.7.2`) | Xác minh đối chiếu mã |
| --- | --- | --- | --- |
| **§11.1 Navbar** | Chỉ mô tả thiết kế đích (`Natal Chart \| Transit \| Synastry \| Kiến thức`, Language Switcher, Theme Toggle, trạng thái `scrolled`) — không có ghi chú hiện thực F6 | Giữ nguyên thiết kế đích, bổ sung **"Ghi chú triển khai thực tế — As-built (Sprint F6, `D-F6-N1` — deviation có chủ đích)"** mô tả đúng `Trang chủ \| Giới thiệu \| Kiến thức` (`NavLink` không `end`), mobile drawer, và đánh dấu các thành phần còn lại là `BACKLOG` | Khớp `src/widgets/marketing-layout/index.tsx` |
| **§11.2 Footer** | Chỉ mô tả Footer 3 cột (Sản phẩm / Tài nguyên / Công ty–Pháp lý) | Giữ nguyên thiết kế đích, bổ sung ghi chú as-built: `<nav aria-label="Chân trang">` với 1 liên kết `"Kiến thức"` (`/knowledge`) + bản quyền; Footer 3 cột = `BACKLOG` (`D-F6-N1`) | Khớp `src/widgets/marketing-layout/index.tsx:220-237` |
| **§12.11 Aspect Badge** | Bảng 5 nhãn chuẩn (`Trùng tụ`, `Lục hợp`, `Vuông góc`, `Tam hợp`, `Đối đỉnh`) | **Giữ nguyên, không sửa** (`T2.5`) | Khớp `labels.ts`; 47/47 unit tests PASS |
| **§13 hàng 13–14** | Hàng 13: `Danh sách bài viết (Pagination)` / `⏳ Backlog / F5+`; Hàng 14: `Nội dung markdown-rendered` / `⏳ Backlog / F5+` | Hàng 13: `Danh sách bài viết + bộ lọc 5 danh mục + đếm + empty state (không Pagination/tìm kiếm — D-F6-08)` / `✅ Đã triển khai (F6.3)`; Hàng 14: `Header (danh mục, ngày cập nhật, quay lại) + Markdown (cột đọc ≈65ch), Not Found bài & trạng thái lỗi nạp` / `✅ Đã triển khai (F6.4)` + chú thích public/prerender | Khớp `router.tsx`, `KnowledgeListView.tsx`, `KnowledgeArticleView.tsx` |
| **§14.1 Cây route** | `/knowledge` & `/knowledge/:slug` nằm dưới `[Lộ trình tương lai / Backlog F5+]` | Đưa `/knowledge` (`KnowledgeListPage (lazy)`) và `/knowledge/:slug` (`KnowledgeDetailPage (lazy)`) vào dưới `MarketingLayout (Public)`, xoá khỏi khối Backlog F5+; giữ nguyên các nhánh khác (gồm `/dev/style-guide`) | Khớp `src/app/router.tsx:70-93,162-174` |
| **§18.3 Empty State** | `Kết quả tìm kiếm Knowledge Base rỗng` → `"Không tìm thấy bài viết phù hợp với '<query>'" + gợi ý xóa filter` | Thay bằng 2 hàng: `Danh mục Knowledge Base không có bài` (`"Chưa có bài viết trong chủ đề này"` + CTA `"Xem tất cả bài viết"`) và `Slug bài viết Knowledge Base không tồn tại` (`"Không tìm thấy bài viết"` + `"Bài viết bạn tìm không tồn tại hoặc đã được di chuyển."` + `"← Tất cả bài viết"`) | Khớp `KnowledgeListView.tsx:63-71`, `ArticleNotFound.tsx:30-46`, `D-F6-U1` |

### 4.2 `docs/frontend/Frontend_Architecture_Specification.md`

| Section | Trước khi sửa (Baseline `09b6412`) | Sau khi sửa (`F6.7.2`) | Xác minh đối chiếu mã |
| --- | --- | --- | --- |
| **§5.1 & §5.1.1 (`D-F6-K`)** | Tiêu đề "quyết định cho Sprint 1–2 Frontend", khẳng định `"CSR thuần túy"` và chưa có mục ngoại lệ prerender KB | Tiêu đề "quyết định mặc định cho Frontend", đổi thành `"CSR làm chiến lược mặc định"` (giữ nguyên 3 lý do CSR), và bổ sung **§5.1.1** đủ **8 điểm** (`CSR` vs prerender KB, 17 HTML không phải SSR toàn app, `entry-server.tsx` tách biệt `main.tsx`, pipeline `npm run build` + `KB-P01..P11` + conditional `hydrateRoot`, route CSR giữ `createRoot`, cơ chế fallback thực tế không teardown/remount + `onRecoverableError`→`reportError` + kill-switch `VITE_ENABLE_HYDRATION=false`, ranh giới build-time vs runtime, không Backend/tính toán chiêm tinh), cùng layout 2 file `knowledge.html` + `knowledge/index.html`, yêu cầu định tuyến Nginx (không kèm snippet chưa kiểm chứng — `KG-F6-20`), và `VITE_SITE_URL`/`PRERENDER_STRICT` | Khớp `package.json`, `src/prerender/entry-server.tsx`, `scripts/prerender.mjs`, `src/app/hydrate.ts`, `src/main.tsx` |
| **§5.4 (`D-F6.7-05`)** | Khẳng định store `"khởi tạo qua factory function thay vì singleton module-level export ngay từ đầu"` | Bổ sung ghi chú as-built nêu rõ `authStore.ts`, `uiStore.ts`, `preferenceStore.ts` hiện dùng singleton module-level `create(...)`, giải thích lý do prerender build-time KB an toàn và yêu cầu refactor nếu lên dynamic SSR sau này | Khớp `src/shared/stores/{authStore,uiStore}.ts` |

---

## 5. Bằng chứng Kiểm chứng `README.md`, `CHANGELOG.md` & Version Gate (`F6.7.3`)

### 5.1 Kiểm chứng `frontend/README.md` (`T3.2`, §12.2)
- **Đối chiếu lệnh với `package.json`:** Trích xuất 14 lệnh `npm run <x>` (`build`, `build:prerender`, `dev`, `format`, `format:check`, `lint`, `lint:fix`, `preview`, `test`, `test:coverage`, `test:e2e`, `test:watch`, `typecheck`, `verify:hydration`) → **`missing: []` (14/14 hợp lệ)**.
- **Kiểm đường dẫn tương đối trong `README.md`:** Kiểm tồn tại 7 đường dẫn `../docs/...` (UI Spec, Architecture Spec, Coding Standards, Known Gaps Registry F6/F5/F3/F2) → **`missing: []` (7/7 file tồn tại)**.
- **Quét token lỗi thời (`§12.2`):**
  - `CSR thuần túy`: 1 → **0**
  - `Sprint F1 + F2 + F3`: 1 → **0**
  - `Phase 2/3`: 1 → **0**
  - `Backlog / F5+`: xoá khỏi `/knowledge` & `/knowledge/:slug`, chỉ còn đúng 3 route thực sự backlog (`/chart/new`, `/chart/:chartId`, `/app/settings`).
- **Prettier (`frontend/`):** `npm run format:check` → **`All matched files use Prettier code style!`**.

### 5.2 Kiểm chứng `frontend/CHANGELOG.md` (`T3.1`)
- Ghi nhận đầy đủ các deliverable đã xác minh của Sprint F6 dưới `## [0.5.0] - 2026-11-29` (`### Added` Knowledge Base MVP + `### Changed` nhãn góc chiếu F6.0b) và giữ `## [Unreleased]` trống phía trên.
- Đã kiểm tra không chứa commit fix test factory Backend (`9161d49`) và không chứa tính năng post-MVP (search, pagination, `og:image`, CMS).
- `npm run format:check` → **PASS**.

### 5.3 Kiểm chứng Version Bump `0.4.0 → 0.5.0` (`T3.3`, `D-F6.7-01`)
- Được thực hiện sau phê duyệt của Owner (`D-F6.7-01`):
  - `frontend/package.json`: `"version": "0.5.0"` (`+1/-1` dòng)
  - `frontend/package-lock.json`: cả `version` gốc và `packages[""].version` đều là `"0.5.0"` (`+2/-2` dòng)
  - `frontend/CHANGELOG.md`: `## [0.5.0] - 2026-11-29`
- `git diff -- backend/` rỗng (version Backend giữ độc lập). Git tag `v0.5.0`, merge `main` và release giữ nguyên là hành động của Owner.

---

## 6. Bằng chứng Kiểm thử Thủ công / Trực quan Đóng `KG-F6-09` (`F6-AC-L5`, `2026-11-29`)

Theo chỉ thị của Owner trong F6.7, đã chạy kiểm thử trực quan bằng Playwright Chromium trên gói build production thật (`vite preview`, route `/app/charts/:id` dùng `e2e/fixtures/chartFull.json` + bổ sung 1 góc `Square` trong bộ nhớ để phủ đủ cả 5 nhãn chuẩn; bật công tắc `"Hiện đường góc chiếu"` ở viewport `< 768px` để hiển thị `AspectLegend`):

| Viewport | `docOverflow` | 5 nhãn chuẩn / Nhãn cũ | `AspectLegend` (5 mục) | `AspectBadge` (`.truncate`) | `AspectTable` overflow | Ảnh minh chứng |
| :-: | :-: | :-: | :-: | :-: | :-: | --- |
| **`320×640`** | `0 px` | 5/5 · `0` nhãn cũ | 5 mục, 0 tràn/0 cắt chữ | 10/10 badge, **`0` truncated**, `0` tràn | `0 px` | [f6_0b_aspect_legend_320.png](./evidence/f6_0b_aspect_legend_320.png), [f6_0b_aspect_table_320.png](./evidence/f6_0b_aspect_table_320.png) |
| **`375×667`** | `0 px` | 5/5 · `0` nhãn cũ | 5 mục, 0 tràn/0 cắt chữ | 10/10 badge, **`0` truncated**, `0` tràn | `0 px` | [f6_0b_aspect_table_375.png](./evidence/f6_0b_aspect_table_375.png) |
| **`768×1024`** | `0 px` | 5/5 · `0` nhãn cũ | 5 mục, 0 tràn/0 cắt chữ | 10/10 badge, **`0` truncated**, `0` tràn | `0 px` | [f6_0b_aspect_table_768.png](./evidence/f6_0b_aspect_table_768.png) |
| **`1280×800`** | `0 px` | 5/5 · `0` nhãn cũ | 5 mục, 0 tràn/0 cắt chữ | 10/10 badge, **`0` truncated**, `0` tràn | `0 px` | [f6_0b_aspect_legend_1280.png](./evidence/f6_0b_aspect_legend_1280.png), [f6_0b_aspect_table_1280.png](./evidence/f6_0b_aspect_table_1280.png) |

- Đã đọc và kiểm thị giác trực tiếp cả 6 ảnh PNG: nhãn `"Trùng tụ"` (`badgeWidth: 96px`, `scrollWidth === clientWidth === 50px`), `"Vuông góc"`, `"Đối đỉnh"`, `"Lục hợp"`, `"Tam hợp"` hiển thị trọn vẹn, không bị dấu `…` trên cả thẻ mobile, bảng desktop/tablet và `AspectLegend`.
- Kết quả: **`F6-AC-L5` PASS** → đóng **`KG-F6-09` → `RESOLVED`** trong [Sprint_F6_Known_Gaps_Registry.md](./Sprint_F6_Known_Gaps_Registry.md) (giữ nguyên file lịch sử Matrix F6.0b theo quy tắc không sửa matrix cũ).

### 6.1 Cách tái lập kịch bản kiểm thử `KG-F6-09` (`F6-AC-L5`)
*(Script chạy ad-hoc ngoài repo, không commit vào `frontend/e2e/**` để tuân thủ ràng buộc không đổi mã/test trong F6.7; 6 ảnh kết quả lưu tại commit `1c15272`.)*
1. Build production và chạy preview server trong `frontend/`:
   `npm run build && npx vite preview --host 127.0.0.1 --port 4177 --strictPort`
2. Chạy Playwright Chromium headless lần lượt ở 4 viewport (`320×640`, `375×667`, `768×1024`, `1280×800`) trỏ tới `http://127.0.0.1:4177/app/charts/a9d7dcb2-68ed-4b67-b6ee-c62690009f24`:
   - Intercept `**/api/v1/auth/refresh` trả phiên mock (tương tự `setupChartMocks` trong `frontend/e2e/interpretation-responsive.spec.ts`).
   - Intercept `**/api/v1/charts/**` trả bản sao `frontend/e2e/fixtures/chartFull.json` trong bộ nhớ có chèn thêm 1 phần tử góc `Square` (`planetA: "Mars"`, `planetB: "Saturn"`, `exactAngle: 91.2`, `orb: 1.2`, `isApplying: true`, `nature: "Challenging"`) để trang hiển thị đồng thời đủ cả 5 nhãn chuẩn.
   - Ở viewport `< 768px` (`320`, `375`), bật công tắc `"Hiện đường góc chiếu"` (`getByRole("switch", { name: /Hiện đường góc chiếu/i })`) vì mặc định tắt dưới breakpoint `md` (`ASPECT_LINES_DEFAULT_QUERY = "(min-width: 768px)"`).
3. Xác minh trên DOM & chụp ảnh:
   - `document.documentElement.scrollWidth - document.documentElement.clientWidth === 0`.
   - Toàn bộ 5 nhãn chuẩn (`Trùng tụ`, `Lục hợp`, `Vuông góc`, `Tam hợp`, `Đối đỉnh`) xuất hiện; 0 nhãn cũ (`Vuông chiếu`, `Đối xung`).
   - Mọi phần tử `[data-tone] span.truncate` có `scrollWidth <= clientWidth + 1` (0 badge bị cắt chữ) và `rect.right <= window.innerWidth`.
   - Mọi `li` trong `ul[aria-label="Chú giải kiểu đường góc chiếu"]` không tràn phải/cắt chữ; chụp `AspectLegend` (`320`, `1280`) và section `Góc chiếu` (`320`, `375`, `768`, `1280`) vào `docs/implementation/archive/sprint-f6/evidence/f6_0b_*.png`.

---

## 7. Final Documentation QA (`F6.7.6` — `T6.1`–`T6.6`)

| Kiểm tra | Kết quả | Trạng thái |
| --- | --- | :-: |
| **`T6.1` Kiểm chéo tài liệu** | UI Spec ↔ `router.tsx`/`MarketingLayout`/`KnowledgeListView`/`ArticleNotFound`; Architecture §5.1.1 ↔ `entry-server.tsx`/`prerender.mjs`/`hydrate.ts`; README ↔ `package.json` & cây file thực tế `features/knowledge-base/`; CHANGELOG (`0.5.0` + `Known Limitations`) ↔ git log; Registry ↔ Matrix F6.7 ↔ Closure Report ↔ F6 Plan: **0 mâu thuẫn** | **PASS** |
| **`T6.2` Kiểm link tương đối & `git diff --check`** | Script kiểm tự động toàn bộ link tương đối trong các file đã sửa/tạo: **0 link gãy**; `git diff --check`: **0 conflict marker / 0 lỗi trắng thừa trong mã nguồn** *(ngoại lệ ghi nhận: cảnh báo `trailing whitespace` trên các dòng blockquote header của Registry / Matrix F6.7 / Closure Report là 2 dấu cách dùng làm Markdown hard line-break có chủ đích)* | **PASS** |
| **`T6.3` Gate kỹ thuật cuối** | `format:check` PASS, `lint` PASS, `typecheck` PASS, `npm run build` (kèm prerender 17 HTML `KB-P01..P11` `PRERENDER OK`) PASS, targeted **32/32 files — 325/325 tests PASS** (`knowledge-base` + `prerender` + `hydrate` + 47 aspect-label tests); [Frontend CI #392](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/46215051339) (`5150f62`) **Success**; `git diff -- frontend/src frontend/e2e backend` **rỗng** | **PASS** |
| **`T6.4` Đồng bộ F6 Plan** | Cập nhật [Sprint_F6_Implementation_Plan.md](../../Sprint_F6_Implementation_Plan.md): `D-F6-V` (tag `v0.4.0` tồn tại + bump `0.5.0`), §12, §14.2 (`D-F6.7-01..10`, `KG-F6-09`), §15.1 `#9` (`KB-P01…P11`), §15.3 (`D-F6.7-08`) | **PASS** |
| **`T6.5` Xử lý plan tạm (`D-F6.7-08`)** | Giữ [Sprint_F6_Implementation_Plan.md](../../Sprint_F6_Implementation_Plan.md) trong `docs/implementation/` theo tiền lệ F1–F5; plan tạm `Sprint_F6.6_Content_QA_Implementation_Plan.md` đã xoá tại `34a14c1`; plan tạm `Sprint_F6.7_Docs_and_Closure_Implementation_Plan.md` được thêm tạm tại `34a14c1` và xoá tại `9cf4e62` (không còn trên `HEAD`) | **PASS** |
| **`T6.6` Owner Review & Sign-off** | CI `#392` (`5150f62`) đã xác nhận Success; dừng để Owner rà soát đợt hiệu đính này và ký duyệt kết luận `PASS WITH KNOWN GAPS` | **PENDING OWNER** |
