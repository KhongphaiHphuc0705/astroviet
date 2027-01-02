# Sprint 6 · M4b — Remaining Pages UI Redesign & UX Consistency · Implementation Plan

## §0. Document Metadata

| Trường | Giá trị |
|---|---|
| Tiêu đề | Sprint 6 — M4b: Remaining Pages UI Redesign & UX Consistency |
| Phiên bản | v1.6 · phương án B · [G1 Amendment W09](../frontend/design/sprint6-m4b/G1_Amendment_W09.md) · [G1 Amendment W03/W08](../frontend/design/sprint6-m4b/G1_Amendment_W03_W08.md) · [G1 Amendment W11](../frontend/design/sprint6-m4b/G1_Amendment_W11.md) · [G1 Amendment W12/W14–16](../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md) |
| Ngày | 2026-12-27 · cập nhật W09, W03/W08, W11 và W12/W14–16 ngày 2026-12-28 · đóng M4b ngày 2027-01-02 |
| Trạng thái | **Đã đóng · PASS WITH KNOWN GAPS**. Owner xác nhận G-E ngày 2027-01-02. Xem [Evidence Matrix §17–18](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#17-ec-s6-09b). |
| Đường dẫn đích trong repo | `docs/implementation/Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md` (file bàn giao qua chat cùng tên) |
| Parent Plan | [Sprint 6 v1.7](Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md) · M4b được tích hợp từ v1.6. |
| Baseline thực tế | nhánh `dev`, HEAD **`aadd751`** (khớp mốc giao việc), trước audit chỉ có plan này untracked, đồng bộ `origin/dev`; `c60b06f` có trong lịch sử; plan tạm M4 đã xoá đúng quy trình; M5 chưa bắt đầu |
| Exit Criterion | **EC-S6-09B** (xem §3.4) |
| ID dùng trong plan | Task `S6.4b.x`; Decision `D-M4B-xx`; Open Question `O-M4B-xx`; Known Gap mới trong M4b từ `KG-S6-23` đến `KG-S6-26` |
| Vòng đời file | **Tạm thời**: xoá bằng commit riêng **sau** Owner sign-off (§17). Giữ nguyên mọi bằng chứng lịch sử |

**Nhãn bằng chứng (áp dụng cho mọi nhận định):**
`[Mã]` verified from source · `[Tài liệu]` verified from documentation · `[CI]` verified from CI (chỉ khi có URL/SHA đúng) · `[Chạy]` measured locally (v1.0 Linux, v1.1 Windows, xem Matrix §1, **PRELIMINARY**, không thay CI/Owner) · `[Đề xuất]` proposed · `[Chưa xác minh]` not verified.

**Trạng thái bằng chứng Sprint 6:** `PASS` · `PASS WITH KNOWN GAPS` · `ACCEPTED GAP (Owner approval required)` · `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`. Plan này không ghi `PASS` cho kết quả tương lai và không đóng/đổi trạng thái Known Gap nào.

---

## §1. Current State & Repository Audit

### 1.1 Git, CI và baseline

| # | Quan sát | Nhãn |
|---|---|---|
| B-01 | `dev` = `aadd751`; trước 0 chỉ plan untracked; không có `AGENTS.md`/`CLAUDE.md`. Không có chênh lệch với mốc giao việc | `[Mã]` |
| B-02 | M3 (`EC-S6-08 PASS`) và M4 (`EC-S6-09 PASS`) đã sign-off; `Sprint_6_M4_Landing_Page_Plan.md` đã xoá; `Landing_Content.md` v1.2 và `Landing_Seo_Handoff.md` còn trong `docs/frontend/design/sprint6-m4/` | `[Tài liệu]` Matrix M3/M4 |
| B-03 | Baseline lịch sử của M4 (SHA `a80aa16`): FE CI #583, BE CI #605, FE `188` file/`1626` test, BE `114`/`809`, E2E Default `88 passed / 1 skipped`, Preview `1 passed`, sitemap 17 URL, `KB-P01..P11` và `LP-P01..P06` PASS, 48 ảnh review. **Đây là số lịch sử, không phải kết quả M4b**; commit `c60b06f` (refactor `preview.meta` + test) nằm sau mốc đó nên **phải đo lại tại HEAD** trong S6.4b.0 | `[Tài liệu]` + yêu cầu giao việc |
| B-04 | Build tại HEAD (`VITE_SITE_URL=http://localhost:5173`, `VITE_API_BASE_URL=http://localhost:3000`): **build exit 0**, `PRERENDER OK`, các check `KB-P01..P11` và `LP-P01..P06` PASS (non-strict) | `[Chạy]` PRELIMINARY |
| B-05 | Windows `aadd751`, gzip mặc định Node zlib, byte. Entry 80 785, schemas 55 983, chart 26 202, Landing 6 911, KB 6 847, CSS 87 765 raw / 14 552 gzip. Dùng [bundles.csv](archive/sprint-6/evidence/sprint6_m4b_before/bundles.csv) và cùng phép đo ở 11. | `[Chạy]` PRELIMINARY |
| B-06 | `aadd751` FE 188 file / 1 626 test, BE CI 114 / 809, Default sau build 88 passed và 1 skipped, Preview 1 passed. Hydration local đạt KB_H01–05. Xem Matrix §2 cho lần chạy sớm lỗi và giới hạn. | `[Chạy]` FE · `[CI]` BE |
| B-07 | Tại `aadd751` có [Backend CI #609](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51974029239). Frontend CI lọc theo đường dẫn, không có run push tại HEAD chỉ đổi docs. Chi tiết và SHA tại Matrix §16. | `[CI]` BE · `NOT VERIFIED` FE |

### 1.2 Kiến trúc hiện tại liên quan M4b (đã xác minh bằng source)

- **Router** `frontend/src/app/router.tsx`: nhóm Public bọc `MarketingLayout` (`index`→`HomePage`, `knowledge`, `knowledge/:slug`, `PRIVACY_PATH`, `TERMS_PATH`); nhóm Guest (`GuestRoute` + `AuthLayout`) `login`, `register`; nhóm `app` (`ProtectedRoute` + `AppLayout`): `index` (Dashboard), `profiles`, `profiles/new`, `profiles/:id/edit`, `charts`, `charts/:chartId`, `settings`; `dev/style-guide` chỉ DEV; catch-all `*` → `NotFoundPage` **ngoài mọi layout**. `SuspenseFallback` và `RootErrorBoundary` được định nghĩa **trong** `router.tsx`. `[Mã]`
- **Shared UI** (`frontend/src/shared/ui/`): `Alert`, `Button`, `Card`, `Checkbox`, `Container`, `EmptyState`, `Grid`, `Input`, `Link`, `Modal`, `Select`, `Skeleton`, `Spinner`, `SiteFooter`, `SkipLink`, `ThemeToggle`… **Không thấy Toast/Snackbar**. Hooks dùng chung: `useFocusTrap`, `useMountAnimation`, `useMediaQuery`; `Modal` đã dùng `useFocusTrap` + `useMountAnimation`. `[Mã]`
- **Token/motion:** `frontend/src/app/styles/tokens.css` (Tailwind 4 qua `@import "tailwindcss"` + `@config`); token chuyển động `--duration-fast/base/slow/deliberate` (120/200/320/600 ms) và `--ease-*`; scope đã nghiệm thu: `[data-auth-layout]`, `[data-marketing-layout]`, `[data-landing-page]`. Chưa có scope cho `AppLayout`. `[Mã]`
- **Store:** `authStore` (`status: resolving|authenticated|unauthenticated`, không persist); `uiStore` (`sidebarCollapsed`, `mobileDrawerOpen`, không persist). `[Mã]`
- **Prerender/SEO đã nghiệm thu:** chỉ `landing.html` + 17 file KB; `index.html` trung tính; guard hydration cho `/` và KB (`frontend/src/app/hydrate.ts`). Mọi redesign trang KB phải giữ các invariant này. `[Mã]`
- **Playwright** chạy trên dev server (`playwright.config.ts`), CI (`.github/workflows/frontend-ci.yml`) chạy Build + prerender trước E2E Default Contract rồi Registration Consent Preview; `verify:hydration` **không** nằm trong CI (`KG-F6-21`). `[Mã]`

### 1.3 Hiện trạng từng nhóm trang (file và vị trí)

| Nhóm | Hiện trạng đã xác minh `[Mã]` |
|---|---|
| App shell | `frontend/src/widgets/app-layout/index.tsx`: sidebar có mục "Bảng điều khiển" dạng `<a href="/">` ở **cả** sidebar (dòng ~83) và drawer (dòng ~167) nên không có trạng thái active tại `/app` và về trang chủ bằng full reload (**`KG-S6-12`**); drawer mobile là khối `fixed` ẩn/hiện, có `TODO(Core)` (dòng ~131) và **không** dùng `useFocusTrap`/`useMountAnimation`/Escape (**`KG-S6-13`**); `sidebarCollapsed` không persist |
| Dashboard `/app` | `frontend/src/pages/app/page.tsx` là stub ~10 dòng, hiển thị chữ nội bộ "(Placeholder cho Sprint F2/F3 - Dashboard)" cho người dùng cuối, dùng class `text-display-sm`, `text-body-base`, `text-subtle`. UI Spec §13 vẫn ghi "Dashboard tổng quan người dùng … ✅ Đã triển khai" |
| Birth Profiles | `pages/app/profiles/page.tsx` (261 dòng; `h1` dòng ~195, `Modal` xoá dòng ~202–251, `CalculateChartDialog` dòng ~254; skeleton grid 1/2/3 cột dòng ~53; EmptyState lỗi/rỗng dòng ~61, ~74); `new/page.tsx` (`h1` dòng ~29); `edit/page.tsx` (`h1` dòng ~59, trạng thái tải/lỗi dòng ~26–35); `features/birth-profile/ui/BirthProfileForm/BirthProfileForm.tsx` (193 dòng, **wizard 2 bước** `step: 1\|2` dòng ~27, `fieldset` dòng ~70 và ~88, legend `text-h3`), `LocationSearchField.tsx` (227 dòng), `CalculateChartDialog.tsx` (163 dòng) |
| Charts List | `pages/app/charts/page.tsx` (218 dòng; hai query `useChartsQuery` + `useBirthProfilesQuery` dòng ~22–27, skeleton dòng ~70, ba trạng thái EmptyState dòng ~80–134, phân trang dòng ~149–177, `h1` dòng ~212); `ChartList` (32), `ChartListItem` (83) |
| Chart Viewer | `pages/app/charts/detail/page.tsx` (268 dòng; `404`/`RESOURCE_NOT_FOUND` dòng ~35, `headingRef` dòng ~52 và focus dòng ~162, skeleton dòng ~169, `h1` dòng ~258 với `tabIndex={-1}`); `ChartViewerShell.tsx` (417 dòng): `useMediaQuery("(min-width: 640px)")` chọn bảng/thẻ (dòng ~70), `ASPECT_LINES_DEFAULT_QUERY` (dòng ~80), state `zoom` (dòng ~85), Card tổng quan `dl` 1→3 cột kèm dòng "Phiên bản engine" (dòng ~260–280), **container query 1010px** hai cột `minmax(448px,5fr)/minmax(0,7fr)` và `sticky` chỉ khi `min-height:1000px` (dòng ~296–300), bảng Planet/House/Aspect ở cột phải (dòng ~356–395), `InterpretationPanel` đặt **sau** lưới (dòng ~409–417) |
| Interpretation | `InterpretationPanel.tsx`: `forwardRef` + imperative handle, `expandedIds` (Set), đồng bộ `selectedPlanetKey`→mục được mở, `Card as="section"` với `h2#interpretation-panel-title`, nhóm `h3`, danh sách `ul` mục; `InterpretationOverview.tsx` chứa disclaimer |
| Settings | `pages/app/settings/page.tsx` (164 dòng; `Container` hẹp dòng ~68, `h1` `text-heading-lg` dòng ~69, checkbox xác nhận dòng ~127, điều kiện `disabled` dòng ~143, `submitting` ref chống gửi trùng dòng ~52) |
| Knowledge Base | `features/knowledge-base/ui/CategoryFilter.tsx` (6 nút `aria-pressed` trong `role="group"`), `KnowledgeListView.tsx` (`p role="status"` đếm, lưới 1→2→3, EmptyState có nút reset đưa focus về "Tất cả"), `KnowledgeArticleView.tsx` và `pages/knowledge/detail/page.tsx` (cột đọc `max-w-[65ch]`, `text-[16px]`), `ArticleNotFound.tsx`; bộ lọc là **state cục bộ**, không đồng bộ URL |
| Legal | `pages/legal/privacy/page.tsx` (~90 dòng), `terms/page.tsx` (~55 dòng), `LegalDraft.tsx` (banner nháp, `noindex`) |
| System | `pages/errors/not-found-page.tsx` (8 dòng; `h-screen`, **không** liên kết điều hướng); `RootErrorBoundary` trong `router.tsx` (không nút khôi phục, `console.error`); `SuspenseFallback` = `Spinner` |

### 1.4 Phát hiện kỹ thuật quan trọng (ảnh hưởng thiết kế M4b)

| ID | Phát hiện | Bằng chứng |
|---|---|---|
| **F-01** | 36 lần trong 17 file. `text-display-sm` ×7, `text-body-base` ×10, `text-h3` ×2, `text-body-xs` ×15, `text-heading-xs` ×2. Hai lần cuối ở `ChartWheel/ChartZoomControls.tsx` thuộc phạm vi đóng băng. Config body-md/lg trỏ `--text-body-md/lg` trong khi token khai báo `--font-size-body-md/lg`. Đối chiếu cả CSS đầu ra và giá trị trình duyệt. | `[Mã]` audit S6.4b.0, Matrix §3 |
| F-02 | Nút `primary` ngoài `[data-auth-layout]` và `[data-marketing-layout]` vẫn dùng `bg-accent-action` mặc định = `accent-primary` (brass-500) với chữ trắng ≈ **3,02:1**, hover `opacity-90/80`; nút `size="sm"` cao 36px. Mọi trang trong `AppLayout` chưa có scope token đã nghiệm thu (mẫu của M3/M4) | `Button/index.tsx` (size `sm`, variant `primary`); `tokens.css` |
| F-03 | Mục "Bảng điều khiển" sai đích và không có active state (`KG-S6-12`); drawer thiếu focus trap/Escape/restore focus (`KG-S6-13`), dù `useFocusTrap` và `useMountAnimation` đã có và được `Modal` dùng | `widgets/app-layout/index.tsx`; `shared/hooks/*`; `shared/ui/Modal/Modal.tsx` |
| F-04 | Chart Viewer trên mobile: thứ tự DOM là Tổng quan → Wheel → Planet → House → Aspect → Interpretation, một trang dài (ảnh M3 `viewer-mobile` cho thấy bánh xe bắt đầu sau Card tổng quan); điểm đến Interpretation phụ thuộc cuộn dài hoặc lệnh `onViewOnChart`/`panelRef` | `ChartViewerShell.tsx` ~dòng 260–417; ảnh M3 |
| F-05 | Card tổng quan hiển thị "Phiên bản engine" (`vm.meta.engineVersion`) cho người dùng cuối, chữ nhãn dùng `text-subtle`/muted tương phản thấp | `ChartViewerShell.tsx:~280`; ảnh M3 |
| F-06 | Form hồ sơ sinh rộng gần toàn bộ vùng nội dung ở 1440px (ảnh M3: ô nhập ~980px); nhãn kích thước/kiểu không đồng nhất ("NGÀY SINH" lớn hơn "GIỜ SINH", "NƠI SINH" mờ); `input type=date` hiển thị theo locale trình duyệt (`mm/dd/yyyy` ở ảnh) | ảnh `profile-new-desktop-birth-data.png`; `BirthProfileForm.tsx` |
| F-07 | `NotFoundPage` và `RootErrorBoundary` **không có hành động khôi phục** (liên kết về trang chủ/app, nút tải lại) và nằm ngoài layout; `RootErrorBoundary` gọi `console.error` ở production. UI Spec §13 ghi 404 "Layout theo ngữ cảnh" | `not-found-page.tsx`; `router.tsx`; UI Spec §13 |
| F-08 | Dashboard hiện **chưa có dữ liệu nào**; có sẵn hook `useBirthProfilesQuery({page,pageSize,sortBy,order})` và `useChartsQuery({page,pageSize,birthProfileId,sortBy:"calculatedAt",order})` (`keepPreviousData`), cả hai trả về tổng/`items` dùng ở trang danh sách. `QueryClient` không đặt `staleTime` riêng (không thấy trong `app/providers`) | `features/*/hooks/*Query.ts`; `features/*/api/types.ts` |
| F-09 | KB: bộ lọc là state trong component (không deep-link theo danh mục); đọc bài dùng cột 65ch/16px; prerender và hydration KB bị ràng buộc bởi `KB-P01..P11`, `shouldHydrate` | `KnowledgeListView.tsx`; `hydrate.ts` |

### 1.5 Bằng chứng thị giác đã xem (M3 audit, theme sáng, Tailwind 3)
- `dashboard-desktop.png`: Dashboard gần trống, chữ placeholder gần như vô hình, mục sidebar không active.
- `profile-new-desktop-birth-data.png`: form tràn bề rộng, nhãn không đồng nhất, `h1` nhỏ do F-01.
- `viewer-mobile.png`: `h1` có focus ring khi tải (do `headingRef.focus()`), Card tổng quan chiếm khoảng một phần ba màn hình trước bánh xe, nhãn tương phản thấp.
- Ảnh M3 **chụp trước khi nâng Tailwind 4 và trước các sửa header**; chỉ dùng làm tham chiếu định tính, phải chụp lại baseline ở S6.4b.0.

---

## §2. Feasibility, Objectives, Scope & Non-goals

### 2.1 Feasibility
**Khả thi** nếu giữ M4b là redesign trình bày: toàn bộ dữ liệu, API, route và primitive cần thiết đã có (`F-08`, `useFocusTrap`, `Modal`, `EmptyState`, `Skeleton`). Rủi ro cao nhất nằm ở Chart Viewer (F-04) và ở việc sửa token/primitive dùng chung (F-01, F-02) vì tác động lên mọi trang. Số giờ theo §14.

### 2.2 Objectives
Đồng nhất giao diện theo "Ephemeris Instrument" (M3/M4) cho Dashboard, Profiles, Charts, Viewer + Interpretation, Settings, KB, Legal, system states; thay stub Dashboard bằng trang dùng được chỉ với dữ liệu/route hiện có; cải thiện usability, hierarchy, responsive, a11y; Light/Dark ngang chất lượng; bảo toàn functionality, security, SEO.

### 2.3 In scope (route hiện có)
`/app` · `/app/profiles` · `/app/profiles/new` · `/app/profiles/:id/edit` · `/app/charts` · `/app/charts/:chartId` · `/app/settings` · `/knowledge` · `/knowledge/:slug` · `/privacy` · `/terms` · `*` (404) · `RootErrorBoundary` · `SuspenseFallback` · dialogs (`CalculateChartDialog`, xoá hồ sơ, xoá tài khoản inline) · `AppLayout` (sidebar, drawer, content width, active nav).

### 2.4 Regression-only
`/`, `/login`, `/register`, Signed-in header (M3), Landing (M4), Registration consent Default và Preview, `/dev/style-guide` (DEV).

### 2.5 Non-goals
Thêm route; đổi API/DB/backend/auth/session; business logic; Chart Wheel geometry/thuật toán/SVG coordinates/interactions; nội dung chiêm tinh và legal copy; thêm dependency; sửa `package.json`/lockfile/workflow/Dependabot; Figma bắt buộc; guest chart; tính năng quản lý tài khoản mới; mock statistics/fake content; đổi giá trị `--color-accent-primary` hoặc `--color-text-muted`; animation Auth (`KG-S6-21`); Lighthouse chính thức (M7); hosting/domain (M5).

### 2.6 Established constraints (không phải quyết định mở)
1. Không route mới; không đổi API props gây breaking của shared primitive (M3/DS §17.4).
2. Chart Wheel: giữ nguyên hình học, interactions, zoom, high-latitude policy, unknown-birth-time handling; **không suy luận** nguyên nhân từ `isHouseDataAvailable=false`; không tạo cảnh báo mới nếu backend không cung cấp dữ liệu đáng tin cậy.
3. KB/Landing prerender, hydration, sitemap 17 URL, `robots.txt`, og:image chỉ Landing, `noindex` legal: bất biến.
4. M2: consent preview mặc định tắt; banner nháp và `noindex`; xoá tài khoản cần xác nhận mật khẩu; `EC-S6-05` giữ `NOT VERIFIED`; `KG-S6-11` thuộc Go/No-Go M7.
5. Token: ưu tiên additive/scoped; không ghi đè token global gây regression; `tokens.css` là nguồn chuẩn (`KG-S6-18`).
6. Không giảm coverage, không xoá assertion hợp lệ, không đổi test chỉ để xanh CI; selector theo role/tên truy cập.
7. Không animation vô hạn mới, parallax, particle; tôn trọng `prefers-reduced-motion`; không scroll-reveal làm ẩn bảng, form, lỗi.
8. PR chỉ sau khi milestone đóng và Owner cho phép.

---

## §3. Parent Sprint Plan Integration Proposal

### 3.1 Định nghĩa milestone đề xuất
**M4b — Remaining Pages UI Redesign & UX Consistency.** Phạm vi §2.3, giữ guardrail §2.6. Kế thừa `D-S6-13` (phần UI-04/05/06 đã `DEFERRED`, nay được Owner mở lại) và `O-M4-13` (M4b tách riêng sau sign-off M4).

### 3.2 Lý do
`KG-S6-14/15` hoãn UI-04/05/06 ở M3 để giữ ngân sách; M4 chỉ làm Landing; sau M4 ứng dụng có hai "thế hệ" giao diện (Auth/Landing/Header đã redesign, còn lại dùng utility chết và token chưa scoped). Làm trước Hosting để không phải sửa UI trong lúc triển khai/đo hiệu năng.

### 3.3 Phụ thuộc và trình tự
Thứ tự đề xuất: `M1 → M2 → M3 → M4 → M4b → M5 → M6 → M7`. **Không có phụ thuộc kỹ thuật** giữa M4b và nghiên cứu Hosting; M5 research có thể song song (Parent Plan §3), Owner chỉ ưu tiên hoàn tất M4b trước khi *chính thức* triển khai M5. M6 (hạ tầng) và M7 (đo Lighthouse trên domain thật, Go/No-Go) chạy trên UI đã ổn định.

### 3.4 Exit Criterion — **EC-S6-09B**
> Các trang nghiệp vụ còn lại được redesign theo design direction đã Owner duyệt; không hồi quy chức năng, bảo mật, a11y, SEO/prerender/hydration đã nghiệm thu (M1–M4); Light/Dark đạt contrast; không thêm route/API/dependency; Owner duyệt thị giác; CI xanh đúng SHA. Xác nhận bởi: CI + Owner.

ID kiểm tra: Parent Plan hiện có `EC-S6-01…17` (và `EC-S6-M2-R/L`); dùng `EC-S6-09B` để **không đánh lại số** M5–M7.

### 3.5 Tác động M5/M6/M7
| Milestone | Tác động |
|---|---|
| M5 | Không chặn; Owner ưu tiên thứ tự. Chốt domain không ảnh hưởng thiết kế |
| M6 | Nhận thêm: (a) xác nhận drawer/focus trên staging; (b) rule Nginx `landing.html`/KB không đổi; (c) `verify:hydration` trong CI nếu Owner chọn (`KG-F6-21`) |
| M7 | Baseline hiệu năng đo trên UI M4b; Go/No-Go thêm mục "Known Gaps của M4b"; EC-S6-15/16 dùng bản UI mới |

### 3.6 Đề xuất thay đổi Parent Plan (chưa sửa trong bước này)
Thêm hàng M4b vào §3, mục "### M4b" trong §6, `EC-S6-09B` trong §7, cập nhật §8 (Known Gaps), §9 (rủi ro), thêm dòng changelog (v1.6) và D-S6-xx liên quan; **không** đổi số M5–M7 hay EC hiện có. Tài liệu cần cập nhật sau khi Owner duyệt: Parent Plan, Known Gaps Registry (chỉ khi Owner cho phép), UI Spec §13/§11, Design System §17, README nếu cần.

### 3.7 Ngân sách đề xuất
Xem §14: **Recommended (B) = 61,0 giờ cơ sở** (+ contingency 15% ≈ 9,2 giờ; + Owner review ≈ 10 giờ).

---

## §4. Route Inventory & UI Gap Analysis

### 4.1 Inventory

| # | Route | Component/page | Layout | Auth | Nhóm | Trạng thái UI | Phạm vi M4b | Ưu tiên |
|---|---|---|---|---|---|---|---|---|
| 1 | `/` | `pages/home/page.tsx` + `features/landing` | Marketing | public | Marketing | M4 PASS | Regression-only | — |
| 2 | `/login`, `/register` | `pages/auth/*` | Auth | guest | Auth | M3 PASS | Regression-only | — |
| 3 | `/app` | `pages/app/page.tsx` (stub) | App | protected | App data | Stub + dead utilities | **Redesign + chức năng tối thiểu** | P1 |
| 4 | `/app/profiles` | `pages/app/profiles/page.tsx` | App | protected | App data | UI-04 hoãn | Redesign | P1 |
| 5 | `/app/profiles/new` | `new/page.tsx` + `BirthProfileForm` | App | protected | Form | UI-04 hoãn | Redesign | P1 |
| 6 | `/app/profiles/:id/edit` | `edit/page.tsx` | App | protected | Form | UI-04 hoãn | Redesign | P1 |
| 7 | `/app/charts` | `charts/page.tsx` | App | protected | App data | Hồi quy M3 | Redesign | P2 |
| 8 | `/app/charts/:chartId` | `charts/detail/page.tsx` + `ChartViewerShell` | App | protected | Data-heavy | UI-05 hoãn | **Redesign (rủi ro cao nhất)** | **P0** |
| 9 | `/app/settings` | `settings/page.tsx` | App | protected | Form/danger | Hồi quy M3 | Redesign nhẹ | P3 |
| 10 | `/knowledge` | `pages/knowledge/page.tsx` | Marketing | public | Reading | UI-06 hoãn | Redesign | P2 |
| 11 | `/knowledge/:slug` | `pages/knowledge/detail/page.tsx` | Marketing | public | Reading | UI-06 hoãn | Redesign (bảo toàn SEO) | P2 |
| 12 | `/privacy`, `/terms` | `pages/legal/*` | Marketing | public | Legal | Bản nháp M2 | Presentation-only | P3 |
| 13 | `*` (404) | `not-found-page.tsx` | **không layout** | public | System | Tối giản | Redesign | P3 |
| 14 | Router error | `RootErrorBoundary` (`router.tsx`) | không layout | — | System | Tối giản | Redesign | P3 |
| 15 | Lazy fallback | `SuspenseFallback` (`router.tsx`) | trong layout | — | System | Spinner | Rà soát | P3 |
| 16 | `/dev/style-guide` | `pages/verify`/style guide | — | DEV | Dev | — | Regression-only | — |

### 4.2 Gap analysis theo nhóm
| Nhóm | Gap chính (tham chiếu §1.4) |
|---|---|
| App shell | F-02 (contrast Button), F-03 (KG-S6-12/13), không có scope token; chiều rộng nội dung phụ thuộc từng trang (form full-width, settings `container-narrow`) |
| Dashboard | stub, chữ nội bộ lộ ra, F-08 dữ liệu sẵn có chưa dùng |
| Profiles | F-01, F-06, dialog cần rà trạng thái focus/pending |
| Charts List | F-01, hierarchy metadata, hành động |
| Viewer | F-04, F-05, ngưỡng 1010px chỉ có trên màn lớn |
| Settings | F-01 không áp (đã `heading-lg`), phân cấp "Danger zone" |
| KB | UI-06: filter 6 nút, card, typography; không URL state |
| Legal | trình bày tài liệu dài |
| System | F-07 |

---

## §5. Design Direction & Page Specifications

### 5.1 Nguyên tắc (kế thừa M3/M4, không làm lại thương hiệu)
Ephemeris Instrument, Midnight Navy/Brass, Light+Dark, Newsreader (tiêu đề) / Inter / IBM Plex Mono (số liệu) tự host, token semantic hiện có, motion tokens hiện có. Phân loại: **Marketing** (Landing, đã xong), **Auth** (đã xong), **Data-heavy app** (ưu tiên mật độ thông tin, rõ cấp bậc, ít trang trí), **Reading** (KB, Legal: cột đọc ~65ch, nhịp dòng), **System** (thông báo nhất quán, giữ hành vi hiện có theo O-M4B-14). **Không** sao chép Hero/Landing sang trang nghiệp vụ.

### 5.2 Token và thang chữ (D-M4B-17)
1. **Thang chữ (D-M4B-17).** Migrate bốn tên ngoài Wheel sang token hiện có. Riêng `heading-xs` khai báo alias tương thích dùng cỡ đã có được duyệt tại G1 để tránh sửa `ChartWheel/*`. Đồng bộ tham chiếu body-md/lg với `--font-size-body-md/lg`. Bảo vệ bằng quét tên gồm `text-h3`, ca âm, CSS build và computed style. Không đổi giá trị token toàn cục.
2. **Scope token cho app:** thêm `[data-app-layout]` đặt trên `AppLayout`, **mirror giá trị đã bảo chứng** của `[data-marketing-layout]` (action/hover/pressed đặc, link ≥4,5:1) và biến thể Tailwind `app:` tương tự `marketing:` trong `Button`; API props không đổi. Quyết định "đổi mặc định toàn hệ thống" để Owner (sau khi mọi layout đã scoped, rủi ro còn lại chỉ là 404/error/dev).
3. **Chart Wheel:** không đổi token màu của bánh xe; `KG-M6-08` (nét "tense" 2,56:1) giữ nguyên, ghi lại phép đo, không sửa nếu không có quyết định riêng (O-M4B-11).
4. **Vùng chạm:** `h-hit-area`/`w-hit-area` (44px) cho điều khiển chính trong app shell và dialog.
5. **W16 tại 9b.** Sau migration 2a, áp dụng [thang chữ riêng cho W16](../frontend/design/sprint6-m4b/Design_Direction.md#w16-type). Giữ token toàn cục và cỡ chữ các trang khác.

### 5.3 Motion specification (kế thừa O-M4-12)
| Nhóm | Mục đích | Duration / easing | Trigger | Mobile | Fallback reduced-motion / no-JS |
|---|---|---|---|---|---|
| Button hover/press | phản hồi | `--duration-fast` / `--ease-standard` | hover, active | không hover (touch) | tắt transition |
| Focus-visible | rõ vị trí | `--duration-fast` | focus | giữ | giữ viền, bỏ transition |
| Card một đích W11 | Viền Brass, nâng 2px khi hover, trả vị trí khi nhấn, ring bao thẻ khi focus | base / standard | hover trên thiết bị hỗ trợ, press, focus | chỉ press | viền và ring tức thì, không dịch chuyển |
| Dialog (`Modal`) và drawer | vào/ra | `--duration-base/slow` / `--ease-decelerate` | mở/đóng | slide/fade | không animation, vẫn đóng mở đúng |
| One-shot entrance (tiêu đề trang ngoài W12/W14–16, Dashboard khối đầu) | định hướng | `--duration-slow` | mount một lần | giữ | hiển thị ngay |
| Cung W12/W14/W15 | Hiện dần và scale 96% → 100% ở hai góc, chữ hiện ngay | `--duration-slow` (320ms) / `--ease-decelerate` | Một lần khi mở trang hoặc bài mới. Không lặp khi cuộn, resize, đổi theme, dữ liệu hoặc hydration | Ẩn ở 375/320 | Hiện tĩnh trên bản dựng sẵn |
| Subtle reveal (KB list, Dashboard khối phụ) | nhịp đọc | `--duration-base` | vào viewport một lần | giữ | hiện ngay; trạng thái prerender hiển thị đủ khi JS tắt |
| **Cấm** | Không áp dụng hiệu ứng cho bảng dữ liệu, form, lỗi (kể cả cung W16), Chart Wheel và nội dung Interpretation | Không loop, parallax hay particle | Không phát lại khi dữ liệu đổi. Không chạy hiệu ứng cung khi tải | Như desktop | Giữ nội dung hiển thị |

### 5.4 Page specifications (tóm tắt; wireframe low-fi ở S6.4b.1b)
- **App shell:** sidebar 4 mục (Bảng điều khiển → `/app` kèm active, Hồ sơ sinh, Lá số của tôi, Cài đặt) dùng `NavLink` có `aria-current`; nội dung `Container` với **hai độ rộng chuẩn**: `data` (rộng, cho Charts/Viewer/Profiles list) và `form/reading` (hẹp ≈ 640–720px cho form, Settings, KB đọc). Drawer: focus vào drawer khi mở, trap Tab, Escape đóng, trả focus về nút Menu (tái dùng `useFocusTrap`, `useMountAnimation`), khoá cuộn nền.
- **Dashboard (khuyến nghị phương án B, §6.1):** tiêu đề + câu chào dùng `displayName` nếu có (không bịa); khối "Bắt đầu" (hành động kế tiếp theo trạng thái: chưa có hồ sơ → "Tạo hồ sơ sinh"; có hồ sơ nhưng chưa có lá số → "Chọn hồ sơ để tính lá số" dẫn `/app/profiles`; có lá số → "Xem lá số gần nhất"); danh sách 3 hồ sơ gần nhất và 3 lá số gần nhất (nhãn, nơi sinh/ngày tính, liên kết) với Skeleton chiều cao cố định, lỗi từng khối kèm Thử lại, trạng thái rỗng lần đầu; **không** thống kê giả, **không** hiển thị dữ liệu sinh đầy đủ.
- **W03 và W08 · Horizontal Card List.** Mỗi bản ghi một hàng toàn chiều rộng theo [Design Direction](../frontend/design/sprint6-m4b/Design_Direction.md#lists-w03-w08). Thử thẻ ngang từ 1024px bề rộng danh sách, hai tầng ở 640–1023px, dọc dưới 640px. Tên và dữ liệu dài xuống dòng, hành động căn phải khi rộng, chỉ hover trên phần tử tương tác. Không thêm chế độ xem hay thao tác mới.
- **Profiles list W03.** Tên → ngày và giờ nếu biết → nơi sinh → Tính lá số, Sửa, Xóa tách riêng. Giữ modal, nội dung và số lượng 10 hồ sơ/trang.
- **Profile form:** cột form tối đa ≈ 40–45rem căn trái trong vùng nội dung; stepper hiển thị "Bước n/2" và tiêu đề `fieldset`; nhãn **đồng nhất** (một kiểu `label`), trợ giúp dưới ô, lỗi liên kết `aria-describedby` (giữ), checkbox "Tôi biết rõ giờ sinh" gần ô giờ; ô nơi sinh giữ hành vi `LocationSearchField` và timezone; không đổi validation/Zod, không đổi payload; `input date` giữ native (không thêm thư viện); nút Quay lại/Hoàn tất vùng chạm 44px.
- **Charts list W08.** Tên hồ sơ hoặc nhãn dự phòng → badge hệ nhà → thời điểm tính → Xem lá số. Giữ phân trang theo `effectivePageSize`, hai query và các trạng thái nghiệp vụ.
- **Chart Viewer W09** dùng hai cột để đối chiếu khi đủ rộng, một cột kèm jump links khi hẹp. Diễn giải toàn chiều rộng sau lưới, thân bài Inter 16px / 1,6 theo §6.2–6.3.
- **Settings:** tiêu đề trang; nhóm "Tài khoản" (thông tin hiện có, không thêm tính năng) và **"Vùng nguy hiểm"** tách thị giác; xác nhận xoá inline giữ nguyên workflow (mật khẩu, tick "không thể hoàn tác", pending, lỗi 403/429), khôi phục focus khi huỷ/lỗi.
- **W11 · Thư viện.** Giữ Grid 3→2→1 theo thứ tự manifest, lọc cục bộ, đếm kết quả và một liên kết phủ thẻ. Áp dụng [thông số P0/P1](../frontend/design/sprint6-m4b/Design_Direction.md#w11-grid) ở 8a. Giữ W13 theo thiết kế cũ. Mục lục ngoài B (O-M4B-13).
- **W12/W14/W15.** Theo [phụ lục W12/W14–16](../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md), giữ cột giữa ≤720px, chữ căn trái ≤65ch. Thêm [cung cố định trong lề viewport](../frontend/design/sprint6-m4b/Design_Direction.md#viewport-corners) dưới header ở trên phải và ở dưới trái. Áp dụng §5.3 riêng cho cung. Giữ nội dung, banner, phiên bản, `noindex` và liên kết của hai trang pháp lý.
- **W16/W17.** Hai màn W16 độc lập, thông báo căn giữa, cung tĩnh khi đủ chỗ, mỗi màn một main và một h1. Giữ `console.error`. W17 giữ `Spinner` với `role=status`. Mọi điều hướng mới hoặc reload cần quyết định riêng theo O-M4B-14.

---

## §6. Technical Architecture & Decision Analysis

### 6.1 Dashboard — phương án
| Tiêu chí | **A. Tĩnh** | **B. Tĩnh + dữ liệu gần đây (khuyến nghị)** | **C. B + đếm tổng + gợi ý** |
|---|---|---|---|
| API mới | Không | Không (2 query hiện có, `pageSize:3`) | Không (dùng `total` có sẵn) |
| Request thêm ở `/app` | 0 | ≤2 khi cache lạnh, đo riêng cache ấm | 2 |
| Cache | — | key `list(params)` khác trang danh sách → thêm mục cache; xác minh invalidate theo prefix sau mutation (cần kiểm ở S6.4b.3) | như B |
| Privacy | không dữ liệu | chỉ nhãn/nơi/ngày tính, không dữ liệu sinh đầy đủ | như B |
| Loading/error | không | Skeleton + lỗi từng khối | như B |
| Giá trị cho người dùng | thấp | cao | hơi cao hơn |
| Rủi ro "behavior mới" | không | thấp (chỉ đọc dữ liệu đã có) | trung bình (số liệu hiển thị là cam kết) |
| Giờ (ước lượng) | 2,0 | **3,5** | +2,0 |

**Khuyến nghị B.** Không tạo số liệu giả; mọi số đếm (nếu C) phải lấy từ `total` thực.

### 6.2 Chart Viewer — bố cục đối chiếu và điều hướng khi hẹp
Ngưỡng hiện có `[Mã]`: 640px (bảng↔thẻ), 1010px (container, hai cột), sticky khi cao ≥1000px.

| Tiêu chí | **1. Giữ cấu trúc, tối ưu spacing/hierarchy** | **2. Section navigation / jump links (khuyến nghị)** | **3. Tabs hoặc accordion** |
|---|---|---|---|
| Mô tả | Giảm chiều cao Card tổng quan, nhóm "meta" thu gọn, tiêu đề section rõ, khoảng cách nhất quán | Thanh liên kết neo (Tổng quan · Bánh xe · Hành tinh · Nhà · Góc chiếu · Diễn giải), cố định trên mobile, trỏ `#id` các section hiện có | Chia nội dung thành tab (Wheel/Bảng/Diễn giải) hoặc accordion từng section |
| Effort | thấp | trung bình | cao |
| Accessibility | không đổi | liên kết chuẩn, `scroll-margin-top`, chuyển focus tới heading đích; phải tránh che khuất bởi header sticky | cần đầy đủ pattern `tablist/tab/tabpanel` hoặc `button aria-expanded`, điều hướng phím mũi tên |
| Focus/scroll | không đổi | tự nhiên theo hash | tab ẩn nội dung → phải quản lý focus và vị trí cuộn |
| Deep linking | không | **có** (`#chart-section-interpretation`), hash chỉ dùng cục bộ, không đụng route | khó, cần đồng bộ hash/state |
| State preservation (zoom, chọn hành tinh, `expandedIds`) | nguyên vẹn | nguyên vẹn (không unmount) | **rủi ro**: unmount/hidden có thể mất state hoặc ảnh hưởng SVG/zoom |
| Interpretation selection (`panelRef`, `onViewOnChart`, `selectedPlanetKey`) | nguyên vẹn | nguyên vẹn; cuộn tới panel vẫn dùng handle sẵn có | cần mở đúng tab trước khi cuộn → thêm logic điều phối |
| Rủi ro regression | thấp | thấp–trung bình | **cao** (E2E responsive, wheel, bảng) |
| Cải thiện "khoảng cuộn tới Interpretation" | thấp | **cao** (1 thao tác) | cao nhưng ẩn nội dung |
| Phù hợp "không đổi business behavior" | cao | cao | thấp |

**D-M4B-09 · G1 Amendment W09.** Dùng phương án 2 kết hợp 1 khi hẹp. Không tabs hay accordion cấp section. Giữ các mục mở hiện có và một luồng cuộn dọc của trang.

- Từ 1010px **chiều rộng container thực** sau sidebar và padding, giữ `minmax(448px,5fr) minmax(0,7fr)`, gap 24px. Trái là khối Wheel và chi tiết. Phải lần lượt là Vị trí hành tinh → Nhà và các góc → Góc chiếu. Đặt chú giải tĩnh ngay dưới Wheel theo 6c.
- Thay điều kiện cao cố định của D-M9-05 **trong M4b**. Chỉ ghim ở lưới hai cột khi toàn bộ cột trái có chiều cao tự nhiên ≤ chiều cao viewport − 88px phía trên − 24px phía dưới. Ghim tại 88px và dừng ở cuối lưới. Tính lại khi nội dung hoặc không gian thay đổi. Chưa đo được hoặc không vừa thì cuộn tự nhiên, không co SVG hay tạo cuộn dọc lồng. Giữ hồ sơ KG-M9-01 của F4.
- Dưới 1010px dùng một cột và jump links dưới header. Không ghim Wheel. Quy tắc bảng/thẻ theo viewport 640px và zoom dưới 768px độc lập với chiều rộng lưới.

### 6.3 Interpretation navigation
**D-M4B-10.** Giữ nhóm, mục mở/đóng, đồng bộ chọn hành tinh và “Xem trên biểu đồ”. Diễn giải chiếm toàn vùng Viewer sau lưới. Khi đủ chỗ, ghép Theo cung và Theo nhà của cùng mục mở thành hai cột đều nhau, gap 24px. Khi hẹp xếp dọc theo thứ tự đó. Phần duy nhất dùng một cột đọc. Giới hạn 65ch cho mỗi đoạn, không cắt chữ hoặc dàn một đoạn thành hai cột báo. Giữ nội dung và disclaimer. Không thêm mục lục hay cảnh báo về nhà.

### 6.4 AppLayout — navigation fix và drawer (KG-S6-12/13)
- **KG-S6-12:** đổi `href="/"` thành điều hướng SPA tới `/app` với `NavLink end`, `aria-current` (cả sidebar và drawer). Đây là **thay đổi hành vi** → đã chốt theo D-M4B-05, kèm test điều hướng và đóng drawer.
- **KG-S6-13:** tái dùng `useFocusTrap`/`useMountAnimation`/Escape/khoá cuộn nền/trả focus; **không** tạo overlay primitive mới nếu `Modal` không phù hợp; thay đổi hành vi bàn phím → đã chốt theo D-M4B-06.

### 6.5 Known Gaps — phân loại (chưa đổi Registry)
| ID | Current evidence | Proposed action | Impact | Required tests | Closure criteria (đề xuất) | Phân loại | Owner decision |
|---|---|---|---|---|---|---|---|
| KG-S6-12 | `AppLayout` `href="/"` ×2 | Đổi sang `/app`+`NavLink end` | hành vi điều hướng | `AppLayout.test.tsx` (đích, active, drawer đóng); E2E `layout.spec.ts` | Test xanh + Owner xác nhận | **Proposed for resolution** | O-M4B-05 |
| KG-S6-13 | TODO; không trap | Focus management bằng hooks có sẵn | bàn phím | Test mở/Escape/restore/Tab trap; E2E mobile | Test + Owner thủ công | **Proposed for resolution** | O-M4B-06 |
| KG-S6-14 | UI-04/05 hoãn | Profiles + Viewer redesign | lớn | §9 | Ảnh trước/sau + Owner duyệt | **Proposed for resolution** | O-M4B-01 |
| KG-S6-15 | UI-06 hoãn | KB list/article | SEO | `KB-P*`, hydration | như trên | **Proposed for resolution** | O-M4B-12 |
| KG-S6-06 | contrast/narrator | Đo contrast các trang mới; narrator cần Owner | — | đo công cụ | contrast: có số đo; narrator: `NOT VERIFIED` nếu không chạy | **Partially addressable** | O-M4B-18 |
| KG-M6-08 | tense 2,56:1 (Light) | Chỉ đo lại; không đổi màu bánh xe | thấp | số đo | giữ OPEN trừ khi Owner quyết | **Regression-only** (D-M4B-11) | O-M4B-11 |
| KG-S6-16..19 | giới hạn Figma | Không liên quan code; ghi nhận khi dùng Figma | — | — | — | **Out of scope** | O-M4B-16 |
| KG-S6-21 | animation Auth chưa đo | Không đụng | — | — | — | **Out of scope** (giữ) | — |
| KG-F6-07 | og:image chỉ Landing | Không đổi | SEO | `LP-P*` | — | **Out of scope** | — |
| KG-F6-21 | hydration không trong CI | Không sửa CI trong M4b; Owner chạy local | — | `verify:hydration` local | chuyển M6/M7 hoặc quyết định riêng | **Deferred to M6/M7** | O-M4B-21 |
| D-M3-07 / D-S6-13 / O-M4-13 | giữ KG, mở M4b | M4b là bản thực hiện | — | — | — | Tham chiếu | O-M4B-01 |

---

## §7. Implementation Tasks

### 7.0 Quy ước chung (mọi subtask kế thừa, trừ khi ghi khác)

Đọc từng subtask theo 20 trường: (1) ID + scope; (2) Objective; (3) Dependencies; (4) Preconditions; (5) Current implementation; (6) Files to create; (7) Files to modify; (8) Preserve; (9) Steps; (10) Technical design; (11) Constraints; (12) Edge cases; (13) Tests; (14) Commands; (15) Expected result; (16) Acceptance criteria (checklist); (17) Evidence; (18) Commit; (19) Effort; (20) Blocking decisions & stop point. Các mục **14, 17, 18** dùng quy ước chung sau, mục nào khác ghi riêng trong từng subtask.

**Quy ước bổ sung cho task viết gọn (P1-09).** Điều kiện vào là các dependency đã đạt, quyết định liên quan đã có kết luận và gate trước đã được duyệt. Hiện trạng theo §1/§4. Chỉ tạo/sửa các file nêu ở task và test tương ứng §9. Nếu không ghi file mới thì không tạo thêm ngoài evidence. Thiết kế, constraints và edge cases kế thừa §2, §5, §10, §13. Expected result là UI hoặc tài liệu đúng objective và mọi AC của hàng tương ứng §15. Mỗi task cập nhật Matrix §3 bằng kết quả từng AC, lệnh, log và đường dẫn artifact theo §11. Dừng ở cổng §7/§14.5 hoặc khi có xung đột phạm vi. 1c chỉ ghi biên bản, 10–12 đối chiếu checklist và báo cáo. Task docs không tự tạo test UI.
**14 — Commands (chạy trong `frontend/`; `npm ci` một lần mỗi phiên):** targeted = `npx vitest run <file>`; group = `npm run format:check && npm run lint && npm run typecheck && npm test`; build = `npm run build` (gồm `build:prerender`; cần `VITE_API_BASE_URL`, `VITE_SITE_URL` như `.env.example`); coverage = `npm run test:coverage`; hydration = `npm run verify:hydration` (đo local tại 0, **Owner** xác nhận tại 8/11, Chromium khớp Playwright); E2E Default = `npm run test:e2e` và E2E Preview = `npx playwright test e2e/registration-consent.spec.ts` với cờ preview (**cần build xong, backend + Postgres, bản sao cô lập, local tại 0 và Owner/CI tại các gate**). `npm audit` ở đúng `backend/` và `frontend/` chỉ để ghi nhận, không xử lý trong M4b.

**17 — Evidence log schema:** Command · Working directory · Environment (OS, Node, npm, browser) · Commit SHA đang chạy · Ngày chạy · Exit code · Test counts (`Test Files`/`Tests`, E2E `passed/skipped`) · Kết quả · Artifact path · Limitations. Phân biệt SHA baseline / SHA mã nguồn cuối / SHA evidence / SHA của từng CI run; chỉ gán CI xanh khi có URL **và** SHA khớp. Không lưu credential, token, dữ liệu sinh thật trong ảnh/log (dùng hồ sơ mẫu "Người dùng mẫu"/dữ liệu giả).

**18 — Commit prefix** theo `git log`: `[feat]`, `[fix]`, `[test]`, `[docs]`, `[chore]`. Mỗi subtask một commit (hoặc tách khi có thay đổi hạ tầng token độc lập); **không tạo PR** giữa milestone.

**Preserve toàn cục (mục 8 của mọi subtask):** `frontend/src/features/chart/ui/ChartWheel/*` (hình học, tương tác), thuật toán và hợp đồng API, `widgets/auth-layout/*`, `features/landing/*`, `src/prerender/*` và `src/app/hydrate.ts` (trừ khi S6.4b.8 nêu rõ), `shared/config/registrationPolicy.ts`, `.env.example`, banner/`noindex` của `LegalDraft`, `package.json`, lockfile, `.github/**`, `backend/**`. Đường dẫn `AspectLegend` và `ChartZoomControls` được **xác nhận ở S6.4b.0** để kiểm tra phạm vi bất biến.

**Nhóm Owner review (stop points):** G1 = sau 1c (duyệt design/wireframe); **G-A** = sau 2d+3 (shell + Dashboard); **G-B** = sau 4c+5 (Profiles + Charts list); **G-C** = sau 6f (Chart Viewer); **G-D** = sau 9b (Settings, KB, Legal, System); **G-E** = sau 12 (nghiệm thu).

---

### S6.4b.0 — Re-baseline and comprehensive UI audit `[FE][DOC]`
1. **ID/scope:** S6.4b.0 · [FE][DOC]. 2. **Objective:** số liệu và ảnh baseline đúng tại HEAD; khởi tạo Evidence Matrix. 3. **Dependencies:** không. 4. **Preconditions:** Postgres/Docker/backend cho E2E (Owner); Chromium khớp Playwright cho hydration.
5. **Current:** B-03–B-07 (phân biệt số M4 với Matrix của HEAD). 6. **Create:** `docs/implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md`; thư mục `evidence/sprint6_m4b_before/`. 7. **Modify:** không. 8. **Preserve:** mọi bằng chứng M1–M4.
9. **Steps:** (a) cô lập bằng `git archive HEAD` ở thư mục ngoài repo, giữ nguyên đường dẫn tương đối FE/BE và bản sao evidence F5. Chạy mọi E2E tại đây vì `interpretation-responsive.spec.ts` ghi PNG/JSON vào archive F5. Dùng PostgreSQL test riêng. Ghi `git rev-parse`, `git status`, ghi SHA; (b) chạy lệnh §9.4 (format, lint, typecheck, `test:coverage`, build) và ghi số; (c) chạy cục bộ có log hoặc Owner/CI cung cấp E2E Default, Preview, `verify:hydration`; (d) tra CI run + SHA cho HEAD; (e) xác nhận đường dẫn `AspectLegend`, `ChartZoomControls`, `uiStore` flow; (f) chụp "before" cho mọi route §4.1 (1440/375/320, Light/Dark) + trạng thái chính (loading/empty/error nếu tái hiện được), dùng dữ liệu mẫu; (g) kiểm tra dead utilities (F-01) bằng lệnh quét và ghi danh sách; (h) kiểm tra invalidate query của mutation (profile/chart) để chuẩn bị Dashboard.
10. **Design:** Playwright tạm ngoài repo, manifest §10.1, dữ liệu mẫu. 11. Không sửa source, tests hay evidence lịch sử. 12. Phân biệt CI, chạy local, fixture, xác nhận Owner và trạng thái không tái hiện được. 13. Không tạo test sản phẩm. 14. §9.4 và chạy cả build, hydration, Default, Preview ở baseline. 15. Expected: baseline có SHA, bảng đo §10.3, manifest và ảnh before.
16. **AC:** [ ] HEAD/SHA ghi; [ ] số `Test Files/Tests` FE+BE và E2E ghi kèm lệnh và môi trường; [ ] URL+SHA CI hoặc `NOT VERIFIED`; [ ] đủ ảnh before theo manifest hoặc ghi rõ thiếu và lý do, không tính thiếu là PASS; [ ] diff archive F5 và evidence M1–M4 rỗng; [ ] danh sách dead utilities đối chiếu F-01; [ ] đường dẫn các component ghi trong Matrix.
17. **Evidence:** logs, manifest và `evidence/sprint6_m4b_before/`. 18. `[docs] record m4b baseline and before screenshots` sau khi được phép. 19. **Effort:** 2,0h ước tính. 20. D-M4B-01/20. Baseline có thể ghi CI `NOT VERIFIED` theo §16.2, không miễn CI cuối. **Stop:** trình Owner trước 1a.

### S6.4b.1 — Design direction, wireframes and Owner approval `[DOC]`

#### S6.4b.1a — Design direction & token plan
1. [DOC]. 2. Chốt quy tắc thị giác cho 5 nhóm trang và kế hoạch token. 3. Dep: S6.4b.0. 4. Pre: O-M4B-16/17. 5. **Current:** §1.4, §5. 6. **Create:** `docs/frontend/design/sprint6-m4b/Design_Direction.md`. 7. **Modify:** không. 8. Preserve: Design Direction M3/M4.
9. **Steps:** định nghĩa hai độ rộng nội dung (data/form-reading), thang `h1/h2/label/body` dùng token **đã có**, bảng thay thế utility chết → token, scope `[data-app-layout]` (giá trị mirror `[data-marketing-layout]`), vùng chạm 44px, bảng motion §5.3 rút gọn, quy tắc empty/loading/error thống nhất, quy ước Dark/Light.
10. **Design:** mỗi giá trị màu mới (nếu có) phải có số đo tương phản cả hai theme (≥4,5:1 chữ, ≥3:1 UI); không hard-code màu khi đã có token. 11. Không đổi `accent-primary`, `text-muted`. 12. Edge: chọn cỡ cho alias heading-xs và kiểm hồi quy M3/M4. 13. Tests: không. 15. Expected: tài liệu duyệt được.
16. **AC:** [ ] bảng thay thế utility chết có cho cả 17 file và 2 tham chiếu variable; [ ] token mới (nếu có) có số đo cả hai theme; [ ] bảng motion đủ cột; [ ] không mâu thuẫn DS §17.
17. Evidence: file + bảng đo. 18. `[docs] add m4b design direction`. 19. **1,5h**. 20. Áp dụng D-M4B-17, rà O-M4B-15/16 ở G1. Stop: cùng 1b.

#### S6.4b.1b — Low-fidelity wireframes
1. [DOC]. 2. Wireframe cho App shell, Dashboard, Profiles (list/form/dialog), Charts list, Viewer (desktop+mobile jump nav), Settings, KB, Legal, System. 3. Dep: 1a. 6. **Create:** `docs/frontend/design/sprint6-m4b/Wireframes.md` (+ ảnh trong `evidence/sprint6_m4b_design/`). 9. Steps: ASCII/markdown wireframe mỗi trang ở 1440 và 375; thứ tự focus; trạng thái loading/empty/error; Stitch/Figma chỉ khi Owner chọn (O-M4B-16). 10. Ghi thứ tự DOM Viewer theo G1 gốc và ngoại lệ chuyển chú giải tĩnh trong phụ lục W09 (6c). 11–12. Không thêm hành vi mới ngoài §6; edge: tên dài, tên có dấu, hồ sơ nhiều.
13–14. Không test. 16. **AC:** [ ] mỗi route §4.1 trong phạm vi có wireframe desktop+mobile; [ ] ghi rõ phần chỉ-trình-bày vs hành vi mới; [ ] ghi chú dữ liệu nào hiển thị/không (Dashboard). 17. Evidence: file. 18. `[docs] add m4b wireframes`. 19. **2,5h**. 20. Đối chiếu §16.1, xác nhận wireframe tại G1. Stop: cổng G1.

#### S6.4b.1c — Owner approval gate G1
[DOC] · Owner duyệt hướng thiết kế + wireframe, chốt O-M4B-01..17 liên quan. **AC:** [ ] biên bản duyệt (ngày, người, khối đã duyệt) trong `Design_Direction.md`; [ ] mỗi quyết định có trạng thái. Trạng thái bằng chứng `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` cho tới khi Owner xác nhận. **Effort:** 0,5h (agent) + Owner review. **Không bắt đầu S6.4b.2 trước G1.**

### S6.4b.2 — Shared primitives, AppLayout and navigation `[FE]`

#### S6.4b.2a — Foundation: sửa utility chết và thang chữ
1. [FE]. 2. Loại bỏ F-01; thang chữ nhất quán. 3. Dep: G1. 4. Pre: O-M4B-17. 5. **Current:** 36 lần dùng 5 tên (§1.4). 6. **Create:** test bảo vệ `frontend/src/app/styles/typography-utilities.test.ts` (tên đề xuất). 7. **Modify:** `router.tsx`, `pages/app/page.tsx`, `profiles/page.tsx`, `profiles/new/page.tsx`, `profiles/edit/page.tsx`, `charts/page.tsx`, `charts/detail/page.tsx`, `EmptyState.tsx`, `HouseTable.tsx`, `SelectionDetail.tsx`, `ChartViewerShell.tsx`, `LegalDraft.tsx`, `BirthProfileForm.tsx`, `PlanetTable`, `AspectTable`, `AspectFilterChip`, `tailwind.config.ts` và test liên quan. 8. Preserve: API props `EmptyState`; copy.
9. **Steps:** theo bảng của 1a thay `text-display-sm` → token `heading-lg` (h1 trang), `text-body-base` → `text-body-md`, `text-h3` → `text-heading-sm`/`label` (xác nhận cỡ thực tế bằng số đo); cập nhật snapshot/assert class nếu test đang kiểm; viết test quét `src` cho `text-(display|heading|body|data)-<name>` và `text-h3` và đối chiếu khoá `fontSize` trong `tailwind.config.ts`. Xử lý cả `body-xs`, alias `heading-xs` và hai variable theo §5. Đối chiếu CSS build, computed font size và line-height trên App/Auth/Landing cả hai theme.
10. **Design:** hiển thị thực tế đổi ở **mọi** trang vì trước đây rơi về cỡ mặc định → ảnh trước/sau bắt buộc; `EmptyState` là primitive dùng chung (không đổi props). 11. Chỉ sửa config trong phạm vi D-M4B-17. Giữ diff Wheel rỗng. 12. Edge: heading dài, Dark theme, 320px. 13. **Tests:** test quét; test component sửa; E2E không đổi selector (role/name). 15. Expected: `h1` đồng cấp ở mọi trang; test bảo vệ xanh.
16. **AC:** [ ] 0 class `text-display-sm|text-body-base|text-h3|text-body-xs` còn trong `src` (trừ test mô tả); [ ] cả năm utility đã xử lý, alias và variable resolve đúng, ảnh hồi quy M3/M4; [ ] test bảo vệ pass và **fail** khi thêm tên không tồn tại (ca âm); [ ] ảnh trước/sau các route bị ảnh hưởng; [ ] không thay đổi copy; [ ] group commands xanh.
17. Evidence: log, ảnh. 18. `[fix] replace undefined typography utilities with design tokens`. 19. **1,5h**. 20. Áp dụng D-M4B-17. Stop: trình Owner trước 2b.

#### S6.4b.2b — App-scope contrast tokens và Button variant
1. [FE]. 2. CTA/liên kết trong `AppLayout` đạt tương phản, không đổi Button toàn cục. 3. Dep: 2a. 4. Pre: O-M4B-17 (phạm vi token). 5. **Current:** F-02; mẫu `[data-marketing-layout]` đã có. 6. Create: không. 7. **Modify:** `app/styles/tokens.css` (selector `[data-app-layout]` + alias token), `tailwind.config.ts` (variant `app`, theo mẫu `marketing`), `shared/ui/Button/index.tsx` (class `app:` song song `marketing:`/`auth:`, **API props không đổi**), `Button.test.tsx`, `app/styles/tokens.test.ts`, `widgets/app-layout/index.tsx` (gắn `data-app-layout`), `shared/ui/Modal/index.tsx` và test portal.
8. Preserve: giá trị token Auth/Marketing; Button ngoài ba scope giữ token mặc định. 9. Steps: alias → selector → variant → mirror class → test không đổi ngoài scope → đo tương phản (Light/Dark): primary, hover, pressed (nền đặc, không opacity), link, viền input, focus ring. 10. Design: nếu Owner muốn đổi mặc định toàn cục (sau khi mọi layout đã scoped) thì tách quyết định/commit riêng. 11. Không đổi `accent-primary`/`text-muted`. 12. Edge: nút `size="sm"` 36px trong app (nâng `h-hit-area` ở nơi là điều khiển chính); `#modal-root` là sibling của root. Truyền app scope tới wrapper trong portal qua context theo layout gọi, không gắn cho dialog ngoài App. Kiểm computed color action, danger và ring hai theme. 13. **Tests:** `tokens.test.ts` (giá trị + contrast cả hai theme), `Button.test.tsx` (ngoài scope không đổi), test `Modal` portal.
16. **AC:** [ ] nút/link trong `AppLayout` ≥4,5:1 (đo, bảng số); [ ] focus ring ≥3:1; [ ] Button ngoài `auth|marketing|app` không đổi (test); [ ] Dialog/portal đúng màu; [ ] không đổi API props.
17. Evidence: bảng contrast + log. 18. `[feat] add app layout action tokens scoped to app shell`. 19. **2,0h**. 20. Áp dụng D-M4B-17. Stop: kiểm scope và contrast trước 6a.

#### S6.4b.2c — AppLayout navigation, active state (KG-S6-12)
1. [FE]. 2. Mục "Bảng điều khiển" tới `/app` bằng SPA với trạng thái active. 3. Dep: 2b. 4. Pre: **D-M4B-05 đã chốt, cần G1**. 5. **Current:** `href="/"` ×2 (`widgets/app-layout/index.tsx` ~83, ~167). 7. **Modify:** `widgets/app-layout/index.tsx`, `AppLayout.test.tsx`, `e2e/layout.spec.ts`. 8. Preserve: sidebar collapse, khối `UserMenu`, header M3.
9. Steps: `NavLink to="/app" end`; `aria-current="page"`; mỗi mục đồng nhất; đóng drawer khi chọn; kiểm `sidebarCollapsed` hiển thị nhãn/tooltip. 10. Design: nhãn chỉ-icon khi thu gọn phải có tên truy cập. 11. Không thêm route. 12. Edge: `/app/charts/:id` active mục "Lá số"; reload `/app`. 13. Tests: component (đích `/app`, active, drawer đóng), E2E click từ `/app/profiles` về dashboard không reload.
16. **AC:** [ ] link tới `/app` không full reload (E2E); [ ] đúng một mục `aria-current`; [ ] collapsed state có tên truy cập; [ ] M3 header không hồi quy.
17. Evidence: log + ảnh. 18. `[fix] route dashboard navigation to /app with active state`. 19. **1,0h**. 20. Áp dụng D-M4B-05. Stop: G-A.

#### S6.4b.2d — Mobile drawer focus management (KG-S6-13)
1. [FE]. 2. Drawer có focus trap, Escape, trả focus, khoá cuộn nền. 3. Dep: 2c. 4. Pre: **D-M4B-06 đã chốt, cần G1**. 5. **Current:** khối `fixed` thuần, `TODO(Core)`. 7. **Modify:** `widgets/app-layout/index.tsx`, test, `e2e/layout.spec.ts` (mobile). 8. Preserve: `uiStore.mobileDrawerOpen`.
9. Steps: dùng `useFocusTrap` và `useMountAnimation` như `Modal`; vai trò `dialog` modal (hoặc `navigation` trong overlay) theo thiết kế đã duyệt; focus vào mục đầu/nút đóng khi mở; Escape đóng; trả focus về nút Menu; khoá cuộn; đóng khi đổi route. 10. Design: reduced motion → không animation. 11. Không thư viện mới. 12. Edge: resize lên ≥ `lg` khi đang mở; Back; nhấn Escape khi dialog khác mở; Safari iOS cuộn nền. 13. Tests: component + E2E 375px (Tab/Shift+Tab, Escape, restore).
16. **AC:** [ ] Tab không thoát khỏi drawer khi mở; [ ] Escape đóng và focus về nút Menu; [ ] cuộn nền bị khoá; [ ] reduced motion không animation; [ ] header M3 không hồi quy.
17. Evidence: log + biên bản bàn phím Owner. 18. `[feat] add focus management to app mobile drawer`. 19. **1,5h**. 20. Áp dụng D-M4B-06. Stop: G-A.

### S6.4b.3 — Dashboard redesign `[FE]`
1. [FE]. 2. Thay stub bằng Dashboard dùng được (phương án B). 3. Dep: 2c. 4. Pre: D-M4B-02/03 đã chốt, cần G1; wireframe đã duyệt (G1). 5. **Current:** `pages/app/page.tsx` stub (F-08). 6. **Create:** `frontend/src/features/dashboard/ui/*` và `features/dashboard/index.ts` (**tên đề xuất, xác nhận với kiến trúc/ESLint boundaries trước khi tạo**; phương án thay thế: gắn trong `pages/app/` nếu boundaries không cho). 7. **Modify:** `pages/app/page.tsx`, `pages/app/page.test.tsx` (nếu có), `e2e/smoke.spec.ts` hoặc spec mới `e2e/dashboard.spec.ts`. 8. Preserve: `useBirthProfilesQuery`, `useChartsQuery` (không sửa), route, ProtectedRoute.
9. **Steps:** (a) trạng thái người dùng từ hai query `{pageSize:3, sortBy:"createdAt"|"calculatedAt", order:"desc"}`; (b) khối "Bắt đầu" theo trạng thái (không hồ sơ / có hồ sơ chưa có lá số / đã có lá số) trỏ tới **route hiện có** (`/app/profiles/new`, `/app/profiles`, `/app/charts/:id`); (c) danh sách gần đây với Skeleton chiều cao cố định, lỗi từng khối + Thử lại, empty lần đầu; (d) tiêu đề dùng `displayName` nếu có; (e) motion: one-shot entrance (không ẩn dữ liệu).
10. **Design:** không dữ liệu sinh đầy đủ; không thống kê/biểu đồ; chỉ nhãn/nơi/ngày tính; xác minh mutation invalidate (`birthProfileKeys.lists()`/`chartKeys.lists()` theo prefix) để Dashboard không stale sau tạo/xoá — nếu không phủ, ghi nhận và xử lý bằng `invalidateQueries` trong task (không đổi API); `QueryClient` giữ nguyên (không `staleTime` mới). 11. Không API mới, không `staleTime` global. 12. Edge: lỗi riêng từng query không xoá dữ liệu khối còn lại, cache sau logout/login, hồ sơ cuối bị xoá nhưng lá số vẫn còn (`SetNull`, label có thể null), không chỉ dựa số hồ sơ để chọn CTA, lỗi một trong hai query; tên rất dài; 0/1/3+ mục; user vừa xoá hết; 401 giữa chừng (interceptor hiện có). 13. **Tests:** component theo trạng thái (loading/empty/error/data), hành động trỏ đúng route, không gọi API khi chưa auth, E2E real-backend: tài khoản mới → empty → tạo hồ sơ → thấy trong Dashboard.
15. Expected: Dashboard hữu ích với dữ liệu thật. **AC:** [ ] không còn "Placeholder"; [ ] đúng `h1`; [ ] mọi liên kết tới route hiện có; [ ] ≤2 request danh sách khi cache lạnh, ghi riêng cache ấm, retry và bootstrap, 0 request profile/chart khi chưa xác thực; [ ] không dữ liệu sinh đầy đủ trên màn; [ ] 4 trạng thái có test cùng partial error và 0 hồ sơ còn lá số; [ ] cache invalidate đúng sau tạo/xoá; [ ] 320px không tràn ngang.
17. Evidence: ảnh Light/Dark ×3 viewport, log Network, log test. 18. `[feat] redesign dashboard with existing profile and chart data`. 19. **3,5h**. 20. Áp dụng D-M4B-02/03. Stop: **G-A**.

### S6.4b.4 — Birth Profiles and dialogs redesign `[FE]`

#### S6.4b.4a — Profiles list · W03
2. Dò tên và thao tác đúng hồ sơ trên từng hàng. 3. Dep: 2a, 2b. 4. [W03 đã duyệt](../frontend/design/sprint6-m4b/Wireframes.md#w03-profiles). 5. Current: lưới tại `pages/app/profiles/page.tsx`. 7. Modify: trang này, `page.test.tsx`, `e2e/birth-profile.spec.ts` khi cần. Có thể tách thẻ trình bày trong `features/birth-profile/ui/*`. 8. Giữ query/mutation, thứ tự, `PAGE_SIZE=10`, dialog tính/xóa và đích sửa.
9. Áp dụng §5.4 cho danh sách và sáu skeleton. Giữ `fullName ?? label`, ngày, giờ chỉ khi biết và có giá trị, nơi sinh. Tách Xóa khỏi Tính lá số và Sửa. Giữ CTA tạo mới tới `/app/profiles/new`. Khi tổng >10 dùng Trang trước · Trang n · Trang sau. Giữ tên truy cập của nút gắn với hồ sơ.
12–13. Component test loading, empty, error/retry, success. Kiểm 0/1/6/10/11 hồ sơ, tên dài có dấu, địa danh dài, thiếu giờ, trang đầu/cuối và xóa mục cuối. E2E `birth-profile.spec.ts` dùng role/name, kiểm mở đúng hồ sơ ở W05/06/07 và focus sau đóng dialog. Giữ assertion cũ.
16. **AC** [ ] Một hồ sơ mỗi hàng, đúng ba bố cục §5.4 và §10.1, không cắt chữ hoặc tràn ở 320px. [ ] Thao tác, phân trang và bốn trạng thái đúng baseline. [ ] Focus từ tạo mới qua Tính lá số → Sửa → Xóa theo từng hàng rồi phân trang, không thêm điểm Tab cho thẻ. [ ] Contrast đạt, vùng chạm ≥44×44px, test hồi quy xanh.
17. Evidence: ảnh + số đo §10.1 và log Matrix §11. 18. `[feat] redesign birth profiles list`. 19. **2,0h**. 20. Stop: trình Owner cùng 4b/4c (G-B).

#### S6.4b.4b — Profile form (create/edit)
2. Giải quyết UI-04 phần form. 3. Dep: 4a. 5. Current: wizard 2 bước, F-06. 7. Modify: `BirthProfileForm.tsx`, `LocationSearchField.tsx` (chỉ trình bày), `new/page.tsx`, `edit/page.tsx`, test và `e2e/birth-profile.spec.ts` (nếu cần cập nhật có chủ đích). 8. Preserve: Zod schema, `isBirthTimeKnown` logic, hành vi place autocomplete và timezone, payload, thông điệp lỗi.
9. Steps: cột form tối đa ≈ 40–45rem; stepper "Bước n/2"; một kiểu nhãn duy nhất; trợ giúp/lỗi liên kết `aria-describedby` giữ; checkbox "biết giờ sinh" cạnh ô giờ; khi bỏ chọn ô giờ vô hiệu có giải thích bằng chữ (không dùng chỉ màu); nút Quay lại/Hoàn tất 44px; trạng thái pending/lỗi server/Alert thành công giữ nội dung. 10. Design: `input type=date` giữ native (locale do trình duyệt; ghi nhận ở KG nếu Owner muốn định dạng cố định — thuộc O-M4B-07). 11. Không đổi validation. 12. Edge: giờ chưa biết, nơi sinh vĩ độ cao (policy backend giữ), mất mạng khi tìm địa danh, quay lại bước 1 giữ dữ liệu. 13. Tests: component (hai bước, lỗi), E2E tạo/sửa hồ sơ, bàn phím.
16. **AC:** [ ] bề rộng form ≤ ngưỡng đã duyệt (đo ở 1440); [ ] dữ liệu giữ khi Back; [ ] không đổi payload (test so sánh); [ ] nhãn đồng nhất (ảnh); [ ] axe 0 vi phạm; [ ] focus về lỗi đầu tiên khi submit sai (giữ hành vi hiện có nếu có).
17. Evidence: ảnh bước 1/2 ×2 theme ×3 viewport. 18. `[feat] redesign birth profile form layout`. 19. **3,0h**. 20. Theo mặc định O-M4B-07.

#### S6.4b.4c — Calculate Chart dialog và Delete Profile confirmation
2. Dialog nhất quán, trạng thái rõ. 3. Dep: 4a. 5. Current: `CalculateChartDialog.tsx` (163 dòng), `Modal` xoá trong `profiles/page.tsx` (~202–251). 7. Modify: hai thành phần trên + test. 8. Preserve: `Modal` API, `useFocusTrap`, logic tính/xoá, mã lỗi.
9. Steps: tiêu đề/mô tả, nút chính/phụ đúng cấp, pending khoá nút, lỗi trong dialog (`role=alert`), focus ban đầu hợp lý, trả focus về nút gọi; chọn hệ nhà (Placidus/Whole Sign) trình bày rõ. 12. Edge: lỗi 429/mạng khi tính; double-submit; Escape khi pending. 13. Tests: component + E2E tính lá số.
16. **AC:** [ ] focus restore đúng, có đích fallback khi xoá mất nút gọi; [ ] pending chặn gửi trùng; [ ] không đổi hành vi nghiệp vụ; [ ] reduced motion.
18. `[feat] redesign chart calculation and profile delete dialogs`. 19. **1,5h**. 20. Stop: **G-B**.

### S6.4b.5 — Charts List redesign · W08 `[FE]`
2. Nhận diện từng lần tính và mở đúng lá số. 3. Dep: 2a, 2b. 4. [W08 đã duyệt](../frontend/design/sprint6-m4b/Wireframes.md#w08-charts). 5–7. Đổi lưới tại `pages/app/charts/page.tsx`, `features/chart/ui/ChartList/{ChartList,ChartListItem}.tsx`. Cập nhật test trang, `ChartList.test.tsx` và `e2e/chart-list.spec.ts` khi cần. 8. Giữ hai query, giới hạn lookup 100, `resolveChartProfileLabel`, định dạng, cache, phân trang và đích `/app/charts/:chartId`.
9. Áp dụng §5.4. Một hàng gồm tên hoặc nhãn dự phòng, badge hệ nhà, thời điểm tính và liên kết phụ Xem lá số. Giữ list/listitem, h2, time, tên truy cập và trạng thái busy. Sáu skeleton khi tải đầu, chỉ thay tên bằng skeleton khi chờ lookup. Yêu cầu 12, dùng `effectivePageSize = serverPageSize || PAGE_SIZE`. Chỉ hiện Trước · Trang n / N · Sau khi tổng vượt kích thước hiệu dụng. Giữ khóa biên và khóa cả hai nút lúc chờ placeholder. Đánh dấu trang hiện tại bằng `aria-current`.
12–13. Component và E2E kiểm 0/1/12/13 lá số, kích thước server khác 12, tên dài, cùng tên khác lần tính, lookup trễ/lỗi/đã xóa/chưa xác định. Kiểm lỗi tải đầu, retry, về trang đầu, lỗi đồng bộ kèm dữ liệu đệm, trang vượt phạm vi và về trang cuối. So URL đúng ID, thứ tự Tab và hồi quy W09.
16. **AC** [ ] Một lá số mỗi hàng đúng §5.4 và §10.1, không tràn ở 320px. [ ] Tên dự phòng và trạng thái tải/lỗi đúng, không đổi API. [ ] Phân trang đúng server, biên và placeholder. [ ] Chỉ liên kết Xem lá số mở W09, giữ ngữ nghĩa và thứ tự focus. [ ] Vùng chạm ≥44×44px, contrast đạt và test hồi quy xanh.
17. Evidence: ảnh + số đo §10.1 và log Matrix §11. 18. `[feat] redesign charts list`. 19. **2,5h**. 20. Stop: **G-B**.

### S6.4b.6 — Chart Viewer and Interpretation redesign `[FE]` (rủi ro cao nhất)
**Ràng buộc 6a–6f theo [G1 Amendment](../frontend/design/sprint6-m4b/G1_Amendment_W09.md).** Giữ `ChartWheel/*`, props và logic của `onViewOnChart`, `panelRef`, `filterPlanetKey`, `zoom`, `userChoice`. Giữ thứ tự section và Tab. Ngoài chèn jump nav, chỉ di chuyển chú giải tĩnh trong lớp bao theo 6c. Không tạo cảnh báo hoặc suy luận từ `isHouseDataAvailable=false`.

#### S6.4b.6a — Summary/header và trạng thái trang
2. Header lá số rõ, trạng thái đầy đủ. 3. Dep: 2b. 5. Current: `detail/page.tsx` (`h1` ~258, states ~35/152–169), Card tổng quan ~260–280 (F-05). 7. Modify: `detail/page.tsx`, `ChartViewerShell.tsx` (khối tổng quan), test. 8. Preserve: `headingRef`+focus (~52, ~162), 404/lỗi/skeleton logic.
9. Steps: gom metadata (hệ nhà, thời điểm tính, **tên hồ sơ nếu dữ liệu hiện có**) thành hàng gọn; "Phiên bản engine" đưa thành thông tin phụ nhỏ hơn (không xoá, theo O-M4B-10); liên kết quay lại (đích hiện tại "← Hồ sơ sinh" — **giữ đích**, chỉ đổi trình bày, ghi nhận đề xuất đổi đích là hành vi mới); focus ring của `h1` sau tải: giữ cơ chế, đảm bảo ring không "đóng khung gây hiểu nhầm" (dùng `focus-visible`/outline nhất quán, xác nhận không phá a11y). 12. Edge: 404, lỗi, partial data, tải chậm. 13. Tests: component states + `chart.spec.ts`.
16. **AC:** [ ] 7 trạng thái có test (`loading`, `not-found`, `forbidden`, `connection`, `server`, `invalid-data`, `ready`); [ ] focus đến `h1` sau tải khi không có đích hash hợp lệ; [ ] nhãn đạt contrast; [ ] không thêm thông báo dữ liệu mới. [ ] Metadata gọn một hàng khi đủ chỗ, không cắt tên dài hay cảnh báo. Đo y khung Wheel trước và sau, xác nhận lại sau 6c.
18. `[feat] redesign chart viewer summary and page states`. 19. **2,0h**.

#### S6.4b.6b — Layout và mobile architecture (jump links)
2. Đối chiếu Wheel và từng bảng khi đủ chỗ, tới Diễn giải nhanh khi hẹp. 3. Dep: 6a. 4. Pre: G1 và phụ lục W09 đã duyệt. 5. Current: F-04, ngưỡng cao cứng 1000px. 7. Modify: `ChartViewerShell.tsx`, `ChartViewerShell.test.tsx`, `interpretation-responsive.spec.ts`. Tạo `features/chart/ui/ChartSectionNav/ChartSectionNav.tsx` và test (tên đề xuất). 8. Giữ lưới §6.2 và thứ tự section.
9. Đo khối trái không bị kéo giãn, gồm padding, switch, Wheel, chú giải và chi tiết. Áp dụng §6.2, đo lại sau resize, font load, đổi sidebar, zoom, bật/tắt đường hoặc thay lựa chọn. Tránh vòng lặp layout, dọn listener/observer khi unmount. Giữ cột phải trong luồng trang, không ghim riêng Wheel.
Gắn `id` ổn định cho section (Tổng quan, Bánh xe, Hành tinh, Nhà, Góc chiếu, Diễn giải); thanh jump links (hiện khi container <1010px) dạng `nav aria-label` ghim dưới header 64px. Hàng đầu Tổng quan · Bánh xe · Diễn giải, hàng sau Hành tinh · Nhà · Góc chiếu. Cho wrap ở 320px. `scroll-margin-top` bù cả header và chiều cao nav thực. Sau khi nhảy, chuyển focus vào heading đích (`tabIndex=-1`) và tôn trọng reduced motion (không `smooth`); hash chỉ cục bộ (`#chart-section-…`), **không** route/search param mới; không unmount nội dung. 10. Design: đo ngưỡng 1010px — xác nhận tại 768/1024/1280 đúng một/hai cột; ghi bảng. 11. Không tabs. 12. Edge: dữ liệu nhà không có (ẩn mục "Nhà" **chỉ khi section không render theo code hiện có**; không tự suy luận), sau lazy load ưu tiên hash hợp lệ thay cho focus h1, nếu thiếu đích fallback h1, chỉ hiện link tới section có render, refresh với hash, Back/Forward, zoom bánh xe đang bật, lọc theo hành tinh. 13. Tests: component thanh; E2E 375px nhảy tới Diễn giải 1 thao tác, giữ `zoom`/chọn hành tinh/`expandedIds`.
16. **AC:** [ ] tới Interpretation bằng **1 thao tác** (đo, so với baseline cuộn); [ ] focus đúng heading đích; [ ] refresh và Back/Forward giữ focus đúng khi section tải trễ hoặc vắng; [ ] state `zoom`, chọn hành tinh, mục mở không mất; [ ] không tràn ngang 320px; [ ] hash không đổi route; [ ] `interpretation-responsive.spec.ts` không giảm. [ ] Đúng hai nhánh vừa/không vừa, ghim/nhả đúng sau thay đổi nội dung và khi tới Diễn giải. Cập nhật RS-L1, kiểm thứ tự DOM và RS7/RS8 ngay tại 6b. Thay kiểm class `min-height:1000px` bằng kiểm hành vi tương đương theo §6.2, giữ kiểm hình học và thứ tự.
17. Evidence: số đo khoảng cuộn trước/sau (px hoặc số thao tác), ảnh, log E2E. 18. `[feat] add section navigation to chart viewer on narrow layouts`. 19. **3,0h**. 20. D-M4B-09, D-M4B-10, phụ lục W09.

#### S6.4b.6c — Wheel container, legend, zoom controls (chỉ trình bày)
2. Tối ưu khung bánh xe. 3. Dep: 6b. 5. `AspectLegend` và `ChartZoomControls` đều ở `ChartWheel/*`. 7. Chỉ wrapper hiện có tại `ChartViewerShell.tsx` và test bên ngoài Wheel. 8. Giữ DOM nội bộ Wheel, SVG, props, màu, zoom min/max, interaction và ARIA.
9. Steps: giảm padding thừa, đặt switch? → zoom? → Wheel → AspectLegend? → SelectionDetail theo DOM lớp bao. Dùng mẫu nét và nhãn sẵn có, cho wrap, giữ tính chất, mô tả và đủ loại đang vẽ khi bật. Không thêm nút. Đo hit area zoom ≥44px, kiểm tra legend mobile. 11. **Không đổi màu bánh xe** (O-M4B-11). 12. Edge: zoom 200%/trình duyệt, cuộn ngang có chủ đích trong khung zoom. 13. Tests: component + snapshot hình học **không đổi** (kiểm chứng bằng test hiện có của ChartWheel chạy xanh và diff không chạm thư mục).
16. **AC:** [ ] `git diff` không chạm `ChartWheel/*`; [ ] test ChartWheel hiện có xanh; [ ] zoom hoạt động như baseline; [ ] KG-M6-08 đo lại cả hai theme. Nếu dưới 3:1 gửi Owner xem xét ngoại lệ riêng. Chỉ ghi ACCEPTED GAP khi có xác nhận. [ ] Kiểm thứ tự, switch bật/tắt và không có đường. Đo lại y theo §10.3, chiều cao và điều kiện ghim khi chú giải xuống dòng.
18. `[feat] refine chart wheel container, legend and zoom presentation`. 19. **1,5h**.

#### S6.4b.6d — Planet/House/Aspect tables
2. Bảng/thẻ dễ đọc. 3. Dep: 6b. 5. Current: `PlanetTable`, `HouseTable`, `AspectTable`, `SelectionDetail`; `isTable` ở 640px. 7. Modify: các file này + test. 8. Preserve: chọn hàng/`selectedKey`, `layout="table|cards"`, dữ liệu, thứ tự cột, nhãn, `isHouseDataAvailable` xử lý hiện có.
9. Steps: số liệu IBM Plex Mono `tabular-nums`, hàng kẻ nhẹ, căn cột, tiêu đề cột sticky chỉ nếu không phá cuộn; thẻ mobile giữ đủ thông tin; vùng chạm hàng ≥44px nếu có chọn; `scope`/`caption` đúng. 12. Edge: tên dài, nhiều góc chiếu, nghịch hành, không có dữ liệu nhà (**giữ đúng trạng thái đang hiển thị**, không giải thích nguyên nhân). 13. Tests: component + `chart.spec.ts`.
16. **AC:** [ ] đủ cột/giá trị như baseline (test snapshot dữ liệu); [ ] chọn hàng đồng bộ wheel/interpretation (test cũ xanh); [ ] 320px không tràn ngang ngoài vùng cuộn chủ đích; [ ] contrast. [ ] Dữ liệu ≥14px, hàng chọn ≥44px. Đối chiếu Wheel khi cuộn lần lượt tới hành tinh, cusp/góc và góc chiếu, cả khi chọn/lọc làm đổi chiều cao.
18. `[feat] improve chart data tables readability`. 19. **2,5h**.

#### S6.4b.6e — Interpretation panel hierarchy
2. Đọc dài dễ hơn, điều hướng giữ nguyên. 3. Dep: 6b. 5. Current: `InterpretationPanel.tsx`, `InterpretationOverview.tsx`, `InterpretationItem.tsx`. 7. Modify: các file này, `InterpretationItem.test.tsx` và test panel/E2E liên quan. 8. Preserve: `expandedIds`, đồng bộ `selectedPlanetKey`, imperative handle, nội dung diễn giải, disclaimer đã duyệt.
9. Thực hiện §6.3 trong từng `dl`, dùng tiêu đề riêng và căn trên. Thử từ 984px **bên trong mục** sau padding (2 × 480 + 24), đo hai phía và xác nhận tại G-C. Giữ `h2/h3/h4`, nhãn chọn ngoài màu, hành động sau hai phần. Không tạo thẻ lồng hoặc ẩn bớt đoạn dài. 12. Giữ quy tắc `PartRow` với `byHouse=null` hoặc `HOUSE_DATA_UNAVAILABLE` ẩn phần nhà, các phần thiếu khác vẫn dùng `itemMissing` theo logic cũ. Giữ điều kiện disclaimer và focus sau “Xem trên biểu đồ”.
13. Test component và `interpretation.spec.ts`, `interpretation-responsive.spec.ts` với một/nhiều mục mở, cặp đầy đủ, Cung Mọc, thiếu nhà, thiếu nội dung, đoạn dài và zoom 200%. Cập nhật guard 14px/leading-relaxed sang 16px/1,6, giữ guard 65ch và đo computed style.
16. **AC:** [ ] không đổi nội dung (test so sánh chuỗi); [ ] disclaimer hiển thị như trước; [ ] focus/aria mục giữ; [ ] đo độ rộng dòng. [ ] Panel phủ chiều rộng Viewer, hai phần cạnh nhau khi vừa và xếp dọc khi hẹp. Một phần không để cột trống. Từng đoạn ≤65ch, Inter 16px/1,6, không cắt hoặc tràn.
18. `[feat] improve interpretation panel readability`. 19. **2,5h**.

#### S6.4b.6f — Viewer tests/E2E hardening
2. Bảo vệ hồi quy Viewer. 3. Dep: 6a–6e. 7. Modify/Create: `ChartViewerShell.test.tsx`, `ChartSectionNav.test.tsx`, `e2e/chart.spec.ts`, `e2e/interpretation.spec.ts`, `e2e/interpretation-responsive.spec.ts`. 9. Steps: ca bổ sung cho jump nav, focus, state preservation, 320/375/768/1024/1440, unknown birth time, dữ liệu nhà không có (theo dữ liệu hiện có), vĩ độ cao (theo fixture hiện có nếu có; nếu không có fixture thì ghi `NOT VERIFIED`, **không** tự tạo logic). 13–14. Thêm ca hash, focus âm, ngưỡng 639/640 viewport, 1009/1010 container, chiều cao 999/1000, kiểm diff archive F5 rỗng. Chạy bản sao cô lập như 0. Chỉ tách output spec khi Owner cho phép. Targeted + group + E2E Default (Owner/CI).
16. **AC:** [ ] test không giảm so với baseline; [ ] có ca âm cho thứ tự focus; [ ] E2E Viewer xanh.
Kiểm 6b–6e cùng nhau ở hai theme. Đo cả 767/768 viewport, 1280 với sidebar mở/thu, 1366×768, 1440×900 và 1440×1000. Tại 999/1000 kiểm theo chiều cao thực. Thử chiều cao vừa khít, thiếu 1px, chuyển hai chiều sau đổi nội dung. Kiểm 983/984px bên trong mục, ghi ngưỡng cuối nếu cần điều chỉnh. [ ] Có ảnh và số đo §10.3, log focus, state, sticky và đọc trước G-C. Không ghi đè archive cũ.
18. `[test] cover chart viewer navigation and responsive behavior`. 19. **2,0h**. 20. Stop: **G-C** (Owner duyệt Viewer bằng ảnh + thao tác thủ công).

### S6.4b.7 — Settings redesign `[FE]`
2. Phân cấp tài khoản và vùng nguy hiểm. 3. Dep: 2a, 2b. 5. Current: `settings/page.tsx`. 7. Modify: file + test + `e2e/account-delete.spec.ts` (chỉ nếu selector đổi hợp lệ). 8. Preserve: toàn bộ workflow xoá (mật khẩu, tick, pending, lỗi 403/429, dọn cache, điều hướng `/login`), `noindex` (nếu có theo code), `submitting` ref.
9. Steps: nhóm "Tài khoản" (nội dung hiện có) và "Vùng nguy hiểm" tách; cảnh báo hậu quả rõ; focus restore khi huỷ/lỗi; nút nguy hiểm đúng token `danger`; không thêm tuỳ chọn mới. 12. Edge: mật khẩu sai nhiều lần (limiter), mạng lỗi. 13. Tests: component, `account-delete.spec.ts` xanh.
16. **AC:** [ ] E2E xoá tài khoản giữ nguyên; [ ] focus restoration; [ ] 320px; [ ] không thêm field/endpoint.
18. `[feat] redesign settings and danger zone presentation`. 19. **2,0h**.

### S6.4b.8 — Knowledge Base redesign `[FE]`
Quy tắc: giữ nội dung Markdown, metadata, canonical, `KB-P01..P11`, `shouldHydrate`, sitemap 17, robots, không `og:image` ở file KB. Mọi thay đổi `src/prerender/*` **không được phép** (nếu cần → Open Question).
#### S6.4b.8a — W11 · Thư viện, bộ lọc và lưới bài viết (UI-06)
2. Đưa bài đầu lên sớm và giúp người đọc chọn bài qua tiêu đề, mô tả và chủ đề. 3. Dep: 2a. 4. [G1 Amendment W11](../frontend/design/sprint6-m4b/G1_Amendment_W11.md) đã duyệt. 5. Hiện có lưới responsive, liên kết tiêu đề phủ thẻ và lọc phía client.
7. Phạm vi trong `frontend/src` gồm `pages/knowledge/page.tsx` (nhịp đầu trang), `features/knowledge-base/ui/{CategoryFilter,KnowledgeListView,ArticleCard}.tsx` và test liên quan. Bổ sung ca tại `frontend/e2e/knowledge-base.spec.ts` khi cần. Giữ nguyên Card/Grid dùng chung, MarketingLayout, manifest, slug, nội dung, metadata và thư viện hiện có.
8. Giữ nhóm sáu nút `role=group`, `aria-pressed`, `role=status` đếm, state cục bộ và URL. Reset trả focus về Tất cả. Giữ danh sách, tiêu đề h2 có liên kết, thời gian và thứ tự DOM. HTML prerender phải khớp lần render đầu của client.
9. Thực hiện theo [W11](../frontend/design/sprint6-m4b/Wireframes.md#w11-library) và §5.4.
   - **P0.** Lưới 3→2→1, gap và padding 20–24px, bo 12px. Đo 655/656 và 1007/1008px bề rộng lưới. Có thể giữ breakpoint cũ nếu đạt mục tiêu bề rộng thẻ và ghi số đo. Chiều cao tự nhiên, đều trong từng hàng. Badge → tiêu đề 12px → mô tả 8px. Giữ đủ chữ. Chỉ đẩy chân thẻ xuống đáy, chừa ≥16px trước đường kẻ và 12px tới ngày.
   - **P0.** Một link phủ thẻ, một điểm Tab. Hover có con trỏ hỗ trợ đổi viền Brass và nâng 2px, press trả vị trí, focus ring bao thẻ. Touch không hover. Reduced motion chỉ đổi màu và viền tức thì, giữ ring. Reveal chỉ dưới nếp gấp lần đầu, không phát lại khi lọc. Không giấu nội dung chờ JS.
   - **P1.** Thu gọn đầu trang theo Design Direction, tính cả padding layout. Nút lọc ≥44×44px, wrap và có tín hiệu chọn ngoài màu. Thêm năm icon Lucide trang trí trong badge theo tên chủ đề, giữ nhãn chữ. Không tạo request, thẻ chờ, ảnh bìa hoặc CTA phụ.

12–14. Test component `CategoryFilter`, `KnowledgeListView`, `ArticleCard` và E2E KB. Nếu đổi breakpoint, thay kiểm class cũ ở KB-U13 bằng kiểm tương đương cùng số đo E2E, giữ coverage ngữ nghĩa. Kiểm 15 bài, mỗi nhóm hiện 3, dữ liệu thử rỗng, reset, tên dài, click vùng trống và Enter tới đúng slug, một liên kết mỗi thẻ. Kiểm hai theme, 320px, zoom 200%, touch, reduced motion và trang prerender khi tắt JS. Chạy build, `KB-P01..P11` và `verify:hydration` theo §9.4.
16. **AC** [ ] Lưới tái bố trí theo chiều rộng, không gắn cứng số hàng hay chủ đề, không cắt chữ hoặc tràn ngang. [ ] Đạt P0/P1, đủ icon và ngày căn đáy từng hàng, contrast và focus đạt §10. [ ] Bộ lọc, đếm và điều hướng giữ hành vi. [ ] Đủ bài khi tắt JS, `KB-P01..P11` PASS, 17 file KB không có `og:image`, hydration PASS do Owner xác nhận.
17. Ghi log, ảnh, số đo và kết quả vào Matrix §2–3, §7–11 và §13. Trình Owner cùng nhóm G-D.
18. `[feat] redesign knowledge base library list and filters`. 19. **2,0h**.

#### S6.4b.8b — Article reading page (UI-06)
2. Trang đọc dễ chịu. 3. Dep: 8a. 5. Current: `KnowledgeArticleView.tsx`, `pages/knowledge/detail/page.tsx` (`max-w-[65ch]`, 16px), `MarkdownRenderer.tsx`, `ArticleNotFound.tsx`. 7. Modify: các file trên + test. 8. Preserve: DOM Markdown render ở HTML prerender; liên kết "quay lại"; slug không tồn tại.
9. Steps: metadata gọn (nhóm, ngày cập nhật), khoảng cách tiêu đề/đoạn/danh sách/bảng/ảnh (ảnh `h-auto max-w-full`), liên kết bài kế tiếp/trước chỉ nếu **đã có**; mobile 16px+, ngắt từ dài. 12. Edge: bảng dài, từ không ngắt, ảnh lazy. 13. Tests: component, `KB-P*`, hydration.

**Áp dụng chung ở 8b, 9a và 9b.** Theo [phụ lục W12/W14–16](../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md), đặt lớp trang trí riêng sau nội dung, không sửa Landing hoặc các layout dùng chung để bật cung trên mọi route. Cắt nét ở mép viewport, bỏ khỏi cây trợ năng và thứ tự Tab, không chặn con trỏ. Kiểm §10.1 và §5.3 trên cả hai theme. Giữ W13, W17 và các route khác ngoài phạm vi họa tiết.

16. **AC 8b.** [ ] Cột đọc theo §5.4, mục tiêu 60–75 ký tự/dòng desktop, mobile ≥16px. [ ] So hash Markdown hoặc văn bản chuẩn hóa, kiểm link, metadata, canonical và điều hướng W13. [ ] Kiểm mở trực tiếp và đổi slug, đếm hiệu ứng theo §5.3, thử cả tải, lỗi, retry và reduced motion. [ ] Kiểm bản không JS, `KB-P01..P11` và hydration, lưu bằng chứng tại Matrix §13.
18. `[feat] improve knowledge article reading layout`. 19. **2,0h**. *(Tuỳ chọn 8c — mục lục nội trang, +2,5h, chỉ ở phương án C, cần O-M4B-13.)*

### S6.4b.9 — Legal and system error pages `[FE]`
#### S6.4b.9a — Legal presentation
2. Trang pháp lý dễ đọc, **không đổi copy**. 3. Dep: 2a. 7. Modify: `pages/legal/privacy/page.tsx`, `terms/page.tsx`, `LegalDraft.tsx` (chỉ lớp trình bày), test, `e2e/legal.spec.ts`. 8. Preserve: banner nháp, phiên bản nháp, `noindex`, liên kết, placeholder pháp lý. 9. Steps: cột đọc, cấp heading, khoảng cách danh sách, liên kết nội bộ rõ, banner nổi bật nhưng không che nội dung.

Áp dụng quy tắc chung ở 8b cho W14 và W15. Kiểm component và E2E ở cả hai route, bản mặc định và preview riêng theo flag.

16. **AC 9a.** [ ] Diff văn bản bằng 0, giữ banner, phiên bản, placeholder, `noindex`, liên kết qua lại và consent. [ ] Mỗi trang một h1, contrast đạt. [ ] Kiểm cung khi mở trang, cuộn tới footer, đổi theme và giảm chuyển động theo §5.3 và §10.1. 18. `[feat] improve legal pages presentation`. 19. **1,5h**.

#### S6.4b.9b — 404, RootErrorBoundary, SuspenseFallback
2. Trạng thái hệ thống nhất quán, thông báo dễ đọc. 3. Dep: 2a, 2b. 5. Current: F-07. 7. Modify: `pages/errors/not-found-page.tsx`, `router.tsx` (định nghĩa `RootErrorBoundary`, `SuspenseFallback`), `router.test.tsx`/test mới. 8. Preserve: định tuyến, catch-all, hành vi lỗi router.
9. Theo [W16](../frontend/design/sprint6-m4b/Wireframes.md#w16-system), dùng bố cục độc lập, chỉ sửa trình bày. Giữ hành vi router và `console.error`. Cỡ chữ/chiều cao dòng desktop → mobile (px) cho “404” là 72/80 → 48/56, “Đã có lỗi xảy ra” 48/56 → 36/44 và mô tả 20/30 → 18/27. Giữ toàn màn tĩnh, gồm cả cung. W17 giữ `Spinner`, `role=status` và min-height ổn định. 12. Thử viewport thấp, zoom 200% và Dark theme. 13. Test component cho boundary và fallback, E2E với URL lạ.
16. **AC 9b.** [ ] Cả hai lỗi đúng văn bản, một main và một h1, không lộ chi tiết kỹ thuật. [ ] Cung theo §10.1, không animation. Chữ theo §5.2, đạt tương phản và không cắt dấu. [ ] W17 giữ status. [ ] Theo [G1 W16](../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md) và O-M4B-14, kiểm riêng 404 và lỗi router đều đứng ngoài layout, không có header/footer, CTA, liên kết về trang chủ hoặc nút tải lại. Không thêm route. Ghi giới hạn khôi phục [KG-S6-25](archive/sprint-6/Sprint_6_Known_Gaps_Registry.md#kg-s6-25) trong Matrix. Trạng thái slug KB không tồn tại thuộc W13.
18. `[feat] redesign not found, router error and loading states`. 19. **2,0h**. 20. Stop: **G-D**.

### S6.4b.10 — Accessibility, responsive and visual QA `[FE][DOC]`
2. Kiểm chứng a11y/responsive/thị giác toàn bộ. 3. Dep: nhóm 2–9. 5. Current: baseline S6.4b.0. 6. Create: `evidence/sprint6_m4b_after/`, `evidence/sprint6_m4b_accessibility/`. 9. Steps: (a) ảnh after theo ma trận §10; (b) đo contrast bằng công cụ (bảng số, cả hai theme, mọi cặp màu mới); (c) `scrollWidth <= innerWidth` ở 320/375/768/1024/1440; (d) zoom 200%; (e) bàn phím từng luồng; (f) reduced motion; (g) axe tự động bằng test hiện có hoặc bổ sung trong vitest-axe; (h) **screen reader** do Owner chạy (NVDA/VoiceOver) — mặc định `NOT VERIFIED` nếu không có biên bản; (i) so sánh trước/sau với các chỉ số đo hiệu quả ở §10.3. 12. Edge: dữ liệu dài, tên dài. 13. Tests: bổ sung axe test cho trang mới. 16. **AC:** [ ] mọi hàng ma trận §10 có ảnh hoặc `NOT VERIFIED`; [ ] 0 vi phạm axe tự động trên trang đổi; [ ] bảng contrast đạt §10.2, tách riêng mọi ngoại lệ chưa duyệt gồm KG-M6-08; [ ] Owner biên bản thủ công. 18. `[docs] record m4b visual and accessibility evidence`. 19. **5,0h**. 20. Stop: trước S6.4b.11.

### S6.4b.11 — Regression, E2E, SEO and performance `[FE][DOC]`
2. Hồi quy toàn diện và đo hiệu năng sơ bộ. 3. Dep: 10. 9. Steps: (a) full suite §9.4; (b) E2E Default và Preview (Owner/CI); (c) `npm run build` kiểm `KB-P01..P11`, `LP-P01..P06`, sitemap 17, `landing.html`, `index.html` trung tính; (d) `verify:hydration` (Owner); (e) so sánh bundle trước/sau (entry, các chunk page, CSS) cùng lệnh B-05; (f) kiểm Landing bundle không import `chart`/Interpretation; (g) đối chiếu số test không giảm; (h) ghi CI URL+SHA đúng. 16. **AC:** [ ] test không thấp hơn baseline S6.4b.0 (giải thích mọi chênh); [ ] SEO/prerender invariants bất biến; [ ] bảng bundle trước/sau PRELIMINARY (ngưỡng ở §12.2); [ ] CI xanh **đúng SHA mã nguồn cuối**. 17. `evidence/sprint6_m4b_regression/`, `evidence/sprint6_m4b_performance/`. 18. `[docs] record m4b regression and performance evidence`. 19. **5,0h**.

### S6.4b.12 — Documentation and milestone closure `[DOC]`
2. Đồng bộ tài liệu as-built và đóng milestone. 3. Dep: 11. 7. Modify (**chỉ khi Owner duyệt**): `docs/frontend/Frontend_UI_Specification.md` §13 (đặc biệt hàng `/app` và 404), §11 (nav, drawer), `Design_System_Specification.md` §17 (token scope `app`, thang chữ), `Frontend_Architecture_Specification.md` (nếu thêm `features/dashboard`/`ChartSectionNav`), Parent Plan (§3.6), Known Gaps Registry (chỉ Owner cho phép). Hoàn thiện Matrix của 0. 6. Create: `docs/frontend/design/sprint6-m4b/M4b_Handoff.md` (bàn giao M5/M6/M7). 16. **AC:** [ ] không còn mâu thuẫn UI Spec ↔ mã ở các hàng trong phạm vi (grep có kết quả); [ ] Known Gap có disposition và Owner decision; [ ] Matrix đủ §11; [ ] không sửa bằng chứng lịch sử. 18. `[docs] sync m4b as-built documentation and evidence matrix`. 19. **3,0h**. 20. Stop: **G-E** (Owner sign-off).

---

## §8. Dependency Graph & Execution Order

```mermaid
graph TD
  T0[S6.4b.0 Re-baseline + audit] --> T1a[1a Design direction]
  T1a --> T1b[1b Wireframes]
  T1b --> G1{{1c Owner gate G1}}
  G1 --> T2a[2a Fix dead typography utilities]
  T2a --> T2b[2b App-scope tokens + Button variant]
  T2b --> T2c[2c Nav active /app - KG-S6-12]
  T2c --> T2d[2d Drawer focus - KG-S6-13]
  T2c --> T3[3 Dashboard]
  T2d --> GA{{G-A}}
  T3 --> GA
  T2b --> T6a[6a Viewer summary/states]
  T6a --> T6b[6b Viewer layout + jump links]
  T6b --> T6c[6c Wheel container/legend/zoom]
  T6b --> T6d[6d Tables]
  T6b --> T6e[6e Interpretation]
  T6a --> T6f
  T6c --> T6f[6f Viewer tests]
  T6d --> T6f
  T6e --> T6f
  T6f --> GC{{G-C}}
  T2b --> T4a[4a Profiles list]
  T4a --> T4b[4b Profile form]
  T4a --> T4c[4c Dialogs]
  T2b --> T5[5 Charts list]
  T4b --> GB{{G-B}}
  T4c --> GB
  T5 --> GB
  T2b --> T7[7 Settings]
  T2a --> T8a[8a KB list/filter]
  T8a --> T8b[8b KB article]
  T2a --> T9a[9a Legal]
  T2b --> T9b[9b System states]
  T7 --> GD{{G-D}}
  T8b --> GD
  T9a --> GD
  T9b --> GD
  GA --> T10[10 A11y/responsive/visual QA]
  GB --> T10
  GC --> T10
  GD --> T10
  T10 --> T11[11 Regression/E2E/SEO/perf]
  T11 --> T12[12 Docs + closure]
  T12 --> GE{{G-E Owner sign-off}}
```

- **Không có vòng phụ thuộc.** Mọi cạnh đi từ trên xuống; các cổng (G) chỉ là điểm dừng review, không phải phụ thuộc kỹ thuật giữa các task.
- **Critical path (phụ thuộc, 32,5 giờ):** 0 (2,0) → 1a (1,5) → 1b (2,5) → 1c (0,5) → 2a (1,5) → 2b (2,0) → 6a (2,0) → 6b (3,0) → 6e (2,5) → 6f (2,0) → 10 (5,0) → 11 (5,0) → 12 (3,0) = **32,5 giờ**. Làm tuần tự bởi một người nên tổng thời gian thực tế là tổng toàn bộ (61,0 giờ), không phải 32,5.
- **Độc lập được (về phụ thuộc):** 7, 8, 9 sau 2a/2b; 4/5 sau 2b; 6c/6d/6e sau 6b.
- **Thứ tự thực hiện đề xuất (risk-first):** 0 → 1 → 2a → 2b → **6 (Chart Viewer, G-C sớm)** → 2c → 2d → 3 (G-A) → 4 → 5 (G-B) → 7 → 8 → 9 (G-D) → 10 → 11 → 12 (G-E). Lý do: Viewer là rủi ro lớn nhất và ưu tiên cao nhất của Owner, nên có phản hồi sớm. Phương án thay thế: thứ tự theo số hiệu (Shell → Dashboard → … → Viewer).
- **Quy tắc:** không bắt đầu nhóm kế tiếp trước khi Owner xác nhận cổng của nhóm hiện tại; mọi commit giữ CI xanh; không PR giữa milestone.

---

## §9. Testing & Regression Matrix

### 9.1 Baseline và mục tiêu
Baseline lịch sử (§1.1 B-03) **không** là kết quả M4b. Mục tiêu: số `Test Files`/`Tests` tại SHA cuối **không thấp hơn** số đo ở S6.4b.0; mọi chênh lệch giải thích bằng commit.

### 9.2 Ma trận regression
| # | Khu vực | Task tạo/cập nhật test | Test/spec hiện có cần giữ | Loại | Ai chạy |
|---|---|---|---|---|---|
| 1 | Login/Register | — (regression) | `e2e/auth.spec.ts`, `pages/auth/*` test | Unit + E2E | CI/Owner |
| 2 | Protected routes, redirect | 2c, 3 | `ProtectedRoute`/`GuestRoute` test, `router.test.tsx` | Unit + E2E | CI |
| 3 | Session bootstrap/refresh | — | `useSessionBootstrap` test, E2E refresh | Unit + E2E | CI |
| 4 | Navigation + drawer | 2c, 2d | `AppLayout.test.tsx`, `e2e/layout.spec.ts` | Unit + E2E (mobile) | CI/Owner |
| 5 | Profile CRUD | 4a–4c | `e2e/birth-profile.spec.ts`, form tests | Unit + E2E | CI |
| 6 | Chart calculation | 4c | `e2e/chart.spec.ts` | E2E | CI |
| 7 | Chart list + detail | 5, 6a | `e2e/chart-list.spec.ts` (hoặc tương đương), `chart.spec.ts` | Unit + E2E | CI |
| 8 | Interpretation | 6e | `e2e/interpretation.spec.ts`, `interpretation-responsive.spec.ts` | Unit + E2E | CI |
| 9 | Unknown birth time | 4b, 6d | test hồ sơ/giờ chưa biết hiện có | Unit + E2E | CI |
| 10 | High latitude | 6f | fixture hiện có (nếu có); nếu không, `NOT VERIFIED`, **không tự tạo logic** | E2E | Owner/CI |
| 11 | Account deletion | 7 | `e2e/account-delete.spec.ts`, `settings` test | Unit + E2E | CI |
| 12 | Consent Default/Preview | — | `registration-consent.spec.ts` (Preview), Default suite | E2E | CI |
| 13 | KB filter + article nav | 8a, 8b | `e2e/knowledge-base.spec.ts`, `KnowledgeListView.test.tsx` | Unit + E2E | CI |
| 14 | Legal pages | 9a | `e2e/legal.spec.ts`, `LegalDraft.test.tsx` | Unit + E2E | CI |
| 15 | Landing CTA theo auth | — | `e2e/landing.spec.ts`, `HomePage` test | Unit + E2E | CI |
| 16 | SEO + hydration | 8, 11 | `KB-P01..P11`, `LP-P01..P06`, `hydrate.test.tsx`, `verify:hydration` | Build + script | CI (build)/Owner (hydration) |
| 17 | W16 thông báo lỗi độc lập, W17 trạng thái tải | 9b | `router.test.tsx` kiểm boundary và fallback, E2E URL lạ. Rà 04A–D và giới hạn KG-S6-25 | Unit + E2E + Owner | CI và biên bản |
| 18 | Keyboard accessibility | 2d, 6b, 10 | axe + E2E keyboard | Unit + E2E + manual | Owner |

### 9.3 Quy tắc test
Selector theo `role` và tên truy cập; không thêm `data-testid` chỉ để vượt test; không xoá assertion hợp lệ; thay assertion chỉ khi UI đổi có chủ đích và ghi lý do trong commit; test bảo vệ chống utility class chết (2a) và test phạm vi token (2b) là test **mới**, không thay thế test cũ.

### 9.4 Lệnh (đã đối chiếu `frontend/package.json` và workflow)
| Lệnh | Thư mục | Điều kiện | Khi nào | Ai chạy |
|---|---|---|---|---|
| `npm ci` | `frontend/` | Node 22 | đầu phiên | Agent |
| `npm run format:check` · `npm run lint` · `npm run typecheck` | `frontend/` | — | sau mỗi subtask | Agent |
| `npm test` (`vitest run --passWithNoTests`) | `frontend/` | — | sau mỗi subtask | Agent |
| `npm run test:coverage` | `frontend/` | — | baseline và đóng | Agent; số chính thức từ CI |
| `npm run build` (`tsc` + `vite build` + `build:prerender`) | `frontend/` | `VITE_API_BASE_URL`, `VITE_SITE_URL` | 0, trước mỗi E2E, 8a/8b, 11 và đóng | Agent |
| `npm run verify:hydration` | `frontend/` | Chromium khớp Playwright | 0, sau 8a/8b, 11 | Agent đo tại 0, **Owner** xác nhận (không trong CI) |
| `npm run test:e2e` (Default Contract) | `frontend/` | build hoàn tất + backend thật + Postgres + seed + bản sao cô lập | 0, cuối mỗi nhóm, 11 | Agent tại 0, **Owner/CI** |
| `npx playwright test e2e/registration-consent.spec.ts` | `frontend/` | backend `REGISTRATION_CONSENT_PREVIEW=true`, `VITE_REGISTRATION_CONSENT_PREVIEW=true` | 0, 11 | Agent tại 0, **Owner/CI** |
| `npm run test` hoặc CI `npm run test:coverage` | `backend/` | Postgres test cô lập | 0, 11 (đúng SHA) | Owner/CI |

Phân biệt trong Matrix: *targeted* (từng task) · *group-level* · *full regression* · *Owner manual* · *CI* · *backend-required*.

---

## §10. Visual & Accessibility Acceptance

### 10.1 Ma trận ảnh (D-M4B-20, cả hai theme)
- Mức 1. `/app`, `/app/profiles`, `/app/profiles/new` bước 1 và 2, `/app/profiles/:id/edit` bước 1 và 2, `/app/charts`, `/app/charts/:chartId`, `/app/settings`, `/knowledge`, `/knowledge/:slug`, `/privacy`, `/terms`, 404. Tổng 14 view × 3 viewport (1440/375/320) × 2 theme = 84 ảnh mỗi phase.
- **W11 tại G-D.** Dùng ảnh mức 1, mức 2 và fixture hiện có. So hàng đầu trước/sau, đo kích thước lưới và thẻ, khoảng cách và overflow theo 8a. Ghi thêm trạng thái hai cột, lọc Hành tinh và focus bao thẻ bằng ảnh hoặc log. Ghi hai theme và thiết bị nhập tương ứng, giữ ngân sách chung.
- **W12/W14/W15 và W16 tại G-D.** Tận dụng ảnh mức 1 và 2. Ở 1440×1000, mỗi góc hiển thị tối đa 160×160px và cách khối chữ ≥32px. Thử 1024/768 và zoom 200%, thu nhỏ hoặc ẩn khi thiếu lề. Ẩn ở 375/320. Ghi log cuộn đầu, giữa, cuối trang đọc, không che banner, footer, link hay focus, không tràn ngang hoặc dịch bố cục. Kiểm riêng cỡ chữ và cung tĩnh trên cả hai màn lỗi. Giữ ngân sách ảnh hiện có.
- **W03/W08 tại G-B.** Trong ảnh mức 1, kiểm danh sách một cột với dữ liệu dài và trạng thái thao tác. Đo thêm container 639/640 và 1023/1024px, viewport 1280px khi mở/thu sidebar, 320px và zoom 200%. Ghi độ rộng thực, số hàng, hướng thẻ, vùng chạm, overflow và focus ở cả hai theme. Bổ sung ảnh đại diện hai tầng, trang đầy và trang cuối theo ngân sách chung. Không thay ảnh before.
- Mức 2. After Dashboard đủ 4 trạng thái × 3 viewport × 2 theme = 24 ảnh, trong đó data tính ở mức 1, thêm 18. Before chỉ có stub. Còn lại 15 trạng thái × 1440/375 × 2 theme = 60 ảnh khi tái hiện được. Profiles rỗng/lỗi/dialog xoá/dialog tính, Charts rỗng/phân trang, Viewer 404/lỗi/skeleton, Settings xác nhận/lỗi, KB không kết quả/ArticleNotFound, error boundary và drawer mở. Thay 1440 bằng 320 cho drawer chỉ có ở mobile. Ghi fixture, lý do thiếu và giới hạn, không dựng giả kết quả.
- **Mức 3 — Viewer đặc thù:** 768 và 1024 (hai theme) trước/sau = 8 ảnh; ngưỡng 640 và 1010px được đo bằng `scrollWidth` và layout, ghi bảng. Bổ sung ảnh viewport W09 khi cuộn qua ba bảng và khi vào Diễn giải theo 6f, tách khỏi số ảnh baseline. Ghi cả trường hợp cột trái không vừa và mục có một phần. Tuân thủ manifest và trần §10.1.
- Mức 4. Hồi quy Landing, Login, Register và header đã đăng nhập ở 1440/375/320, hai theme (24 ảnh mỗi phase, có thể tham chiếu crop từ ảnh route tương ứng).
- Kế hoạch trước loại trùng: 112 ảnh nền mỗi phase gồm 84 + 4 + 24. Cộng trạng thái khả dụng, tối đa 172 before và 190 after. Manifest theo từng ảnh là nguồn kiểm đếm. Ghi phase/route/state/step/theme/width/height, fixture, SHA, path, bytes, SHA-256, scrollWidth và innerWidth. Tên `m4b_<phase>_<route>_<state>_<step>_<theme>_<width>.png`. Không thay ảnh thiếu bằng ảnh khác. Chỉ dùng dữ liệu giả, không lưu token, credential, hồ sơ thật.

**D-M4B-20 · Giới hạn lưu trữ M4b từ 2027-01-02.** Tối đa **40 000 000 byte** cho toàn bộ tệp Git tại `docs/implementation/archive/sprint-6/evidence/sprint6_m4b_*/`. Tính theo kích thước blob của từng đường dẫn tại commit kiểm tra, gồm ảnh cũ, manifest, log và script. Trước commit tính theo index. Tối đa **6 ảnh WebP lossless trong samples/ mỗi gate G-A đến G-E**, gộp mọi task và phiên bản cùng gate. Tính 6a vào G-C, after vào G-D, 11/W16 vào G-E. Ảnh trước chính sách nằm ngoài samples/ vẫn tính vào tổng byte. Xem [Matrix §7](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#storage-m4b) để kiểm số liệu và cách đếm.

Nếu vượt một trong hai trần, giữ bộ đầy đủ ngoài Git, chọn lại mẫu **chưa commit** hoặc trình Owner duyệt thay đổi ngân sách. Không xóa bằng chứng đã duyệt hoặc giảm số ca kiểm. CSV trong evidence dùng LF theo `.gitattributes`, so hash với byte thực của manifest lưu trong ZIP. Không viết lại gói cũ.

**Quyết định gốc ngày 2026-12-31 · Owner duyệt Git + Google Drive.** Thay mặc định giữ tập chính trong Git dưới trần 30 MB. Mốc 30 MB dùng để so với baseline cũ. Không cấp thêm ngân sách cho bộ PNG đầy đủ trong Git. Giữ nguyên file, đường dẫn tương đối và lịch sử M3, M4, M4b đã commit. Không áp dụng cho M5–M7.

1. Git giữ Matrix, log, manifest, script tái tạo và một số ảnh đại diện trong `samples/`. Chỉ ignore `originals/` bên dưới `docs/implementation/archive/sprint-6/evidence/sprint6_m4b_*/`. Các thư mục `images/` vẫn được Git nhận diện. Không thêm ZIP vào Git, không dọn bản local.
2. Theo từng gate, đóng gói đủ PNG gốc và manifest theo task, kèm `manifest.csv` tổng hợp ở gốc ZIP. Đối chiếu số ảnh, tên duy nhất, byte và SHA-256 với manifest gốc. Định danh bản chụp bằng gate, SHA nguồn và hash manifest. Ghi rõ cách chuẩn hóa xuống dòng CSV để hash ổn định. Không ghi đè gói đã duyệt.
3. Tính SHA-256 ZIP trước khi upload vào thư mục Drive riêng tư của gate. Xác nhận ID và quyền. Tải lại vào thư mục sạch, đối chiếu SHA-256, giải nén mới và kiểm lại từng ảnh. Chép bản đã kiểm sang nơi sao lưu độc lập với Drive, xác minh lại và ghi ngày, vị trí. Hai phân vùng cùng đĩa không bảo vệ được khi hỏng đĩa. Khi chưa kiểm chứng, ghi `NOT VERIFIED` và giữ bản gốc.
4. Mẫu mới dùng WebP lossless. Lưu SHA-256 và số byte của PNG lẫn WebP, so kích thước và toàn bộ pixel RGBA sau giải mã. Chỉ nhận khi trùng tuyệt đối. Không suy rộng tỷ lệ nén từ phép đo PRELIMINARY. Mọi thay đổi nội dung phải có manifest mới và duyệt lại theo hash. Không giảm ma trận chụp §10.1.

### 10.2 Tiêu chí chấp nhận (đo được)
| Hạng mục | Ngưỡng | Cách đo |
|---|---|---|
| Overflow ngang | `document.documentElement.scrollWidth <= innerWidth` ở 320/375/768/1024/1440 (trừ vùng cuộn chủ đích có `overflow-x-auto`) | script Playwright + ghi bảng |
| Zoom 200% | không mất nội dung/chức năng ở Settings, form, Viewer, KB | thủ công Owner + ảnh |
| Contrast | chữ thường ≥4,5:1; chữ lớn và UI/biểu tượng ≥3:1 (DS §14.5; ngưỡng "chữ lớn" của DS ≥24px) cả hai theme | công cụ đo, bảng số mọi cặp mới |
| Focus ring | nhìn thấy, ≥3:1 với nền kề | thủ công + ảnh |
| Vùng chạm | điều khiển chính ≥44×44px | đo DOM (`getBoundingClientRect`) |
| Bàn phím | Tab/Shift+Tab/Enter/Space/Escape cho: nav, drawer, dialogs, form, filter, jump links | biên bản Owner |
| Focus management | mở dialog/drawer → focus vào trong; đóng → trả focus về phần tử gọi | test + thủ công |
| ARIA, heading | đúng một `h1` mỗi trang, không nhảy cấp; `aria-current`, `aria-pressed`, `role=status/alert` đúng | axe + test |
| Reduced motion | không animation/transition đáng kể khi bật `prefers-reduced-motion` | emulate + ảnh/biên bản |
| Tiếng Việt | dấu hiển thị đúng ở tiêu đề, nhãn, dữ liệu dài | ảnh với chuỗi mẫu dài |
| Screen reader | NVDA hoặc VoiceOver trên Login→Dashboard→Profiles→Viewer→Settings | **Owner**; thiếu biên bản → `NOT VERIFIED` |
| Chart Wheel a11y | hành vi hiện có (tên truy cập, chọn qua bàn phím nếu có) không đổi | test hiện có + so sánh |

### 10.3 Chỉ số hiệu quả (D-M4B-18, đối chiếu cùng fixture và viewport)
| Chỉ số | Baseline (đo ở S6.4b.0) | Ngưỡng đã chọn |
|---|---|---|
| Chiều rộng form desktop (1440) | 1 072px (form bước 2) | ≤ 45rem (720px) |
| Khung Wheel desktop ready mặc định | y=587px tại 1440×1000 | Mục tiêu y=250–350px. Ghi sai lệch và nguyên nhân tại G-C, giữ đầy đủ nhãn và chức năng. |
| Đối chiếu Wheel với bảng | Ghim theo ngưỡng cố định 1000px | Ghim đúng điều kiện §6.2, top 88px, đáy cách ≥24px khi ghim, nhả trước Diễn giải, không cuộn dọc lồng |
| Thân bài Diễn giải | 14px, max 65ch, phần đọc xếp dọc | Inter 16px / 1,6, ≤65ch mỗi đoạn. Đo bề rộng thực và số ký tự mẫu, kiểm cặp và một phần theo 6e. |
| Vị trí đỉnh Chart Wheel trên mobile (375) | 596px tại 375×812 (khung scroll) | không thấp hơn baseline (không đẩy xuống) |
| Số thao tác/khoảng cuộn tới Interpretation (375) | heading y ≈6 966px, 2 thao tác qua Mars và Đọc diễn giải | ≤ **1 thao tác** (jump link) |
| Khả năng đọc bảng | ô dữ liệu đầu tiên 13px, hàng 48,5px tại 1440 | dữ liệu ≥14px, hàng chọn được ≥44px, không tràn ngang ngoài vùng cuộn chủ đích |
| Reading width bài viết | 560,625px (article tại 1440, max 65ch) | 60–75 ký tự trên desktop, ≥16px trên mobile |
| Tab stops tới nội dung chính | 1 Tab + Enter trên /app, 375px | ≤ baseline (có skip link) |
| Task completion mobile (tạo hồ sơ → tính lá số → mở Interpretation) | 12 thao tác theo Matrix §10 | số bước ≤ baseline |

---

## §11. Evidence Matrix Specification

**File:** `docs/implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md` (tạo khi bắt đầu S6.4b.0).
**Thư mục:** `docs/implementation/archive/sprint-6/evidence/` với `sprint6_m4b_before/`, `sprint6_m4b_design/`, `sprint6_m4b_after/`, `sprint6_m4b_accessibility/`, `sprint6_m4b_regression/`, `sprint6_m4b_performance/`.

**Biên bản gate theo D-M4B-20.** Ghi số byte tracked, số mẫu theo gate và mức trần §10.1 tại mỗi đợt thêm bằng chứng. Tại Matrix §7 ghi folder ID cố định, quyền thực tế, file ID, tên và SHA-256 ZIP, SHA-256 manifest tổng hợp và từng task, số ảnh kỳ vọng/thực tế, đường dẫn và ngày sao lưu, kết quả tải lại và kiểm bản sao. Đính kèm `verification.txt` sinh từ lệnh, script kiểm và script chụp khi có. Ghi giới hạn khi môi trường hoặc pixel khác nhau. §18 ghi rõ phạm vi, ngày và SHA-256 manifest được Owner duyệt. Không suy diễn việc duyệt task thành phê duyệt hash mới. §19 liệt kê phần chưa xác minh. Không lưu URL có token hoặc credential.

**Cấu trúc 19 mục:** (1) Baseline, SHA, môi trường · (2) Lệnh và log thực chạy · (3) AC theo từng task · (4) Route/UI coverage · (5) Phê duyệt design direction (G1) · (6) Phê duyệt thị giác của Owner (G-A…G-D) · (7) Ảnh before/after · (8) Đo responsive · (9) Đo contrast · (10) Bàn phím và accessibility · (11) Hồi quy chức năng · (12) Hồi quy riêng Chart · (13) SEO, prerender, hydration · (14) So sánh hiệu năng · (15) Known Gaps disposition · (16) CI URL ↔ SHA · (17) Checklist EC-S6-09B · (18) Owner sign-off · (19) Rủi ro còn lại và bàn giao.

**Bằng chứng bắt buộc theo task (đối chiếu cả §10.1, gồm ảnh hồi quy 11):**
| Task | Bắt buộc |
|---|---|
| 0 | số test HEAD (FE/BE/E2E), CI URL+SHA hoặc `NOT VERIFIED`, ảnh before, danh sách utility chết, đường dẫn component xác nhận |
| 1 | `Design_Direction.md`, `Wireframes.md`, biên bản G1, bảng contrast token mới |
| 2 | ảnh trước/sau mọi route bị ảnh hưởng bởi 2a; bảng contrast 2b; log test token; test Escape/trap/restore (2d); xác nhận đích `/app` (2c) |
| 3 | before stub, after ảnh 4 trạng thái ×2 theme ×3 viewport; log Network (số request); test cache invalidate |
| 4–5 | Ảnh list/form/dialog, số đo W03/W08 §10.1, log test focus, thao tác, lookup và phân trang, test không đổi payload, đo bề rộng form |
| 6 | số đo khoảng cuộn/thao tác trước–sau; diff không chạm `ChartWheel/*`; log E2E responsive; bảng ngưỡng 640/768/1010, số đo hai cột, ghim và phần đọc, ảnh G-C theo 6f |
| 7 | log E2E xoá tài khoản không đổi; ảnh danger zone |
| 8 | Ảnh và số đo W11 §10.1, log lọc, focus, motion và no-JS, `KB-P01..P11`, hydration (Owner), hash nội dung bài, ảnh và log cung W12 theo §5.3 và §10.1 |
| 9 | Diff văn bản Legal = 0, ảnh banner và log hiệu ứng W14/W15. Ảnh 404/lỗi router, số đo chữ, tương phản, cung tĩnh W16 và test fallback W17 |
| 10 | toàn bộ mục §10.2; biên bản screen reader (hoặc `NOT VERIFIED`) |
| 11 | log full suite, build, bảng bundle trước/sau, CI URL+SHA đúng |
| 12 | diff tài liệu, grep mâu thuẫn, disposition Known Gaps |

Mỗi log theo schema ở §7.0 (mục 17). Chỉ dùng bốn trạng thái chuẩn; không tạo số liệu/ảnh mẫu trình bày như kết quả thật.

---

## §12. Acceptance Criteria & Definition of Done

### 12.1 EC-S6-09B — đối chiếu khi ký G-E
- [x] Mọi route §4.1 trong phạm vi được redesign hoặc có ghi nhận ngoại lệ có Owner duyệt.
- [x] Dashboard không còn placeholder; chỉ dùng route và dữ liệu hiện có; không số liệu giả.
- [x] Utility class chết = 0 và có test bảo vệ.
- [x] Mục điều hướng "Bảng điều khiển" đúng và drawer đạt quản lý focus trên Chrome. Safari iOS còn mở theo KG-S6-26.
- [x] Chart Viewer: `git diff` không chạm `ChartWheel/*`; thao tác/khoảng cuộn tới Interpretation đạt ngưỡng đã duyệt; state `zoom`/chọn hành tinh/mục mở được bảo toàn. Kiểm ghim và nhả đúng, bố cục từng mục mở và số đo §10.3.
- [x] Contrast, overflow, zoom 200%, focus, vùng chạm đạt §10.2 ở cả hai theme (trừ ngoại lệ ghi `ACCEPTED GAP` có Owner duyệt).
- [x] KB: `KB-P01..P11` PASS, 17 file KB không `og:image`, sitemap 17 URL, hydration PASS (Owner).
- [x] Legal: diff văn bản = 0, banner và `noindex` còn.
- [x] M2: consent preview mặc định tắt, xoá tài khoản giữ nguyên, `EC-S6-05` vẫn `NOT VERIFIED`.
- [x] M3/M4: Auth, header đã đăng nhập, Landing không hồi quy (ảnh + test).
- [x] Số test không thấp hơn baseline S6.4b.0; CI Frontend + Backend xanh **đúng SHA mã nguồn 7fa0962**.
- [x] Không route/API/dependency mới; `package.json`, lockfile, `.github/**`, backend không đổi (diff rỗng).
- [x] Evidence Matrix đầy đủ; Known Gaps có disposition; Owner xác nhận G-E. NVDA/VoiceOver và hydration trong CI còn mở theo Matrix §17.

**2027-01-02 · Owner xác nhận G-E · PASS WITH KNOWN GAPS.** [Matrix §16–18](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#16-ci-url-và-sha) ghi CI cho mã nguồn `7fa0962` và evidence `87cb9a4`, các giới hạn nghiệm thu và phần việc chuyển sang M6/M7. Các dấu kiểm trên chỉ áp dụng trong phạm vi này.

### 12.2 Guardrail hiệu năng (đề xuất; đo PRELIMINARY; Lighthouse chính thức ở M7)
Baseline B-05 theo Matrix §14, so sánh cùng `gzipDefault`. Ngưỡng đề xuất **không** copy từ Landing: entry JS +≤2 KB gz; CSS +≤4 KB gz; chunk chart/KB/page đổi: tăng ≤10% hoặc có giải thích; không thêm chunk >10 KB gz không cần thiết; Landing **không** import `chart`/Interpretation (kiểm bằng phân tích chunk); không thêm dependency; không animation vô hạn mới. Lỗi vượt ngưỡng → ghi Known Gap, không cắt bớt xác minh.

Owner duyệt riêng chunk KB tại `7fa0962` ngày 2027-01-02, 6 847 → 8 024 byte gzip (+17,19%). Xem Matrix §14 và §18. Giữ ngưỡng chung 10% và yêu cầu giải thích. Đo lại KB cùng luồng tải layout tại S6.7.2a.

### 12.3 Definition of Done (mỗi subtask)
Commit nhỏ; group commands xanh; test liên quan cập nhật/giữ; ảnh/biên bản/log theo §11; không chạm mục Preserve; Owner đã xem ở cổng tương ứng (không tự đánh dấu APPROVED).

---

## §13. Risks & Mitigations

| ID | Rủi ro | Xác suất | Tác động | Phát hiện | Giảm thiểu | Fallback |
|---|---|---|---|---|---|---|
| R-01 | Sửa utility chết làm đổi giao diện mọi trang cùng lúc | Chắc chắn | Trung bình | ảnh trước/sau | Duyệt bảng thay thế ở G1; làm 2a độc lập, commit riêng | Revert commit 2a |
| R-02 | Chart Viewer hồi quy (wheel, zoom, chọn hành tinh) | Trung bình | Cao | E2E + diff `ChartWheel/*` | Quy tắc §7 nhóm 6, thứ tự đọc theo phụ lục, test state và resize | Cuộn tự nhiên khi không vừa, báo G-C nếu lệch mục tiêu |
| R-03 | Jump links che bởi header sticky/focus sai | Trung bình | Trung bình | E2E 375 | `scroll-margin-top`, focus heading | Ẩn jump nav, giữ spacing |
| R-04 | Drawer focus trap gây kẹt phím (Safari iOS) | Trung bình | Trung bình | E2E + thủ công | Dùng `useFocusTrap` đã có; kiểm Owner | Hoãn KG-S6-13 (không merge) |
| R-05 | Dashboard thêm request/cache stale | Trung bình | Trung bình | Network + test | Phương án B giới hạn 2 query; kiểm invalidate | Phương án A (tĩnh) |
| R-06 | Hồi quy KB prerender/hydration | Thấp–TB | Cao | `KB-P*`, hydration | Không chạm `src/prerender/*`; Owner chạy hydration | Revert 8a/8b |
| R-07 | Scope creep sang feature mới | Trung bình | Cao | Review commit | Bảng "hành vi mới vs trình bày" ở wireframe; Open Question | Tách ra M4c/KG |
| R-08 | Token scope `app` làm đổi màu Button bất ngờ | Thấp | Trung bình | `tokens.test.ts`, ảnh | Scoped + test "ngoài scope không đổi" | Bỏ scope |
| R-09 | Ảnh làm tăng dung lượng Git hoặc mất bản gốc | Trung bình | Cao | Đo byte và kiểm manifest | D-M4B-20 · Git giữ mẫu WebP, Drive giữ gói gốc | Tải lại, kiểm hash và sao lưu độc lập |
| R-10 | `verify:hydration` không chạy được (Chromium lệch) | Cao | Trung bình | M3 `NOT VERIFIED` | Owner đồng bộ browsers; test unit hydrate | Ghi `NOT VERIFIED` |
| R-11 | Tailwind 4 và migrate class gây khác biệt nhỏ | Trung bình | Thấp | ảnh | Re-baseline S6.4b.0 | — |
| R-12 | Vượt ngân sách | Trung bình | Trung bình | theo dõi giờ | §14.5 time-box | Phương án A |
| R-13 | A11y chưa kiểm bằng screen reader | Cao | Trung bình | Owner biên bản | Ghi `NOT VERIFIED` rõ ràng | `PASS WITH KNOWN GAPS` |
| R-14 | Motion gây layout shift/chậm | Thấp | Trung bình | CLS đo | Chỉ opacity/transform; one-shot | Tắt reveal |
| R-15 | Đổi cỡ chữ làm tràn 320px | Trung bình | Trung bình | overflow script | Mobile-first; kiểm 320 | Giảm cỡ |
| R-16 | Legal page thay đổi vô tình nội dung | Thấp | Cao | so chuỗi | Test so sánh văn bản | Revert |
| R-17 | `E2E` phụ thuộc DOM cũ vỡ | Cao | Trung bình | CI | Giữ role/name; cập nhật có chủ đích | — |
| R-18 | KG-F6-21 giữ `verify:hydration` ngoài CI | Cao | Trung bình | — | Owner chạy local; chuyển M6/M7 | — |

---

## §14. Effort Estimate & Suggested Commit Plan

### 14.1 Ba phương án (đơn vị giờ; bottom-up, không ép về 55–60)
| Hạng mục | A. Minimum | **B. Recommended** | C. Extended |
|---|---|---|---|
| Design (1a–1c) | 3,5 | **4,5** | 4,5 + 5,0 (Figma/Stitch frame) |
| Engineering (2–9) | 23,0 | **39,5** | 39,5 + 2,5 (mục lục KB) + 2,0 (motion polish) + 2,0 (Dashboard mở rộng) |
| Testing & QA (6f, 10, 11) | 9,0 | **12,0** | 12,0 + 1,5 (screen reader protocol) |
| Evidence & docs (0, 12) | 4,5 | **5,0** | 5,0 |
| **Cơ sở (base)** | **40,0** | **61,0** | **74,0** |
| Contingency 15% | 6,0 | 9,2 | 11,1 |
| Owner review (cổng) | ~6 | ~10 | ~14 |
| **Tổng ước lượng (gồm Owner)** | **~52** | **~80** | **~99** |

- **A:** shell (không drawer), Dashboard tĩnh (phương án A), Profiles/Charts cơ bản, Viewer chỉ spacing, Settings/KB list/System tối thiểu, bỏ legal/article và chỉnh sâu.
- **B:** toàn bộ §2.3 như §7, Dashboard phương án B, Viewer theo phụ lục W09 và jump links, drawer + nav fix, không mục lục, không Figma.
- **C:** B + mục lục KB + Figma/Stitch + motion polish + screen reader protocol + Dashboard mở rộng.
- **Nhận xét về ngân sách:** mục tiêu của Owner 55–60 giờ nằm giữa A và B. **B (61,0 giờ cơ sở) cao hơn khoảng 1–6 giờ so với mục tiêu và cao hơn nếu tính contingency/review.** Để vào ngân sách mà vẫn bao phủ toàn bộ trang: đòn bẩy `[Đề xuất]` — hoãn drawer 2d (−1,5), Dashboard phương án A (−1,5), 8b rút gọn (−1,0), 9a rút gọn (−0,5), 9b chỉ 404 (−1,0), ma trận ảnh giảm (−2,0) ⇒ ≈ 53,5 giờ cơ sở (≈ 61,5 với contingency), nhưng mất cải thiện KG-S6-13 và một phần hierarchy.

### 14.2 Chi tiết subtask phương án B (cộng = 61,0)
`0`=2,0 · `1a`=1,5 · `1b`=2,5 · `1c`=0,5 · `2a`=1,5 · `2b`=2,0 · `2c`=1,0 · `2d`=1,5 · `3`=3,5 · `4a`=2,0 · `4b`=3,0 · `4c`=1,5 · `5`=2,5 · `6a`=2,0 · `6b`=3,0 · `6c`=1,5 · `6d`=2,5 · `6e`=2,5 · `6f`=2,0 · `7`=2,0 · `8a`=2,0 · `8b`=2,0 · `9a`=1,5 · `9b`=2,0 · `10`=5,0 · `11`=5,0 · `12`=3,0 → **61,0**.

### 14.3 Critical path
32,5 giờ phụ thuộc (§8). Optional enhancements (chỉ C): 8c (2,5), Figma/Stitch (5,0), motion polish (2,0), Dashboard mở rộng (2,0), screen reader protocol (1,5).

### 14.4 Commit plan (nhóm nhỏ, rollback độc lập; không PR giữa milestone)
1. `[docs] record m4b baseline and before screenshots` · 2. `[docs] add m4b design direction` · 3. `[docs] add m4b wireframes` · 4. `[docs] record m4b design approval` · 5. `[fix] replace undefined typography utilities with design tokens` · 6. `[feat] add app layout action tokens scoped to app shell` · 7. `[feat] redesign chart viewer summary and page states` · 8. `[feat] add section navigation to chart viewer on narrow layouts` · 9. `[feat] refine chart wheel container, legend and zoom presentation` · 10. `[feat] improve chart data tables readability` · 11. `[feat] improve interpretation panel readability` · 12. `[test] cover chart viewer navigation and responsive behavior` · 13. `[fix] route dashboard navigation to /app with active state` · 14. `[feat] add focus management to app mobile drawer` · 15. `[feat] redesign dashboard with existing profile and chart data` · 16. `[feat] redesign birth profiles list` · 17. `[feat] redesign birth profile form layout` · 18. `[feat] redesign chart calculation and profile delete dialogs` · 19. `[feat] redesign charts list` · 20. `[feat] redesign settings and danger zone presentation` · 21. `[feat] redesign knowledge base library list and filters` · 22. `[feat] improve knowledge article reading layout` · 23. `[feat] improve legal pages presentation` · 24. `[feat] redesign not found, router error and loading states` · 25. `[docs] record m4b visual and accessibility evidence` · 26. `[docs] record m4b regression and performance evidence` · 27. `[docs] sync m4b as-built documentation and evidence matrix`. Plan tạm xoá bằng commit riêng sau sign-off.

### 14.5 Owner checkpoints và time-box fallback (O-M4B-24)
Checkpoints: baseline → G1 → 2a → G-C → G-A → G-B → G-D → 10 → G-E. B dành 13 giờ cho 10–12 (5 + 5 + 3). Tại giờ 46/61 review phạm vi nếu cần giữ thêm 2 giờ đệm, muộn nhất giờ 48 dừng việc mới. Mọi phần cắt cần Owner duyệt, có số đo và disposition. Không cắt 10–12.

---

## §15. Traceability Matrix

**Requirement → Route → Component → Task → Acceptance Criteria → Test → Evidence → Exit Criterion**

| Req (prompt §4) | Route | Component chính | Task | AC (§) | Test | Evidence (§11) | EC |
|---|---|---|---|---|---|---|---|
| A App shell, nav, drawer | `/app/*` | `widgets/app-layout/index.tsx` | 2a–2d | 2c, 2d AC | `AppLayout.test.tsx`, `layout.spec.ts` | 3, 10, 12 | EC-S6-09B |
| B Dashboard | `/app` | `pages/app/page.tsx`, `features/dashboard/*` (đề xuất) | 3 | 3 AC | `dashboard.spec.ts` (đề xuất), component | 3, 7 | EC-S6-09B |
| C Birth Profiles + dialogs | `/app/profiles*` | `profiles/page.tsx`, `BirthProfileForm`, `CalculateChartDialog` | 4a–4c | 4 AC | `birth-profile.spec.ts`, component | 3, 7, 8, 11 | EC-S6-09B |
| D Charts list | `/app/charts` | `charts/page.tsx`, `ChartList(Item)` | 5 | 5 AC | `chart-list.spec` | 3, 7, 8, 11 | EC-S6-09B |
| E Viewer + Interpretation | `/app/charts/:chartId` | `ChartViewerShell`, tables, `InterpretationPanel`, `ChartSectionNav` (đề xuất) | 6a–6f | 6 AC | `chart.spec`, `interpretation*.spec`, component | 3, 8, 12 | EC-S6-09B |
| F Settings | `/app/settings` | `settings/page.tsx` | 7 | 7 AC | `account-delete.spec.ts` | 3, 11 | EC-S6-09B |
| G Knowledge Base | `/knowledge*` | `ArticleCard`, `CategoryFilter`, `KnowledgeListView`, `KnowledgeArticleView` | 8a, 8b | 8 AC | `knowledge-base.spec.ts`, `KB-P*`, hydration | 3, 7–11, 13 | EC-S6-09B |
| H Legal | `/privacy`, `/terms` | `pages/legal/*` | 9a | 9a AC | `legal.spec.ts` | 3 | EC-S6-09B |
| I System states | `*`, router error, Suspense | `not-found-page.tsx`, `router.tsx` | 9b | 9b AC | `router.test.tsx`, E2E | 3, 7 | EC-S6-09B |
| J Regression-only | `/`, `/login`, `/register`, header | Landing, Auth, header | 0, 2, 10–11 | §12.1 | suite hiện có | 7, 11, 13 | EC-S6-09B |
| Known Gaps | — | — | 2c, 2d, 6, 8, 10 | §6.5 | — | 15 | Owner decision |
| Motion policy | nhiều route | tokens, hook | 2–9 | §5.3 | reduced-motion test | 10 | EC-S6-09B |

---

## §16. Open Questions & Blocking Decisions

### 16.1 Quyết định theo phương án B · 2026-12-27

Theo yêu cầu Owner chốt blocking decisions khả thi theo B. D-M4B-xx kế thừa số O-M4B-xx. Cột Blocking và deadline ghi ràng buộc gốc, trạng thái bên dưới là kết luận hiện hành. RESOLVED chỉ chốt hướng triển khai. G1 đã được duyệt ngày 2026-12-28. Nghiệm thu, ngoại lệ và đóng Known Gap vẫn cần xác nhận riêng.

| Quyết định | Trạng thái | Kết luận |
|---|---|---|
| D-M4B-01 | RESOLVED | B, 27 đầu việc, 61h cơ sở, khoảng 80h gồm dự phòng và review. Không thêm 8c hay yêu cầu Figma. Theo dõi §14.5. |
| D-M4B-02/03 | RESOLVED | Dashboard B, hai hook có sẵn, ba mục gần nhất mỗi loại, không đổi global cache. Đo cold/warm, lỗi riêng và hồ sơ bị xoá. |
| D-M4B-05/06 | RESOLVED | NavLink end tới /app và drawer có trap, Escape, restore, scroll lock. Giữ hai KG tới khi đủ test và Owner duyệt. |
| D-M4B-07/08 | RESOLVED | [Phụ lục W03/W08](../frontend/design/sprint6-m4b/G1_Amendment_W03_W08.md) ngày 2026-12-28 sau `03f7e6c`. Danh sách thẻ ngang theo §5.4, giữ form, dialog, dữ liệu và phân trang. Kiểm tại G-B. |
| D-M4B-09 | RESOLVED | Theo §6.2 và phụ lục W09, đối chiếu hai cột, ghim khi vừa, chú giải dưới Wheel, jump khi hẹp, giữ state và thứ tự section. |
| D-M4B-10 | RESOLVED | Engine cấp phụ, điều hướng cũ, panel toàn chiều rộng và ghép phần đọc theo §6.3. |
| D-M4B-11 | RESOLVED về phạm vi | Đóng băng Wheel, wrapper only. KG-M6-08 vẫn mở. Ngoại lệ tương phản chờ đo và Owner quyết định. |
| D-M4B-12 | RESOLVED | [Phụ lục W11](../frontend/design/sprint6-m4b/G1_Amendment_W11.md) ngày 2026-12-28. Giữ lưới 3→2→1 và lọc cục bộ, áp dụng P0/P1 tại 8a, kiểm ở G-D. W12 giữ cột đọc và thêm cung ở 8b theo [phụ lục W12/W14–16](../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md). |
| D-M4B-14 | RESOLVED | W14/W15 và W16 chỉ sửa trình bày. Giữ LegalDraft, noindex và hành vi lỗi. Thang chữ W16 riêng ở 9b. |
| D-M4B-15 | RESOLVED | Bổ sung hiệu ứng một lần cho cung W12/W14/W15 theo §5.3. W16 luôn tĩnh. |
| D-M4B-17 | RESOLVED | Theo §5 và 2a–2b, gồm alias tương thích Wheel, kiểm CSS variable, scope App và portal. |
| D-M4B-18 | RESOLVED | Dùng §10.2–10.3, ngoại lệ phải duyệt riêng. |
| D-M4B-20 | RESOLVED | Git + Drive từ 2026-12-31. Bổ sung 2027-01-02 theo §10.1 và §11, tối đa 40 MB M4b và 6 WebP mẫu mỗi gate. |

**Bổ sung G1 ngày 2026-12-28.** Owner đã duyệt toàn bộ [Design Direction và biên bản §6](../frontend/design/sprint6-m4b/Design_Direction.md#6-biên-bản-g1--s64b1c) cùng [Wireframes W01–17](../frontend/design/sprint6-m4b/Wireframes.md). D-M4B-04/07/08/10/12/13/14/15/16/22/24 chuyển sang RESOLVED theo B. D-M4B-14 chỉ cho phép thay đổi trình bày. D-M4B-16 không bắt buộc Stitch/Figma. D-M4B-17 dùng alias 18px. D-M4B-24 áp dụng §14.5, không tự cắt scope. Tại G1 còn O-M4B-19 trước 11 và O-M4B-21/23 trước 12.

**Kết quả tại G-E ngày 2027-01-02.** O-M4B-19 áp dụng ngân sách §12.2, ngoại lệ KB được duyệt tại Matrix §18. O-M4B-21 giữ quyền đóng KG cho Owner. O-M4B-23 dùng EC-S6-09B trong Parent Plan từ v1.6.

| ID | Question | Context / evidence | Options | Lựa chọn gốc (kết luận ở trên) | Trade-offs | Blocking ban đầu? | Tasks | Deadline |
|---|---|---|---|---|---|---|---|---|
| O-M4B-01 | Phạm vi và ngân sách | §14; Owner 55–60h | A / B / C | **B** (61,0h cơ sở) hoặc B kèm đòn bẩy §14.1 | B vượt 1–6h; đòn bẩy mất KG-S6-13 | **Có** | tất cả | trước 0 |
| O-M4B-02 | Phạm vi chức năng Dashboard | F-08; stub | A tĩnh / **B + dữ liệu gần đây** / C + đếm | **B** | B thêm tối đa 2 request lạnh; C cam kết số liệu | **Có** | 3 | G1 |
| O-M4B-03 | Nguồn dữ liệu và cache Dashboard | hooks có sẵn, không `staleTime` riêng | hook hiện có `pageSize:3` / sửa `QueryClient` | Hook hiện có, **không** đổi cấu hình global | stale nhẹ vs không đổi global | **Có** | 3 | trước 3 |
| O-M4B-04 | Phạm vi redesign `AppLayout` | §6.4 | chỉ nav+active+drawer / thêm đổi visual sidebar | Nav + drawer + spacing, giữ cấu trúc | gọn vs polish | Không | 2c–2d | G1 |
| O-M4B-05 | **KG-S6-12** sửa link Dashboard (đổi hành vi) | `href="/"` ×2 | duyệt / hoãn | **Duyệt** (`/app`+`NavLink end`) | đổi điều hướng | **Có** | 2c | trước 2c |
| O-M4B-06 | **KG-S6-13** focus management drawer | `useFocusTrap` có sẵn | duyệt / hoãn | **Duyệt** | đổi hành vi bàn phím, cần test Safari | **Có** | 2d | trước 2d |
| O-M4B-07 | Bố cục Profiles/form; định dạng date | F-06 | cột ≤45rem / giữ full-width; date native / tuỳ biến | W03 thẻ ngang, form ≤45rem và date native | date native phụ thuộc locale | Không | 4a–4b | G1 + W03 |
| O-M4B-08 | Trình bày Charts list | §5.4 | thẻ / bảng | W08 thẻ ngang, giữ `ChartListItem` | Đo tên dài và nhãn dự phòng | Không | 5 | G1 + W08 |
| O-M4B-09 | Kiến trúc Viewer | §6.2 | 1 / **2** / 3 | **2 kết hợp 1**, ghim theo không gian thực khi hai cột | Tránh che chân cột | **Có** | 6b–6d | G1 + phụ lục W09 |
| O-M4B-10 | Diễn giải và phiên bản engine | F-05, §6.3 | Đoạn kéo dài / hai phần độc lập | Ghép hai phần khi vừa, giữ điều hướng và engine cấp phụ | Đo độ rộng mỗi phần | Không | 6a, 6e | G1 + phụ lục W09 |
| O-M4B-11 | Màu/contrast Chart Wheel (`KG-M6-08`) | tense 2,56:1 | không đổi / đổi riêng | **Không đổi** | tồn đọng KG | **Có** (nếu muốn đổi) | 6c | trước 6c |
| O-M4B-12 | Filter và reading KB | F-09 | giữ state cục bộ / URL param | Lọc cục bộ và P0/P1 W11, cột đọc và cung W12 | deep-link không có | Không | 8a, 8b | G1 + W11/W12 |
| O-M4B-13 | Mục lục bài (optional) | — | không / có | **Không** (chỉ phương án C) | +2,5h | Không | 8c | G1 |
| O-M4B-14 | Phạm vi Legal + System (gồm `console.error` ở `RootErrorBoundary`) | F-07 | chỉ trình bày / thêm hành vi | Chỉ trình bày, gồm cung và cỡ chữ W16. Reload và link mới chờ Owner | — | Không | 9a, 9b | G1 + W14–16 |
| O-M4B-15 | Chính sách motion | §5.3, O-M4-12 | kế thừa / mở rộng | Kế thừa, thêm cung một lần W12/W14/W15, W16 tĩnh | — | Không | 2–9 | G1 + W12/W14–16 |
| O-M4B-16 | Figma/Stitch | `KG-S6-16..19` | không / 1–2 frame / đầy đủ | **Không** | tiết kiệm | Không | 1b | G1 |
| O-M4B-17 | Phạm vi token/primitive (utility chết; scope `app`; đổi mặc định Button) | F-01, F-02 | migrate vs thêm token; scope `app` vs đổi global | Migrate sang token có sẵn; scope `[data-app-layout]`; **không** đổi global | cần ảnh trước/sau | **Có** | 2a, 2b | G1 |
| O-M4B-18 | Tiêu chí a11y/đo hiệu quả | §10 | ngưỡng §10.3 / khác | Ngưỡng đề xuất | đã chốt D-M4B-18 | **Có** | 10 | G1 |
| O-M4B-19 | Ngân sách hiệu năng | §12.2 | ngưỡng đề xuất / khác | Ngưỡng đề xuất | PRELIMINARY | Không | 11 | trước 11 |
| O-M4B-20 | Chiến lược ảnh và evidence | §10.1, §11 | Git + Drive thay mặc định ≤30 MB | D-M4B-20 §10.1, tối đa 40 MB M4b và 6 WebP mẫu mỗi gate, Drive lưu đủ PNG | Mất bản sao hoặc sai hash | **Đã chốt** | mọi gate M4b | 2026-12-31 |
| O-M4B-21 | Chính sách đóng Known Gap (gồm `KG-F6-21` hydration ngoài CI) | §6.5 | Owner đóng tay / đề xuất đóng khi đủ bằng chứng | Chỉ Owner đóng; M4b chỉ đề xuất | — | Không | 12 | trước 12 |
| O-M4B-22 | Cổng Owner approval | §14.5 | G1, G-C, G-A, G-B, G-D, G-E | Như đề xuất | nhiều điểm dừng | Không | tất cả | G1 |
| O-M4B-23 | Tích hợp Parent Plan và EC ID | §3 | `EC-S6-09B` / đánh lại số | `EC-S6-09B` | — | Không | 12 | trước 12 |
| O-M4B-24 | Time-box fallback | §14.5 | cắt theo mốc / mở rộng ngân sách | Cắt theo mốc, phần còn lại thành Known Gap | — | Không | tất cả | G1 |

### 16.2 Checklist cần hoàn tất trước S6.4b.0
1. Phạm vi B và D-M4B-01/20 đã chốt để chạy 0. Owner đã duyệt kết quả ngày 2026-12-28, cho phép bắt đầu 1a.
2. Tra CI theo SHA HEAD. Nếu một workflow không chạy ghi `NOT VERIFIED` cho workflow đó. Không dùng CI cũ thay thế.
3. Môi trường chạy E2E/hydration sẵn sàng (Postgres, backend, Chromium khớp Playwright).
4. Xác nhận quy ước đặt tên thư mục evidence và trần dung lượng.
5. Kiểm tra working tree, ghi nhận file Owner chưa commit. Chỉ chạy source tại SHA baseline trong bản sao cô lập.

---

## §17. Milestone Closure Procedure

1. Hoàn tất S6.4b.0–S6.4b.12 (và optional đã duyệt) theo thứ tự cổng §14.5.
2. Chạy đủ verification §9.4 (Agent + Owner); thu bằng chứng vào các thư mục §11.
3. Đồng bộ tài liệu as-built (S6.4b.12) và disposition Known Gaps (không tự đổi Registry khi chưa được phép).
4. **Evidence commit** (Matrix + ảnh + log); ghi SHA mã nguồn cuối, SHA evidence, và SHA của từng CI run.
5. Xác nhận CI Frontend + Backend xanh **đúng SHA mã nguồn cuối** (URL + SHA).
6. Owner review và sign-off (G-E).
7. Sau sign-off: xoá plan tạm bằng **commit riêng**; giữ Matrix, `Design_Direction.md`, `Wireframes.md`, `M4b_Handoff.md`.
8. Tạo PR **chỉ khi Owner yêu cầu rõ ràng**; không PR giữa milestone.

---

## Phụ lục A — Chênh lệch tài liệu ↔ source

| # | Documented behavior | Actual implementation | Impact | Proposed resolution | Evidence |
|---|---|---|---|---|---|
| A-01 | UI Spec §13: `/app` "Dashboard tổng quan người dùng … ✅ Đã triển khai" | `pages/app/page.tsx` là stub có chữ "Placeholder" | Tài liệu sai sự thật | S6.4b.3 + S6.4b.12 sửa hàng `/app` | UI Spec §13; `pages/app/page.tsx` |
| A-02 | UI Spec §13: 404 "Layout theo ngữ cảnh" | `NotFoundPage` ngoài mọi layout, không điều hướng | UX và tài liệu lệch | S6.4b.9b; cập nhật §13 | `router.tsx`, `not-found-page.tsx` |
| A-03 | Design System/UI Spec không có `display-sm`, `body-base`, `h3` | 5 tên, 36 lần trên 17 file và hai biến body cần sửa (F-01) | Thang chữ không nhất quán | S6.4b.2a + test bảo vệ | `tailwind.config.ts`; `dist` CSS `[Chạy]` |
| A-04 | Điều hướng "Bảng điều khiển" kỳ vọng tới `/app` | `href="/"` | `KG-S6-12` | O-M4B-05 → 2c | `widgets/app-layout/index.tsx` |
| A-05 | Drawer kỳ vọng focus management (UI Spec §17.3 DoD) | `TODO(Core)`, không trap/Escape | `KG-S6-13` | O-M4B-06 → 2d | cùng file |
| A-06 | Dashboard là trang người dùng | Hiển thị chữ nội bộ cho người dùng cuối | Trải nghiệm | S6.4b.3 | ảnh M3 |
| A-07 | `RootErrorBoundary` nên có lối khôi phục | Không có; `console.error` ở production | UX/ghi log | O-M4B-14 đã chốt cho 9b. KG-S6-25 theo dõi giới hạn UX | `router.tsx` |
| A-08 | Parent Plan v1.5 chưa có M4b | Owner đã quyết định M4b | Đã tích hợp từ v1.6, đóng tại v1.7 | §3 | Parent Plan |

## Phụ lục B — Route inventory
Xem §4.1 (16 hàng, gồm regression-only).

## Phụ lục C — Component reuse
`Modal` (+`useFocusTrap`, `useMountAnimation`) cho drawer và dialog; `EmptyState`, `Skeleton`, `Alert` cho trạng thái; `Card`, `Grid`, `Container`; `Button` (thêm biến thể `app:` song song `auth:`/`marketing:`); `CategoryFilter`/`KnowledgeListView` (KB); `InterpretationPanel` imperative handle; hooks `useBirthProfilesQuery`, `useChartsQuery` cho Dashboard. **Component mới đề xuất (xác nhận kiến trúc/ESLint boundaries trước khi tạo):** `features/chart/ui/ChartSectionNav`, `features/dashboard/ui/*`.

## Phụ lục D — Phương án thay thế
(1) Thêm token `display-sm/body-base/h3` thay vì migrate (nhanh hơn, giữ tên không có trong DS). (2) Đổi mặc định `accent-action` toàn cục (sau khi mọi layout scoped; rủi ro: 404, error boundary, dev style guide). (3) Tabs cho Viewer (rủi ro cao, §6.2). (4) Dashboard tĩnh (phương án A). (5) KB filter đồng bộ URL (cần xem xét hydration/prerender; ngoài phạm vi mặc định).

## Phụ lục E — Tự review
| Hạng mục | Kết quả |
|---|---|
| Coverage mọi route hiện có | Có (§4.1, 16 hàng) |
| Trùng lặp với M3/M4 | Không (Landing/Auth/Header là regression-only) |
| Dialog và UI states | Có (4c, 7, 9b, §10.1 mức 2) |
| Thay đổi hành vi | Theo D-M4B-02/03/05/06/09. Các hành vi mới ở 9b chờ quyết định riêng. |
| D-S6-13 và guardrail | Giữ (§2.6); không đổi `accent-primary`/`text-muted` |
| SEO/a11y/business logic | Có guardrail và test (§9, §12) |
| Vòng phụ thuộc | Không (§8) |
| AC đo được | §10 được chọn theo D-M4B-18. §12.2 là ngưỡng hiệu năng đề xuất. |
| Tổng giờ | A 40,0 · B 61,0 · C 74,0 (§14); critical path 32,5 |
| Trạng thái quyết định | Xem §16.1. Đã duyệt G1. Chưa phê duyệt ngoại lệ. |
| Kết quả baseline và phần chưa xác minh | Đối chiếu Matrix §1–3, 7–16. Kiểm tra ESLint boundaries cho `features/dashboard` trước 3. |
