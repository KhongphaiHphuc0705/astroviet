# Sprint 6 · M4 — Landing Page · Implementation Plan

## 0. Document metadata

| Trường             | Giá trị                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tiêu đề            | Sprint 6 — M4 Landing Page Implementation Plan                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Phiên bản          | v1.1                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Ngày               | 2026-12-24                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Trạng thái         | **S6.4.2 hoàn tất mã nguồn & bằng chứng G2 (`fcf5805`, `f7de356`)** · Owner đã chấp thuận baseline S6.4.0 (`O-M4-15 = RESOLVED`, 2026-12-24), duyệt cổng G1 S6.4.1b (`O-M4-01 = RESOLVED`, 2026-12-25) và điều chỉnh phạm vi `O-M4-12` sang one-shot entrance + micro-interactions + scroll reveal ≤ 600ms, 0 infinite (2026-12-26). Sẵn sàng chuyển sang **S6.4.3**; sign-off cuối M4 chưa duyệt. §13 và `Landing_Content.md` v1.2 là nguồn quyết định hiện hành. |
| Parent Sprint Plan | `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` v1.4 §6 M4                                                                                                                                                                                                                                                                                                                                                                              |
| Baseline           | nhánh `dev`, HEAD **`25f0523`**, đồng bộ `origin/dev` bằng fast-forward từ `d317024`, plan tạm chưa track, chạy trên bản sao `git archive` của SHA này; không có `AGENTS.md`/`CLAUDE.md`. **Lệch so với mốc giao việc `83d0f70`**: có thêm 13 commit (xem §1.1)                                                                                                                                                                                                    |
| Phạm vi            | Frontend (`frontend/`) + tài liệu. Không đổi backend, API, DB, auth, Chart Wheel                                                                                                                                                                                                                                                                                                                                                                                   |
| Phụ thuộc          | M3 đã nghiệm thu (Owner sign-off 2026-12-23); M5 (domain) và M6 (Nginx/staging) nhận bàn giao, không chặn M4                                                                                                                                                                                                                                                                                                                                                       |
| Exit Criteria      | **EC-S6-09**: "Landing thật; og:image; UI Spec §13 đúng sự thật" (Parent Plan §7, xác nhận bởi CI + Owner)                                                                                                                                                                                                                                                                                                                                                         |
| Vòng đời           | **Tạm thời**: xoá bằng commit riêng **sau** Owner sign-off (xem §14). Giữ nguyên audit/bằng chứng lịch sử                                                                                                                                                                                                                                                                                                                                                          |
| File này nằm ở     | bản giao qua chat: `Sprint_6_M4_Landing_Page_Plan.md`; đường dẫn đích trong repo: `docs/implementation/Sprint_6_M4_Landing_Page_Plan.md`                                                                                                                                                                                                                                                                                                                           |

**Nhãn bằng chứng:** `[Mã]` đã xác minh bằng source code · `[Tài liệu]` đã xác minh bằng tài liệu · `[CI]` có log/URL CI đúng SHA · `[Chạy]` số đo Linux ban đầu ở §1.3, lượt S6.4.0 trên Windows ghi riêng ở Matrix · `[Đề xuất]` phương án ban đầu, trạng thái hiện hành tra §13 · `[Chưa xác minh]`.

**Trạng thái bằng chứng Sprint 6:** `PASS` · `PASS WITH KNOWN GAPS` · `ACCEPTED GAP` · `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`. Plan này không ghi `PASS` cho bất kỳ kết quả tương lai nào.

---

## 1. Current State & Repository Audit

### 1.1 Baseline, working tree và độ lệch so với mốc giao việc

| #    | Quan sát                                                                                                                                                                                                                                                                                                                                 | Nhãn                            |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| B-01 | `dev` HEAD `25f0523` ("Merge pull request #104 … typescript-7.1.2"); không có thay đổi tracked khi đồng bộ                                                                                                                                                                                                                               | `[Mã]`                          |
| B-02 | Mốc giao việc `83d0f70` đã bị vượt: sau đó có `d317024` (**"close m3 with audit remediation and owner sign-off"**, khôi phục `Sprint_6_M3_UI_Audit.md`) và loạt merge Dependabot: **Tailwind CSS 3.4.19 → 4.3.5** (`83e3913`, `aa3e376`, `35e1763`), Vitest 2.1.9 → 5.1.2 và TypeScript 7.1.2 ở backend, Vitest `4.1.12` ở frontend      | `[Mã]`                          |
| B-03 | **Hệ quả:** toàn bộ bằng chứng thị giác M3 (90 ảnh) và CI #556/#583 được thu trước khi nâng Tailwind 4. `frontend/src/app/styles/tokens.css` giờ dùng `@import "tailwindcss"` + `@config "../../../tailwind.config.ts"`; 48 file thay đổi class sau `83d0f70`. **CI #576/#598 xanh tại `25f0523`**. Đối chiếu ảnh riêng tại Matrix M4 §6 | `[Mã]`, `[CI]`                  |
| B-04 | Owner đã xác nhận M3 hoàn tất; Matrix M3 §9 đã tick đủ, `EC-S6-08 = VERIFIED / PASS`; plan tạm M3 đã xoá, `Sprint_6_M3_UI_Audit.md` đã khôi phục ở `archive/sprint-6/` (khắc phục sai lệch quy trình của `83d0f70`)                                                                                                                      | `[Tài liệu]` Matrix M3 §3.8, §9 |
| B-05 | Parent Plan v1.4 chưa phản ánh việc đóng M3 (header ghi 2026-12-15). Ghi nhận như documentation follow-up, **không sửa** theo yêu cầu phạm vi                                                                                                                                                                                            | `[Tài liệu]`                    |
| B-06 | **Dependabot đang tạm dừng** (`open-pull-requests-limit: 0`, `KG-S6-22`) nhưng các PR đã mở trước đó vẫn được merge (Tailwind 4, Vitest 5, TS 7). M4 **không** xử lý `KG-S6-20/22` và không bật lại Dependabot                                                                                                                           | `[Tài liệu]` Registry           |

**Tiền đề P0 trước S6.4.1** đã có [Evidence Matrix M4](archive/sprint-6/Sprint_6_M4_Exit_Criteria_Evidence_Matrix.md) tại `25f0523`. Xem §1–3 về CI và lỗi local, §6–8 về so sánh Auth/header và độ lệch `/privacy`. **Owner đã chấp thuận baseline S6.4.0 ngày 2026-12-24 (`O-M4-15 = RESOLVED`) và mở cổng sang S6.4.1a.**

### 1.2 Kiến trúc hiện tại (đã xác minh)

- **Router** `frontend/src/app/router.tsx`: `createBrowserRouter(routesConfig)`; nhóm Public bọc `MarketingLayout` gồm `index` → `HomePage`, `knowledge`, `knowledge/:slug`, `PRIVACY_PATH`, `TERMS_PATH`; nhóm Guest (`GuestRoute` + `AuthLayout`) cho `login`, `register`; nhóm `app` (`ProtectedRoute` + `AppLayout`); `dev/style-guide` (chỉ DEV); catch-all `*` → `NotFoundPage` **ngoài** `MarketingLayout`. `[Mã]`
- **HomePage** `frontend/src/pages/home/page.tsx`: stub 8 dòng, `<h1>Trang chủ</h1>` + `<p>AstroViet — Coming soon</p>`. `[Mã]`
- **MarketingLayout** `frontend/src/widgets/marketing-layout/index.tsx`: `SkipLink`, `<header>` sticky `h-[64px]`, brand `Link to="/"`, `<nav aria-label="Điều hướng chính">` (desktop, `hidden lg:flex`), drawer mobile `fixed inset-0` (placeholder, có `TODO(Core)` focus trap), `<Container as="main" id="main-content" tabIndex={-1}>`, `SiteFooter`. **Không có `ThemeToggle`.** `[Mã]`
  - "Trang chủ" **và** "Giới thiệu" đều là `<Link to="/">` (desktop và drawer), không phải `NavLink`, không có trạng thái active; "Kiến thức" là `NavLink to="/knowledge"` (`D-F6-N1`).
  - Header theo `status` của `authStore`: `authenticated` → nút `Vào ứng dụng`/`Vào app` tới `/app`; `unauthenticated` → `Đăng nhập` (ghost) + `Đăng ký` (primary); **`resolving` → không render nút nào**.
  - Nút header dùng `size="sm"` = `h-9` (36px) — **dưới mục tiêu 44×44px** của Design System; chỉ `size="md"` có `auth:h-hit-area`.
- **Session bootstrap**: `frontend/src/app/App.tsx` gọi `useSessionBootstrap()`; `authStore.status` khởi tạo `"resolving"`. `[Mã]`
- **Theme**: script inline trong `frontend/index.html` đặt `data-theme` trước khi React chạy (đọc `astroviet-theme-preference`, mặc định `system`); `ThemeProvider` đồng bộ sau đó. `[Mã]`
- **Metadata**: `index.html` chỉ có `<title>AstroViet</title>`; **không** description/canonical/OG. Hook `frontend/src/shared/hooks/usePageMeta.ts` quản lý title, description, canonical, robots, OG (`type/title/description/url`) với cleanup/khôi phục; **không có trường `image`**; comment dòng 85 ghi "Intentionally omits `og:image` (D-F6-D1)". `[Mã]`
- **Prerender hiện tại (Knowledge Base only)**: `src/prerender/entry-server.tsx` (`listPrerenderRoutes()` dòng ~121 chỉ trả `/knowledge` + 15 bài; `render()` chỉ có `<Routes>` Knowledge; `buildHead()` dòng ~155 chỉ dùng seo của KB), `scripts/prerender.mjs` (dòng ~86 lấy `dist/index.html` làm template, dòng ~199–202 ghi `outputPaths`, ~177–213 xoá/ghi lại `sitemap.xml`, `robots.txt`), `src/prerender/validate.ts` (`KB-P01..P11`), `src/prerender/marker.ts` (`data-prerendered`, `data-prerender-route`, `data-prerender-version`), `src/features/knowledge-base/model/seo.ts` (`serializeHeadTags` ~201, `buildSitemapXml` ~263, `buildRobotsTxt` ~327). `[Mã]`
- **Hydration** `frontend/src/app/hydrate.ts`: `mountApp` → `shouldHydrate(...)` chỉ `hydrate: true` khi route chuẩn hoá là `/knowledge` hoặc `/knowledge/<slug>` hợp lệ **và** marker khớp **và** đúng một `<h1>`; còn lại `createRoot`. `verify-hydration.mjs` build riêng vào `dist-hydration`, chạy `vite preview` cổng 4185 và kiểm hydration cho KB, dùng slug không tồn tại và `/` làm đối chứng CSR. `[Mã]`
- **E2E**: `playwright.config.ts` dòng ~22–25 chạy `webServer: npm run dev` (Vite dev server) → **E2E không kiểm tra được HTML thô của prerender**. CI (`.github/workflows/frontend-ci.yml`): format → lint → typecheck → `test:coverage` → **Build (gồm prerender + validator KB-P01..P11)** → backend thật → E2E Default Contract → khởi động lại backend với cờ consent preview → E2E Registration Consent Preview. `verify:hydration` **không** chạy trong CI. `[Mã]`

### 1.3 Baseline build đo thật (`[Chạy]`, HEAD `25f0523`, `VITE_SITE_URL=http://localhost:5173`, `VITE_API_BASE_URL=http://localhost:3000`, Linux sandbox)

| Hạng mục                | Giá trị đo                                                                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`         | **PRERENDER OK**; `KB-P01..P11` đều `PASS` (non-strict)                                                                            |
| File HTML trong `dist/` | **18** = `index.html` (shell trung tính) + 17 prerender (`knowledge.html`, `knowledge/index.html`, 15 bài `knowledge/<slug>.html`) |
| `sitemap.xml`           | **16 `<loc>`** (`/knowledge` + 15 bài), **không có `/`** (`D-F6-S1`; `KB-P05` cấm URL gốc)                                         |
| `robots.txt`            | `User-agent: *`, `Disallow: /app/`, `Sitemap: …/sitemap.xml`                                                                       |
| JS entry                | `assets/index-*.js` **263,736 B raw / 80,168 B gzip**                                                                              |
| Chunk `schemas-*.js`    | **185,178 B raw / 55,986 B gzip**, được `modulepreload` trong `index.html` ở mọi route                                             |
| CSS                     | `index-*.css` **72,886 B raw / 12,646 B gzip**                                                                                     |
| Shell `index.html`      | 2,703 B; preload 1 font (`inter-regular.woff2`)                                                                                    |
| Font tự host            | 7 file `woff2`, ~208 KB; `font-display: swap`                                                                                      |

Các số Linux ở trên chỉ dùng tham khảo. Lấy **Matrix M4 §14** làm mốc Windows tại S6.4.0 cho so sánh cùng môi trường, cùng cách nén. Chưa đo Lighthouse/Core Web Vitals cho Landing.

### 1.4 Bảng Current State / Gap / Proposed Change / Evidence

| #    | Current State                                                                                                                                                                         | Gap                                                             | Proposed Change `[Đề xuất]`                                                                                       | Evidence                                                         |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| G-01 | `/` render stub "Coming soon"                                                                                                                                                         | EC-S6-09 yêu cầu landing thật                                   | Thay `HomePage` bằng landing; giữ route và layout                                                                 | `pages/home/page.tsx`; `router.tsx` index route                  |
| G-02 | Nav "Trang chủ" và "Giới thiệu" cùng trỏ `/`                                                                                                                                          | Hai mục trùng đích, không active state                          | Phương án B (xem §4.2): bỏ "Giới thiệu", `NavLink end` cho "Trang chủ"                                            | `MarketingLayout/index.tsx` (desktop và drawer)                  |
| G-03 | UI Spec §13 dòng 1005: `/` Landing "✅ Đã triển khai" mô tả "Hero, 'AstroViet — Coming soon'"                                                                                         | Mâu thuẫn trạng thái                                            | Sửa sau khi code và kiểm chứng (S6.4.5)                                                                           | `Frontend_UI_Specification.md:1005`                              |
| G-04 | `usePageMeta` không có `og:image`; KB cấm `og:image` có chủ đích (`D-F6-D1`, `KB-P04`, nhiều test)                                                                                    | Cần og:image cho Landing mà không phá guardrail KB              | Mở rộng **additive** có điều kiện theo route; KB giữ nguyên (xem §4.4)                                            | `usePageMeta.ts:85`; `validate.ts:420-440`; 7 vị trí test        |
| G-05 | Prerender/hydration/sitemap chỉ cho Knowledge; `KB-P05` cấm `/` trong sitemap                                                                                                         | Landing không có HTML thô nên crawler không thấy OG             | Prerender Landing ra **`dist/landing.html`**, giữ `index.html` trung tính (xem §4.3)                              | `entry-server.tsx`, `prerender.mjs`, `validate.ts`, `hydrate.ts` |
| G-06 | Nút primary ngoài `[data-auth-layout]` dùng `bg-accent-action` = `accent-primary` (brass-500) + chữ trắng ≈ **3,02:1**, hover `opacity-90/80` ≈ 4,18/3,45 trên token Auth (số của M3) | CTA Landing và header sẽ vi phạm DS §17.4 nếu dùng nguyên trạng | Token additive theo scope marketing (O-M4-05)                                                                     | `Button/index.tsx:77`; `tokens.css:256-262`; DS §17.4 mục 5      |
| G-07 | Header marketing dùng `Button size="sm"` (`h-9`)                                                                                                                                      | Dưới 44×44px                                                    | Nâng vùng chạm (nếu đổi `MarketingLayout`, hồi quy mọi consumer)                                                  | `Button/index.tsx:62`; DS §17.4 mục 4                            |
| G-08 | `status === "resolving"` không render nút header; CTA hero chưa tồn tại                                                                                                               | Flash/CLS và sai CTA cho user đã đăng nhập                      | CTA mặc định "anonymous" cho `resolving`/`unauthenticated`, đổi sang `Vào ứng dụng` khi `authenticated` (O-M4-04) | `MarketingLayout`; `authStore.ts`                                |
| G-09 | 2 test đang assert stub + title restore về `"AstroViet"` + description `null` sau khi rời KB                                                                                          | Sẽ vỡ khi Landing có metadata riêng                             | Cập nhật có chủ đích, không xoá assertion cleanup                                                                 | `router.test.tsx` ~75, ~504, ~531; `e2e/smoke.spec.ts:7`         |
| G-10 | `ThemeToggle` chỉ có ở `UserMenu`; marketing không có công tắc theme                                                                                                                  | §11.1 đã ghi toggle công khai thuộc backlog                     | Ngoài phạm vi M4 mặc định (O-M4-11); Landing theo system/persisted preference                                     | `MarketingLayout`, `ThemeProvider.tsx`                           |
| G-11 | Footer legal link dùng `<a href>` (tải lại trang), không `Link`                                                                                                                       | Điều hướng hash/anchor và bảo toàn state                        | Không đổi footer; khi dùng anchor chỉ qua `Link`/hash trong layout                                                | `SiteFooter/index.tsx`                                           |
| G-12 | Hình khối animation vô hạn ở `AuthOrbit`/`AuthStarfield` chưa có bằng chứng GPU/pin (`KG-S6-21`)                                                                                      | Không được nhân rộng sang Landing                               | Minh hoạ tĩnh + reduced-motion (xem §4.7)                                                                         | `KG-S6-21` Registry                                              |

### 1.5 Phân biệt trạng thái (Owner / thực thi / cục bộ / CI / thủ công / gap)

| Chủ đề                       | Owner approval           | Implementation       | Local                       | CI                                                           | Manual        | Ghi chú                                                                 |
| ---------------------------- | ------------------------ | -------------------- | --------------------------- | ------------------------------------------------------------ | ------------- | ----------------------------------------------------------------------- |
| M3                           | Đã sign-off (2026-12-23) | Hoàn tất `6430704`   | Ghi trong Matrix M3         | #556/#583 tại `36c24a1`                                      | Biên bản §9.1 | **Trước Tailwind 4**; đối chiếu lại tại Matrix M4 §6, chưa ký duyệt lại |
| M2 / EC-S6-05                | Chờ                      | Preview tắt mặc định | —                           | —                                                            | —             | `NOT VERIFIED`; `KG-S6-11` ở Go/No-Go M7                                |
| Landing M4                   | Chưa                     | Chưa có              | —                           | —                                                            | —             | Plan này                                                                |
| Baseline tests tại `25f0523` | Đã duyệt (2026-12-24)    | Đã đo                | Xem Matrix §2, có lỗi local | FE `183/1578`, E2E `79+1 skipped`, Preview `1`, BE `114/809` | —             | CI #576/#598 cùng số lượng ở `25f0523`, dùng logs của chính SHA này     |

### 1.6 Known Gaps liên quan

| ID            | Nội dung                                                                                                         | Liên hệ M4                                                                             |
| ------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `KG-F6-07`    | Không sinh `og:image` ở MVP (`D-F6-D1`, `KB-P04`); **ACCEPTED**, "bổ sung khi có bộ asset ảnh xã hội chính thức" | M4 giải quyết **một phần có kiểm soát** (§4.4)                                         |
| `KG-F6-19`    | Chưa có domain production; `PRERENDER_STRICT` chưa ép ở tầng deploy                                              | Phụ thuộc M5/M6; M4 không hardcode domain                                              |
| `KG-F6-20`    | Cấu hình Nginx phục vụ file prerender phẳng chưa xây/chưa test                                                   | M4 thêm yêu cầu `location = /` → `landing.html` bàn giao M6                            |
| `KG-F6-22`    | `robots.txt` `Disallow: /app/` không phủ `/app` trần                                                             | Giữ nguyên (ngoài phạm vi)                                                             |
| `KG-S6-21`    | Chưa đo GPU/pin cho animation vô hạn của Auth                                                                    | Không tái sử dụng animation vô hạn                                                     |
| `KG-S6-14/15` | UI-04/05/06 `DEFERRED`                                                                                           | **Không** thuộc M4                                                                     |
| `KG-S6-12/13` | Link "Bảng điều khiển" về `/`; drawer thiếu focus trap (AppLayout)                                               | `MarketingLayout` có drawer cùng hạn chế (`TODO(Core)`) — ghi nhận, không sửa mặc định |
| `KG-S6-18`    | Figma Variables chưa binding; `tokens.css` là nguồn chuẩn                                                        | Landing thiết kế theo token CSS                                                        |
| `KG-S6-20/22` | Audit backend / Dependabot                                                                                       | **Không xử lý trong M4**                                                               |

---

## 2. Objectives, Scope & Non-goals

### 2.1 Product objectives

Khách truy cập `/` hiểu: AstroViet là gì; giá trị cốt lõi; làm được gì; các bước lập và xem lá số; vì sao cần tài khoản; cách vào Knowledge Base; nội dung chiêm tinh chỉ mang tính tham khảo.

### 2.2 Technical objectives

(1) Landing thật thay stub; (2) CTA đúng với anonymous/authenticated; (3) menu "Giới thiệu" nhất quán; (4) SEO/OG đúng cả khi truy cập trực tiếp, điều hướng SPA và refresh; (5) `og:image` hợp lệ; (6) không hồi quy KB, legal, auth, header đã đăng nhập; (7) hiệu năng sơ bộ ghi nhận; (8) UI Spec §13 đúng sự thật.

### 2.3 In scope

Nội dung và design review Landing; `HomePage` + `features/landing`; điều chỉnh `MarketingLayout` (nav, CTA, contrast scope); metadata Landing; asset og:image; prerender `landing.html` + sitemap `/` + validator + hydration; test; tài liệu as-built; bàn giao M5/M6.

### 2.4 Out of scope (kế thừa prompt §4 và §7)

Guest chart, đổi auth/BE/DB, CMS/newsletter/pricing/social login, quên mật khẩu/xác thực email, transit/synastry/AI, **mọi thay đổi Chart Wheel**, redesign UI-04/05/06, mua domain/chọn host/deploy, analytics/tracking/cookie marketing, đóng Known Gap ngoài phạm vi, Dependabot/security config, đổi giá trị `--color-accent-primary` hoặc `--color-text-muted`, đổi `Button` toàn hệ thống.

### 2.5 Câu hỏi: "Redesign các page còn lại **đồng thời** trong M4?"

**Khả thi về kỹ thuật nhưng không khuyến nghị.** Lý do cụ thể:

1. **Vi phạm phạm vi đã chốt:** UI-04/05/06 là `KG-S6-14/15 DEFERRED` theo `D-S6-13`; prompt M4 liệt kê chúng là non-goal. Mở lại cần quyết định Owner riêng.
2. **Đường găng M4 là prerender/SEO**, không phải thiết kế; thêm redesign làm tăng xung đột file (`Button`, `tokens.css`, `MarketingLayout`) và khiến regression matrix khó đọc.
3. **Nền đã thay đổi:** Tailwind 4 mới merge sau sign-off M3 — nên ổn định baseline trước khi mở rộng.
4. **Chi phí ước tính thô `[Đề xuất]`:** UI-05 (Chart Viewer mobile) ~6–8h, UI-04 (Profiles) ~4–6h, UI-06 (lọc Knowledge Base) ~3–4h, **chưa tính** thiết kế Figma/Stitch và hồi quy; tức thêm khoảng 15–25h triển khai. Solo developer không rút ngắn thời gian bằng làm song song.
5. **Phần nên làm cùng M4 vì chạy chung `MarketingLayout`:** căn chỉnh header/footer cho `/knowledge`, `/privacy`, `/terms` (cùng layout) — đã nằm trong regression bắt buộc.

**Đề xuất:** mở **M4b (tuỳ chọn, sau khi M4 sign-off)** có plan riêng nếu Owner gỡ `DEFERRED`; thiết kế (Figma/Stitch) có thể chạy **song song với implementation M4 mà không chạm mã** (tài nguyên của Owner), còn code redesign đi sau. Ghi nhận ở O-M4-13.

### 2.6 Ràng buộc kế thừa

`tokens.css` + `tokens.test.ts` là nguồn chuẩn (`KG-S6-18`); DS §17.2 (token additive), §17.4 (5 nhóm quy ước M3); Tailwind 4 qua `@config`, `theme.spacing` bị ghi đè nên dùng `h-hit-area`/`w-hit-area` cho vùng chạm; mọi PR giữ M2 (consent preview tắt, `LegalDraft` banner + `noindex`, footer legal/source/GeoNames, xoá tài khoản).

---

## 3. Product Content & Design Direction

### 3.1 Content inventory (chức năng đã xác minh bằng mã/tài liệu — chỉ được tuyên bố những điều này)

| Nội dung                                                                      | Có thể tuyên bố?                                     | Nguồn kiểm chứng                                                                  |
| ----------------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------- |
| Đăng ký/đăng nhập tài khoản; MVP **đăng ký trước** (guest = v1.1)             | Có                                                   | PRD §4.1 (M2), `router.tsx`                                                       |
| Nhập hồ sơ sinh (ngày, giờ nếu biết, nơi sinh) và lưu nhiều hồ sơ             | Có                                                   | `features/birth-profile`, routes `/app/profiles*`                                 |
| Tính lá số natal bằng **Swiss Ephemeris**; chọn hệ nhà (Placidus, Whole Sign) | Có (dạng mô tả kỹ thuật; **không** nêu độ chính xác) | `features/chart/model/labels.ts:120-121`; `docs/legal/swisseph-license-record.md` |
| Xem bánh xe lá số, bảng hành tinh/nhà/góc chiếu                               | Có                                                   | `features/chart` (`ChartWheel`, `PlanetTable`…)                                   |
| Diễn giải cơ bản (hành tinh trong cung/nhà, Cung Mọc)                         | Có, dạng "cơ bản"                                    | UI Spec §12.6, seed nội dung `Hybrid`                                             |
| Knowledge Base 15 bài viết tiếng Việt                                         | Có                                                   | 15 file `.md` (đếm thật) + `KB-P09`                                               |
| Light/Dark theo cài đặt hệ thống                                              | Có (không nêu "công tắc" ở public)                   | `ThemeProvider`, `index.html`                                                     |
| Tự xoá tài khoản, quyền riêng tư                                              | Có (liên kết trang pháp lý)                          | M2; `/privacy` còn **bản nháp**                                                   |

**Không được tuyên bố khi chưa có bằng chứng:** số người dùng, testimonial, độ chính xác thống kê, "đã đối chiếu Astro.com" (M7 chưa làm), "miễn phí/giá" (pricing ngoài phạm vi), AI, dự đoán/định mệnh, giao diện tiếng Anh, guest chart, transit/synastry, "bảo mật tuyệt đối", đã deploy/được duyệt pháp lý.

### 3.2 Cấu trúc thông tin đề xuất `[Đề xuất]`

| #   | Section                                                 | Mục đích                                    | Bắt buộc?                              |
| --- | ------------------------------------------------------- | ------------------------------------------- | -------------------------------------- |
| 1   | Header (MarketingLayout)                                | Điều hướng: Trang chủ, Kiến thức, CTA       | Có (có sẵn)                            |
| 2   | **Hero** (`h1`, sub, CTA chính, CTA phụ)                | Nêu giá trị, hành động                      | Có                                     |
| 3   | **Giá trị cốt lõi** (3 thẻ)                             | Tính lá số, xem trực quan, diễn giải cơ bản | Có                                     |
| 4   | **Cách hoạt động** (4 bước)                             | Giảm ma sát hiểu luồng                      | Có                                     |
| 5   | **Vì sao cần tài khoản**                                | Lưu hồ sơ/lá số, quản lý và xoá dữ liệu     | Có (ngắn)                              |
| 6   | **Kiến thức chiêm tinh**                                | Giới thiệu KB, dẫn `/knowledge`             | Có                                     |
| 7   | **CTA cuối trang**                                      | Chốt hành động                              | Có                                     |
| 8   | **Disclaimer**                                          | Nội dung tham khảo                          | Có (hiển thị rõ, không ẩn cuộn quá xa) |
| 9   | Footer (có sẵn)                                         | Legal, mã nguồn, GeoNames                   | Giữ nguyên                             |
| —   | Section "AstroViet là gì" tách riêng (neo `Giới thiệu`) | Chỉ khi chọn phương án A (O-M4-03)          | Tuỳ chọn                               |

### 3.3 Bản nháp copy (DRAFT — chưa duyệt, tiếng Việt)

| Vị trí                | Nội dung nháp                                                                                                                                                                                                                                                                     |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `h1`                  | "Khám phá lá số tây phương của bạn"                                                                                                                                                                                                                                               |
| Subheadline           | "Nhập ngày sinh, nơi sinh và giờ sinh nếu biết để lập lá số natal, xem bánh xe lá số và đọc diễn giải cơ bản bằng tiếng Việt."                                                                                                                                                    |
| CTA chính (anonymous) | "Tạo tài khoản để bắt đầu" → `/register`                                                                                                                                                                                                                                          |
| CTA đăng nhập         | "Đã có tài khoản? Đăng nhập" → `/login`                                                                                                                                                                                                                                           |
| CTA Knowledge         | "Đọc kiến thức chiêm tinh" → `/knowledge`                                                                                                                                                                                                                                         |
| CTA (authenticated)   | "Vào ứng dụng" → `/app`                                                                                                                                                                                                                                                           |
| Thẻ giá trị 1         | "Lá số tính từ dữ liệu sinh" — "AstroViet dùng Swiss Ephemeris để tính vị trí hành tinh. Thông tin về các nhà được hiển thị khi có đủ dữ liệu và có thể tính được."                                                                                                               |
| Thẻ giá trị 2         | "Xem lá số trực quan" — "Bánh xe lá số cùng bảng hành tinh, nhà và góc chiếu."                                                                                                                                                                                                    |
| Thẻ giá trị 3         | "Diễn giải cơ bản" — "Tìm hiểu hành tinh trong cung và, khi có dữ liệu, hành tinh trong nhà và Cung Mọc."                                                                                                                                                                         |
| 4 bước                | "1. Tạo tài khoản · 2. Nhập hồ sơ sinh · 3. Tính và xem lá số · 4. Đọc diễn giải và kiến thức"                                                                                                                                                                                    |
| Vì sao cần tài khoản  | "Tài khoản giúp lưu hồ sơ sinh và lá số của bạn để mở lại bất cứ lúc nào, và để bạn tự quản lý hoặc xoá dữ liệu của mình."                                                                                                                                                        |
| Disclaimer            | "Nội dung chiêm tinh trên AstroViet chỉ mang tính tham khảo và gợi mở suy ngẫm, không phải dự đoán chắc chắn hay lời khuyên y tế, tài chính, pháp lý." — **phải khớp tinh thần** `INTERPRETATION_COPY.disclaimer` (`features/chart/ui/InterpretationPanel/interpretationCopy.ts`) |

Cần Owner duyệt: mọi câu ở bảng trên (đặc biệt cụm "Swiss Ephemeris", "tiếng Việt", câu về xoá dữ liệu và disclaimer). Không dùng ngôn ngữ định mệnh/tuyệt đối. Không đưa form nhập ngày sinh lên Landing. Giờ sinh có thể chưa biết, và ở vĩ độ cao có thể không tính được nhà. Không suy luận lý do thiếu dữ liệu từ `isHouseDataAvailable`.

### 3.4 CTA matrix

| Trạng thái `authStore.status` | Header (desktop)                                       | Hero                                             | CTA cuối trang | Ghi chú                                                               |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------ | -------------- | --------------------------------------------------------------------- |
| `resolving`                   | (hiện tại: không nút; đề xuất giữ chỗ cùng kích thước) | **Bộ CTA anonymous** (link thật trong HTML tĩnh) | như hero       | Tránh nháy trống; SSR/CSR cùng kết quả                                |
| `unauthenticated`             | Đăng nhập + Đăng ký                                    | Đăng ký (chính), Đăng nhập, Kiến thức            | Đăng ký        |                                                                       |
| `authenticated`               | Vào ứng dụng                                           | **Vào ứng dụng** (chính), Kiến thức              | Vào ứng dụng   | `/app`; **không** redirect khỏi `/` (tránh vòng lặp với `GuestRoute`) |

### 3.5 Information hierarchy

- **Desktop (≥1024px):** hero 2 cột (chữ + minh hoạ tĩnh `aria-hidden`), thẻ giá trị 3 cột, bước 4 cột hoặc 2×2, KB 2 cột, CTA cuối full-width.
- **Mobile (320/375px):** một cột; CTA chính ≥44×44px, full-width; thứ tự hero → giá trị → bước → tài khoản → KB → CTA → disclaimer; không cuộn ngang; drawer đóng khi chọn link.

### 3.6 Visual direction, Light/Dark, Accessibility

Giữ nhận diện midnight/brass, Newsreader (tiêu đề) + Inter; hai theme; bề mặt chứa chữ trên nền trang trí phải là **thẻ đặc `bg-surface`** (DS §17.4 mục 2); không sao chép nguyên bố cục Auth. Yêu cầu: đúng **một `h1`**, một `main` (đã có trong layout), `SkipLink` đã có (không tạo trùng); text ≥4,5:1, viền/icon/focus ≥3:1, focus ring 2px, target ≥44×44, không tràn ngang từ 320px và zoom 200%, trang trí `aria-hidden`, reduced motion tắt hoàn toàn.

### 3.7 Design approval gate và công cụ thiết kế

- **Cổng G1 (trước S6.4.2c):** Owner duyệt (a) copy; (b) **wireframe low-fi bằng markdown/ảnh** cho desktop và mobile. Không bắt buộc vòng Figma/Stitch. Lý do: Figma không còn là nguồn chuẩn (`KG-S6-18`); Landing chỉ gồm các khối đã có primitive (`Container`, `Stack`, `Card`, `Button`, `Link`).
- **Cổng G2 (sau S6.4.2c → 2a → 2b và 2d nếu có):** Owner duyệt ảnh trước/sau (Light/Dark, 1440/375/320) trên bản dựng thực, trước khi làm prerender.
- Figma/Stitch chỉ khi Owner yêu cầu (O-M4-02): giới hạn 1 frame hero + 1 frame mobile, +2–3h.

---

## 4. Technical Architecture & Decision Analysis

### 4.1 Component architecture `[Đề xuất]`

```
pages/home/page.tsx            (SỬA)  — composition + usePageMeta; giữ lazy route
features/landing/              (MỚI)
  model/content.ts             — copy, CTA config, id section (một nguồn)
  model/seo.ts                 — buildLandingSeo(siteUrl) dùng chung CSR + prerender
  ui/LandingHero.tsx
  ui/ValueCards.tsx
  ui/HowItWorks.tsx
  ui/AccountReason.tsx
  ui/KnowledgeTeaser.tsx
  ui/FinalCta.tsx
  ui/AstroIllustration.tsx     — SVG tĩnh, aria-hidden (tuỳ chọn)
  ui/LandingDisclaimer.tsx
  index.ts
widgets/marketing-layout/index.tsx   (SỬA nhỏ) — nav, active state, CTA header theo O-M4-03/05
```

- `HomePage` **vẫn là route index** dưới `MarketingLayout` (không tạo layout mới, không thêm `main`/`SkipLink`). Theo `Frontend_Architecture_Specification.md` §4, page compose feature, widget giữ layout dùng chung. `boundaries/element-types` đang tắt nên review import thủ công.
- **Chỉ thuộc Landing:** toàn bộ `features/landing/*`. **Tái sử dụng:** `Container`, `Stack`, `Card`, `Button` (`as={Link}`), `Link`, `usePageMeta`, token. **Giữ nguyên:** `AuthLayout`, `AppLayout`, `SiteFooter`, Chart Wheel, KB feature, `LegalDraft`.
- Không import `features/chart`, `features/knowledge-base` content hay `ChartWheel` vào bundle Landing; KB teaser chỉ dùng link và chuỗi tĩnh (số bài viết nếu cần lấy từ hằng, không import manifest).

### 4.2 Routing và menu "Giới thiệu" (so sánh)

| Tiêu chí                              | **A. Anchor** `/#gioi-thieu`                                                                                         | **B. Gộp, bỏ "Giới thiệu"** (đề xuất)              | **C. Trang `/about`**                              |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| Route mới                             | Không                                                                                                                | Không                                              | **Có** (cần Owner duyệt, prerender, sitemap, test) |
| Thay đổi MarketingLayout              | Vừa: hash scroll, offset header 64px, đóng drawer                                                                    | **Nhỏ:** xoá 2 link, `NavLink end` cho "Trang chủ" | Vừa                                                |
| Rủi ro                                | Scroll/hash khi vào từ `/knowledge`, `/privacy` (`Link` vs `<a>` footer reload), Back/Forward, focus, reduced motion | Mất nhãn "Giới thiệu" mà PRD/Spec chưa bắt buộc    | Tăng scope + SEO                                   |
| Test cần thêm                         | Nhiều (click từ 4 route, hash trực tiếp, refresh, Back/Forward, focus, drawer, reduced-motion)                       | Ít                                                 | Nhiều                                              |
| Phù hợp "ít đổi route, ít tăng scope" | Trung bình                                                                                                           | **Cao**                                            | Thấp                                               |
| Ước lượng thêm so với B               | +3–4h                                                                                                                | 0                                                  | +5–7h                                              |

**Đã chọn (O-M4-03):** **B** — "Trang chủ" duy nhất cho `/`, giữ "Kiến thức"; nội dung giải thích sản phẩm vẫn nằm trong Landing (section "Giá trị cốt lõi/Vì sao cần tài khoản"). Nếu Owner chọn **A**, plan bổ sung `S6.4.2e` xử lý: click từ Landing và từ `/knowledge|/privacy|/terms` (footer legal là `<a>` nên dùng `Link to="/#gioi-thieu"` ở header), hash trực tiếp, refresh, Back/Forward, `scroll-margin-top` ≥ 64px (+ khoảng đệm), `tabIndex={-1}` và focus vào heading section, đóng drawer, tắt `scroll-behavior: smooth` khi reduced motion. Không route mới khi chưa có quyết định.

### 4.3 SEO metadata, prerender và hydration — phân tích phương án

**Xung đột đã xác minh (Impact Analysis):**

| Conflict                                | Chi tiết (`[Mã]`)                                                                                                                                                                                                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| og:image bị cấm cho KB                  | `usePageMeta.ts:85`; `seo.ts` `serializeHeadTags` (D-F6-D1); `KB-P04` (`validate.ts` ~420–440); test: `usePageMeta.test.tsx:75`, `seo.test.ts:276`, `entry-server.test.tsx:141`, `validate.test.ts:247`, `pages/knowledge/page.test.tsx:111`, `router.test.tsx:504`, `e2e/knowledge-base.spec.ts:327,418,671` |
| Sitemap bị khoá theo KB                 | `buildSitemapXml` chỉ `/knowledge` + bài; `KB-P05` báo lỗi "Forbidden root home URL"; baseline 16 URL                                                                                                                                                                                                         |
| Hydration chỉ cho KB                    | `shouldHydrate` trả `not-knowledge-route` với `/`                                                                                                                                                                                                                                                             |
| Prerender gắn `index.html` làm template | `prerender.mjs` ~86 đọc `dist/index.html`; không ghi đè `index.html` hiện tại                                                                                                                                                                                                                                 |
| E2E chạy dev server                     | `playwright.config.ts` ~22–25: không thấy HTML thô của build                                                                                                                                                                                                                                                  |
| `verify:hydration` dùng `vite preview`  | route `/` luôn phục vụ `index.html`, nên không kiểm được `landing.html` nếu không có bước giả lập Nginx                                                                                                                                                                                                       |

**Ba phương án (cùng tiêu chí):**

| Tiêu chí                      | **A. CSR + `usePageMeta`**                | **B. Metadata tĩnh build-time, nội dung CSR**                                                | **C. Prerender Landing**                                           |
| ----------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| HTML ban đầu khi chưa chạy JS | Shell rỗng, `<title>AstroViet</title>`    | Có `<head>` OG, thân rỗng                                                                    | Có đầy đủ nội dung + head                                          |
| Social crawler đọc OG         | **Không** (hầu hết crawler không chạy JS) | Có nếu ghi vào file phục vụ `/`                                                              | Có                                                                 |
| SEO                           | Yếu                                       | Trung bình                                                                                   | Tốt                                                                |
| Tương thích Vite build        | Cao                                       | Cao                                                                                          | Cần mở rộng entry-server/script                                    |
| Hydration mismatch            | Không                                     | Không                                                                                        | Có rủi ro (cần guard)                                              |
| Session bootstrap / theme     | Bình thường                               | Bình thường                                                                                  | Cần render trạng thái `resolving` xác định; theme do script inline |
| SPA fallback / direct nav     | Giữ nguyên                                | **Nguy hiểm nếu ghi vào `index.html`:** `/login`, `/app`, 404… nhận canonical/OG của Landing | An toàn nếu **không** ghi vào `index.html`                         |
| Rò metadata giữa route        | Thấp (cleanup hook)                       | **Cao**                                                                                      | Thấp (nếu file riêng)                                              |
| Ảnh hưởng KB                  | Không                                     | Không                                                                                        | Cần mở rộng validator có kiểm soát                                 |
| Sitemap/robots                | Không đổi                                 | Không đổi                                                                                    | Thêm `/`                                                           |
| Tác động CI                   | Không                                     | Nhỏ                                                                                          | Vừa (validator/build)                                              |
| Phức tạp / bảo trì            | Thấp                                      | Thấp–vừa                                                                                     | **Cao**                                                            |
| Phụ thuộc M5/M6               | Không                                     | Có (phục vụ `/`)                                                                             | Có (Nginx `location = /`)                                          |
| Chi phí test                  | Thấp                                      | Vừa                                                                                          | Cao                                                                |

**Đã chọn (O-M4-06):** **Phương án C biến thể "file riêng"** — prerender Landing thành **`dist/landing.html`**, **giữ nguyên `dist/index.html` làm shell SPA trung tính** (`<title>AstroViet</title>`, không canonical/OG). Máy chủ (M6) ánh xạ **chính xác** `location = /` → `landing.html`; giữ ánh xạ riêng cho KB và tài nguyên tĩnh, chỉ fallback SPA về `index.html`.

Lý do: (1) tránh leak metadata/nội dung Landing sang `/login`, `/register`, `/app`, `/privacy`, `/terms`, 404 (tình huống 1–2 của prompt); (2) **suy giảm an toàn**: nếu hạ tầng chưa có rule `= /`, `/` rơi về `index.html` → CSR bình thường, chỉ mất OG/SEO, không hỏng; (3) cùng cơ chế "file phẳng + Nginx" mà KB đã yêu cầu (`KG-F6-20`), nên không tạo loại phụ thuộc mới; (4) giữ nguyên guardrail KB.

**Giải quyết 8 tình huống của prompt:**

| #   | Tình huống                                                                                                       | Xử lý `[Đề xuất]`                                                                                                                                                                                                                                              |
| --- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `/` prerender, user vào trực tiếp `/login`, `/register`, `/app`, `/privacy`, `/terms`, route lạ qua SPA fallback | Fallback là `index.html` trung tính, không có nội dung Landing                                                                                                                                                                                                 |
| 2   | Tránh thoáng qua Landing/metadata Landing ở route khác                                                           | Landing chỉ nằm trong `landing.html`; `usePageMeta` cleanup khi rời `/`                                                                                                                                                                                        |
| 3   | `hydrateRoot` sai route/mismatch                                                                                 | `shouldHydrate`: thêm nhánh route `/` **chỉ** khi marker `route="/"`, đúng `version`, đúng một `h1`; mọi guard KB giữ nguyên; marker mismatch → `createRoot`                                                                                                   |
| 4   | Trạng thái authenticated/theme trên HTML dựng sẵn                                                                | Server render với `authStore` mặc định `resolving` (CTA anonymous, header không nút như hiện tại); client lần render đầu cũng `resolving` → khớp; đổi sang `authenticated` **sau** hydrate; theme do script inline đặt `data-theme` (không render trong React) |
| 5   | Mở rộng validator mà không làm yếu KB                                                                            | Thêm nhóm check riêng `LP-P01..` cho `landing.html`; **giữ** `KB-P01..P11` cho file KB; chỉ sửa `KB-P05` theo quy tắc "gốc `/` được phép **khi và chỉ khi** có `landing.html` hợp lệ"; viết test âm cho cả hai chiều                                           |
| 6   | Tách SPA fallback shell và Landing HTML                                                                          | **Có** (`index.html` vs `landing.html`). M4: sinh file + validator + guard; M6: rule Nginx + kiểm thử staging                                                                                                                                                  |
| 7   | Title/description/canonical/og:* đúng ở mọi đường vào                                                            | Một nguồn `buildLandingSeo(siteUrl)`; CSR (`usePageMeta`) và prerender dùng chung; hook "adopt" thẻ `data-prerendered` rồi cleanup khi rời `/` (đã có cơ chế cho KB); test từng đường vào                                                                      |
| 8   | Kiểm tra HTML thô bên cạnh DOM sau JS                                                                            | `LP-P*` kiểm trong build; spec đọc `dist/landing.html` bằng `fs` sau bước Build (CI chạy Build trước E2E); test đơn vị validator bằng chuỗi HTML                                                                                                               |

**Canonical của gốc:** `${siteUrl}/` (có `/` cuối) cho riêng gốc; KB giữ quy tắc "không `/` cuối". Cần ghi vào quyết định (O-M4-08) vì `KB-P03` hiện không có ca gốc.

### 4.4 Open Graph image và `KG-F6-07`

**Asset specification `[Đề xuất]`:**

| Mục           | Đề xuất                                                                                                                                                                                                                                |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kích thước    | 1200 × 630 px (tỷ lệ 1,91:1)                                                                                                                                                                                                           |
| Định dạng     | PNG, kiểm tra signature và IHDR, ngân sách ≤ 300 KB                                                                                                                                                                                    |
| Safe area     | Nội dung chính trong vùng trung tâm ~ 630 × 630 (nhiều ứng dụng cắt vuông, gồm Zalo/Messenger) và lề ≥ 80 px                                                                                                                           |
| Nội dung      | Tên "AstroViet" + một dòng định vị; minh hoạ tĩnh trừu tượng; **không** ảnh stock, không người thật, không claim chưa duyệt                                                                                                            |
| Nguồn/quyền   | Do Owner tự thiết kế (Figma/SVG→PNG) hoặc sinh từ SVG của dự án; font OFL đã dùng; **cấm** ảnh stock (bài học `KG-S6-09`); ghi nguồn và quyền vào `THIRD_PARTY_NOTICES.md` nếu có thành phần ngoài                                     |
| Đường dẫn     | `frontend/public/og/astroviet-landing-1200x630.png` (tạo mới khi implement) → `dist/og/…`                                                                                                                                              |
| URL tuyệt đối | `new URL("/og/…", siteUrl)` từ cùng nguồn `VITE_SITE_URL` (`normalizeSiteUrl`); **không** hardcode domain                                                                                                                              |
| Cặp thẻ       | `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`; `og:type=website`; **không** `twitter:*` (tuỳ chọn, O-M4-07b)                                                                                                         |
| Kiểm chứng    | Validator đọc file trong `dist/`: tồn tại, đuôi/MIME suy ra từ magic bytes, kích thước từ IHDR (PNG) bằng đúng 1200×630, dung lượng ≤ ngưỡng; kiểm URL trong HTML khớp đường dẫn file; **HTTP 200/MIME thật trên hạ tầng thuộc M6/M7** |

**Phân tách trách nhiệm:** M4 = asset + thẻ + validator (build-time). M5 = chốt domain. M6/M7 = kiểm `HEAD /og/…` trả 200 + `image/png`, và debugger của nền tảng chia sẻ.

**Phạm vi đóng `KG-F6-07` (O-M4-07, chọn P1):**

| Phương án            | Nội dung                                       | Tác động                                                                         | Khuyến nghị |
| -------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------- | ----------- |
| **P1 (khuyến nghị)** | og:image **chỉ cho Landing**; KB giữ `D-F6-D1` | Không đổi `KB-P04` cho file KB; thêm `LP-P*`; test KB giữ nguyên                 | **Chọn**    |
| P2                   | Ảnh mặc định dùng chung cho KB + Landing       | Phải đổi D-F6-D1/KB-P04, 7 vị trí test, e2e KB, `seo.ts`; thêm rủi ro regression | Hoãn        |
| P3                   | Không og:image                                 | Trái EC-S6-09                                                                    | Không       |

Với P1, trạng thái `KG-F6-07` đề xuất: **"PARTIALLY RESOLVED — Landing có og:image hợp lệ; KB vẫn không (D-F6-D1 còn hiệu lực); follow-up: ảnh mặc định KB"**. **Không** ghi RESOLVED toàn phần. Không xoá/giảm validator hay assertion KB; ca KB-P04 hiện có tiếp tục đòi 0 og:image **trên file KB**.

### 4.5 Sitemap và robots

Nếu prerender Landing: `sitemap.xml` có `<loc>${siteUrl}/</loc>` (17 URL; **không** trùng canonical, không route `/app`, không noindex như `/privacy`/`/terms`), `robots.txt` **không đổi** (giữ `Disallow: /app/`, KG-F6-22). Invariant cập nhật: KB-P05 từ "16 URL, cấm gốc" → "gốc xuất hiện đúng 1 lần **iff** `landing.html` tồn tại và qua `LP-P*`; phần còn lại giữ tham chiếu manifest". Ghi nhận trong Registry rằng `D-F6-S1` ("không có `/`") được **sửa có chủ đích** từ M4 (stub đã thành trang thật). Baseline trước/sau phải đo bằng build thật (hiện: 18 `.html`, 16 loc).

### 4.6 Asset và hiệu năng

- LCP dự kiến là **`h1` chữ** (không ảnh hero); minh hoạ là SVG nội tuyến ≤ ~5 KB, `aria-hidden`, có `width/height` hoặc `viewBox` + khung cố định để không gây CLS.
- Font: `Newsreader` dùng cho tiêu đề chưa được preload (chỉ `inter-regular`); cân nhắc preload `newsreader-semibold` chỉ trên `landing.html` nếu đo thấy FOUT/CLS (`O-M4-10`); giữ `font-display: swap`.
- Lazy-load: các section dưới màn hình có thể tách bằng `lazy` **nếu** đo thấy đáng kể; hero không lazy.
- Lưu ý baseline: shell hiện modulepreload chunk `schemas` (56 KB gz) ở mọi route — **ngoài phạm vi M4**, ghi nhận cho M7.

### 4.7 Motion

Không dùng `AuthOrbit`/`AuthStarfield` hay animation vô hạn. Phương án: (1) tĩnh (mặc định ban đầu); (2) hiệu ứng vào một lần ≤ 600 ms kèm micro-interactions/scroll reveal, tắt hoàn toàn dưới `prefers-reduced-motion: reduce`; (3) chỉ khi Owner yêu cầu và sau khi có số đo GPU/pin cho `KG-S6-21`.

**Điều chỉnh phạm vi `O-M4-12` (2026-12-26, Owner xác nhận khi đóng S6.4.2):** chuyển từ phương án (1) sang phương án (2) có kiểm soát:

| Nội dung           | Phạm vi đã chốt (`O-M4-12` cập nhật 2026-12-26)                                               |
| ------------------ | --------------------------------------------------------------------------------------------- |
| Motion policy      | One-shot entrance + micro-interactions (chỉ trong phạm vi Landing `[data-landing-page]`)      |
| Scroll reveal      | Cho phép (`IntersectionObserver` native qua `useScrollReveal`, lướt xuống & lướt lên, `12px`) |
| Animation vô hạn   | **Không** (0 rule `infinite` trong `[data-landing-page]`, khoá bằng `tokens.test.ts`)         |
| Dependency mới     | **Không**                                                                                     |
| Duration tối đa    | **600ms** (dùng token hiện hữu `--duration-base`/`--duration-slow`/`--duration-deliberate`)   |
| Reduced motion     | **Bắt buộc** (`prefers-reduced-motion: reduce` tắt toàn bộ cả JS lẫn CSS)                     |
| Performance budget | **Giữ nguyên** (`O-M4-10`: Landing ≤ 15 KB gz, CSS +≤ 3 KB gz, Entry JS +≤ 2 KB gz)           |
| `KG-S6-21`         | **Giữ nguyên trạng thái** (chỉ áp dụng cho animation vô hạn của Auth M3)                      |

### 4.8 Kiến trúc khuyến nghị tổng hợp

`HomePage` giữ route + layout; metadata qua `usePageMeta` mở rộng additive (`image`) và nguồn `buildLandingSeo`; prerender `landing.html` file riêng; hydration mở rộng cho `/`; validator `LP-P*`; sitemap có `/`; asset OG tĩnh; Nginx (M6) ánh xạ `= /`. Phương án thay thế khi Owner không muốn đổi pipeline: **A** (CSR) kèm ghi `KG` "OG chỉ có sau JS" và `EC-S6-09` mục og:image chỉ đạt `PASS WITH KNOWN GAPS`.

---

## 5. Implementation Tasks

Quy ước chung cho mọi task: làm việc trong `frontend/`; tên commit theo quy ước repo (`[feat]`, `[fix]`, `[test]`, `[docs]`, `[chore]` — đối chiếu `git log`); **không** chạm file trong danh sách "Files to preserve chung": `features/chart/ui/ChartWheel/*`, `widgets/auth-layout/*`, `widgets/app-layout/*`, `pages/legal/LegalDraft.tsx`, `shared/config/registrationPolicy.ts`, `.env.example` (cờ consent), `pages/app/settings/page.tsx`, `.github/dependabot.yml`, `package.json`/lockfile. Ước lượng là `[Đề xuất]`.

### S6.4.0 [FE][DOC] — Re-baseline tại HEAD (tiền đề, không thuộc 6 task cha)

1. **Objective:** biết trạng thái thật sau Tailwind 4 trước khi thêm Landing.
2. **Dependencies:** không. 4. **Preconditions:** Postgres/Docker + backend (E2E).
   5–7. **Files:** tạo `docs/implementation/archive/sprint-6/evidence/sprint6_m4_before/` (thư mục bằng chứng, khi bước thực thi); không sửa mã.
3. **Steps:** (a) `cd frontend && npm ci`; (b) chạy lệnh §7.6; ghi số `Test Files`/`Tests`; (c) chạy E2E Default và Preview; (d) chụp `/login`, `/register`, header `/app`, `/`, `/knowledge`, `/knowledge/what-is-astrology`, `/privacy`, `/terms` ở 1440/375/320, hai theme; (e) so với ảnh M3 và ghi sai khác sau khi nâng Tailwind 4; (f) đối chiếu logs CI #576/#598 tại `25f0523`.
   9–10. **Chi tiết/ràng buộc:** không sửa mã nếu phát hiện lệch; ghi Known Gap/bug riêng.
4. **Edge cases:** lệch Chromium local so với Playwright (`verify:hydration` `NOT VERIFIED` ở M3).
5. **Tests:** không tạo. 13. **Commands:** §7.6.
6. **Expected:** bảng baseline có SHA. 15. **AC:** [x] số test FE/E2E/BE kèm lệnh và SHA, tách CI và local · [x] 48 ảnh baseline · [x] sai khác quan sát sau nâng Tailwind 4, ghi riêng giới hạn suy luận nguyên nhân. 16. **Evidence:** log lệnh; ảnh; URL CI. 17. **Commit:** `[docs] record m4 baseline at 25f0523`. 18. **Effort:** 1.0–1.5h dự kiến. 19. **Điều kiện:** CI của HEAD và bộ ảnh baseline. 20. **Stop point:** trình Owner baseline trước S6.4.1.

### S6.4.1 [DOC] — Landing content & Owner approval

#### S6.4.1a Content inventory + copy draft

1. **Objective:** văn bản duyệt được. 2. **Dependencies:** S6.4.0 được Owner review. 4. **Preconditions:** §3.1.
2. **Files tạo:** `docs/frontend/design/sprint6-m4/Landing_Content.md` (copy, CTA matrix, wireframe low-fi mô tả bằng chữ/ASCII). 6. **Sửa:** không. 7. **Giữ:** mọi tài liệu M1–M3.
3. **Steps:** chốt section cuối; hoàn thiện copy theo §3.3; ánh xạ mỗi câu → nguồn kiểm chứng (hoặc "cần Owner"); liệt kê điều cấm tuyên bố; mô tả hierarchy desktop/mobile.
   9–10. **Constraints:** không social proof/độ chính xác; không dự đoán tuyệt đối; không form sinh trên Landing.
4. **Edge:** copy dài làm tràn 320px; Vietnamese diacritics trong `og:image` (kiểm font).
5. **Tests:** không. 13. **Commands:** kiểm tra riêng `Landing_Content.md` bằng Prettier từ frontend với đường dẫn tài liệu tường minh (`format:check` chỉ quét frontend). 14. **Expected:** tài liệu nội dung `DRAFT`.
6. **AC:** [ ] mỗi tuyên bố có nguồn hoặc nhãn "cần Owner"; [ ] danh sách cấm; [ ] CTA matrix đủ 3 trạng thái. 16. **Evidence:** file + diff. 17. **Commit:** `[docs] add m4 landing content draft`. 18. **Effort:** 1.0h. 19. **Blocking:** O-M4-01 chặn G1, không chặn viết draft. 20. **Stop:** nộp Owner.

#### S6.4.1b Copy approval + design review gate G1

1. **Objective:** Owner duyệt copy và wireframe. 2. **Dependencies:** 4.1a. 8. **Steps:** Owner đánh dấu từng khối `APPROVED`/sửa; đối chiếu O-M4-02..05 đã chọn và ghi thay đổi nếu có.
2. **AC:** [ ] biên bản duyệt trong `Landing_Content.md` (ngày, người duyệt, khối đã duyệt); [ ] O-M4-01 chuyển `RESOLVED`. 16. **Evidence:** biên bản (`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` cho đến khi Owner xác nhận). 17. **Commit:** `[docs] record m4 copy and design approval`. 18. **Effort:** 0.75–1.0h. 19. **Blocking:** Owner. 20. **Stop:** **không bắt đầu S6.4.2 trước cổng này.**

### S6.4.2 [FE] — Landing implementation & public navigation

#### S6.4.2a Landing sections (static)

1. **Objective:** trang landing đúng copy đã duyệt. 2. **Dependencies:** S6.4.1b. 4. **Preconditions:** S6.4.2c theo O-M4-05.
2. **Create:** `features/landing/{index.ts, model/content.ts, ui/*.tsx}` (+ test từng file ui). 6. **Modify:** `pages/home/page.tsx`. 7. **Preserve:** `MarketingLayout` markup landmark (không thêm `main`/`SkipLink`), KB feature, `SiteFooter`.
3. **Steps:** (1) `content.ts` là nguồn duy nhất chuỗi/CTA; (2) viết từng section bằng `Container/Stack/Card`; (3) đúng một `h1` ở hero, section dùng `h2`; (4) layout responsive theo §3.5; (5) minh hoạ SVG tĩnh tuỳ chọn (task 2d); (6) disclaimer trong `LandingDisclaimer`; (7) không import chart/KB content.
4. **Chi tiết:** chữ dùng `text-primary`/`text-secondary`; không dùng `text-muted`, `accent-primary` thô, `bg-white/50`; khối chứa chữ trên nền trang trí là `bg-surface`.
5. **Edge:** 320px, zoom 200%, chữ Việt dài, Dark theme, JS chậm (chỉ chữ + liên kết).
6. **Tests:** `HomePage`/section component tests, axe, một `h1`.
7. **Commands:** `npm run format:check`, `lint`, `typecheck`, `test`.
8. **AC:** [ ] không còn "Coming soon"; [ ] đúng 1 `h1`; [ ] không tràn ngang 320px; [ ] axe 0 vi phạm; [ ] contrast đo ≥4,5:1 cả hai theme; [ ] bundle Landing không chứa `ChartWheel`/KB content (kiểm bằng phân tích build); [ ] copy khớp bản đã duyệt. 16. **Evidence:** log, ảnh trước/sau, số đo contrast. 17. **Commit:** `[feat] add landing page sections`. 18. **Effort:** 3.5h. 19. **Điều kiện:** O-M4-01 và O-M4-05. 20. **G2:** chờ hoàn tất nhóm 2 theo §6 rồi trình Owner.

#### S6.4.2b Session-aware CTA và navigation

1. **Objective:** CTA/nav đúng cho `resolving/unauthenticated/authenticated`; menu "Giới thiệu" nhất quán. 2. **Dependencies:** 2a, O-M4-03/04.
2. **Modify:** `widgets/marketing-layout/index.tsx` (nav desktop + drawer), `MarketingLayout.test.tsx`; `features/landing/ui/LandingHero.tsx`, `FinalCta.tsx`.
3. **Steps:** đổi "Trang chủ" thành `NavLink to="/" end`, xoá "Giới thiệu" (phương án B, xem §4.2); hero/CTA đọc `useAuthStore((s) => s.status)`; **không** redirect; chỗ CTA header giữ chỗ khi `resolving` (theo §13); đóng drawer khi click.
4. **Edge:** user đã đăng nhập mở `/` (đổi CTA sau hydrate); refresh; Back/Forward; `GuestRoute` không bị chạm.
5. **Tests:** `MarketingLayout.test.tsx` (nav, active state, CTA theo trạng thái, drawer); `HomePage` CTA theo trạng thái; E2E (6d).
6. **AC:** [ ] không còn hai link cùng đích `/` với nhãn khác nhau; [ ] "Trang chủ" có `aria-current` khi ở `/`; [ ] CTA đúng ba trạng thái; [ ] không redirect loop. 17. **Commit:** `[feat] align marketing navigation and session-aware landing cta`. 18. **Effort:** 1.5–2.0h.

#### S6.4.2c Contrast scope cho marketing (token additive)

1. **Objective:** CTA/link/header marketing đạt contrast mà **không** đổi `Button` toàn hệ thống, không mở rộng `[data-auth-layout]`. 2. **Dependencies:** S6.4.1b (G1), O-M4-05.
2. **Modify:** `app/styles/tokens.css` (selector mới `[data-marketing-layout]` ghi đè `--color-accent-action` và token hover/pressed bằng **cùng giá trị** đã bảo chứng ở M3, tham chiếu `--color-auth-action*` qua alias mới), `tokens.test.ts`, `tailwind.config.ts` (variant `marketing` tương tự `auth`), `shared/ui/Button/index.tsx` (thêm biến thể `marketing:` song song `auth:`; **API props không đổi**), `Button.test.tsx`, `widgets/marketing-layout/index.tsx` (thuộc tính `data-marketing-layout`, nút header `md`/vùng chạm 44px theo O-M4-05).
3. **Steps:** thêm alias token → selector → variant → class mirror; kiểm tra `Button` primary/link render **bên ngoài** cả `[data-auth-layout]` và `[data-marketing-layout]` vẫn dùng token mặc định cũ (test chứng minh không đổi).
4. **Constraints:** không đổi `--color-accent-primary`, `--color-text-muted`; hover/pressed dùng màu đặc, không `opacity`.
5. **Edge:** header `size="sm"` 36px; drawer; Dark theme.
6. **Tests:** `tokens.test.ts` (giá trị và tương phản hai theme), `Button.test.tsx`, component test nav.
7. **AC:** [ ] chữ nút ≥4,5:1 nền đặc cả hai theme (đo); [ ] focus ring ≥3:1; [ ] đo vùng chạm ≥44×44px cho logo, nav, CTA và nút Menu/đóng ở các viewport tương ứng; [ ] Button ngoài hai scope không đổi (test); [ ] regression: `/knowledge`, `/knowledge/:slug`, `/privacy`, `/terms` và header (ảnh trước/sau). 17. **Commit:** `[feat] add marketing action tokens scoped to marketing layout`. 18. **Effort:** 1.5–2.0h. 19. **Quyết định:** O-M4-05 (a), áp dụng toàn bộ `MarketingLayout`. Xem kích thước trước thay đổi tại Matrix §8.

#### S6.4.2d Minh hoạ thiên văn tĩnh (tuỳ chọn)

**Create:** `features/landing/ui/AstroIllustration.tsx` (SVG inline). `aria-hidden`, không animation vô hạn, ẩn hoặc rút gọn dưới reduced motion/màn hình hẹp. **Tests:** render không có role nội dung; axe. **AC:** [ ] không ảnh hưởng LCP/CLS; [ ] không thêm dependency. **Commit:** `[feat] add decorative landing illustration`. **Effort:** 1.0h. **Bỏ được** nếu Owner chọn MVP.

### S6.4.3 [FE] — SEO, Open Graph & prerender

#### S6.4.3a SEO model và metadata CSR

1. **Objective:** metadata Landing đúng qua SPA; không đổi hành vi KB. 2. **Dependencies:** 2a.
2. **Create:** `features/landing/model/seo.ts` (+ test). 6. **Modify:** `shared/hooks/usePageMeta.ts` (thêm trường tuỳ chọn `image`/kích thước/alt trong `PageMetaOpenGraph`; **không** thêm cho KB), `usePageMeta.test.tsx`, `pages/home/page.tsx`. 7. **Preserve:** `features/knowledge-base/model/seo.ts` (hành vi KB), `KB-P04`.
3. **Steps:** `buildLandingSeo(siteUrl)` trả title/description/canonical(`${siteUrl}/`)/OG; `HomePage` gọi `usePageMeta`; đảm bảo cleanup khôi phục title `AstroViet` và gỡ thẻ khi sang route khác.
4. **Edge:** `VITE_SITE_URL` localhost; chuyển Landing ↔ KB ↔ legal ↔ login; refresh.
5. **Tests:** meta set/cleanup, không trùng thẻ, không leak sang `/knowledge`, KB vẫn không có `og:image`. **Cập nhật** `router.test.tsx` (~75, ~531): thay assertion stub bằng assertion nội dung Landing **và** giữ kiểm tra "rời KB → thẻ KB bị gỡ"; thay kiểm `document.title === "AstroViet"` bằng kiểm title Landing khi ở `/` và `AstroViet` khi sang `/login`.
6. **AC:** [ ] title/description/canonical/og:type/title/description/url/image đúng ở `/`; [ ] 0 thẻ trùng; [ ] không leak; [ ] 0 assertion KB bị xoá. 17. **Commit:** `[feat] add landing seo metadata`. 18. **Effort:** 1.0h.

#### S6.4.3b Asset og:image

1. **Objective:** asset hợp lệ và quyền sử dụng rõ. **Dependencies:** O-M4-07, thiết kế của Owner.
2. **Create (khi implement):** `frontend/public/og/astroviet-landing-1200x630.png`; ghi quyền vào `THIRD_PARTY_NOTICES.md` nếu cần. 8. **Steps:** Owner xuất ảnh theo §4.4; kiểm 1200×630, dung lượng, nội dung tiếng Việt hiển thị đúng; thêm vào `buildLandingSeo`.
3. **AC:** [ ] đúng kích thước/MIME/dung lượng; [ ] không ảnh stock; [ ] ghi nguồn/quyền. 16. **Evidence:** `file`/IHDR đo, ảnh, ghi chú quyền. 17. **Commit:** `[feat] add landing open graph image asset`. 18. **Effort:** 1.0h agent + 1.0h Owner (thiết kế).

#### S6.4.3c Prerender Landing, sitemap, validator, hydration

1. **Objective:** `dist/landing.html` có nội dung + head đầy đủ; `/` trong sitemap; hydration đúng; KB không suy yếu. 2. **Dependencies:** 3a, 3b, G2.
2. **Modify:** `src/prerender/entry-server.tsx` (route kind `landing`, `render("/")` render `HomePage` trong `MarketingLayout` với `authStore` mặc định), `scripts/prerender.mjs` (ghi `landing.html`; truyền `includeHome` cho sitemap; giữ nguyên xoá/ghi `sitemap.xml`/`robots.txt`), `features/knowledge-base/model/seo.ts` hoặc hàm sitemap dùng chung (`includeHome` tuỳ chọn), `src/prerender/validate.ts` (+ `LP-P01..` và chỉnh `KB-P05`), `src/prerender/marker.ts` (giữ), `src/app/hydrate.ts` (`shouldHydrate` nhánh `/`), `scripts/verify-hydration.mjs` (kịch bản landing: dùng server test ánh xạ chính xác `/` sang `landing.html`, giữ nguyên KB và `index.html` trung tính cho `/login`. Chạy đối chứng `/` thiếu rule và `VITE_ENABLE_HYDRATION=false` → CSR. Thay expectation cố định `/` CSR, tách kiểm tra pre-JS theo route, Landing có hero, CTA, 1 h1, 1 main và marker, bài KB giữ điều kiện `article p` > 20 ký tự), và test tương ứng (`entry-server.test.tsx`, `validate.test.ts`, `hydrate.test.tsx`). 7. **Preserve:** thứ tự và nội dung 17 file KB; `KB-P01..P11` cho KB; `index.html`.
3. **Steps:** (1) mở rộng entry-server (render Landing, không import ThemeProvider/QueryClient không cần); (2) head tĩnh từ `buildLandingSeo` với marker; (3) ghi `dist/landing.html`; (4) `LP-P01` title/description/canonical `${siteUrl}/`; `LP-P02` OG đủ (type/title/description/url/image/width/height/alt), 0 trùng; `LP-P03` đúng 1 `h1`, nội dung thật, không "Coming soon"; `LP-P04` file og:image tồn tại/MIME/kích thước (đọc từ `dist/og`); `LP-P05` marker `data-prerender-route="/"`; `LP-P06` không có thẻ canonical/OG của Landing trong `index.html` (trung tính) và không có `og:image` trong 17 file KB; (5) sitemap thêm `/` **chỉ** khi LP hợp lệ; (6) `shouldHydrate`: cho phép `/` khi marker/version/route/`h1Count` hợp lệ; mọi lý do skip KB giữ nguyên; (7) mở rộng verify-hydration.
4. **Constraints:** `PRERENDER_STRICT` vẫn dựa `VITE_SITE_URL` https thật; không hardcode domain; không ghi đè `index.html`.
5. **Edge:** `landing.html` bị phục vụ nhầm ở `/login` (guard bỏ qua route ngoài phạm vi → `createRoot`; chấp nhận thoáng nội dung cho đến khi JS chạy — chỉ xảy ra khi cấu hình sai, ghi ở runbook M6); user đã đăng nhập; theme dark; build thiếu asset OG (phải fail ở LP-P04); không có `landing.html` nhưng sitemap có `/` (fail).
6. **Tests:** `entry-server.test.tsx` (render landing, head có/không og:image đúng file), `validate.test.ts` (**ca âm cả hai chiều**: og:image trong file KB phải fail; Landing thiếu og:image phải fail; root trong sitemap thiếu `landing.html` fail; trùng `/` fail), `seo` sitemap test, `hydrate.test.tsx` (nhánh `/`, mismatch, version, h1Count, KB giữ), spec build-output (6b).
7. **Commands:** `npm run build` (prerender + validator), `npm test`, `npm run verify:hydration` (Owner; cần Chromium khớp Playwright).
8. **Expected:** `dist/` = 19 `.html` (18 hiện tại + `landing.html`); sitemap 17 loc; `LP-P01..P06` PASS; `KB-P01..P11` PASS.
9. **AC:** [ ] `dist/landing.html` có `<h1>` và OG đầy đủ ở HTML thô; [ ] `index.html` không đổi nội dung nghiệp vụ; [ ] sitemap 17 loc, root đúng 1 lần; [ ] 17 file KB không có `og:image`; [ ] không `verify-hydration` mismatch; [ ] không giảm assertion KB. 16. **Evidence:** log build, `dist` listing, trích HTML thô, sitemap/robots, báo cáo hydration (`sprint6_m4_seo/`). 17. **Commit:** `[feat] prerender landing page and extend seo validation` (tách 2–3 commit nhỏ: pipeline / validator / hydration). 18. **Effort:** 4.5h (+1h contingency riêng cho verify-hydration). 19. **Điều kiện:** O-M4-06/07/08 đã chốt. 20. **Stop:** Owner review diff validator trước khi tiếp tục.

#### S6.4.3d Bàn giao M5/M6 và Registry

**Create/Modify (docs):** `docs/frontend/design/sprint6-m4/Landing_Seo_Handoff.md` (mới): rule Nginx `location = /` → `landing.html` (không 301, không lộ `.html`), giữ KB prerender và static assets, `index.html` cho fallback SPA, `VITE_SITE_URL` https + `PRERENDER_STRICT=true`, kiểm `HEAD /og/…` 200 `image/png`, kiểm raw HTML bằng `curl`, hành vi khi thiếu rule. Cập nhật `Sprint_6_Known_Gaps_Registry.md` và dẫn chiếu Registry F6 chỉ đọc (`KG-F6-07` PARTIALLY RESOLVED cho P1) **chỉ khi implementation xong và Owner duyệt**; không sửa trong bước planning. **Commit:** `[docs] add landing seo and deployment handoff`. **Effort:** 0.5h.

### S6.4.4 [FE] — Preliminary performance

1. **Objective:** ghi nhận hiệu năng sơ bộ, không chặn render, không hồi quy bundle. 2. **Dependencies:** 2a, 3c.
2. **Modify (nếu cần):** `index.html`/head `landing.html` cho preload; không tạo dependency.
3. **Steps:** (1) so sánh build trước/sau: JS entry, chunk Landing, CSS, tổng `dist/assets` (cùng cách đo với Matrix §14, dùng cùng môi trường cho cả hai lần); (2) đo LCP candidate thực tế (dự kiến `h1`); (3) xác nhận mọi ảnh/SVG có kích thước; (4) kiểm render-blocking (CSS/font); (5) cân nhắc preload `newsreader-semibold` chỉ cho `landing.html`; (6) bật reduced motion và kiểm không animation; (7) Owner đo thủ công DevTools/Lighthouse (không cài dependency) ở 4G throttling và ghi `PRELIMINARY`.
   **Ngân sách sơ bộ theo O-M4-10:** chunk Landing ≤ 15 KB gzip; CSS tăng ≤ 3 KB gzip; JS entry không tăng quá 2 KB gzip; CLS < 0,1 (khớp ngưỡng `verify-hydration`); không thêm dependency; không animation vô hạn. Số chính thức do M7.
4. **AC:** [ ] bảng trước/sau có SHA; [ ] không import Chart Wheel/KB content (kiểm bằng phân tích chunk); [ ] CLS đo được < 0,1 trong `verify:hydration`; [ ] không số liệu Lighthouse nào được ghi nếu chưa đo. 16. **Evidence:** `sprint6_m4_performance/`. 17. **Commit:** `[docs] record landing preliminary performance findings`. 18. **Effort:** 1.5h + 0.5h Owner. Đối chiếu `KG-S6-21`.

### S6.4.5 [DOC] — Documentation synchronization (sau khi code + kiểm chứng)

| Tài liệu                                                   | Hành động                                                                                        | Ghi chú                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------- |
| `docs/frontend/Frontend_UI_Specification.md` §13 dòng 1005 | **Sửa** trạng thái + mô tả Landing đúng as-built; xoá mâu thuẫn "✅ Đã triển khai / Coming soon" | Bắt buộc                   |
| §11.1 Navbar                                               | Cập nhật theo phương án menu đã duyệt (`D-F6-N1` ghi chú as-built)                               |                            |
| §11.2 Footer                                               | Chỉ nếu đổi (mặc định không)                                                                     |                            |
| §3.3                                                       | Ghi token marketing mới nếu có                                                                   |                            |
| Route map/Component hierarchy                              | Thêm `features/landing`, `landing.html`                                                          |                            |
| `Design_System_Specification.md` §17.2/§17.4               | Ghi thay đổi additive nếu có token mới                                                           |                            |
| `README.md`, `frontend/README.md`, tài liệu SEO/prerender  | Cross-reference `landing.html`, sitemap 17                                                       | Kiểm tra mục nào hiện có   |
| `Sprint_6_Known_Gaps_Registry.md`                          | Cập nhật `KG-F6-07` follow-up, KG mới (nếu phát sinh)                                            | Theo phạm vi M4            |
| `Sprint_F6_*` (archive)                                    | **Chỉ cross-reference**, bảo toàn lịch sử `D-F6-S1/D-F6-D1`; ghi rằng M4 sửa có chủ đích         | Không sửa nội dung lịch sử |
| `Sprint_6_*_Evidence_Matrix` M1–M3, Parent Plan            | **Không sửa**                                                                                    | Theo phạm vi               |

**Commit:** `[docs] sync ui spec with landing implementation`. **Effort:** 1.0h. **AC:** [ ] không còn mâu thuẫn; [ ] mỗi mô tả as-built có bằng chứng code; [ ] không ghi as-built trước khi kiểm chứng.

### S6.4.6 [FE] — Testing & Regression

Chi tiết ở §7. Subtasks: **6d** E2E/spec cập nhật; **6a** component+unit; **6b** build-output spec; **6c** hồi quy M1–M3.

- **Cập nhật bắt buộc:** `router.test.tsx` (~75, ~531, ~504), `e2e/smoke.spec.ts:7`, `e2e/layout.spec.ts:40,64` (skip link, nav desktop trên `/`), `e2e/knowledge-base.spec.ts:843,860,876` (nav từ `/`), `MarketingLayout.test.tsx`.
- **Tạo mới:** `e2e/landing.spec.ts`, `e2e/landing-build-output.spec.ts` (đọc `dist/landing.html`, chỉ cho phép skip ở local chưa build và ghi rõ lý do, CI phải fail nếu thiếu artifact), test component cho `features/landing/*`.
- **AC:** [ ] không xoá assertion hợp lệ (chỉ thay có giải thích trong commit); [ ] số test không giảm so với baseline S6.4.0 (chênh lệch phải có lý do); [ ] CI xanh theo §8, cả hai lượt E2E. **Commit:** `[test] cover landing page, navigation and seo`. **Effort:** 3.5h.

---

## 6. Dependency Graph & Execution Order

```mermaid
graph TD
  P0[S6.4.0 Re-baseline 25f0523] -->|Owner review| A1[S6.4.1a Content draft]
  A1 --> A2[S6.4.1b Owner copy + design gate G1]
  A2 --> B1[S6.4.2c Marketing contrast tokens]
  B1 --> B2[S6.4.2a Landing sections]
  B1 --> T[S6.4.6 Tests]
  B2 --> B3[S6.4.2b CTA + navigation]
  B2 --> B4[S6.4.2d Illustration optional]
  B3 --> G2{G2 Owner visual review}
  B4 --> G2
  G2 --> C1[S6.4.3a SEO model + usePageMeta]
  C1 --> C2[S6.4.3b og:image asset]
  C2 --> C3[S6.4.3c Prerender + sitemap + validator + hydration]
  C3 --> D1[S6.4.4 Performance]
  C3 --> C4[S6.4.3d M5/M6 handoff]
  C4 --> E
  B3 --> T
  C3 --> T
  D1 --> E[S6.4.5 Docs as-built]
  T --> E
  E --> F[Evidence, CI, Owner sign-off]
```

- **Critical path:** P0 → 4.1a → 4.1b → 4.2c → 4.2a → 4.2b → G2 → 4.3a → 4.3b → 4.3c → 4.3d + 4.4 + 4.6 → 4.5 → evidence.
- **Độc lập/song song:** thiết kế og:image (Owner) song song với 2a; 4.3d song song với 4.4; 2c đi trước 2a theo O-M4-05.
- **Cần Owner duyệt:** baseline, 4.1b (copy + wireframe G1), ảnh G2 và các điểm dừng §6. Các mặc định đã chốt xem §13.
- **Điểm dừng review:** sau S6.4.0, S6.4.1b, 2b+G2, 3a, 3c, 4.6, closure.
- **Thứ tự commit nhỏ độc lập (đề xuất):** `docs baseline` → `docs content` → `docs approval` → `tokens` → `landing sections` → `navigation/CTA` → `seo model` → `og asset` → `prerender pipeline` → `validator` → `hydration` → `tests` → `docs as-built` → `evidence`. **Không tạo PR giữa milestone.**

---

## 7. Testing Strategy & Regression Matrix

### 7.1 Ma trận kiểm thử

| Requirement                                           | Task     | Test type                     | File                                                                      | Scenario                         | Expected                                                | Evidence                  | Owner                       |
| ----------------------------------------------------- | -------- | ----------------------------- | ------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------- | ------------------------- | --------------------------- |
| Không còn stub                                        | 4.2a/4.6 | Component + E2E               | `pages/home/page.test.tsx` (mới), `e2e/smoke.spec.ts` (sửa)               | Render `/`                       | Không có "Coming soon"; có h1 mới                       | log vitest/e2e            | Agent+CI                    |
| Đúng 1 h1 + 1 main                                    | 4.2a     | Component (layout thật) + axe | `HomePage` trong `MarketingLayout`                                        | đếm heading/main                 | 1 `h1`, 1 `main#main-content`, 1 SkipLink               | log                       | Agent                       |
| CTA anonymous/authenticated/resolving                 | 4.2b     | Component + E2E               | `HomePage.test`, `landing.spec.ts`                                        | 3 trạng thái `authStore`         | Link `/register`,`/login`,`/knowledge`; `/app` khi auth | log                       | Agent+CI                    |
| Nav desktop/mobile + Giới thiệu                       | 4.2b     | Component + E2E               | `MarketingLayout.test.tsx`, `layout.spec.ts`                              | click, drawer đóng               | theo O-M4-03; "Trang chủ" `aria-current`                | log, ảnh                  | Agent                       |
| KB link                                               | 4.2b     | E2E                           | `landing.spec.ts`                                                         | Landing → `/knowledge`           | KB hiển thị, nav active                                 | log                       | CI                          |
| Disclaimer                                            | 4.2a     | Component + E2E               | `LandingDisclaimer.test`                                                  | hiển thị trong viewport sau cuộn | văn bản khớp bản duyệt                                  | log, ảnh                  | Agent                       |
| Keyboard/focus                                        | 4.2a/b   | E2E + manual                  | `landing.spec.ts`; manual                                                 | Tab qua header→hero→CTA→footer   | thứ tự đúng, ring ≥2px                                  | Biên bản Owner            | Owner                       |
| Light/Dark + contrast                                 | 4.2c     | Unit token + manual đo        | `tokens.test.ts`; đo công cụ                                              | cả hai theme                     | ≥4,5:1 / ≥3:1                                           | bảng số đo                | Agent+Owner                 |
| Không tràn ngang 320/375, zoom 200%                   | 4.2a     | E2E + manual                  | `landing.spec.ts`                                                         | `scrollWidth <= innerWidth`      | đạt                                                     | ảnh, log                  | CI+Owner                    |
| Metadata set/cleanup                                  | 4.3a     | Unit/Integration              | `usePageMeta.test.tsx`, `router.test.tsx`                                 | `/`→`/knowledge`→`/login`→`/`    | đúng và không leak                                      | log                       | Agent                       |
| Canonical + og:image                                  | 4.3a/c   | Unit + build                  | `seo.test.ts`, `validate.test.ts`                                         | root canonical `${site}/`        | đúng                                                    | log                       | Agent                       |
| KB không có og:image                                  | 4.3c     | Unit + build + E2E            | `validate.test.ts` (KB-P04 ca âm), `knowledge-base.spec.ts` (giữ)         | 17 file KB                       | 0 `og:image`                                            | log build                 | Agent+CI                    |
| Sitemap 17 loc                                        | 4.3c     | Unit + build                  | `seo.test.ts`, `validate.test.ts`                                         | root đúng 1 lần                  | pass; trùng/thiếu fail                                  | log, sitemap              | Agent                       |
| Prerender validation LP-P                             | 4.3c     | Build                         | `validate.ts`                                                             | `npm run build`                  | `LP-P01..P06` PASS                                      | log                       | CI                          |
| Hydration `/`                                         | 4.3c     | Unit + script                 | `hydrate.test.tsx`, `verify-hydration.mjs`                                | marker hợp lệ/lệch               | hydrate/`createRoot` đúng                               | báo cáo                   | Owner (local), Agent (unit) |
| Raw HTML                                              | 4.3c     | Build-output spec             | `e2e/landing-build-output.spec.ts`                                        | đọc `dist/landing.html`          | title/OG/h1 ở HTML thô                                  | log                       | CI                          |
| og:image file                                         | 4.3b/c   | Build                         | `LP-P04`                                                                  | IHDR 1200×630, ≤ ngưỡng          | pass                                                    | log                       | CI                          |
| Không hồi quy KB/legal/auth/signed-in header          | 4.6c     | Existing suites + E2E         | toàn bộ                                                                   | chạy full                        | không giảm                                              | CI URL                    | CI                          |
| M2: consent preview tắt, banner/noindex, footer links | 4.6c     | Existing E2E                  | `registration-consent.spec.ts`, `legal.spec.ts`, `account-delete.spec.ts` | lượt Default + Preview           | xanh                                                    | CI                        | CI                          |
| Perf preliminary                                      | 4.4      | Perf inspection               | build so sánh + DevTools                                                  | trước/sau                        | trong budget hoặc giải thích                            | `sprint6_m4_performance/` | Agent+Owner                 |
| Reduced motion                                        | 4.2a/d   | Component + manual            | CSS test/emulation                                                        | bật reduced motion               | không animation                                         | biên bản                  | Owner                       |
| Contrast Button ngoài scope                           | 4.2c     | Unit                          | `Button.test.tsx`                                                         | render ngoài `data-*-layout`     | token mặc định cũ                                       | log                       | Agent                       |

### 7.2 Loại kiểm chứng

Unit/Component (Vitest + Testing Library), axe (`vitest-axe` đã dùng ở các primitive), E2E (Playwright qua dev server), **Build/prerender validation (script build, không phải E2E)**, spec đọc `dist/` bằng `fs`, kiểm tra thủ công thị giác/bàn phím, kiểm tra hiệu năng.

### 7.3 Test hiện tại phụ thuộc stub/SEO cũ (đã xác minh bằng grep)

`router.test.tsx` (stub ~75, ~531; title restore + `description` null ~531+), `e2e/smoke.spec.ts:7`, `e2e/layout.spec.ts:40,64`, `e2e/knowledge-base.spec.ts:843,860,876,327,418,671`, `usePageMeta.test.tsx:27,75`, `seo.test.ts:251,276`, `entry-server.test.tsx:141`, `validate.test.ts:247`, `pages/knowledge/page.test.tsx:111`. Quy tắc: **sửa có chủ đích** những ca phụ thuộc stub; **giữ** mọi ca KB.

### 7.4 Phạm vi hồi quy M1–M3

M1: không đổi dependency/security config; `npm audit` chỉ ghi nhận. M2: Default + Preview E2E, legal, xoá tài khoản. M3: `/login`, `/register`, header `/app` (ảnh 375/1440, hai theme), token `tokens.test.ts`. Hồi quy `MarketingLayout`: `/`, `/knowledge`, `/knowledge/<slug>`, `/privacy`, `/terms`.

### 7.5 Baseline tham chiếu M3 (`[Tài liệu]`; **không phải kết quả M4**)

FE Vitest `183` file/`1578` test; E2E Default `79 passed / 1 skipped`; E2E Preview `1 passed`; BE `114` file/`809` test. Đã đối chiếu với log tại `25f0523` trong Matrix M4 §1, §2 và §17.

### 7.6 Lệnh (đã đối chiếu `frontend/package.json`)

| Lệnh                                                         | Thư mục     | Preconditions                                                                                       | Khi nào                   | Ai chạy              |
| ------------------------------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------- | ------------------------- | -------------------- |
| `npm ci`                                                     | `frontend/` | Node 22 ≥22.22.2 theo yêu cầu của jsdom 31, CI 22.23.5                                              | đầu mỗi phiên             | Agent                |
| `npm run format:check`, `npm run lint`, `npm run typecheck`  | `frontend/` | —                                                                                                   | sau mỗi task              | Agent                |
| `npm test` (`vitest run --passWithNoTests`)                  | `frontend/` | —                                                                                                   | sau mỗi task              | Agent                |
| `npm run test:coverage`                                      | `frontend/` | —                                                                                                   | baseline + đóng milestone | Agent; số liệu từ CI |
| `npm run build` (= `tsc` + `vite build` + `build:prerender`) | `frontend/` | `VITE_API_BASE_URL`, `VITE_SITE_URL` (copy `.env.example`); `PRERENDER_STRICT` mặc định `false`     | sau 3c và khi đóng        | Agent                |
| `npm run verify:hydration`                                   | `frontend/` | Chromium khớp Playwright (lệch ở M3)                                                                | sau 3c, đóng              | **Owner**            |
| `npm run test:e2e` (Default Contract)                        | `frontend/` | backend thật + Postgres + seed content (xem CI), `.env`                                             | cuối mỗi nhóm FE, đóng    | **Owner/CI**         |
| `npx playwright test e2e/registration-consent.spec.ts`       | `frontend/` | backend khởi động với `REGISTRATION_CONSENT_PREVIEW=true`, `VITE_REGISTRATION_CONSENT_PREVIEW=true` | đóng milestone            | **Owner/CI**         |

Bằng chứng cần lưu cho mỗi lệnh: SHA, môi trường, dòng tổng kết (`Test Files … passed`, `Tests … passed`, số `passed/skipped` E2E).

---

## 8. Evidence Matrix Specification

**Matrix khởi tạo từ S6.4.0:** `docs/implementation/archive/sprint-6/Sprint_6_M4_Exit_Criteria_Evidence_Matrix.md`.

**Thư mục bằng chứng tạo theo tiến độ:** `docs/implementation/archive/sprint-6/evidence/` với `sprint6_m4_before/` (8 route × 3 viewport × 2 theme theo 4.0), `sprint6_m4_after/`, `sprint6_m4_seo/`, `sprint6_m4_performance/`. Có thể tái dùng ảnh M3 chỉ khi **cùng** SHA/Tailwind, theme, viewport, dữ liệu — hiện **không** (Tailwind 4), nên chụp lại baseline.

**Cấu trúc Matrix:** header (baseline `25f0523`, SHA bằng chứng, môi trường, trạng thái) · §1 Baseline & CI · §2 Lệnh thực chạy · §3 Bằng chứng từng task (S6.4.0–S6.4.6) · §4 Owner copy approval · §5 Owner design approval (G1/G2) · §6 Ảnh trước/sau · §7 Contrast · §8 Responsive · §9 Keyboard/a11y · §10 Raw HTML metadata · §11 og:image · §12 Sitemap/robots · §13 Prerender/hydration · §14 Hiệu năng sơ bộ · §15 Hồi quy M1/M2/M3 · §16 Known Gaps · §17 CI URL ↔ SHA · §18 EC-S6-09 · §19 Sign-off.

**Bằng chứng bắt buộc theo task (để không thiếu log cuối kỳ):**

| Task   | Bắt buộc                                                                                                                         |
| ------ | -------------------------------------------------------------------------------------------------------------------------------- |
| S6.4.0 | số test/E2E/BE kèm SHA; ảnh baseline; CI HEAD                                                                                    |
| S6.4.1 | `Landing_Content.md` + biên bản duyệt copy/design (Owner)                                                                        |
| S6.4.2 | ảnh trước/sau (Light/Dark, 1440/375/320), số đo contrast, `scrollWidth`, biên bản bàn phím, phân tích bundle (không có chart/KB) |
| S6.4.3 | trích HTML thô `landing.html`, sitemap/robots, log `LP-P*`/`KB-P*`, báo cáo hydration, đo file og:image                          |
| S6.4.4 | bảng bundle trước/sau; ghi chú đo thủ công (đánh dấu `PRELIMINARY`)                                                              |
| S6.4.5 | diff tài liệu + grep không còn "Coming soon" trong docs hiện hành                                                                |
| S6.4.6 | log đủ lệnh §7.6; CI URL theo §8                                                                                                 |

Không tạo log mẫu có số liệu. Mọi ô chưa chạy ghi `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

**Quy tắc SHA cho Matrix §17.** Ghi riêng SHA baseline, SHA code cuối, SHA của từng run CI và SHA commit evidence nếu có. Với commit chỉ chứa tài liệu/ảnh, ghi diff và chứng minh cùng mã nguồn, lockfile, cấu hình build, workflow và test với SHA được kiểm tra. Không gán CI xanh cho commit bị bỏ qua. Frontend CI lọc `paths`, Backend CI chỉ chạy khi push vào `dev`/`main` hoặc PR đích đó. Nếu thiếu run cho phần đã đổi, ghi `NOT VERIFIED`, đính kèm log local và trình Owner xử lý trước sign-off. Không tự sửa workflow hay tạo PR. Commit evidence không tự chứa SHA của chính nó, đối chiếu sau khi tạo.

---

## 9. Acceptance Criteria & Definition of Done (EC-S6-09)

- [ ] `/` render landing thật, không còn "Coming soon" (code, test, docs).
- [ ] Copy được Owner duyệt (biên bản).
- [ ] CTA đúng cho `resolving`, `unauthenticated`, `authenticated`; không redirect loop.
- [ ] Menu "Giới thiệu" nhất quán theo quyết định (không còn hai link cùng đích khác nhãn).
- [ ] Knowledge Base hoạt động (E2E giữ xanh; nav active).
- [ ] `landing.html` có `og:image` hợp lệ, URL tuyệt đối từ `VITE_SITE_URL`, 1200×630, MIME/dung lượng đạt.
- [ ] SEO không hồi quy: `KB-P01..P11` PASS; 17 file KB không có `og:image`; sitemap đúng (17 URL, `/` đúng 1 lần).
- [ ] UI Spec §13 (và §11.1) đúng hiện trạng.
- [ ] Responsive 320/375/1440, zoom 200%, Light/Dark, contrast, keyboard, reduced motion có bằng chứng.
- [ ] Hiệu năng sơ bộ được ghi (`PRELIMINARY`), không có số chưa đo.
- [ ] Số test không giảm so với baseline S6.4.0 (hoặc có giải thích).
- [ ] CI (Frontend + Backend) xanh theo quy tắc SHA tại §8, gồm Default và Preview E2E.
- [ ] Evidence Matrix M4 đầy đủ; Known Gaps cập nhật đúng phạm vi (`KG-F6-07` PARTIALLY RESOLVED nếu P1).
- [ ] Không đổi: consent preview mặc định tắt, banner/`noindex` legal, Chart Wheel, token accent-primary/text-muted, Button toàn hệ thống, package.json/lockfile, Dependabot.
- [ ] Owner sign-off.

**Phân biệt:** baseline kế thừa (M3) ≠ target M4; không ghi `PASS` cho kết quả tương lai.

---

## 10. Risks & Mitigations

| ID   | Description                                              | Prob.          | Impact     | Detection                                | Mitigation                                          | Fallback                                  | Task    |
| ---- | -------------------------------------------------------- | -------------- | ---------- | ---------------------------------------- | --------------------------------------------------- | ----------------------------------------- | ------- |
| R-01 | Metadata chỉ có sau JS (CSR) nên crawler không thấy OG   | Cao nếu chọn A | Cao        | Raw HTML spec/`LP-P*`                    | Chọn C `landing.html`                               | A + KG ghi rõ                             | 4.3     |
| R-02 | Metadata/nội dung Landing rò sang route khác             | Trung bình     | Cao        | Test `/`→`/login`; kiểm `index.html`     | Không ghi vào `index.html`; cleanup hook            | Hạ về A                                   | 4.3     |
| R-03 | Hydration mismatch/flash                                 | Trung bình     | Cao        | `verify:hydration`, `onRecoverableError` | Render `resolving` xác định; guard route/version/h1 | `createRoot` (đã có)                      | 4.3c    |
| R-04 | SPA fallback bị ảnh hưởng                                | Thấp           | Cao        | E2E direct-nav `/login`,`/app`,404       | `index.html` trung tính                             | —                                         | 4.3     |
| R-05 | Regression KB (validator/test bị nới)                    | Trung bình     | Cao        | `KB-P*`, test KB                         | Ca âm hai chiều; cấm xoá assertion                  | Revert validator                          | 4.3c    |
| R-06 | Domain production chưa chốt (M5)                         | Chắc chắn      | Trung bình | `PRERENDER_STRICT`                       | Dùng `VITE_SITE_URL`; không hardcode; bàn giao      | og:image tuyệt đối localhost ở non-strict | 4.3     |
| R-07 | Asset og:image vướng bản quyền                           | Thấp           | Cao        | Ghi nguồn/quyền                          | Tự thiết kế; không stock                            | Dùng chữ + SVG                            | 4.3b    |
| R-08 | CTA sai với user đã đăng nhập / nháy CTA                 | Trung bình     | Trung bình | Test 3 trạng thái                        | Anonymous mặc định + swap; giữ kích thước           | Skeleton giữ chỗ                          | 4.2b    |
| R-09 | Mất contrast ngoài scope Auth (`Button` mặc định 3,02:1) | Cao            | Trung bình | Đo contrast, axe                         | Token scope `[data-marketing-layout]`               | Ghi KG cho header                         | 4.2c    |
| R-10 | Tràn ngang mobile                                        | Trung bình     | Trung bình | `scrollWidth` 320                        | Mobile-first, kiểm thử                              | Rút bố cục                                | 4.2a    |
| R-11 | Chi phí GPU/pin do animation                             | Thấp           | Trung bình | Review/Perf                              | Tĩnh + reduced-motion                               | Bỏ minh hoạ                               | 4.2d    |
| R-12 | Scope creep sang redesign marketing/nội bộ               | Trung bình     | Cao        | Review PR                                | Cổng G1/G2; O-M4-13                                 | M4b tách riêng                            | toàn bộ |
| R-13 | Baseline test đổi vì expectation cũ                      | Chắc chắn      | Thấp       | So số test                               | Giải thích từng thay đổi                            | —                                         | 4.6     |
| R-14 | **Tailwind 4 đổi giao diện sau sign-off M3**             | Trung bình     | Cao        | S6.4.0 ảnh so sánh                       | Re-baseline; sửa bug riêng                          | Ghi KG                                    | 4.0     |
| R-15 | `verify:hydration` không chạy được (Chromium lệch)       | Cao            | Trung bình | M3 ghi `NOT VERIFIED`                    | Owner chạy; đồng bộ Playwright browsers             | Tăng test unit hydrate                    | 4.3c    |
| R-16 | Nginx chưa có rule `= /` khi deploy                      | Trung bình     | Trung bình | Kiểm staging (M6)                        | Bàn giao rõ; suy giảm an toàn                       | CSR                                       | 4.3d    |

---

## 11. Effort Estimate & Suggested Commit Plan

**Đã chọn Recommended 30–35h theo O-M4-14. Các số dưới đây là ước tính, không phải giờ đã sử dụng.** Đơn vị giờ.

| Nhóm                                              | MVS              | Recommended      | Optional                                |
| ------------------------------------------------- | ---------------- | ---------------- | --------------------------------------- |
| Re-baseline S6.4.0 (manual)                       | 1.0              | 1.5              |                                         |
| Design/content review S6.4.1 (a+b)                | 1.5              | 2.0              | +2.0–3.0 (Figma/Stitch frame, O-M4-02)  |
| Implementation 4.2a/b/c                           | 6.0              | 7.0              | +3–4 (anchor "Giới thiệu", phương án A) |
| Illustration 4.2d                                 | 0                | 1.0              |                                         |
| SEO + og asset 4.3a/b                             | 2.0              | 3.0              | +2 (ảnh mặc định KB, P2)                |
| Prerender/validator/hydration 4.3c + handoff 4.3d | 5.0              | 5.0              |                                         |
| Performance 4.4                                   | 1.0              | 2.0              |                                         |
| Testing 4.6                                       | 3.0              | 3.5              |                                         |
| Documentation 4.5                                 | 1.0              | 1.0              |                                         |
| Manual evidence (ảnh, a11y, bàn phím)             | 1.0              | 1.5              |                                         |
| Closure (matrix, evidence commit)                 | 1.0              | 1.5              |                                         |
| **Subtotal**                                      | **≈ 22.5**       | **≈ 28.0**       | **+7–12**                               |
| Contingency 15%                                   | +3.4             | +4.2             |                                         |
| **Tổng**                                          | **≈ 26 (24–28)** | **≈ 32 (30–35)** |                                         |

- **MVS:** Landing + nav B + token marketing + prerender `landing.html` + og:image Landing + test và docs (không minh hoạ, không anchor, perf tối giản).
- **Recommended:** MVS + minh hoạ tĩnh + perf đầy đủ.
- **Mốc Owner phải quyết định:** nếu implementation vượt **35h**, hoặc riêng nhóm prerender vượt **+3h**, hoặc phải đổi phương án SEO (C → A), hoặc Owner muốn mở rộng sang redesign trang khác (O-M4-13).

**Commit plan (theo `git log`: `[feat]`, `[fix]`, `[docs]`, `[test]`, `[chore]`):**

1. `[docs] record m4 baseline at <sha>` · 2. `[docs] add m4 landing content draft` · 3. `[docs] record m4 copy and design approval` · 4. `[feat] add marketing action tokens scoped to marketing layout` · 5. `[feat] add landing page sections` · 6. `[feat] align marketing navigation and session-aware landing cta` · 7. `[feat] add decorative landing illustration` (tuỳ chọn) · 8. `[feat] add landing seo metadata` · 9. `[feat] add landing open graph image asset` · 10. `[feat] prerender landing page` · 11. `[feat] extend prerender validation for landing` · 12. `[feat] extend hydration guard to landing route` · 13. `[test] cover landing page, navigation and seo` · 14. `[docs] record landing preliminary performance findings` · 15. `[docs] add landing seo and deployment handoff` · 16. `[docs] sync ui spec with landing implementation` · 17. `[docs] add m4 evidence matrix and update known gaps` — sau CI xanh và Owner sign-off mới có commit riêng `[docs] remove m4 temporary plan`.

---

## 12. Traceability Matrix

| Parent requirement (Plan §6 M4 / EC)                                                                | Task            | File/component                                                                                                                     | Acceptance criteria                                           | Automated test                                                            | Manual evidence            | Exit criterion | Status         |
| --------------------------------------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------- | -------------- | -------------- |
| S6.4.1 Nội dung landing, CTA, KB link, câu "chỉ mang tính tham khảo"; Owner duyệt copy              | S6.4.1a/b       | `docs/frontend/design/sprint6-m4/Landing_Content.md`                                                                               | Copy có nguồn; biên bản duyệt                                 | —                                                                         | Biên bản Owner             | EC-S6-09       | `NOT VERIFIED` |
| S6.4.2 Triển khai theo design M3; "Giới thiệu" không trỏ `/`                                        | S6.4.2a/b/c/(d) | `pages/home/page.tsx`, `features/landing/*`, `MarketingLayout`, `tokens.css`, `Button` (variant additive)                          | Không stub; 1 `h1`; nav nhất quán; contrast                   | `HomePage.test`, `MarketingLayout.test`, `tokens.test`, `landing.spec.ts` | Ảnh, đo contrast, bàn phím | EC-S6-09       | `NOT VERIFIED` |
| S6.4.3 SEO: title/description/OG; og:image; `/` vào sitemap/prerender                               | S6.4.3a/b/c/d   | `usePageMeta.ts`, `features/landing/model/seo.ts`, `entry-server.tsx`, `prerender.mjs`, `validate.ts`, `hydrate.ts`, `public/og/*` | `LP-P01..06`; `KB-P01..11` giữ; sitemap 17                    | `validate.test`, `entry-server.test`, `hydrate.test`, build-output spec   | HTML thô, og:image         | EC-S6-09       | `NOT VERIFIED` |
| S6.4.4 Hiệu năng sơ bộ: ảnh tối ưu, không chặn render (đo chính thức M7)                            | S6.4.4          | build artifacts, fonts, SVG                                                                                                        | Bảng trước/sau trong ngân sách sơ bộ hoặc giải thích sai lệch | `verify:hydration` (CLS)                                                  | Đo thủ công `PRELIMINARY`  | EC-S6-09       | `NOT VERIFIED` |
| S6.4.5 Sửa UI Spec §13, xoá mâu thuẫn                                                               | S6.4.5          | `Frontend_UI_Specification.md` §13 (1005), §11.1, …                                                                                | Không còn "Coming soon"/"Đã triển khai" sai                   | grep (lệnh trong matrix)                                                  | Diff tài liệu              | EC-S6-09       | `NOT VERIFIED` |
| S6.4.6 Test component + E2E (CTA → đăng ký), không còn "Coming soon"                                | S6.4.6          | `router.test.tsx`, `smoke.spec.ts`, `landing.spec.ts`, …                                                                           | Mục §9                                                        | Toàn bộ §7                                                                | CI URL                     | EC-S6-09       | `NOT VERIFIED` |
| Tiêu chí hoàn thành: `/` không stub; link menu nhất quán; og:image hợp lệ; UI Spec đồng bộ; CI xanh | tất cả          | —                                                                                                                                  | §9                                                            | CI theo §8                                                                | Owner sign-off             | EC-S6-09       | `NOT VERIFIED` |
| EC-S6-09 (§7): "Landing thật; og:image; UI Spec §13 đúng sự thật" — CI + Owner                      | closure         | Matrix M4                                                                                                                          | §9                                                            | CI                                                                        | Owner                      | EC-S6-09       | `NOT VERIFIED` |

---

## 13. Open Questions & Blocking Decisions

ID dùng tiền tố `O-M4-xx` (không trùng ID Sprint). Ngày 2026-12-24 Owner chốt mặc định và chấp thuận baseline S6.4.0 (`O-M4-15`); ngày 2026-12-25 Owner duyệt cổng G1 cho toàn bộ `K-01..K-08` và `WF-G1` trong `docs/frontend/design/sprint6-m4/Landing_Content.md` v1.2 (`O-M4-01`: cấu trúc 6 khối `Hero → Xem trước Light/Dark tĩnh → 3 thẻ giá trị → Kiến thức → 4 bước + Dải tin cậy → CTA cuối + Disclaimer`). **16/16 quyết định `RESOLVED`**. Trạng thái này chỉ ghi nhận lựa chọn; mỗi task vẫn phải có evidence.

| ID       | Question                                                                  | Context/Evidence                                 | Options                                                                                       | Recommendation                                                                   | Trade-offs                                                                                     | Proposed default                                                                                                                                       | Blocking?                             | Task     | Deadline     | Status                                  |
| -------- | ------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- | -------- | ------------ | --------------------------------------- |
| O-M4-01  | Landing content & CTA copy                                                | §3.1–3.3; `Landing_Content.md` v1.2              | Duyệt bản nháp / sửa / viết lại                                                               | Duyệt theo khối                                                                  | Chậm nếu sửa nhiều                                                                             | Bản nháp §3.3 (đã nâng lên v1.2: 6 khối + `ChartPreview` Light/Dark tĩnh)                                                                              | **Blocking**                          | 4.1b→4.2 | Trước 4.2    | RESOLVED (2026-12-25 · G1 APPROVED)     |
| O-M4-02  | Vòng Figma/Stitch riêng cho Landing?                                      | `KG-S6-18`; M3 18,5h, Landing dùng primitive sẵn | (a) Không, thiết kế trực tiếp bằng token + duyệt ảnh; (b) 1 frame hero + 1 mobile; (c) đầy đủ | **(a)**                                                                          | (b) +2–3h; (c) lặp lại M3                                                                      | (a)                                                                                                                                                    | Non-blocking                          | 4.1b     | Trước 4.2c   | RESOLVED                                |
| O-M4-03  | Xử lý menu "Giới thiệu"                                                   | G-02; §4.2                                       | A anchor / **B bỏ-gộp** / C `/about`                                                          | **B**                                                                            | A thêm ~3–4h và rủi ro hash/focus; C thêm route                                                | B                                                                                                                                                      | **Blocking**                          | 4.2b     | Trước 4.2b   | RESOLVED                                |
| O-M4-04  | CTA cho user đã đăng nhập & trạng thái `resolving`                        | G-08; §3.4                                       | Anonymous mặc định rồi đổi / skeleton / ẩn CTA                                                | Hero và CTA cuối dùng anonymous rồi đổi theo phiên. Header giữ chỗ khi resolving | Nháy ngắn với user đăng nhập                                                                   | Theo §3.4                                                                                                                                              | Non-blocking                          | 4.2b     | Trước 4.2b   | RESOLVED                                |
| O-M4-05  | Phạm vi sửa contrast cho `MarketingLayout` (header `Button` `sm`, 3,02:1) | G-06/G-07; DS §17.4                              | (a) Token scope cho cả `MarketingLayout`; (b) chỉ Landing; (c) không sửa, ghi KG              | **(a)**                                                                          | (a) đổi giao diện `/knowledge`, `/privacy`, `/terms` (kèm hồi quy); (b) header lệch giữa trang | (a)                                                                                                                                                    | **Blocking** cho 4.2c                 | 4.2c     | Trước 4.2c   | RESOLVED                                |
| O-M4-06  | CSR, metadata tĩnh hay prerender Landing                                  | §4.3                                             | A / B / **C (`landing.html`)**                                                                | **C**                                                                            | Phức tạp, cần Nginx rule                                                                       | C                                                                                                                                                      | **Blocking**                          | 4.3      | Trước G2     | RESOLVED                                |
| O-M4-07  | Phạm vi og:image & điều kiện đóng `KG-F6-07`                              | §4.4                                             | P1 Landing-only / P2 KB+Landing / P3 không                                                    | **P1** → `PARTIALLY RESOLVED`                                                    | P2 đụng guardrail KB                                                                           | P1                                                                                                                                                     | **Blocking**                          | 4.3b/c   | Trước 4.3a   | RESOLVED                                |
| O-M4-07b | Thêm `twitter:card` cho Landing                                           | D-F6-D1 cấm cho KB                               | Có / Không                                                                                    | Không (MVP)                                                                      | Preview X/Twitter kém                                                                          | Không                                                                                                                                                  | Non-blocking                          | 4.3a     | —            | RESOLVED                                |
| O-M4-08  | Sitemap có `/` và canonical gốc `${site}/`                                | `D-F6-S1`; `KB-P05`                              | Thêm / không                                                                                  | Thêm, sửa quy tắc từ `D-F6-S1` trong tài liệu M4, giữ lịch sử F6                 | Đổi invariant KB-P05                                                                           | Thêm                                                                                                                                                   | Bắt buộc theo phương án C đã chọn     | 4.3c     | Trước 4.3c   | RESOLVED                                |
| O-M4-09  | Domain chưa chốt                                                          | `KG-F6-19`; M5                                   | Dùng `VITE_SITE_URL`, không hardcode                                                          | Như vậy                                                                          | og:image tuyệt đối localhost ở build non-strict                                                | Như vậy                                                                                                                                                | Non-blocking                          | 4.3      | —            | RESOLVED                                |
| O-M4-10  | Scope performance budget (cho M4)                                         | §4.6; baseline §1.3                              | Budget sơ bộ §5 S6.4.4 / chỉ ghi nhận                                                         | Ngân sách sơ bộ                                                                  | Đo chính thức ở M7                                                                             | Ngưỡng tại S6.4.4                                                                                                                                      | Non-blocking                          | 4.4      | —            | RESOLVED                                |
| O-M4-11  | Thêm `ThemeToggle` vào marketing header?                                  | G-10                                             | Không / có                                                                                    | **Không** (ngoài phạm vi)                                                        | Theo backlog UI Spec §11.1                                                                     | Không                                                                                                                                                  | Non-blocking                          | 4.5      | —            | RESOLVED                                |
| O-M4-12  | Mức tái sử dụng animation M3                                              | `KG-S6-21`                                       | Không / một lần / vô hạn                                                                      | Tĩnh (+ một lần có reduced-motion nếu muốn)                                      | Ít "sinh động"                                                                                 | One-shot entrance + micro-interactions + scroll reveal (`≤ 600ms`, `0` infinite, `0` dep mới, reduced-motion bắt buộc; giữ nguyên budget & `KG-S6-21`) | Non-blocking                          | 4.2d     | —            | RESOLVED (2026-12-26 · revised từ Tĩnh) |
| O-M4-13  | Redesign các page còn lại cùng lúc?                                       | §2.5; `KG-S6-14/15`                              | Không / **M4b riêng sau M4** / gộp vào M4                                                     | **M4b riêng**                                                                    | Gộp thêm ~15–25h và rủi ro                                                                     | Không gộp                                                                                                                                              | Non-blocking                          | —        | Sau sign-off | RESOLVED                                |
| O-M4-14  | Ngân sách thời gian M4                                                    | §11                                              | MVS 24–28h / Recommended 30–35h / Optional                                                    | Recommended                                                                      | —                                                                                              | Recommended                                                                                                                                            | **Blocking** trước implementation UI  | 4.2+     | Trước 4.2    | RESOLVED                                |
| O-M4-15  | CI của `25f0523` và ảnh baseline sau Tailwind 4                           | B-03                                             | Đối chiếu CI và chụp lại giao diện                                                            | CI #576/#598 + 48 ảnh                                                            | Owner review                                                                                   | Thu lại trên 25f0523                                                                                                                                   | **Blocking** tại điểm dừng sau S6.4.0 | 4.0      | Trước 4.1a   | RESOLVED (2026-12-24)                   |

Những điểm giải quyết trực tiếp bằng code/quy ước đã chốt (không biến thành quyết định): `<main>`/`SkipLink` đã có ở `MarketingLayout`; route/CTA dùng đúng `/register`, `/login`, `/knowledge`, `/app`; tên script và lệnh theo `package.json`.

---

## 14. Milestone Closure Procedure

1. Hoàn tất mọi task S6.4.0–S6.4.6 (và subtasks đã duyệt).
2. Chạy đầy đủ verification theo §7.6 (Agent + Owner).
3. Thu thập evidence vào `evidence/sprint6_m4_*` đúng cấu trúc §8.
4. Cập nhật tài liệu as-built (S6.4.5) và Known Gaps (`KG-F6-07` đúng trạng thái).
5. **Evidence commit** (Matrix M4 + ảnh + log).
6. Xác nhận CI theo §8, lưu URL, SHA và đối chiếu diff khi SHA khác nhau. Không tạo PR chỉ để khởi chạy CI.
7. Owner review và sign-off (tick đủ mục trong Matrix M4 §19).
8. **Chỉ sau sign-off:** xoá plan tạm bằng **commit riêng** (`[docs] remove m4 temporary plan`). **Giữ** `Sprint_6_M3_UI_Audit.md`, các Evidence Matrix, Known Gaps Registry và tài liệu thiết kế M3/M4.
9. Chuẩn bị PR theo convention chỉ khi Owner yêu cầu; **không tạo PR giữa milestone**.

---

## Phụ lục A — Chênh lệch tài liệu/code cần Owner biết (không tự sửa)

| #    | Nguồn 1                                                                     | Nguồn 2                                        | Tác động                             | Đề xuất                                |
| ---- | --------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------ | -------------------------------------- |
| X-01 | Mốc giao việc `dev@83d0f70`                                                 | HEAD thật `25f0523` (13 commit, Tailwind 4)    | Baseline M3 có thể đã lệch           | S6.4.0 re-baseline                     |
| X-02 | Parent Plan v1.4 (chưa ghi đóng M3)                                         | Matrix M3 (đã sign-off)                        | Tài liệu tổng chưa đồng bộ           | Follow-up tài liệu, không sửa trong M4 |
| X-03 | UI Spec §13 dòng 1005 "✅ Đã triển khai"                                    | `HomePage` stub                                | Sai sự thật                          | S6.4.5                                 |
| X-04 | UI Spec §11.1 có ý tưởng `ThemeToggle` nhưng dòng D-F6-N1 ghi thuộc backlog | `MarketingLayout` không có                     | Giữ as-built, không thêm toggle      | O-M4-11                                |
| X-05 | `D-F6-S1` "sitemap không có `/`", `KB-P05` cấm root                         | EC-S6-09 yêu cầu `/` vào sitemap nếu prerender | Mâu thuẫn có chủ đích theo thời gian | Ghi nhận thay đổi quyết định ở §4.5    |
| X-06 | `D-F6-D1`/`KG-F6-07` "không og:image"                                       | EC-S6-09 yêu cầu og:image                      | Xung đột phạm vi                     | P1 theo O-M4-07                        |
| X-07 | `MarketingLayout` nút `size="sm"` 36px                                      | DS §17.4: target ≥44×44                        | Vi phạm hiện hữu ngoài Auth          | O-M4-05                                |
| X-08 | PRD §4.1 và Landing: "đăng ký trước"                                        | Backend vẫn có guest calculation               | Không dùng trong copy                | Giữ ngoài phạm vi                      |
