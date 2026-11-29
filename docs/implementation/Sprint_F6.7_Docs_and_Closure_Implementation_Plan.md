# AstroViet — Frontend Sprint F6.7: Docs & Closure Implementation Plan

## 1. Document Metadata

| | |
|---|---|
| **Trạng thái** | **PLAN v1.0 — chờ Owner review.** Plan-only: không sửa mã, tài liệu, `package.json`, lockfile, tag hay release; không chuyển `[Unreleased]` thành release; không ghi PASS cho bất kỳ hạng mục nào chưa có evidence |
| **Repo / nhánh đã audit** | `KhongphaiHphuc0705/astroviet`, nhánh `dev`, HEAD `09b6412` (2026-11-26, "update f6.6 evidence matrix"); commit sửa F6.6 gần nhất chạm `frontend/**`: `ac3413f` (thuật ngữ trong bài) |
| **Ngày lập** | 2026-11-27 |
| **Vị trí đề xuất** | `docs/implementation/Sprint_F6.7_Docs_and_Closure_Implementation_Plan.md` (tên theo prompt; mọi plan milestone hiện có nằm ở `docs/implementation/`, là tài liệu tạm, xoá khi đóng milestone). Tài liệu kết quả F6.7 nằm ở `docs/implementation/archive/sprint-f6/` |
| **Nhãn** | **[VF]** đã đọc/chạy trên bản clone (ngoài repo của Owner) · **[NOT VERIFIED]** chưa kiểm được · **[AD]** Owner đã duyệt (F6 plan §3.1/§14.1) · **[PROPOSED]** đề xuất, cần Owner duyệt · **OWNER_APPROVAL_REQUIRED** |
| **Authoritative DoD** | `docs/implementation/Sprint_F6_Implementation_Plan.md` **§15 "Definition of Done and Closure Evidence"** (dòng 700–730) — **đã tìm thấy**, không BLOCKED |

---

## 2. Executive Summary

**Mục tiêu F6.7.** Đóng Sprint F6 (Knowledge Base) bằng tài liệu đúng thực tế: cập nhật UI Spec (§11, §13, §14.1, §18.3; xác nhận §12.11), Architecture §5.1 (D-F6-K), Frontend `CHANGELOG [Unreleased]`, `frontend/README.md`, Known Gaps Registry, Evidence Matrix F6.7 + truy vết toàn sprint, **F6 Closure Report**, cổng phê duyệt version, và QA tài liệu. Không thêm tính năng, không đổi mã.

**Kết quả audit (tôi tự chạy ở HEAD `09b6412`)** [VF]:
- **F6.6 đã hoàn tất và được sửa:** 15 bài (3 × 5 danh mục), tracker 15/15 `Approved` với SHA khớp commit sửa cuối từng file; các lỗi thuật ngữ tôi nêu khi review F6.6 (La Hầu/Kế Đô, tên Anh trần) **đã được sửa** (chỉ còn "Natal Chart" ở 5 file) và tracker được cập nhật lại SHA.
- **Gate:** `lint`, `typecheck` sạch; 27 file / 271 test KB + prerender pass (full suite 176 file / 1.514 test pass ở `1166147`); `npm run build` → prerender OK, KB-P01…P11 PASS, 17 file output (`knowledge.html`, `knowledge/index.html`, 15 bài); `playwright --list` = **73 test / 10 file**. CI của commit chạm `frontend/**` **[NOT VERIFIED]** (tôi không đọc được log; link run do Owner cung cấp).
- **Tài liệu authoritative chưa phản ánh F6 (mục 4):** UI Spec §11/§13/§14.1/§18.3 còn mô tả Knowledge Base là Backlog/`Pagination`/tìm kiếm; Architecture §5.1 "CSR thuần túy — quyết định cho Sprint 1–2"; `CHANGELOG [Unreleased]` chỉ có mục `Changed` của F6.0b; **README FE đang ghi "Current Status: Sprint F1 + F2 + F3", không có chữ nào về Knowledge Base/prerender/`VITE_SITE_URL`/`PRERENDER_STRICT`/`VITE_ENABLE_HYDRATION`**, và §17 chứa 2 mục sai sự thật (mục 3 "Phase 2/3 chưa", mục 7 "`<title>` động chưa hỗ trợ").
- **Version:** `package.json` và lockfile cùng `0.4.0`; tag **`v0.4.0` hiện đã có trên origin** (annotated, → `f3120f2`) — F6 plan D-F6-V còn ghi "chưa thấy tag" (đã lỗi thời). Chưa có quyết định bump cho F6.
- **Known Gaps F6:** 20 gap trong Registry (KG-F6-01…22; 17 đã gộp vào 14): 2 `OPEN` (KG-F6-09 ảnh viewport nhãn góc chiếu; KG-F6-14 Narrator/độ phủ viewport), 5 `DEFERRED` (03, 05, 19, 20, 21), 7 `ACCEPTED`, còn lại `RESOLVED`.

**Phát hiện đáng chú ý ảnh hưởng thiết kế kế hoạch:**
1. **Decision Log của F6 chỉ tồn tại trong `Sprint_F6_Implementation_Plan.md`**, trong khi F6 plan §15.3 yêu cầu **xoá** file này sau nghiệm thu ⇒ xoá sẽ **mất toàn bộ D-F6-* và nguồn gốc quyết định** (và `Confirmation.md` mà plan viện dẫn **không có trong repo**). Phải có quyết định Owner (D-F6.7-08).
2. **Chênh lệch layout file prerender trong chính tài liệu:** prompt/D-F6-P5 ghi `dist/knowledge/index.html`; F6 plan D-F6-P5b ghi `dist/knowledge.html`; **implementation sinh cả hai** (đã kiểm bằng `vite preview`: thiếu `knowledge.html` thì `/knowledge` trả SPA shell) — Architecture/README phải mô tả đúng thực tế.
3. **Fallback hydration thực tế khác mô tả trong prompt:** không có teardown/remount; điều kiện sai ⇒ `createRoot` ngay từ đầu (không bao giờ gọi hai root); lỗi hydrate ⇒ `onRecoverableError`→`reportError` và React tự render client cho boundary; công tắc tắt `VITE_ENABLE_HYDRATION=false`. Tài liệu phải mô tả **đúng cơ chế này**.
4. **Architecture §5.4 (dòng 316) khẳng định store Zustand "khởi tạo qua factory function thay vì singleton"**, nhưng code dùng singleton module-level (`export const use…Store = create(…)`) — phát hiện không do F6 gây ra nhưng liên quan trực tiếp tới mô tả SSR/prerender; cần quyết định có sửa hay ghi chú (D-F6.7-05).

**Kết luận chuẩn bị:** **READY WITH OWNER DECISIONS.** Không blocker kỹ thuật; cần Owner trả lời 10 quyết định (mục 14), trong đó 3 quyết định ảnh hưởng đóng sprint: version, số phận Decision Log/F6 plan, và chấp nhận các gap còn mở. Dự kiến kết luận Closure Report **không phải PASS mà là `PASS WITH KNOWN GAPS`** (hoặc `NOT READY FOR CLOSURE` nếu Owner không chấp nhận gap) — **không tự chọn** (mục 13/17).

---

## 3. Project & Sprint Context

| Milestone | Kết quả [VF] | Evidence |
|---|---|---|
| F6.0 / F6.0b | Entry gate; đổi 3 nhãn góc chiếu (Hợp→Trùng tụ, Vuông chiếu→Vuông góc, Đối xung→Đối đỉnh; Lục hợp/Tam hợp giữ) | Matrix F6.0, F6.0b (L5 → KG-F6-09 OPEN) |
| F6.1 | Audit + RTM KB-AC-01…40 | Matrix F6.1 |
| F6.2 | Content model + Markdown pipeline (`react-markdown@10.1.0`, manifest, parity, renderer, `seo.ts`) | Matrix F6.2 |
| F6.3 | Listing `/knowledge` | Matrix F6.3 + 14 ảnh viewport |
| F6.4 | Detail `/knowledge/:slug`, `usePageMeta`, `VITE_SITE_URL` (client) | Matrix F6.4 + ảnh |
| F6.5 | Navbar/Footer link, prerender (`build:prerender`), sitemap/robots, hydration có điều kiện (**bật mặc định**), `verify:hydration` | Matrix F6.5 + báo cáo JSON |
| F6.6 | 15 bài, KB-U22/U23/U03b, axe, E2E data-driven, hydration lại với 15 bài, tracker Approved | Matrix F6.6 + tracker + ảnh |
| **F6.7** | **Docs & Closure — kế hoạch này** | — |
Quyết định kiến trúc đã khoá [AD]: Frontend-only; `.md` + manifest TS; không CMS/Backend; chỉ KB được prerender, phần còn lại CSR; dependency duy nhất `react-markdown` (exact) — không `remark-gfm` (D-F6-G: không bài nào cần GFM, lint L4 xác nhận).

---

## 4. Repository Audit Findings

### 4.1 Trạng thái tài liệu authoritative so với thực tế [VF]
| Tài liệu / section | Nội dung hiện tại (nguyên văn rút gọn) | Thực tế sau F6 | Mức lệch |
|---|---|---|---|
| UI Spec **§11.1 Navbar** (dòng 743–750) | desktop `[Logo] [Natal Chart \| Transit \| Synastry \| Kiến thức] … [Language Switcher] [Theme Toggle] [Avatar/Auth]`; `aria-current="page"` | Marketing Navbar: Logo, **Trang chủ \| Giới thiệu \| Kiến thức** (cả "Trang chủ" và "Giới thiệu" → `/`), nút Đăng nhập/Đăng ký; **không** Natal Chart/Transit/Synastry/Language/Theme; chỉ link "Kiến thức" là `NavLink` có `aria-current="page"`; drawer mobile luôn có trong DOM | Lệch **có chủ đích** (D-F6-N1) + lệch có từ trước |
| UI Spec **§11.2 Footer** (752–757) | 3 cột Sản phẩm/Tài nguyên/Pháp lý; heading ẩn | `<footer>` gồm `nav aria-label="Chân trang"` + 1 link "Kiến thức" + dòng bản quyền | Lệch có chủ đích (D-F6-N1) |
| UI Spec **§12.11 Aspect Badge** (914–930) | bảng 5 nhãn chuẩn (nguồn duy nhất, D-F6-L3) | khớp `labels.ts`; test nhãn pass | **Không lệch — không sửa** |
| UI Spec **§13** hàng 13–14 (967–968) | `/knowledge` "Danh sách bài viết (`Pagination`)" **⏳ Backlog / F5+**; `/knowledge/:slug` "Nội dung markdown-rendered" **⏳ Backlog / F5+** | Đã triển khai: Listing (lọc 5 danh mục + Tất cả, đếm, empty state, **không** phân trang/tìm kiếm — D-F6-08) và Detail (cột đọc 65ch, Not Found, lỗi nạp) | **Sai** |
| UI Spec **§14.1** (977–1000) | cây route: `/` Marketing có `LandingPage`; `[Lộ trình tương lai]` liệt kê `/knowledge`, `/knowledge/:slug` | `router.tsx`: nhóm `MarketingLayout` có `/` (index), `knowledge`, `knowledge/:slug` (lazy, guest) | **Sai** (thiếu 2 route; còn ở "tương lai") |
| UI Spec **§18.3** (1113–1122) | hàng "Kết quả tìm kiếm Knowledge Base rỗng → 'Không tìm thấy bài viết phù hợp với <query>' + gợi ý xóa filter" | Không có tìm kiếm; **empty state theo danh mục**: "Chưa có bài viết trong chủ đề này" + nút "Xem tất cả bài viết"; Not Found bài: "Không tìm thấy bài viết" | **Sai** (mô tả tính năng không tồn tại) |
| Architecture **§5.1** (292–298) | "CSR (Client-Side Rendering) — quyết định cho Sprint 1–2 Frontend … CSR thuần túy … trang có SEO quan trọng nhất (Landing, Knowledge Base) … có thể tối ưu riêng nếu cần" | ngoại lệ hẹp: build-time prerender cho `/knowledge*` + hydration có điều kiện; app vẫn CSR | **Cần bổ sung** (D-F6-K [AD]) |
| Architecture **§5.4** (312–320), **§15.5** (731) | "Store khởi tạo qua factory function thay vì singleton" | store thực là singleton module-level | Lệch có từ trước (D-F6.7-05) |
| Frontend `CHANGELOG.md` (dòng 8–16) | `[Unreleased]` chỉ có `### Changed` (nhãn góc chiếu F6.0b); release gần nhất `[0.4.0] - 2026-11-09`; format Keep-a-Changelog (Added/Changed/Fixed…) | — | Thiếu `Added` + các mục F6 |
| `frontend/README.md` | §2 "Current Status: Sprint F1 + F2 + F3 — Complete"; §6 chỉ có `VITE_API_BASE_URL`; §8 test; §11 build chỉ `tsc && vite build`; §17 mục 3 "Cây định tuyến … Phase 2/3 (Chart, Interpretation…) vẫn chưa", mục 7 "`<title>` động theo route chưa được hỗ trợ (OQ-M8-1)"; đường dẫn registry `docs/implementation/Sprint_F3_Known_Gaps_Registry.md` (file đã chuyển vào `archive/`) | F4/F5/F6 đã xong; build gồm prerender; 3 biến môi trường mới | **Lỗi thời nặng** (không chỉ F6) |
| README gốc `README.md` | License "MIT License"; roadmap "🚧 Sprint 5 — Knowledge Base"; có mục Knowledge Base/Search | Owner đã chốt AGPL-3.0 (2026-09-13); KB nay là Frontend-only, không có Search | Ngoài phạm vi F6 (D-F6.7-09) |
| Known Gaps Registry F6 | 20 gap (mục 2) | đã đúng tới F6.6 | Cần kiểm lại + gap mới nếu có |
| Evidence Matrix | `Sprint_F6_F6.0/0b/1/2/3/4/5/6_…_Matrix.md` + Tracker | **chưa có** matrix F6.7 và **chưa có** tài liệu truy vết toàn sprint | Thiếu |
| Closure Report | **chưa tồn tại** (`Sprint_F6_Closure_Report.md` — D-F6-R) | — | Thiếu |
| F6 plan | còn ở `docs/implementation/`; D-F6-V ghi tag chưa thấy; A2–A6 trạng thái cần đồng bộ; §15.1 #9 ghi "KB-P01…P08" (thực tế P01–P11) | — | Cần đồng bộ trước khi quyết định số phận file |

### 4.2 Hiện thực triển khai cần mô tả đúng (nguồn: mã + script) [VF]
- **Routes** (`app/router.tsx`): `MarketingLayout` ⊃ `/` (`HomePage`), `/knowledge` (`KnowledgeListPage`, lazy), `/knowledge/:slug` (`KnowledgeDetailPage`, lazy); `*` → `NotFoundPage`.
- **Build/scripts** (`package.json`): `build` = `tsc -p tsconfig.app.json --noEmit && vite build && npm run build:prerender`; `build:prerender` = `vite build --ssr src/prerender/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`; `verify:hydration` = `node scripts/verify-hydration.mjs`; còn `dev`, `preview`, `lint`, `typecheck`, `format:check`, `test`, `test:coverage`, `test:e2e`.
- **Output prerender:** `dist/knowledge.html`, `dist/knowledge/index.html` (nội dung giống nhau), `dist/knowledge/<slug>.html` × 15, `dist/sitemap.xml` (16 URL: `/knowledge` + 15 bài, không `/`), `dist/robots.txt` (`Disallow: /app/` + dòng `Sitemap`); self-validation KB-P01…P11; SSR bundle `dist-ssr/` (không deploy).
- **Biến môi trường:** `VITE_API_BASE_URL` (bắt buộc — SSR bundle cũng cần lúc build), `VITE_SITE_URL` (optional ở client; `PRERENDER_STRICT=true` ⇒ bắt buộc `https:`, không localhost/IP nội bộ/tên miền dành riêng), `PRERENDER_STRICT` (không có tiền tố `VITE_`; giá trị lạ ⇒ build fail), `VITE_ENABLE_HYDRATION` (mặc định bật; `false` = công tắc tắt).
- **Hydration (`app/hydrate.ts`, `main.tsx`):** chỉ khi cờ bật ∧ `shouldHydrate` (marker `data-prerendered`/route/version, đúng 1 `h1`); nạp sẵn cache bài trước `hydrateRoot`; `onRecoverableError`→`reportError`; ngược lại `createRoot`.
- **Content workflow:** bài = `content/<category>/<slug>.md` + 1 entry `manifest.ts` (`slug,title,category,summary,order,updatedAt`); kiểm tự động: `validateManifest`, parity hai chiều, lint L1–L6 (không HTML thô/GFM/`#`/nhảy heading, link nội bộ hợp lệ), KB-U22/U23 (nhãn góc chiếu), KB-U03b (15 bài, 3/danh mục).
- **Quality gates thực tế (CI `frontend-ci.yml`):** `npm ci` → `.env` ← `.env.example` → `format:check` → `lint` → `typecheck` → `test:coverage` → `npm run build` → Backend → Playwright E2E (Postgres thật).

### 4.3 Giới hạn của `format:check`
`format:check` = `prettier --check .` **chỉ trong `frontend/`** ⇒ phủ `frontend/README.md` và `frontend/CHANGELOG.md` (bắt buộc pass trong CI) nhưng **không** phủ `docs/**`. Chạy thử Prettier của frontend trên `docs/` cho 7 cảnh báo định dạng có sẵn (kể cả vài matrix cũ) ⇒ **không** dùng Prettier làm tiêu chuẩn cho tài liệu ngoài `frontend/`; kiểm bằng `git diff --check` + rà render (mục 12).

---

## 5. Authoritative Documents & Source of Truth

| Chủ đề | Nguồn authoritative | Ghi chú |
|---|---|---|
| DoD sprint | F6 plan **§15.1–15.3** | đã đọc nguyên văn; không sửa nội dung DoD |
| Decision Log | F6 plan §3.1 (D-F6-*), §14.1–14.2 | **chỉ tồn tại ở đây**; nguồn gốc `Confirmation.md` **[NOT VERIFIED — không có trong repo]** |
| Closure/Registry/Matrix naming | D-F6-R: `Sprint_F6_Closure_Report.md`, `Sprint_F6_Known_Gaps_Registry.md`, `Sprint_F6_*_Exit_Criteria_Evidence_Matrix.md` | F5 dùng `Sprint_F5_Final_Review_Report.md` — F6 theo D-F6-R |
| D-F6-K | F6 plan §3.1 hàng D-F6-K: "Cập nhật Architecture §5.1 ghi nhận ngoại lệ prerender KB" | [AD]; chỉ làm đúng nội dung này |
| D-F6-P1…P5b, P2b, P4/P4b, S1, D1, N1, G, T1, H, V, L1–L3 | F6 plan §3.1/§14 | đối chiếu implementation (mục 4.2) |
| Nhãn góc chiếu | UI Spec §12.11 + `labels.ts` | giữ nguyên |
| Implementation fact | mã (`router.tsx`, `package.json`, `scripts/*`, `src/prerender/*`, `app/hydrate.ts`) | repository evidence ưu tiên hơn giả định |
**Xung đột nguồn (mục 14):** (a) layout file prerender — prompt D-F6-P5 (`knowledge/index.html`) vs F6 plan D-F6-P5b (`knowledge.html`, A3 `knowledge/index.html` tuỳ chọn) vs implementation (cả hai); (b) F6 plan §15.3 (xoá F6 plan) vs việc plan là nơi duy nhất lưu Decision Log; (c) F6 plan §15.1 #9 "KB-P01…P08" vs thực tế P01–P11.

---

## 6. F6.7 Scope
**Trong scope:** UI Spec (§11, §13, §14.1, §18.3 + xác nhận §12.11); Architecture §5.1 (và chú thích §5.4/§15.5 nếu Owner duyệt); CHANGELOG `[Unreleased]`; `frontend/README.md`; Known Gaps Registry F6; Evidence Matrix F6.7 + bảng truy vết toàn sprint; F6 Closure Report; đồng bộ F6 plan (trạng thái quyết định, D-F6-V, §15.1 #9); xoá plan tạm F6.6 (theo tiền lệ); cổng version; QA tài liệu cuối; kiểm gate cuối bằng lệnh có sẵn.
**Ngoài scope (prompt §10):** tính năng KB mới; CMS; Backend/Prisma/Sprint 5; thay đổi tính toán/Interpretation Engine; danh mục mới/search/pagination; Navbar/Footer redesign đầy đủ; SSR toàn app; `og:image`; deploy/Nginx; **bump version, tag, release khi chưa có Owner approval**; sửa nội dung bài viết; sửa mã (kể cả thuật ngữ "Natal Chart" còn sót — ghi nhận, không sửa); sửa README gốc nếu Owner không đưa vào (D-F6.7-09). Phát hiện ngoài scope ảnh hưởng đóng sprint ⇒ Known Gap/blocker/decision, không tự làm.

---

## 7. Requirement Traceability Matrix

| ID | Source | Requirement | Repository Evidence (hiện tại) | Planned Task | Verification | Status |
|---|---|---|---|---|---|---|
| R-01 | Prompt §5.1/D-F6-N1 | UI Spec §11 phản ánh Navbar/Footer tối giản có chủ đích, ghi nhận deviation | §11.1/11.2 mô tả thiết kế đầy đủ (mục 4.1); `MarketingLayout` thực tế | T2.1 | so sánh nguyên văn trước/sau + `git grep "Chân trang"` + đối chiếu test KB-U-nav | PENDING |
| R-02 | Prompt §5.1 | §13 phản ánh `/knowledge`, `/knowledge/:slug` đã triển khai | hàng 13–14 "⏳ Backlog" | T2.2 | đối chiếu `router.tsx` + Matrix F6.3/F6.4 | PENDING |
| R-03 | Prompt §5.1 | §14.1 cây route đúng | cây chưa có 2 route | T2.3 | đối chiếu `routesConfig` | PENDING |
| R-04 | Prompt §5.1 | §18.3 không mô tả tìm kiếm không tồn tại | hàng tìm kiếm KB | T2.4 | đối chiếu copy trong `KnowledgeListView`/`ArticleNotFound` | PENDING |
| R-05 | Prompt §5.1/D-F6-L3 | §12.11 không bị F6 làm sai lệch | khớp `labels.ts`; test nhãn pass | T2.5 (kiểm chứng, không sửa) | `git grep` nhãn cũ + 47 test nhãn | PENDING |
| R-06 | D-F6-K | Architecture §5.1 ghi ngoại lệ prerender KB, không mô tả sai toàn app | §5.1 "CSR thuần túy" | T2.6 | đọc lại + đối chiếu mục 4.2 | PENDING |
| R-07 | Prompt §5.2 #1–8 | tám điểm cần xử lý ở §5.1 | — | T2.6 | checklist 8 điểm (mục 8.2) | PENDING |
| R-08 | Prompt §5.3 | CHANGELOG `[Unreleased]`: Added Knowledge Base + Changed nhãn góc chiếu | `[Unreleased]` chỉ có Changed | T3.1 | `npm run format:check` + đối chiếu git log | PENDING |
| R-09 | Prompt §5.4 | README: hướng dẫn thực hành + workflow bài viết | README lỗi thời (mục 4.1) | T3.2 | mọi lệnh khớp `package.json`; `format:check` | PENDING |
| R-10 | Prompt §5.5 | Known Gaps cập nhật theo evidence | Registry đến F6.6 | T4.1 | đối chiếu từng gap với evidence | PENDING |
| R-11 | Prompt §5.6 | Evidence Matrix F6.1–F6.7 trace được, không giả | matrix F6.0–F6.6 có; F6.7 chưa | T4.2, T4.3 | từng dòng có file/lệnh/kết quả hoặc NOT RUN/NOT VERIFIED | PENDING |
| R-12 | Prompt §5.7 | Closure Report trả lời 12 câu, kết luận minh bạch | chưa có | T5.1 | checklist 12 câu + 5 trạng thái | PENDING |
| R-13 | Prompt §5.8 | Cổng version `OWNER_APPROVAL_REQUIRED` | 0.4.0; tag v0.4.0 có | T3.3 | `git diff` không đổi `package.json`/lockfile khi chưa duyệt | PENDING |
| R-14 | F6 plan §15.1 #1–22 | DoD Mục 15 | mục 11 | T5.1, T6.x | bảng mục 11 | PENDING |
| R-15 | Prompt §4–9 | Decision Log đồng bộ | F6 plan §3.1/§14 | T1.3 | đối chiếu trạng thái từng D-F6-* | PENDING |
| R-16 | Prompt §9 | Tài liệu không mâu thuẫn nhau | — | T6.1 | kiểm chéo (mục 12.3) | PENDING |

---

## 8. Detailed Work Packages

### F6.7.1 — Documentation Audit & Traceability (S)
**Objective:** chốt baseline và điều kiện vào. **Scope:** chỉ đọc/chạy. **Out of scope:** sửa tài liệu. **Files to inspect:** mục 4–5 + `docs/implementation/archive/sprint-f6/*`. **Files to change:** không. **Current state:** mục 4. **Steps:**
- T1.1 `git status` sạch; HEAD ≥ `09b6412`; `.env` ← `.env.example`; `npm ci`; chạy `format:check`, `lint`, `typecheck`, `npm test`, `npm run build`, `CI=1 npx playwright test --list` — ghi số thực (mốc tham chiếu: 176 file/1.514 test ở `1166147`; E2E 73/10; build 17 file prerender).
- T1.2 Xác minh F6.6: tracker (15 `Approved` + SHA khớp `git log -1 -- <file>`), Matrix F6.6, hai report hydration (`passed`, `gitShortSha`, `articleCount`), URL CI **do Owner cung cấp** cho commit chạm `frontend/**` mới nhất.
- T1.3 Đồng bộ Decision Log: lập bảng trạng thái cuối cho từng D-F6-* (đã duyệt/đã triển khai/lệch) — dùng làm nền cho T5.1 và F6 plan; ghi D-F6-V (tag `v0.4.0` có trên origin).
- T1.4 Chốt Owner decisions (mục 14) — các task phụ thuộc bị đánh dấu BLOCKED cho tới khi trả lời.
**Dependencies:** Owner duyệt plan. **AC:** baseline có SHA/ngày; không blocker chưa ghi. **Verification:** lệnh trên (tự động), CI (Owner-provided), tracker (git). **Evidence:** bảng baseline trong Matrix F6.7. **Risks:** số liệu trôi; CI log không truy cập được ⇒ ghi limitation. **Rollback:** không áp dụng. **Exit:** mọi giả định của plan được xác nhận hoặc ghi lệch.

### F6.7.2 — UI & Architecture Documentation Alignment (M)
**Objective:** UI Spec và Architecture mô tả đúng thực tế. **Scope:** các section dưới đây, **chỉ sửa chỗ có căn cứ**. **Out of scope:** viết lại §11/§13 toàn bộ; thêm tính năng; sửa phần ngoài KB (vd. Navbar Natal Chart/Transit — chỉ ghi chú). **Steps (file `docs/frontend/Frontend_UI_Specification.md`):**
- **T2.1 §11.1/§11.2** — *giữ nguyên mô tả thiết kế đích*, thêm ghi chú **"As-built (F6, D-F6-N1)"**: Navbar Marketing hiện có `Trang chủ | Giới thiệu | Kiến thức` (`NavLink` "Kiến thức" `aria-current="page"` cả ở `/knowledge/:slug`), drawer mobile; Footer = `nav aria-label="Chân trang"` 1 link + bản quyền; **Natal Chart/Transit/Synastry, Language Switcher, Theme Toggle (Marketing), Footer 3 cột = BACKLOG** (không triển khai trong F6, cố ý). Ghi rõ đây là **deviation có chủ đích**, không phải triển khai đầy đủ §11. *(Lý do: tránh vô tình ghi nhận đủ §11 — prompt §5.1.)*
- **T2.2 §13 hàng 13–14** — đổi "Trạng thái triển khai" thành `✅ Đã triển khai (F6.3)` / `✅ Đã triển khai (F6.4)`; "Component chính": Listing = "Danh sách bài viết + bộ lọc 5 danh mục + đếm + empty state (**không** `Pagination`/tìm kiếm)"; Detail = "Header (danh mục, ngày, quay lại) + Markdown (cột đọc ≈65ch), Not Found bài". Thêm 1 dòng chú thích mô tả guest/auth đều vào được, `MarketingLayout`, prerender (`/knowledge*`).
- **T2.3 §14.1** — thêm `/knowledge` (`KnowledgeListPage`) và `/knowledge/:slug` (`KnowledgeDetailPage`) **dưới** `MarketingLayout`, xoá hai dòng đó khỏi khối `[Lộ trình tương lai / Backlog F5+]`; **đọc lại nguyên văn cây trước khi sửa** (mục 4.1) và **không** đụng các nhánh khác (vd. `/dev/style-guide` — kiểm tra có thật trong `router.tsx` hay không trước khi bàn tới; ghi **TO BE CONFIRMED DURING IMPLEMENTATION**).
- **T2.4 §18.3** — thay hàng "Kết quả tìm kiếm Knowledge Base rỗng …" bằng hàng **"Danh mục Knowledge Base không có bài"**: "Chưa có bài viết trong chủ đề này" + CTA "Xem tất cả bài viết" (khớp copy đã duyệt D-F6-U1); thêm hàng "Slug không tồn tại": "Không tìm thấy bài viết" + link "← Tất cả bài viết". **Hiểu mục tiêu section trước khi sửa:** §18.3 là danh mục ngữ cảnh Empty State → chỉ sửa hàng KB, không tạo nội dung mới cho hàng khác.
- **T2.5 §12.11** — **kiểm chứng, không sửa**: bảng 5 nhãn vẫn khớp `labels.ts` và aria-label; `git grep` `Vuông chiếu|Đối xung` trong `frontend/src` + `frontend/e2e` = 0 (ngoại trừ alias trong bài `major-aspects.md`); chạy 47 test nhãn (`npx vitest run` các file nhãn).
**Steps (file `docs/frontend/Frontend_Architecture_Specification.md`) — D-F6-K:**
- **T2.6 §5.1** — giữ tiêu đề/lý do CSR; thêm tiểu mục **"5.1.1 Ngoại lệ có phạm vi hẹp: prerender Knowledge Base (F6, D-F6-K)"** (hoặc đoạn bổ sung ngay dưới §5.1; quyết định hình thức ở D-F6.7-05) đáp ứng đủ 8 điểm của prompt §5.2:
  1. Phân biệt **CSR mặc định** (toàn app) với **prerender riêng cho `/knowledge*`**.
  2. Không gọi app là SSR/SSG: chỉ 17 file HTML tĩnh cho KB; mọi route khác CSR.
  3. **Dedicated Knowledge SSR entry** `src/prerender/entry-server.tsx` (không import `router.tsx`/`App`) tách khỏi **CSR entry** `src/main.tsx`.
  4. Build: `npm run build` = typecheck → `vite build` (client) → `build:prerender` (`vite build --ssr` + `scripts/prerender.mjs` sinh HTML phẳng, sitemap, robots, tự kiểm KB-P01–P11); runtime: `hydrateRoot` có điều kiện với marker `data-prerendered`.
  5. Route CSR tiếp tục `createRoot`, không đổi.
  6. **Fallback đúng thực tế:** điều kiện không đạt/cờ tắt ⇒ `createRoot` (không teardown, không hai root); mismatch ⇒ `onRecoverableError`→`reportError`, React tự render client cho boundary; công tắc `VITE_ENABLE_HYDRATION=false`.
  7. Ranh giới: **build-time** (nạp manifest/Markdown, render HTML, metadata, sitemap, robots) vs **runtime** (hydrate, `usePageMeta`, tương tác lọc).
  8. Không Backend/tính toán chiêm tinh trong pipeline KB (chỉ đọc file trong repo).
  Nêu thêm: layout file `knowledge.html` + `knowledge/index.html` (lý do: `vite preview` — bằng chứng F6.5), `PRERENDER_STRICT`/`VITE_SITE_URL`, bảng quyết định tham chiếu D-F6-P1…P5b. **Không** thay đổi ý nghĩa D-F6-K.
- **T2.7 §5.4/§15.5 (có điều kiện, D-F6.7-05)** — **không** mở rộng phạm vi tự ý: đề xuất thêm một ghi chú tại dòng "Zustand không tự isomorphic" nêu rằng store hiện là singleton module-level (SSR KB chỉ đọc trạng thái khởi tạo) hoặc sửa thành mô tả đúng; chờ Owner.
**Dependencies:** F6.7.1; D-F6.7-04/05/06. **AC:** mỗi section có trước/sau nguyên văn trong Matrix F6.7; không mô tả tính năng chưa có; không tạo mâu thuẫn với README/Changelog. **Verification:** (tự động) `git diff -- docs/frontend/` rà từng hunk; `git grep` các token (`Pagination`, `Backlog F5+`, `CSR thuần túy`); (thủ công) đối chiếu `router.tsx`, `MarketingLayout`, `package.json`. **Evidence:** bảng trước/sau trong Matrix F6.7. **Risks:** sửa quá tay (viết lại thiết kế đích); hiểu sai §14.1. **Rollback:** `git revert` commit tài liệu (không ảnh hưởng mã). **Exit:** R-01…R-07 có evidence.

### F6.7.3 — Developer Documentation, Changelog & Version Gate (M)
**Objective:** developer mới vận hành được; changelog đúng; version đúng quy trình.
- **T3.1 `frontend/CHANGELOG.md` `[Unreleased]`** — format hiện có: Keep a Changelog, nhóm `### Added/Changed/…`; `[Unreleased]` ở dòng 8 (đang chỉ `### Changed`). Thêm (nội dung xác minh từ mã/Git, **không** chung chung):
  - **Added — Knowledge Base:** trang `/knowledge` (danh sách, lọc 5 danh mục, đếm, empty state) và `/knowledge/:slug` (cột đọc ≈65ch, Not Found/lỗi nạp); 15 bài (3 × 5 danh mục) bằng Markdown + manifest; pipeline nội dung (`import.meta.glob` lazy, `validateManifest`, parity, lint nội dung); `MarkdownRenderer` (`react-markdown@10.1.0`; **không** HTML thô; chỉ `https:` và `/knowledge/*`); link "Kiến thức" ở Navbar/Footer; `usePageMeta` (title/description/canonical/OG/robots); sitemap + `robots.txt`; **prerender** HTML tĩnh cho `/knowledge*` trong `npm run build`; **hydration có điều kiện** (bật mặc định; `VITE_ENABLE_HYDRATION=false` để tắt) và `npm run verify:hydration`; biến môi trường `VITE_SITE_URL`, `PRERENDER_STRICT`, `VITE_ENABLE_HYDRATION`; `EmptyState` nhận `headingLevel`.
  - **Changed — nhãn góc chiếu (F6.0b):** giữ mục đã có, kiểm lại nội dung = đúng 3 nhãn (Hợp→Trùng tụ, Vuông chiếu→Vuông góc, Đối xung→Đối đỉnh); Lục hợp/Tam hợp giữ nguyên; phạm vi: `labels.ts`, test, UI Spec §12.11 — **không** thêm suy diễn.
  - *(tuỳ chọn, D-F6.7-03)* **Changed — tooling:** `.prettierrc endOfLine: auto`.
  - **Không ghi:** thay đổi Backend (commit `9161d49` là fix test factory Backend — không thuộc Frontend CHANGELOG), tính năng post-MVP (search/pagination/`og:image`/CMS), "release". Giữ `[Unreleased]`.
  **Verify:** `npm run format:check` (bắt buộc — CHANGELOG nằm trong `frontend/`); đối chiếu từng bullet với commit/PR (`git log --oneline` theo khoảng F6.0…HEAD).
- **T3.2 `frontend/README.md`** — **chỉ sửa có căn cứ**, không copy Spec; gồm:
  - §2 Current Status: thêm dòng cho F4/F5/F6 (D-F6.7-03: tối thiểu "Knowledge Base" hay làm mới cả F4–F5) — *hiện chỉ ghi F1–F3*.
  - §6 Environment: thêm `VITE_SITE_URL` (khi nào bắt buộc: **chỉ khi** `PRERENDER_STRICT=true`/build production; local/CI non-strict được fallback `http://localhost:5173` kèm cảnh báo), `PRERENDER_STRICT`, `VITE_ENABLE_HYDRATION`; nhắc `VITE_API_BASE_URL` **cũng cần lúc build** vì SSR bundle chạy `env.ts` (ZodError nếu thiếu).
  - §8 Testing/§11 Production Build: `npm run build` = typecheck + client build + prerender; `build:prerender` chạy riêng; **output** (`dist/knowledge.html`, `dist/knowledge/index.html`, `dist/knowledge/<slug>.html`, `dist/sitemap.xml`, `dist/robots.txt`, `dist-ssr/` không deploy); cách kiểm output (`npm run preview` + xem log `[prerender] Self-validation (KB-P01..KB-P11)`); `npm run verify:hydration` (Owner chạy cục bộ, cần Chromium; không có trong CI).
  - **Mục mới "Knowledge Base"** (hoặc đưa vào §12): route nào prerender (chỉ `/knowledge` và 15 `/knowledge/<slug>`) / CSR (mọi route khác); **không phải CMS** — nội dung qua Git/PR/build lại; cấu trúc `features/knowledge-base/{content,model,ui,hooks}`; **quy tắc viết Markdown** (không `#`, bắt đầu `##`, không nhảy cấp, không HTML thô/bảng/GFM, link nội bộ `/knowledge/<slug>`, ảnh chỉ `/knowledge/images/…` có alt, nhãn góc chiếu chuẩn, thuật ngữ theo glossary); **thêm bài mới** (tạo `.md` đúng `content/<category>/<slug>.md` → thêm entry `manifest.ts` → chạy `npx vitest run src/features/knowledge-base` + `npm run build` → cập nhật `updatedAt`); cảnh báo: slug dành riêng `index`, `images`; summary ≤160 ký tự.
  - §17 Known Limitations: **sửa** mục 3 (đã có route Chart/Interpretation/KB) và mục 7 (`<title>` động đã hỗ trợ cho **Knowledge Base** qua `usePageMeta`; OQ-M8-1 vẫn mở cho route khác); sửa đường dẫn tới registry đã chuyển vào `archive/`; thêm trỏ tới `Sprint_F6_Known_Gaps_Registry.md`.
  - Link tới UI Spec/Architecture thay vì sao chép. **Mọi lệnh** lấy từ `package.json`/scripts (mục 4.2); không bịa.
  **Verify:** `npm run format:check`; từng lệnh trong README được đối chiếu `package.json` bằng script rà (mục 12.2); chạy thử chuỗi lệnh chính trên clone sạch.
- **T3.3 Version gate — `OWNER_APPROVAL_REQUIRED`.** Hiện trạng [VF]: `frontend/package.json` `0.4.0`; lockfile `0.4.0` (cả `version` gốc và `packages[""].version`); tag annotated `v0.4.0` → `f3120f2` trên origin; không workflow nào tham chiếu version; SemVer theo từng sprint (F3→0.2.0, F4→0.3.0, F5→0.4.0, mỗi lần minor kèm CHANGELOG `[x.y.z] - date`). **Đề xuất [PROPOSED]:** **bump `0.4.0 → 0.5.0` (minor)** — F6 thêm tính năng người dùng mới (Knowledge Base), không breaking; cùng tiền lệ F3/F4/F5. **Chỉ khi Owner duyệt**: sửa `frontend/package.json`, `frontend/package-lock.json` (2 trường `version`), chuyển `[Unreleased]` thành `## [0.5.0] - <ngày Owner chọn>` và thêm `[Unreleased]` rỗng; **tag `v0.5.0`/merge `main`/release là hành động của Owner**. Backend không đổi (version backend riêng). **Nếu chưa duyệt:** không sửa `package.json`/lockfile/tag/release; Closure Report ghi "Version: unchanged (0.4.0) — chờ Owner" như điều kiện trước release.
**Dependencies:** T3.1 ← bảng quyết định; T3.3 ← D-F6.7-01. **AC:** R-08, R-09, R-13. **Evidence:** diff CHANGELOG/README + log `format:check`; `git diff --stat -- frontend/package.json frontend/package-lock.json` (rỗng nếu chưa duyệt). **Risks:** liệt kê tính năng chưa có; README lỗi thời kéo theo ngoài scope F6 (D-F6.7-03). **Rollback:** revert commit docs. **Exit:** `format:check` xanh, mọi lệnh README xác minh.

### F6.7.4 — Known Gaps & Evidence Matrix (M)
- **T4.1 Registry (`Sprint_F6_Known_Gaps_Registry.md`)** — giữ format cột hiện có (ID | mô tả | tác động | trạng thái | mitigation | milestone/quyết định | điều kiện đóng); kiểm 5 chủ đề prompt §5.5 **bằng evidence, không mặc định còn mở**:
  | Chủ đề | Gap hiện có | Hành động F6.7 |
  |---|---|---|
  | `og:image` (D-F6-D1) | KG-F6-05? / ghi ở registry — kiểm số hiệu | xác nhận còn tồn tại (không có `og:image` trong output — KB-P04) ⇒ giữ `DEFERRED` |
  | Domain production | KG-F6-19 | còn thiếu ⇒ giữ; điều kiện đóng: Owner cấp domain + đặt `VITE_SITE_URL`, `PRERENDER_STRICT=true` |
  | Nginx/rewrite | KG-F6-20 | giữ (không có staging); yêu cầu `try_files` ghi trong Architecture/README; `vite preview` ≠ Nginx |
  | A11y/thiết bị | KG-F6-14 (Narrator, độ phủ viewport), KG-F6-09 (L5) | **không đóng** khi chưa có evidence; phân loại Environment limitation / Unverified |
  | Hydration | KG-F6-21 | cập nhật theo report 15 bài; còn: không tự động trong CI |
  | Gap trước F6 | `Sprint_F5_Known_Gaps_Registry.md` (vd. Moon không rõ giờ sinh KG-S4-06), OQ-M8-1/OQ-M8-2 | đối chiếu cái nào còn ảnh hưởng FE; **trỏ**, không sao chép |
  **Phân loại bắt buộc** thêm cột/nhãn: Known Gap / Deferred scope / Environment limitation / Unverified assumption / Bug-defect (không biến deferred thành defect). **Gap mới tiềm năng (ghi nếu Owner xác nhận):** "Natal Chart" còn dạng bare ở 5 bài (thuật ngữ — thấp); `Disallow: /app/` không phủ `/app`; Narrator chưa kiểm; report hydration không có trong CI. Không đóng gap chỉ vì đã ghi.
- **T4.2 Evidence Matrix F6.7** (`Sprint_F6_F6.7_Exit_Criteria_Evidence_Matrix.md`) — theo format các matrix trước: Requirement/AC/DoD · Expected · **Actual** · Location · Status · Outstanding · Notes. Phân biệt **evidence của implementation** (F6.1–F6.6) với **evidence của tài liệu** (F6.7). Chứa baseline T1.1, bảng trước/sau từng section UI/Arch, kiểm README, diff CHANGELOG, kết quả gate cuối. Giá trị chưa có ⇒ `NOT RUN`/`NOT FOUND`/`NOT VERIFIED`; CI không truy cập được ⇒ ghi limitation.
- **T4.3 Truy vết toàn sprint (D-F6.7-07):** theo tiền lệ F5 — **không** tạo "một matrix gộp" mới nếu Owner đồng ý; thay vào đó **mục "Sprint-level traceability" trong Closure Report** liệt kê F6.1–F6.7 → matrix tương ứng → KB-AC-01…40 + DoD 1–22 → status/evidence; không ghi một dòng "F6 completed".
**Dependencies:** F6.7.1–F6.7.3. **AC:** R-10, R-11. **Verification:** đối chiếu từng dòng với file/lệnh/CI; `git diff` registry; không xoá gap còn mở. **Evidence:** registry + matrix diff. **Risks:** gộp/viết sai số hiệu (KG-F6-17 đã gộp vào 14); tuyên bố "đóng" thiếu evidence. **Rollback:** revert. **Exit:** mọi gap F6 có trạng thái dựa trên evidence.

### F6.7.5 — F6 Closure Report (M)
**File:** `docs/implementation/archive/sprint-f6/Sprint_F6_Closure_Report.md` (D-F6-R). **Nội dung bắt buộc (12 câu prompt §5.7):** mục tiêu; phạm vi KB MVP đã thống nhất (Frontend-only, lọc danh mục, không search/pagination, prerender KB, 15 bài, không GFM); milestone F6.1–F6.7 (F6.0/F6.0b ghi kèm); deliverables; AC/DoD đạt đến đâu (bảng mục 11); gate đã chạy & kết quả (có SHA/ngày); quyết định kiến trúc (**bảng D-F6-* cuối cùng**, kể cả deviation: layout 2 file, hydration mặc định bật, `.prettierrc`); scope defer; Known Gaps còn mở; blocker/residual risk; Owner action trước release (domain, `PRERENDER_STRICT`, Nginx, tag/merge); version (đổi hay không + căn cứ). **Phân loại trạng thái** từng hạng mục: Completed / Completed with Known Gaps / Blocked / Deferred / Not verified. **Kết luận** một trong 4: `PASS` / `PASS WITH KNOWN GAPS` / `BLOCKED` / `NOT READY FOR CLOSURE` — **không tự chọn PASS**; dự kiến theo evidence hiện có: `PASS WITH KNOWN GAPS` **chỉ khi** Owner chấp nhận gap (D-F6.7-10) và CI của commit cuối được xác nhận. **Verify:** mọi con số/SHA trích từ matrix/lệnh; không evidence giả. **Rollback:** revert. **Exit:** R-12, R-14.

### F6.7.6 — Final Documentation QA & Owner Review (S)
**Objective/Steps:** kiểm chéo (mục 12.3); path/link; định dạng; traceability; cổng version; sẵn sàng đóng. Gồm: T6.1 kiểm mâu thuẫn Spec↔README↔CHANGELOG↔Registry↔Closure; T6.2 kiểm link/đường dẫn tương đối trong các file đã sửa (mục 12.2); T6.3 `npm run format:check` + `lint` + `typecheck` + `npm test` + `npm run build` (không thay đổi mã nên kỳ vọng như baseline); T6.4 đồng bộ F6 plan (D-F6-V: tag có; trạng thái A2–A6; §15.1 #9 → P01–P11) **trước** khi quyết định số phận file; T6.5 xoá `Sprint_F6.6_Content_QA_Implementation_Plan.md` và (nếu Owner duyệt) xử lý F6 plan/F6.7 plan theo D-F6.7-08; T6.6 yêu cầu Owner review + nghiệm thu. **AC:** R-15, R-16. **Exit:** mục 17.

---

## 9. File Change Plan

| File | Hành động | Section/phạm vi | Lý do/Yêu cầu | Task |
|---|---|---|---|---|
| `docs/frontend/Frontend_UI_Specification.md` | Sửa | §11.1, §11.2 (ghi chú as-built); §13 hàng 13–14; §14.1 cây; §18.3 hàng KB; (§12.11 chỉ kiểm) | R-01…R-05 | T2.1–T2.5 |
| `docs/frontend/Frontend_Architecture_Specification.md` | Sửa | §5.1 (+ tiểu mục ngoại lệ); (§5.4/§15.5 nếu D-F6.7-05) | D-F6-K, R-06/07 | T2.6/T2.7 |
| `frontend/CHANGELOG.md` | Sửa | `[Unreleased]` (Added + Changed) | R-08 | T3.1 |
| `frontend/README.md` | Sửa | §2, §6, §8, §11, mục KB mới, §17 | R-09 | T3.2 |
| `frontend/package.json`, `frontend/package-lock.json` | **Chỉ khi Owner duyệt** | `version` | R-13 | T3.3 (OWNER_APPROVAL_REQUIRED) |
| `docs/implementation/archive/sprint-f6/Sprint_F6_Known_Gaps_Registry.md` | Sửa | cập nhật gap | R-10 | T4.1 |
| `docs/implementation/archive/sprint-f6/Sprint_F6_F6.7_Exit_Criteria_Evidence_Matrix.md` | **Tạo** | evidence F6.7 | R-11 | T4.2 |
| `docs/implementation/archive/sprint-f6/Sprint_F6_Closure_Report.md` | **Tạo** | báo cáo đóng | R-12 | T5.1 |
| `docs/implementation/Sprint_F6_Implementation_Plan.md` | Sửa nhỏ (đồng bộ) → rồi xử lý theo D-F6.7-08 | trạng thái quyết định, D-F6-V, §15.1 #9 | R-15 | T1.3/T6.4/T6.5 |
| `docs/implementation/Sprint_F6.6_Content_QA_Implementation_Plan.md` | Xoá (tiền lệ plan tạm) | — | quy ước | T6.5 |
| `README.md` (gốc) | **Không sửa trừ khi D-F6.7-09 duyệt** | License/Roadmap/KB | ngoài scope | — |
| **Không đổi:** mã nguồn, test, content `.md`, `backend/**`, workflows, `playwright.config.ts`, matrix F6.0–F6.6, tracker | — | — | prompt §10 | — |

---

## 10. Dependency & Execution Order
```
F6.7.1 (audit/baseline/decisions) ─► F6.7.2 (UI + Architecture) ─┐
                                 └► F6.7.3 (CHANGELOG, README)   ├─► F6.7.4 (Registry, Matrix) ─► F6.7.5 (Closure Report) ─► F6.7.6 (QA + Owner)
                                    └► T3.3 version gate (Owner) ┘
```
| Quan hệ | Ghi chú |
|---|---|
| **Blocking** | F6.7.1 → mọi package; F6.7.4 sau F6.7.2/.3 (cần trạng thái cuối); F6.7.5 sau F6.7.4; F6.7.6 cuối |
| **Song song** | F6.7.2 ∥ F6.7.3 (khác file) |
| **Owner-dependent** | T3.3 (version), D-F6.7-08 (số phận F6 plan/Decision Log) trước T6.5, D-F6.7-10 trước kết luận Closure |

---

## 11. Definition of Done Mapping — F6 plan §15 (đọc nguyên văn)

Áp dụng: "F6.7 trực tiếp" = 16–19; "toàn F6, F6.7 chỉ **xác minh & trích dẫn evidence**" = còn lại. Không sửa nội dung DoD gốc.
| # | Điều kiện (F6 plan §15.1) | Nguồn evidence | Trạng thái hiện có [VF] | Xử lý ở F6.7 |
|---|---|---|---|---|
| 1–2 | Truy vết yêu cầu; tôn trọng quyết định đã duyệt | F6 plan §8, Matrix F6.1–F6.6 | có | Closure Report §sprint-traceability; T1.3 |
| 3 | Route hoạt động cho Guest | KB-E01/E02 (CI) | E2E có (73 test); **CI [NOT VERIFIED]** | trích evidence; ghi limitation CI |
| 4 | Manifest ↔ file | KB-U04/U05/U27/U03b | pass (271 test KB+prerender) | trích |
| 5 | Render Markdown an toàn | KB-U10…U12 | pass | trích |
| 6 | 5 bộ lọc | KB-E04/E05 | có | trích |
| 7 | Trang bài dễ đọc, responsive | đo viewport (ảnh/số đo) | 14 ảnh + E2E KB-E13; **KG-F6-14 OPEN** (không đủ ma trận) | ghi `Completed with Known Gaps` |
| 8 | Điều hướng tích hợp | KB-E09, KB-U-nav | có | trích; T2.1 as-built |
| 9 | SEO theo chiến lược | "KB-P01…P08" (**thực tế P01–P11**) | build thật PASS 11/11 (tôi chạy) | sửa tham chiếu trong F6 plan (T6.4) |
| 10–11 | Unit/E2E pass | log + CI | unit pass (tôi chạy); E2E local theo matrix | trích + T1.1 |
| 12 | A11y hoàn tất và ghi lại | KB-A01…A05 + QA thủ công | axe 15 bài; QA thủ công; **Narrator chưa** | Known Gap KG-F6-14 |
| 13–15 | Hồi quy, production build, CI gates | log + CI URL commit chạm `frontend/**` | build/test pass (tôi chạy); **CI URL do Owner cung cấp [NOT VERIFIED]** | T1.1/T1.2; ghi limitation |
| 16 | Tài liệu cập nhật | F6 plan §12 | **chưa** | **F6.7.2–F6.7.3** |
| 17 | Known Gaps/rủi ro dư | Registry F6 | có (cần kiểm lại) | **F6.7.4** |
| 18–19 | Evidence Matrix + Closure Report | `archive/sprint-f6/` | matrix F6.0–F6.6 có; **Closure Report chưa** | **F6.7.4–F6.7.5** |
| 20 | F6.0b nhãn đổi đúng, không hồi quy | F6-AC-L1…L6 + grep + test | pass; **L5 UNVERIFIED (KG-F6-09)** | T2.5 kiểm chứng; ghi gap |
| 21 | Cổng hydration có bằng chứng (hoặc fallback ghi) | JSON + log + Matrix F6.5 | report 15 bài có (`passed` — kiểm ở T1.2) | T1.2; ghi gap CI |
| 22 | `PRERENDER_STRICT`/`resolveSiteUrl` có test; gap chưa ép tự động | KB-U24 + Registry | có test; KG-F6-19 | trích |
**Xung đột DoD ↔ prompt:** (i) #9 "P01…P08" vs thực tế P01–P11 (lỗi thời nội bộ F6 plan — đồng bộ, không đổi DoD); (ii) F6 plan §15.3 "xoá F6 plan" vs prompt yêu cầu Closure Report phải nêu quyết định (Decision Log) — xem D-F6.7-08. Không có mâu thuẫn khác.

---

## 12. Verification & Evidence Plan

### 12.1 Lệnh chạy được (từ `package.json`/CI) — môi trường: `frontend/`, `.env` ← `.env.example`
| Mục đích | Lệnh | Loại |
|---|---|---|
| Format (gồm README/CHANGELOG) | `npm run format:check` | tự động (CI) |
| Lint / Typecheck | `npm run lint`, `npm run typecheck` | tự động (CI) |
| Unit/integration | `npm test` (CI: `npm run test:coverage`) | tự động |
| Build + prerender | `npm run build` (log `[prerender] Self-validation`) | tự động |
| E2E list | `CI=1 npx playwright test --list` | tự động; chạy E2E đầy đủ: CI/Owner (cần Backend+Postgres) |
| Hydration gate | `npm run verify:hydration` | **Owner-run**, cần Chromium |
| Version | `git diff --stat -- frontend/package.json frontend/package-lock.json` | tự động |
### 12.2 Kiểm tài liệu (không có script sẵn — dùng lệnh ad-hoc không commit)
- Lệnh trong README: trích mọi `npm run <x>` trong README và đối chiếu key `scripts` của `package.json` (script Python/Node tạm).
- Link/đường dẫn tương đối trong file đã sửa: kiểm tồn tại từng đích (`git ls-files`); đặc biệt đường dẫn registry/matrix trong README.
- Token lỗi thời: `git grep -nE "Backlog / F5\+|Pagination|CSR thuần túy|Phase 2/3|Sprint F1 \+ F2 \+ F3" -- docs/frontend frontend/README.md` trước/sau.
- Hunk: `git diff --check`; xem render Markdown thủ công (Spec/Architecture không thuộc Prettier — mục 4.3).
### 12.3 Kiểm chéo tài liệu
UI Spec §13/§14.1 ↔ `router.tsx`; §11 ↔ `MarketingLayout`; §18.3 ↔ copy trong `KnowledgeListView`/`ArticleNotFound`; Architecture §5.1.1 ↔ `package.json`/`scripts/prerender.mjs`/`hydrate.ts`; README ↔ `package.json`; CHANGELOG ↔ git log; Registry ↔ matrix; Closure Report ↔ Registry/matrix/DoD. Mọi mâu thuẫn ⇒ sửa hoặc ghi Known Gap.
### 12.4 Evidence artifacts dự kiến
Matrix F6.7, Closure Report, Registry cập nhật, diff trước/sau từng section, log lệnh (có SHA/ngày), URL CI (Owner), báo cáo hydration (có sẵn). **Không** tạo log/CI ID/screenshot giả.

---

## 13. Known Risks & Mitigations
| ID | Rủi ro | Giảm thiểu |
|---|---|---|
| R1 | Sửa Spec/Architecture vượt phạm vi, đổi ý nghĩa D-F6-K hoặc thiết kế đích | chỉ thêm ghi chú as-built/ngoại lệ; checklist 8 điểm; Owner review |
| R2 | Mô tả sai fallback hydration (teardown/remount) | mô tả đúng cơ chế đã kiểm (mục 4.2/8.2 #6); đối chiếu `hydrate.ts` |
| R3 | Mất Decision Log nếu xoá F6 plan | D-F6.7-08: lưu bảng D-F6-* vào Closure Report hoặc archive F6 plan |
| R4 | README lỗi thời quá F6 (F4/F5, §17) kéo scope | D-F6.7-03 chọn mức; mặc định sửa tối thiểu có căn cứ + ghi gap |
| R5 | CI log không truy cập được | ghi limitation, Owner cung cấp URL; không suy từ commit docs-only |
| R6 | Tuyên bố PASS khi còn gap (KG-F6-09/14/19/20/21) | kết luận chỉ `PASS WITH KNOWN GAPS` sau Owner chấp nhận; không tự chọn |
| R7 | Version bump vô tình | cổng OWNER_APPROVAL_REQUIRED; `git diff --stat` rỗng nếu chưa duyệt |
| R8 | Tag/merge/release bị làm bởi plan | luôn là hành động Owner |
| R9 | Mâu thuẫn layout `knowledge.html` vs `knowledge/index.html` | mô tả cả hai + lý do (evidence F6.5); Owner xác nhận (D-F6.7-06) |
| R10 | Prettier không áp cho `docs/**` ⇒ lỗi định dạng khó phát hiện | `git diff --check`, rà render; không reformat hàng loạt |
| R11 | "Natal Chart" bare/glossary còn lệch | ghi nhận (không sửa nội dung bài) |

---

## 14. Owner Decision Required
*Chỉ những điểm chưa được quyết định trong Decision Log; mặc định [PROPOSED].*
| ID | Nội dung | Mặc định |
|---|---|---|
| **D-F6.7-01** | **Version:** bump `0.4.0→0.5.0` (minor) sau F6? Nếu duyệt: ngày release, file đổi (mục 8 T3.3); tag/merge của Owner. Nếu không: giữ 0.4.0 | đề xuất bump; **OWNER_APPROVAL_REQUIRED** |
| **D-F6.7-02** | **Domain production** (`VITE_SITE_URL`) vẫn chưa có — chấp nhận đóng F6 với KG-F6-19 (ghi Owner action trước release)? | chấp nhận có điều kiện |
| **D-F6.7-03** | Mức cập nhật `frontend/README.md`: (A) tối thiểu theo F6 + sửa 2 mục sai (§17.3, §17.7) **hoặc** (B) làm mới cả trạng thái F4/F5 | **A** + ghi gap cho phần F4/F5 |
| **D-F6.7-04** | UI Spec §11: giữ thiết kế đích + ghi chú "As-built/deviation" (A) hay thay bằng mô tả as-built (B) | **A** |
| **D-F6.7-05** | Architecture: thêm tiểu mục ngoại lệ `5.1.1` hay đoạn trong §5.1; và có sửa/ghi chú §5.4/§15.5 (store thực là singleton) hay để nguyên | tiểu mục mới + ghi chú §5.4 |
| **D-F6.7-06** | Xác nhận mô tả **cả hai** `knowledge.html` + `knowledge/index.html` (khác prompt D-F6-P5, theo implementation + D-F6-P5b/A3) | đồng ý |
| **D-F6.7-07** | Truy vết toàn sprint: theo F5 (matrix từng milestone + mục truy vết trong Closure Report) hay thêm file matrix tổng | theo F5 |
| **D-F6.7-08** | Sau nghiệm thu: **xoá** F6 plan (F6 plan §15.3) hay **archive** nó cùng Decision Log (F4/F5 plan hiện vẫn nằm ở `docs/implementation/`); xử lý `Confirmation.md` (đưa vào archive để có nguồn gốc?) | archive F6 plan (hoặc nhúng bảng D-F6-* vào Closure Report) trước khi xoá |
| **D-F6.7-09** | README gốc (License MIT vs AGPL-3.0 đã chốt, thiếu LICENSE, roadmap "Sprint 5 — Knowledge Base", mục Search) — đưa vào F6.7 hay ghi gap | ghi Known Gap, không sửa |
| **D-F6.7-10** | Chấp nhận các gap còn mở để đóng `PASS WITH KNOWN GAPS`: KG-F6-09, 14 (OPEN), 19, 20, 21 (DEFERRED), kèm việc Owner cung cấp URL CI của commit cuối | cần Owner xác nhận từng gap |
Không hỏi lại: A1–A4 hydration/strict, N1, G (không GFM), T1, H, L1–L3, U1 (đã duyệt).

---

## 15. Explicit Out of Scope
Mục 6 (ngoài scope) áp dụng nguyên văn. Thêm: không chạy/ép E2E đầy đủ thay Owner; không sửa nội dung bài/thuật ngữ; không tạo tag/release.

## 16. Final Acceptance Criteria — F6.7 (tài liệu)
- [ ] UI Spec §11/§13/§14.1/§18.3 đúng thực tế; §12.11 xác nhận không lệch.
- [ ] Architecture §5.1 ghi ngoại lệ prerender KB đủ 8 điểm, không đổi ý nghĩa D-F6-K.
- [ ] CHANGELOG `[Unreleased]` có `Added` Knowledge Base + `Changed` nhãn góc chiếu, không sai thực tế; `format:check` xanh.
- [ ] README hướng dẫn thực hành đúng lệnh, biến môi trường, output, workflow bài viết; không CMS; `format:check` xanh.
- [ ] Registry F6 cập nhật theo evidence, đủ phân loại.
- [ ] Matrix F6.7 + truy vết toàn sprint; không evidence giả.
- [ ] Closure Report trả lời 12 câu, kết luận một trong 4 mức, do Owner xác nhận.
- [ ] Version: không đổi khi chưa duyệt; nếu duyệt: `package.json`, lockfile, CHANGELOG đồng bộ.
- [ ] Không có thay đổi mã/Backend/Content/Config ngoài danh sách mục 9.

## 17. F6.7 Exit Criteria & Closure Readiness Conditions
**Exit F6.7:** mọi AC mục 16 có evidence; R-01…R-16 có trạng thái; Owner đã trả lời D-F6.7-01…10; gate cuối xanh (hoặc tồn dư ghi rõ); không blocker bắt buộc.
**Closure Readiness (điều kiện trước khi Owner đóng sprint):** (1) DoD §15 đã đối chiếu từng dòng; (2) CI của commit chạm `frontend/**` mới nhất được Owner xác nhận Success (URL); (3) các gap OPEN/DEFERRED được Owner chấp nhận; (4) Decision Log được bảo toàn (D-F6.7-08); (5) Closure Report kết luận do Owner duyệt; (6) version/tag/merge là hành động Owner (nếu có). **Không** tuyên bố F6 complete khi thiếu (1)–(5).

---

## Phụ lục — Báo cáo kết thúc lập plan (PA-01…PA-20)
| PA | Trạng thái | Evidence |
|---|---|---|
| 01 | ✔ | mục 5 |
| 02 | ✔ | mục 2, 4 (F6.6 verified: gate/tracker/build) |
| 03 | ✔ | mục 4.1 (UI Spec §11, 12.11, 13, 14.1, 18.3 đọc nguyên văn) |
| 04 | ✔ | Architecture §5.1/5.4/15.5 + D-F6-K |
| 05 | ✔ | F6 plan §3.1/§14 (+ lưu ý `Confirmation.md` không có trong repo) |
| 06 | ✔ | F6 plan §15, mục 11 |
| 07 | ✔ | mục 7 |
| 08–15 | ✔ | mục 8, 9, 14 (T2.x, T2.6, T3.1, T3.2, T4.1, T4.2, T5.1, T3.3) |
| 16 | ✔ | mục 8 (mỗi WP: task/file/dependency/AC/verification) |
| 17 | ✔ | mục 10 |
| 18 | ✔ | mục 6/15 (ngoài scope; không task mới) |
| 19 | ✔ | mục 7 + 11 |
| 20 | ✔ | mục 16–17 |
Cam kết: **chỉ lập plan; không sửa repo, không bump version, không tạo evidence.** Thí nghiệm/lệnh chỉ chạy trên bản clone ngoài repo của Owner.
