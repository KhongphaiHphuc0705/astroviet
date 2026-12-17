# Sprint 6 · M3 — UI Improvement (redesign từng trang) · Milestone Plan

| Trường | Giá trị |
|---|---|
| Phiên bản | v1.2 (tích hợp D-M3-09: **Figma + Stitch, ngân sách 15–17,5 giờ**; 2026-12-17; **S6.3.1 đã ghi bằng chứng, chờ review**) |
| Ngày | 2026-12-15 |
| Thuộc | `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` §6 M3 (v1.4) |
| Phân biệt | **Sprint 6 Pre-Deploy Hardening** (đang làm, M3 là milestone redesign) khác **Sprint F6 Knowledge Base** (Frontend Sprint đã đóng). Tên file bằng chứng F-series như `m3_*` thuộc Sprint F5; bằng chứng M3 của Sprint 6 dùng tiền tố `sprint6_m3_*` để không trùng |
| Baseline git | `dev@abb1880`, commit chỉ đổi tài liệu sau `3f40cfd` (mã M2). Snapshot S6.3.1 có plan M3 và ảnh audit cục bộ. |
| Baseline CI | Frontend #511 và Backend #552 đạt tại `3f40cfd`. Backend CI tại `abb1880` cũng đạt. Dùng Frontend #511 vì khác biệt giữa hai SHA chỉ nằm ở `docs/`. Xem Matrix M3 §1–2. |
| Vòng đời file | **Tạm thời**: xoá khi M3 đóng; chỉ giữ `docs/implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md` |
| Tiêu chí thoát | EC-S6-08 (Parent Plan §7) |
| Quyết định | **`D-S6-13` (điều chỉnh): Approved, 15–17,5 giờ cho UI-01/02/03 có thiết kế Figma + Stitch; trần 17,5 giờ** (xem §9) |

> **Cập nhật S6.3.1.** [Audit UI M3](./Sprint_6_M3_UI_Audit.md) đối chiếu ảnh và số đo cục bộ với mã. [Evidence Matrix M3](./archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md) ghi baseline và tác vụ chờ review. Số contrast ở §1.3 là ước tính từ token.

Ký hiệu bằng chứng: `[Mã]` đọc từ mã/tài liệu · `[Tính]` tính từ token bằng công thức WCAG, chưa đo trình duyệt · `[Audit]` quan sát từ ảnh/số đo cục bộ · `[Chưa xác minh]`.

---

## 1. Baseline và nguồn

### 1.1 Trạng thái dự án (M2 đã bàn giao sang M3)

| Mục | Hiện trạng | Bằng chứng |
|---|---|---|
| M2 | Bàn giao sang M3 (Evidence Matrix M2 §8). `EC-S6-06`, `EC-S6-M2-R`, `EC-S6-M2-L` = `PASS` trên CI #552/#511 (`3f40cfd`). `EC-S6-05` và `EC-S6-07` = `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | `[Mã]` Matrix M2 §6, §8 |
| Go-live blocker | `KG-S6-11`: consent chính thức chưa bật, `/privacy` và `/terms` còn là bản nháp có banner và `noindex`, nhưng footer đã liên kết. Xử lý ở Go/No-Go M7 (`S6.7.6`), **không** thuộc M3 | `[Mã]` Registry |
| Known Gaps liên quan M3 | `KG-S6-06` (narrator/contrast: `KG-F6-14`, `KG-M6-08` nét "tense" 2.56:1 light theme) **OPEN, "M3 hoặc sau"** | `[Mã]` Registry; gốc `KG-M6-08` ở Sprint F4 M6 matrix |
| Baseline test | Frontend CI #511 ghi **180 file, 1549 test Vitest đạt**. Playwright Default Contract **78 đạt, 1 skip theo điều kiện preview**. Consent Preview chạy riêng **1/1 đạt**. | Log CI tại Matrix M3 §1–2 |
| Frontend CI | `.github/workflows/frontend-ci.yml`: audit (cảnh báo), format, lint, typecheck, `npm run test:coverage`, build (gồm prerender), backend thật, **E2E Default Contract** (`npm run test:e2e`), khởi động lại backend với `REGISTRATION_CONSENT_PREVIEW=true`, **E2E Registration Consent Preview** (`e2e/registration-consent.spec.ts`, `VITE_REGISTRATION_CONSENT_PREVIEW=true`) | `[Mã]` workflow |
| Tiền lệ hồi quy | Frontend CI từng `FAIL` ở bước E2E do **header tràn ngang ở viewport 320px** (HEAD M2 ban đầu `a368d63`), sửa qua `b930bc8`…`def8b1e` | `[Mã]` Matrix M2 §1 |

**Baseline S6.3.1:** dùng log Frontend CI #511 tại `3f40cfd` sau khi xác minh `abb1880` chỉ đổi tài liệu. Matrix M3 ghi kết quả từng lệnh, SHA và link job. CI của phần triển khai M3 sẽ bổ sung ở S6.3.6.

### 1.2 Tình trạng audit UI

- [Audit UI M3](./Sprint_6_M3_UI_Audit.md) tổng hợp 34 ảnh và 26 dòng đo ở 1440/375 px và đối chiếu UI-01–06 với mã tại `abb1880`. SHA lúc chụp chưa được ghi nhận.
- Các mẫu đã lưu dùng theme sáng và dữ liệu mẫu. Contrast trên giao diện thật, theme tối, 320 px và bàn phím cần bổ sung theo §5.2. M2 đã bàn giao theo Matrix M2 §8.

### 1.3 Kết quả khảo sát độc lập (mã và token)

| ID | Phát hiện | Đường dẫn và ký hiệu | Bằng chứng |
|---|---|---|---|
| A-01 (≈UI-01) | `AuthLayout` đặt nền cố định tối (`bg-[#0b1021]` + gradient inline) và **thẻ form bán trong suốt** `bg-white/50 dark:bg-black/60`, nhưng chữ trong thẻ dùng token theo theme. Ở **theme sáng**, thẻ là xám trung bình (≈ `#858890`–`#9294AD` sau khi trộn) nên: text-primary `#1B2036` 4.5–5.4:1 (sát ngưỡng), text-secondary `#4B5563` **2.1–2.5:1**, link "Đăng ký"/accent `#C08A3E` **≈1.0–1.2:1** (gần như không thấy), cảnh báo danger/success light **1.4–1.8:1**. Theme tối ổn (text-primary ≥16:1, secondary ≥7:1, accent ≥8:1). Đây là ước lượng trên các điểm của gradient, chưa tính hiệu ứng `backdrop-blur` | `frontend/src/widgets/auth-layout/index.tsx`; `pages/auth/login/page.tsx` (link `text-accent-primary`); `pages/auth/register/page.tsx` | `[Tính]` + `[Audit]` |
| A-02 (≈UI-02) | **Hai `<h1>` trên mỗi trang Auth**: `AuthLayout` có `<h1>AstroViet</h1>` và trang có `<h1>ĐĂNG NHẬP</h1>` / `<h1>ĐĂNG KÝ</h1>`. Ngoài ra `AuthLayout` **không có `<main>`** và không có `SkipLink` (AppLayout và MarketingLayout đều có) | `widgets/auth-layout/index.tsx:30`; `pages/auth/login/page.tsx:39`; `pages/auth/register/page.tsx:90`; `widgets/{app,marketing}-layout/index.tsx` | `[Mã]` |
| A-03 (≈UI-03) | Header khu vực đã đăng nhập: cao cố định `h-[64px]`, gồm nút menu (40px) + brand (`text-heading-md`) bên trái; bên phải `UserMenu` = `ThemeToggle` + nút Cài đặt (rút thành icon 44px dưới `sm`) + nút "Đăng xuất" (chữ). Ở 320px tổng độ rộng sát hoặc vượt khoảng khả dụng; đã có tiền lệ tràn ngang ở CI. Chưa đo thực tế | `widgets/app-layout/index.tsx` (header), `widgets/user-menu/index.tsx`; E2E `e2e/interpretation-responsive.spec.ts` (M6-R11/R12, viewport 320) | `[Mã]` + `[Audit]`; số đo `[Chưa xác minh]` |
| T-01 | `--color-accent-primary` = brass-500 `#C08A3E`. Trên nền sáng: **3.02:1 trên trắng, 2.85:1 trên `paper-50`**. Nút primary (`bg-accent-primary text-on-accent`, chữ trắng) cũng **3.02:1**, hover `opacity-90` còn thấp hơn. Vi phạm `Design_System_Specification.md` §14.5 (text thường 4.5:1) ở theme sáng; theme tối (`brass-400`) đạt 7.3–7.9:1 | `app/styles/tokens.css`; `shared/ui/Button/index.tsx` (primary, link) | `[Tính]` |
| T-02 | `text-muted` = slate-400 (sáng) **2.54:1 trên trắng**, slate-500 (tối) **3.53:1 trên midnight-800**; dùng ở 17 file non-test (ví dụ tên người dùng trong `UserMenu`, nút thu gọn sidebar) | `app/styles/tokens.css`; `tailwind.config.ts` (`muted`) | `[Tính]` + `[Mã]` đếm |
| T-03 | `warning-light` `#B8863B` 3.23:1 trên trắng nếu dùng làm chữ | `tokens.css` | `[Tính]` |
| T-04 | **Ràng buộc với Chart Wheel:** `tense: stroke-accent-primary` / `fill-accent-primary` và `PlanetLayer` dùng đúng token accent. Đổi **giá trị** `--color-accent-primary` sẽ đổi màu bánh xe (và liên quan `KG-M6-08` 2.56:1), trái guardrail "giữ Chart Wheel". Theo DS §17.1–17.2: đổi giá trị token là rủi ro cao nhất, cần visual review toàn hệ thống; ưu tiên **thêm token mới** | `features/chart/ui/ChartWheel/aspectStyles.ts`, `PlanetLayer.tsx:263`; DS §17 | `[Mã]` |
| L-01 | `AuthLayout` lệch UI Spec §10.1 (nền `color-bg-canvas`, vòng trang trí `opacity 0.08`); nền cứng và gradient inline xuất hiện khi thay ảnh bên thứ ba (`KG-S6-09`) | `widgets/auth-layout/index.tsx`; `docs/frontend/Frontend_UI_Specification.md` §10.1 | `[Mã]` |
| L-02 | Mục "Bảng điều khiển" ở sidebar và drawer là `<a href="/">` (tải lại cả trang, về trang chủ chứ không về `/app`). Đổi href là **đổi hành vi**, ngoài phạm vi guardrail → Owner quyết (D-M3-07) | `widgets/app-layout/index.tsx` | `[Mã]` |
| L-03 | Drawer mobile là khối `fixed` ẩn/hiện, chú thích `TODO(Core): … Drawer thật có focus trap (Backlog M4)`; không có focus trap, không đóng bằng Escape (chưa thấy) | `widgets/app-layout/index.tsx` (~dòng 128) | `[Mã]` |
| L-04 | Tiêu đề trang không đồng nhất cấp chữ: `text-display-sm`, `text-heading-lg`, `font-display …` tuỳ trang (Profiles, Charts, Settings, Knowledge, Legal) | `pages/app/*`, `pages/knowledge`, `pages/legal` | `[Mã]` |
| S-01 | Đối chiếu UI Spec §10.2/§10.3 tại S6.3.7. `Input` đã có nút ẩn/hiện mật khẩu và cả Login lẫn Register sử dụng. Ghi nhớ đăng nhập, quên mật khẩu và nền Auth cần mô tả theo as-built. | UI Spec §10, `pages/auth/*`, `shared/ui/Input/index.tsx` | `[Mã]` |

### 1.4 Bảng route/trang, phạm vi và ưu tiên

Giữ nguyên route (`frontend/src/app/router.tsx`), hợp đồng API, hành vi nghiệp vụ, API props của shared primitives và hình học Chart Wheel. M4 dùng định hướng của M3 để làm landing.

| Route / trang | Layout hoặc component dùng chung | Vấn đề quan sát | Ưu tiên | Phạm vi |
|---|---|---|---|---|
| `/login` | `AuthLayout` (thẻ + footer overlay), `Input`, `Button`, `Alert`, `Link` | A-01, A-02, T-01 | **P1 (UI-01, UI-02)** | **Cơ sở theo D-S6-13** |
| `/register` | như trên + `Checkbox` consent preview (tắt mặc định) | A-01, A-02, T-01; trang dài hơn trên 375px | **P1 (UI-01, UI-02)** | **Cơ sở theo D-S6-13** |
| Header `/app/*` | `AppLayout` header, `UserMenu`, `ThemeToggle` | A-03 | **P1 (UI-03)** | **Cơ sở theo D-S6-13** |
| `/app/charts/:chartId` (Chart Viewer, mobile) | `ChartViewerShell.tsx` (417 dòng; container query 1010px; sticky), `ChartWheel` (giữ hình học) | UI-05 theo audit | P2 (UI-05) | Mở rộng, cần duyệt |
| `/app/profiles`, `/app/profiles/new`, `/app/profiles/:id/edit` | `Card`, `Grid`, `BirthProfileForm` | UI-04 theo audit | P3 (UI-04) | Mở rộng, cần duyệt |
| `/knowledge`, `/knowledge/:slug` | `MarketingLayout`, `features/knowledge-base/*` | tiêu đề không đồng nhất (L-04); đã có prerender | Hoãn | Chỉ hồi quy |
| `/privacy`, `/terms` | `MarketingLayout`, `LegalDraft` | banner nháp, `noindex` phải giữ nguyên | Hoãn | Chỉ hồi quy |
| `/app` (dashboard), `/app/settings`, `/app/charts` | `AppLayout`, `ChartList`, form xoá tài khoản | L-04; luồng xoá phải giữ | Hoãn | Chỉ hồi quy |
| `/`, 404 | stub landing (M4), `not-found-page.tsx` | landing do M4 | Hoãn (M4) | Chỉ hồi quy |

Mọi thay đổi token hoặc primitive dùng chung đều kéo các trang "Hoãn" vào **phạm vi rà hồi quy bắt buộc** (xem S6.3.6).

---

## 2. Thiết kế (S6.3.2–S6.3.3)

### 2.1 Hướng thiết kế (S6.3.2)

Giữ định vị "Ephemeris Instrument" (UI Spec §1.1) và bộ ba font Newsreader / Inter / IBM Plex Mono; **không** đổi hệ màu Global, thang spacing 4px, thang radius. M3 sửa độ tương phản, ngữ nghĩa và bố cục, không "làm lại thương hiệu". Phần định hướng này cũng là đầu vào cho M4 (landing).

| Hạng mục | Đề xuất | Tái sử dụng hay cần đo trước |
|---|---|---|
| Màu | Giữ palette. **Thêm** (additive, DS §17.2) token ngữ nghĩa cho "accent dùng làm chữ/nền nút ở theme sáng" thay vì sửa `accent-primary`. Ứng viên giá trị (chưa chốt, cần visual review): `#94651F` → 5.07:1 trên trắng, 4.77:1 trên `paper-50`, chữ trắng trên nó 5.07:1; hoặc `#8F6425` (5.23 / 4.92). Theme tối dùng `brass-400` sẵn có (đạt) | **Cần đo trước:** mọi chỗ dùng `accent-primary` (15 file `text-accent-primary`, 5 file `bg-accent-primary`) vì thay thế sẽ đổi màu Button primary ở mọi trang; **không** đổi gì liên quan Chart Wheel |
| Phương án B (không khuyến nghị) | Giữ nền brass-500, đổi chữ nút sang `ink-900` (5.32:1), nhưng `text-on-accent` đang dùng chung cho nút `danger` (ink-900 trên danger-light chỉ 3.02:1) nên phải tách token | Chỉ dùng nếu Owner muốn giữ sắc brass sáng |
| Text phụ | Không đổi giá trị `text-secondary` (7.56:1 sáng, 6.72:1 tối). Với `text-muted` (2.54 sáng / 3.53 tối): **không đổi giá trị**; rà 17 chỗ dùng, chuyển nội dung có ý nghĩa sang `text-secondary`, giữ `muted` cho phần phụ không thiết yếu hoặc vô hiệu hoá | Cần danh sách 17 chỗ dùng và phân loại từng chỗ (ở trang thuộc phạm vi) |
| Typography | Giữ type scale. Chuẩn hoá cấp tiêu đề `h1` cho Auth và header theo token hiện có; Auth giữ `font-display` | Tái dùng |
| Spacing / radius / elevation | Dùng `p-8`, `rounded-xl`, `shadow-level-4` hiện có cho thẻ Auth | Tái dùng; **không** thêm token |
| Theme | Cả hai theme đều bắt buộc đạt DS §14.5: 4.5:1 text thường, 3:1 icon và viền control. Ngưỡng "text lớn" của DS là ≥24px (chặt hơn WCAG 18.66px đậm), nên brand 20px và nhãn nút **không** được tính là text lớn | Đo lại bằng công cụ (S6.3.6) |

### 2.2 Spec từng trang trong phạm vi cơ sở (S6.3.3, **Owner duyệt trước khi code**)

**Auth (`/login`, `/register`)**
- *Bố cục desktop (1440px):* thẻ rộng tối đa `max-w-md`, căn giữa dọc/ngang; backdrop trang trí nằm sau, không mang nội dung.
- *Bố cục mobile (375px, kiểm tra thêm 320px):* thẻ rộng toàn chiều trừ lề 16px; padding thẻ giảm (`p-5`) để form đăng ký không kéo dài quá mức; không cuộn ngang.
- *Thẻ:* **đặc, theo token** (`bg-surface`, `border-subtle`, `shadow-level-4`) ở cả hai theme thay cho `white/50` và `black/60`; nhờ đó mọi cặp màu trong thẻ rơi vào cặp chuẩn `bg-surface` đã được DS bảo chứng. **Đã chốt (D-M3-03):** nền phía sau theo theme (UI Spec §10.1), thẻ `bg-surface`. Phải rà lại brand và footer: `SiteFooter variant="overlay"` đang dùng chữ trắng (`text-white/90`, `text-white/80`) cho nền tối, nên Auth chuyển sang cách trình bày footer hợp nền mới (ưu tiên dùng `variant="default"` để **không đổi API props**), rồi kiểm tra lại các link Privacy/Terms/Mã nguồn và focus ring ở cả hai theme.
- *Ngữ nghĩa:* đúng **một `<h1>` mỗi trang** (tiêu đề trang: "ĐĂNG NHẬP" / "ĐĂNG KÝ" giữ nguyên chữ để không phá selector); brand "AstroViet" thành liên kết về `/` (không phải heading); thêm `<main id="main-content">` và `SkipLink` như hai layout còn lại.
- *Thao tác chính:* nhập email/mật khẩu → "Đăng nhập" (hoặc "Đăng ký" kèm hai checkbox consent khi cờ preview bật); liên kết phụ chuyển giữa hai trang. Link phụ dùng token accent mới (≥4.5:1) và có gạch chân ở trạng thái focus/hover.
- *Thứ tự focus:* skip link → brand → (Email → Mật khẩu → [Xác nhận mật khẩu → Tên hiển thị → checkbox consent khi preview]) → nút gửi → liên kết phụ → footer (Privacy/Terms/Mã nguồn).
- *Trạng thái:* loading (nút `isLoading` và input `disabled`, đã có), lỗi (`Alert` danger, cần `role="alert"` và contrast ≥4.5:1 trên thẻ đặc), thành công sau xoá tài khoản (`Alert` success ở `/login`, giữ nguyên), lỗi 429 (thông điệp sẵn có). Empty không áp dụng.

**Header khu vực đã đăng nhập (`AppLayout` + `UserMenu`)**
- *Ngân sách bề rộng (cần đo, không đoán):* tại 320 / 360 / 375 / 414px, bảng độ rộng từng phần (padding 16+16, nút menu, brand, `ThemeToggle`, nút Cài đặt, nút Đăng xuất, khoảng cách). Điều kiện đạt: `document.documentElement.scrollWidth <= innerWidth` ở **320px** và mọi mục tương tác ≥44px chiều cao/rộng hoặc có vùng chạm tương đương.
- *Phương án (Owner duyệt):* (a) giữ ba điều khiển, "Đăng xuất" chuyển sang icon + tên truy cập `Đăng xuất` dưới `sm`; (b) thu brand thành ký hiệu dưới 360px; (c) gộp Cài đặt/Đăng xuất vào một menu (cần thành phần Overlay mới, **ngoài** phạm vi đã duyệt). **Đã chốt (D-M3-04): (a)** icon dưới `sm`, giữ nhãn chữ ở màn hình rộng và tên truy cập `Đăng xuất` ở cả hai; chỉ thu brand (b) nếu số đo ở 320px cho thấy vẫn thiếu chỗ sau khi bảo đảm vùng chạm.
- *Thứ tự focus:* skip link → menu → brand → theme → cài đặt → đăng xuất → nội dung. Tên truy cập đầy đủ khi chỉ còn icon.
- *Trạng thái:* nút đăng xuất `isLoading` (đã có); không có empty/error.

**Chỉ thực hiện khi được duyệt mở rộng:** Chart Viewer mobile (UI-05) và Profiles list/create/edit (UI-04). Spec của hai mục này chỉ viết ở S6.3.3c sau khi `D-S6-13` được cập nhật theo phạm vi và ngân sách mới, và phải được Owner duyệt trước khi code.

### 2.3 Tài liệu thiết kế cần cập nhật
- `docs/frontend/Design_System_Specification.md`: §3 (token accent mới và vai trò), §14.5 (ghi rõ phép đo), §17 (ghi nhận thay đổi dạng additive; Migration Note nếu có thay đổi `MAJOR`).
- `docs/frontend/Frontend_UI_Specification.md`: §3.3 (semantic colors), §10.1–§10.3 (khớp as-built), §11.1 (Navbar), §13 (trạng thái trang).
- `docs/implementation/archive/sprint-6/Sprint_6_Known_Gaps_Registry.md`: `KG-S6-06` và các KG mới (xem §9).


### 2.4 Thiết kế trên Figma và Google Stitch (đã chốt D-M3-09)

**Khả thi với bảng màu trong spec.** Palette Global chỉ có khoảng 19 màu hex (paper, midnight, ink, brass, indigo, slate, trắng, đen) cộng cặp semantic Light/Dark (success, warning, danger), đủ nhỏ để nhập thủ công. Cách dùng đề xuất:
- **Figma = nguồn chuẩn.** Tạo Variables hai mode Light/Dark, đặt tên trùng tên semantic của repo (ví dụ `color/bg/surface`, `color/text/primary`) để đối chiếu trực tiếp với `tokens.css` và `tailwind.config.ts`; tạo text styles cho Newsreader/Inter/IBM Plex Mono. Số mode tối đa phụ thuộc gói Figma; light/dark cần 2 mode, nên kiểm tra gói đang dùng.
- **Stitch = khám phá bố cục.** Cung cấp palette và quy tắc qua `DESIGN.md` hoặc prompt, tạo vài biến thể cho Login/Register/header, xuất sang Figma (xuất sang Figma chỉ có ở chế độ Standard của Stitch) và tinh chỉnh tại đó. Stitch cho ra HTML + Tailwind **không khớp token của repo**, và AI không bảo đảm đúng hex hay contrast, nên **không dùng làm mã nguồn và không dùng làm nguồn chuẩn**.
- **Không đổi quy tắc M3:** thiết kế không thêm route, không thêm primitive mới, không đổi hình học Chart Wheel; màu nào ngoài palette hoặc ngoài token phải đi qua DS §17 (ứng viên token, đo contrast cả hai theme). Tính năng và gói của hai công cụ thay đổi nhanh nên phải kiểm lại tại thời điểm dùng.

**Điều chỉnh plan (đã áp dụng ở §3):**
1. `S6.3.2`: đầu ra là file Figma Variables Light/Dark (kèm ghi chú ứng viên token) thay cho bảng token viết tay.
2. `S6.3.3`: spec là frame Figma (Login, Register, header ở 1440/375/320, hai theme, các trạng thái loading/lỗi/thành công) kèm bản xuất PNG và tệp token JSON lưu trong repo (ví dụ `docs/frontend/design/sprint6-m3/`); **link Figma chỉ là tham chiếu bổ sung**, bản xuất trong repo mới là bằng chứng. Cổng Owner duyệt giữ nguyên.
3. Thêm bước `S6.3.3b` kiểm tra đồng nhất thiết kế-token: mỗi màu trong frame truy được về token; contrast kiểm bằng công cụ trong Figma và đo lại ở giao diện thật.
4. `S6.3.6`: thêm so sánh ảnh sản phẩm thật với frame Figma ở 1440/375/320, hai theme.
5. **Lưu trong repo** (thư mục `docs/frontend/design/sprint6-m3/`): ảnh xuất các frame, tệp token JSON, `DESIGN.md` xuất từ Stitch (nếu dùng), và `stitch-prompts.md` ghi prompt, chế độ (Standard/Experimental), ngày và số vòng để truy vết nguồn gốc. Ảnh Stitch chưa qua kiểm token/contrast chỉ là tham chiếu, không phải bằng chứng.

**Thời gian:** Owner đã chốt **15–17,5 giờ** (bảng ở §3). Ước lượng thô, phụ thuộc kinh nghiệm Figma; khối thiết kế 5,5–8,0 giờ gồm nhập token 1,0–1,5, Stitch 1,0–1,5, frame Login/Register/header 3,0–4,0, kiểm token/contrast và xuất 0,5–1,0. Thiết kế lại **mọi màn hình** (khoảng 12 route, hai theme, hai breakpoint, kèm thư viện component) ước tính 25–40 giờ, **ngoài** M3: làm thành mục thiết kế riêng cho M4 trở đi, mã chỉ triển khai phần M3 đã duyệt.

---

## 3. Thiết kế bằng công cụ và triển khai (S6.3.2–S6.3.5), phạm vi cơ sở 15–17,5 giờ

Ước lượng **gồm thiết kế, triển khai và kiểm chứng**. Chia nhóm việc thành commit nhỏ khi được yêu cầu, theo tiền tố `[feat]/[fix]/[docs]/[test]`. PR chỉ được tạo sau khi milestone đóng.

| Bước | Nội dung | Phụ thuộc | Giờ |
|---|---|---|---|
| S6.3.1 | Đối chiếu audit với §1.3, ghi baseline từ CI có SHA và xác nhận D-S6-13. Bằng chứng đã lập, chờ Owner review task. | M2 bàn giao | 1.0 |
| S6.3.2 | **Figma:** kiểm gói hỗ trợ ≥2 mode, nhập token Variables Light/Dark, text styles, component nền (Button, Input, Alert, Card) 1.0–1.5. **Stitch:** khám phá bố cục Login/Register/header, 2–3 vòng, xuất sang Figma (chế độ Standard) 1.0–1.5 | S6.3.1 | 2.0–3.0 |
| S6.3.3 | **Frame Figma** Login, Register, header (hai theme; header 1440/375/320; trạng thái loading/lỗi/thành công), **Owner duyệt (cổng bắt buộc)** | S6.3.2 | 3.0–4.0 |
| S6.3.3b | Đồng nhất thiết kế–token: mỗi màu truy được về token; đo contrast bằng công cụ; xuất PNG + token JSON vào repo | S6.3.3 | 0.5–1.0 |
| S6.3.4 | Token và primitive dùng chung (xem 3.1) | S6.3.3b duyệt | 2.0 |
| S6.3.5a | Auth: thẻ đặc, ngữ nghĩa heading/landmark/skip link, trạng thái (UI-01, UI-02) | S6.3.4 | 2.5 |
| S6.3.5b | Header hẹp (UI-03) | S6.3.4 | 1.5 |
| S6.3.6 | Hồi quy và bằng chứng (§5), **gồm so sánh sản phẩm thật với frame Figma** ở 1440/375/320, hai theme | S6.3.5a/b | 2.0 |
| S6.3.7 | Cập nhật UI Spec/DS as-built, Matrix M3, Known Gaps, bàn giao M4 | S6.3.6 | 0.5 |
| **Tổng** | khối thiết kế (S6.3.2 + S6.3.3 + S6.3.3b) = **5.5–8.0**; phần còn lại cố định = **9.5** | | **15.0–17.5** |

**Quy tắc ngân sách (D-S6-13 điều chỉnh):**
- **Trần 17,5 giờ.** Khối thiết kế có **trần 8,0 giờ**; vượt trần thì đóng băng thiết kế tại các frame đã xong, phần còn lại ghi Known Gap kèm ảnh, không lấn sang ngân sách triển khai.
- **Điểm cắt:** dừng việc mới ở mốc **15,0 giờ tích luỹ** (17,5 trừ 2,0 giờ hồi quy S6.3.6 và 0,5 giờ bàn giao S6.3.7). Không cắt phần xác minh. Nếu khối thiết kế dùng đủ 8,0 giờ thì phần triển khai (S6.3.1 + S6.3.4 + S6.3.5a/b = 7,0 giờ) vừa chạm mốc 15,0.
- **Thứ tự ưu tiên khi thiếu giờ:** (1) hồi quy ảnh trước/sau; (2) Auth (UI-01, UI-02); (3) header (UI-03); UI-05 và UI-04 **không** nằm trong 15–17,5 giờ, chỉ mở khi Owner duyệt ngân sách mới.
- **Phạm vi công cụ:** Figma là nguồn chuẩn cho token và ba màn hình trong phạm vi; Stitch chỉ khám phá bố cục, **không** là mã nguồn hay nguồn chuẩn; không thêm route, primitive mới hay đổi hình học Chart Wheel (xem §2.4).

### 3.1 S6.3.4 — Thay đổi dùng chung (chia nhỏ để review)
1. **Token additive:** thêm token accent dùng cho chữ/nền nút ở theme sáng vào `frontend/src/app/styles/tokens.css` (hai khối `:root`/`[data-theme="light"]` và `dark` giữ giá trị đạt) và ánh xạ trong `frontend/tailwind.config.ts`. Không đổi giá trị token đang tồn tại. Kiểm tra bằng grep toàn bộ tham chiếu trước khi dùng.
2. **Phạm vi theo D-M3-02 (đã chốt: hoãn đổi `Button` toàn hệ thống trong phạm vi M3 hiện hành).** Cách làm đề xuất để vẫn đạt contrast ở Auth mà không đổi API props: thêm token vai trò (ví dụ `--color-accent-action`) có **giá trị mặc định bằng đúng `accent-primary` hiện tại**, cho `Button` primary/`link` tham chiếu token này (mọi trang khác không đổi thị giác), và **chỉ ghi đè giá trị trong phạm vi `AuthLayout`** (ứng viên `#94651F`, chưa chốt). Phạm vi áp dụng trong Auth gồm: nút primary và `link` của `Button`; các chỗ gắn class màu trực tiếp `text-accent-primary` ở `pages/auth/login/page.tsx:88` và `pages/auth/register/page.tsx:147, 151, 223` (link Privacy/Terms và liên kết chuyển trang); và footer Auth. Cập nhật `Button.test.tsx` cho class mới.
3. **Hover/active:** `opacity-90`/`opacity-80` làm chữ trắng trên `#94651F` tụt từ 5.07:1 xuống **≈4.18:1 và ≈3.45:1** (đã kiểm lại: 4.18 và 3.45). Do đó phải chốt màu **cùng** cách thể hiện hover/active (ví dụ token hover/active riêng thay vì giảm opacity), rồi đo trên giao diện thực tế. **Nếu Owner sau này duyệt đổi toàn hệ thống:** đổi giá trị mặc định của token đó, ảnh trước/sau cho **mọi route** §1.4 ở hai theme, và nêu rõ phạm vi gồm `Button` `primary`, `link` và 15 file `text-accent-primary`/5 file `bg-accent-primary`.
4. **Không động:** `ChartWheel/aspectStyles.ts`, `PlanetLayer.tsx`, token `accent-primary` (giá trị), hình học SVG; có test/grep chứng minh các tệp này không đổi trong diff.
- *Tiêu chí:* mọi cặp màu mới ≥4.5:1 (chữ) và ≥3:1 (biên control) ở cả hai theme; không thay đổi giá trị token cũ; `npm run typecheck`, `lint`, `format:check` sạch.
- *Test:* `Button.test.tsx`; test token (ví dụ đọc `tokens.css` kiểm tra token mới tồn tại ở cả hai theme); chạy lại test của các component dùng `Button` (Auth, Settings, Chart list, BirthProfile form).

### 3.2 S6.3.5a — Auth (UI-01, UI-02)
- *File:* `frontend/src/widgets/auth-layout/index.tsx` (+ `AuthLayout.test.tsx`), `frontend/src/pages/auth/login/page.tsx`, `frontend/src/pages/auth/register/page.tsx` (+ `register/page.test.tsx`; thêm test cho login nếu chưa có).
- *Bước:* (1) thẻ đặc theo token; (2) brand thành `Link` về `/` trong phần tử không phải heading; (3) thêm `<main id="main-content">` và `SkipLink`; (4) link phụ dùng token accent mới; (5) `Alert` trên thẻ đặc có `role="alert"` khi lỗi; (6) giữ nguyên text tiêu đề trang để các selector `getByRole("heading", …)` hiện có không vỡ.
- *Tiêu chí:* mỗi trang Auth có **đúng một `<h1>`** và một `<main>`; không còn cặp màu <4.5:1 trong thẻ ở cả hai theme (đo lại các cặp ở A-01); không cuộn ngang ở 320/375; nút và liên kết có focus ring nhìn thấy được; không đổi route, payload hay hành vi submit.
- *Test:* `AuthLayout.test.tsx` phải render trong Router (brand thành `Link`: kiểm role `link`, tên `AstroViet`, đích `/`; thay cho `getByText`); component test đếm heading (`getAllByRole("heading", { level: 1 })` có độ dài 1), landmark `main`, `AuthLayout.test.tsx` (hiện `getByText("AstroViet")` vẫn đúng nếu brand giữ chữ); axe cho Login/Register; E2E `e2e/auth.spec.ts` (Default) và `e2e/registration-consent.spec.ts` (Preview) không đổi selector.

### 3.3 S6.3.5b — Header hẹp (UI-03)
- *File:* `frontend/src/widgets/app-layout/index.tsx` (header), `frontend/src/widgets/user-menu/index.tsx`, `ThemeToggle` (xác nhận đường dẫn thực tế trong `shared/ui`), `AppLayout.test.tsx`, `UserMenu.test.tsx`.
- *Bước:* áp phương án đã duyệt ở S6.3.3 (mặc định: nút Đăng xuất dạng icon dưới `sm`, tên truy cập đầy đủ; dự phòng thu brand); bảo đảm vùng chạm ≥44px.
- *Tiêu chí:* ở 320px không có cuộn ngang (`scrollWidth <= innerWidth`) và không phần tử tương tác nào bị cắt; thứ tự focus đúng spec; tên truy cập giữ nguyên chữ hiện tại ("Cài đặt", "Đăng xuất") để không phá selector.
- *Test:* component test tên truy cập; bổ sung/chạy lại kiểm tra header 320px trong `e2e/interpretation-responsive.spec.ts` (M6-R11/R12) và thêm assertion `scrollWidth` cho `/app` ở 320/375 nếu chưa có.

### 3.4 Hạng mục hoãn cần Owner duyệt ngân sách mới

| Hạng mục | Giờ tối đa | Nội dung |
|---|---|---|
| UI-05 Chart Viewer mobile | Theo ngân sách mới | S6.3.3c spec + đo thật ở 320/375 (overview `dl`, panel diễn giải, bảng, ranh giới container query 1010px); triển khai trong `ChartViewerShell.tsx` và panel con; **không đổi SVG/hình học Chart Wheel**; test `ChartViewerShell*.test.tsx` và `e2e/interpretation-responsive.spec.ts` |
| UI-04 Profiles list/create/edit | Theo ngân sách mới, sau UI-05 | Bắt đầu từ `pages/app/profiles/page.tsx` (list), sau đó `new`/`edit` và `BirthProfileForm` nếu còn thời gian |

Hết quỹ giờ thì dừng đúng điểm cắt ở §3; phần dở dang thành Known Gap có bằng chứng.

### 3.5 Hoãn theo mặc định (chỉ rà hồi quy)
Knowledge Base, Privacy/Terms, dashboard, Settings, danh sách lá số, 404, landing (M4). Nếu token hoặc `Button` thay đổi, các trang này vẫn phải có ảnh trước/sau và test chạy xanh. Ghi mỗi trang một dòng trong Matrix M3: "chỉ hồi quy" hay "Known Gap".

---

## 4. Bảo toàn luồng M2

Các luồng M2 dưới đây là tiêu chí hồi quy của M3.

| Luồng M2 | Cách bảo toàn và kiểm chứng |
|---|---|
| Consent preview **tắt mặc định** (`REGISTRATION_CONSENT_PREVIEW`, `VITE_REGISTRATION_CONSENT_PREVIEW`); Backend vô hiệu preview ở production | Không sửa `shared/config/registrationPolicy.ts`, `.env.example`, workflow cờ; E2E **Default Contract** phải chạy với cờ tắt |
| Hai checkbox consent hiển thị **chỉ khi** cờ preview bật; hằng `2026-12-14-draft` | Giữ markup/`name`/nhãn; chạy `e2e/registration-consent.spec.ts` với cờ bật |
| Banner "Bản nháp chờ duyệt pháp lý" và `robots: noindex` ở `/privacy`, `/terms` | Không sửa `pages/legal/LegalDraft.tsx` ngoài hồi quy; `legal.spec.ts` và `LegalDraft.test.tsx` xanh |
| Liên kết Privacy/Terms/Mã nguồn trong `SiteFooter` (kể cả biến thể `overlay` trên Auth) | Giữ liên kết và tên truy cập; `SiteFooter.test.tsx` xanh |
| Xoá tài khoản cần xác nhận mật khẩu, `403 PASSWORD_CONFIRMATION_FAILED`, dọn cache | Không sửa `pages/app/settings/page.tsx` logic; `e2e/account-delete.spec.ts` xanh |
| Ghi nhận trạng thái | `EC-S6-05` giữ `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`; `KG-S6-11` thuộc Go/No-Go M7 (`S6.7.6`). Matrix M3 **phải phân biệt** "kiểm chứng luồng preview bằng cờ trong CI" với "consent production (chưa bật)" và không dùng `PASS` của preview để nói consent production đạt |

---

## 5. S6.3.6 — Xác minh EC-S6-08

`EC-S6-08`: redesign đúng phạm vi đã duyệt; không giảm baseline test/a11y; không thêm route; Owner duyệt thị giác bằng ảnh desktop và mobile.

### 5.1 Baseline và lệnh
Ghi vào Matrix M3 (§1 và §2): SHA, môi trường, kết quả **thực chạy** (hoặc link CI đúng SHA):

| Hạng mục | Lệnh (trong `frontend/`) | Ghi |
|---|---|---|
| Lint, format, typecheck | `npm run lint` · `npm run format:check` · `npm run typecheck` | sạch |
| Test đơn vị/component | `npm run test:coverage` | số `Test Files`/`Tests` **không thấp hơn baseline** đã ghi ở §1.1 |
| Build + prerender | `npm run build` (gồm `build:prerender`); `npm run verify:hydration` nếu thay đổi chạm trang prerender | giữ các kiểm tra Knowledge/sitemap hiện có |
| E2E Default Contract | `npm run test:e2e` (backend thật, `REGISTRATION_CONSENT_PREVIEW` tắt) | xanh |
| E2E Registration Consent Preview | `npx playwright test e2e/registration-consent.spec.ts` với `VITE_REGISTRATION_CONSENT_PREVIEW=true`, backend `REGISTRATION_CONSENT_PREVIEW=true` | xanh; ghi rõ đây là kiểm chứng **preview** |
| CI | Frontend CI đúng SHA cuối (cả hai lượt E2E) + Backend CI | link run |

Selector E2E/test: theo `role` và tên truy cập; **không** thêm `data-testid` chỉ để vượt test, và không đổi chữ nhãn đã được test dùng.

### 5.2 Checklist a11y và thị giác
- **Header 320/375px:** `scrollWidth <= innerWidth` ở `/app`, `/app/profiles`, `/app/charts`, `/app/charts/:id`, `/app/settings`; không điều khiển nào bị cắt. Đối chiếu `e2e/interpretation-responsive.spec.ts` M6-R11/R12 (không giảm).
- **Ảnh trước/sau:** Login, Register, header khu vực đã đăng nhập, và mọi route ở §1.4, ở 1440px và 375px (cộng 320px cho header), **cả theme sáng lẫn tối**. Ảnh "trước" dùng lại audit; ảnh "sau" lưu ở `docs/implementation/archive/sprint-6/evidence/sprint6_m3_after/` (tên `sprint6_m3_<route>_<theme>_<width>.png`). Không sửa thư mục `m3-ui-audit`.
- **Bàn phím:** Tab/Shift+Tab qua Login, Register, header, form xoá tài khoản; thứ tự focus theo §2.2; focus ring luôn nhìn thấy (ghi theo từng control); Enter gửi form; kiểm tra skip link mới trên Auth.
- **Heading:** Auth có đúng một `h1`; không nhảy cấp ở các trang đổi; bằng test `getAllByRole("heading", { level: 1 })`.
- **ARIA:** `Alert` lỗi có `role="alert"`; nút icon-only có tên truy cập; `aria-invalid` và liên kết mô tả lỗi của `Input` giữ nguyên; `<main>` duy nhất mỗi trang.
- **Contrast:** đo bằng công cụ (ví dụ Colour Contrast Analyser, như `KG-M6-08` đã làm ở F4 M10 Q9) cho **mọi cặp** ở A-01/T-01/T-02, **cả hai theme**, lưu bảng số đo; đối chiếu với bảng `[Tính]` ở §1.3.
- **`KG-M6-08` (nét tense 2.56:1 trên `#ECECEC`):** đo lại bằng đúng phương pháp F4 M10 Q9; nếu M3 không đụng token nền/accent của bánh xe (đã cam kết), kết quả phải **không đổi** (2.56:1, bù bằng nét đứt `8 5` 2.5px). Ghi "không đổi, KG giữ `OPEN`" hoặc đề xuất đóng nếu Owner chọn đổi token nền ở một task riêng.
- **`KG-S6-06` (narrator/contrast):** theo dõi phần còn mở: contrast Auth/Button xử lý ở M3; `KG-F6-14` (narrator) **chưa có kế hoạch kiểm trong M3** → nếu Owner không cung cấp bằng chứng NVDA/VoiceOver, ghi `NOT VERIFIED` và giữ `OPEN`.
- **Reduced motion:** bật `prefers-reduced-motion` và kiểm tra các chuyển động còn chạy ở trang đổi (drawer, hover); không thêm animation mới.
- **200% zoom:** Login/Register/header không vỡ (UI Spec §17.3).
- **Dark theme:** chạy toàn bộ mục trên ở theme tối vì audit gốc chỉ có theme sáng.

### 5.3 Bằng chứng thủ công cần Owner cung cấp
Log lệnh thực chạy (baseline và cuối); link CI đúng SHA; ảnh trước/sau theo §5.2 và nhận xét duyệt thị giác; số đo contrast bằng công cụ; kết quả bàn phím/focus ring; (nếu muốn đóng phần narrator) kết quả NVDA hoặc VoiceOver. Thiếu mục nào thì trạng thái mục đó là `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`, **không** `PASS`.

---

## 6. S6.3.7 — Bàn giao

- **UI Spec as-built:** cập nhật §3.3 (token mới), §10.1–§10.3 (AuthLayout thật, ghi trạng thái Ghi nhớ đăng nhập/Quên mật khẩu theo mã thực tế, giữ mô tả toggle mật khẩu đang có), §11.1 (Navbar hẹp), §13 (trạng thái trang đã làm/hoãn). **Không** sửa dòng Landing ở §13 (thuộc M4).
- **Đầu ra thiết kế cho M4:** token accent mới và quy tắc dùng (chữ, nút, link), kiểu thẻ đặc trên nền trang trí theo theme, quy tắc một `h1` và landmark, ngân sách header, danh sách điều không nên làm (không dùng `accent-primary` thô làm chữ ở theme sáng).
- **Evidence Matrix M3:** `docs/implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md`, khung: header (baseline `abb1880`, SHA bằng chứng, trạng thái); §1 baseline và CI; §2 lệnh thực chạy; §3 từng task S6.3.1–S6.3.7; §4 đo contrast (bảng số); §5 ảnh trước/sau; §6 hồi quy các trang "Hoãn"; §7 bảo toàn luồng M2; §8 EC-S6-08 và Known Gaps; §9 checklist sign-off.
- **Điều kiện đóng M3:** (1) Frontend CI và Backend CI xanh đúng SHA cuối, gồm hai lượt E2E; (2) Owner duyệt ảnh trước/sau desktop và mobile; (3) Known Gaps cập nhật (`KG-S6-06`, KG mới, các hạng mục hoãn); (4) không route mới, không đổi API/Chart Wheel; (5) xoá plan tạm này sau khi Owner nghiệm thu.

---

## 7. Bảng truy vết

| Task | Phụ thuộc | File dự kiến | Tiêu chí chấp nhận | Cách kiểm chứng |
|---|---|---|---|---|
| S6.3.1 | M2 bàn giao; audit | Audit UI M3, Matrix M3, Known Gaps Registry | Baseline số test và CI ghi đúng SHA; audit khớp bảng §1.3; `D-S6-13` chốt | Log CI theo SHA; đối chiếu audit; D-S6-13 |
| S6.3.2 | S6.3.1 | `Design_System_Specification.md`, `tokens.css` (chỉ đề xuất) | Token mới đạt 4.5:1/3:1 cả hai theme; không sửa giá trị token cũ | Bảng đo contrast công cụ + `[Tính]` |
| S6.3.3 | S6.3.2 | Frame Figma + bản xuất trong `docs/frontend/design/sprint6-m3/`; `Frontend_UI_Specification.md` (§10, §11) | Spec Auth + header đủ layout, focus, trạng thái; ngân sách bề rộng đo thật; **Owner duyệt** | Biên bản duyệt; bảng bề rộng 320/360/375/414 |
| S6.3.3b | S6.3.3 | `docs/frontend/design/sprint6-m3/` (token JSON, PNG, `stitch-prompts.md`) | Mỗi màu truy được về token; contrast ≥4.5:1/3:1 cả hai theme; màu ngoài palette thành ứng viên token (DS §17) | Bảng đối chiếu token; số đo công cụ |
| S6.3.4 | S6.3.3b duyệt | `app/styles/tokens.css`, `tailwind.config.ts`, `shared/ui/Button/index.tsx`, `Button.test.tsx` | API props Button không đổi; token cũ giữ giá trị; Chart Wheel không đổi | Diff; grep; test; ảnh toàn route |
| S6.3.5a | S6.3.4 | `widgets/auth-layout/index.tsx`, `pages/auth/login/page.tsx`, `pages/auth/register/page.tsx` + test | 1 `h1` + `main`; contrast đạt; không đổi route/hành vi | Component test; axe; E2E Default + Preview; ảnh |
| S6.3.5b | S6.3.4 | `widgets/app-layout/index.tsx`, `widgets/user-menu/index.tsx` + test | Không tràn ngang 320px; vùng chạm ≥44px; tên truy cập giữ nguyên | Test; `e2e/interpretation-responsive.spec.ts`; ảnh 320/375 |
| S6.3.6 | S6.3.5a/b | Matrix M3; `evidence/sprint6_m3_after/` | EC-S6-08; test không thấp hơn baseline; checklist §5.2; sản phẩm khớp frame Figma đã duyệt (sai khác nào có ghi chú) | Lệnh §5.1; CI đúng SHA; bằng chứng Owner |
| S6.3.7 | S6.3.6 | UI Spec, DS, Registry, Matrix | Tài liệu as-built khớp; bàn giao M4 | Diff tài liệu; Owner sign-off |
| (mở rộng) UI-05 | D-S6-13 được cập nhật | `ChartViewerShell.tsx` + panel con | Không đổi hình học SVG; không tràn ngang 320/375 | Test + ảnh + E2E responsive |
| (mở rộng) UI-04 | D-S6-13 được cập nhật, UI-05 xong | `pages/app/profiles/*`, `BirthProfileForm` | Hành vi form không đổi | Test + ảnh |

---

## 8. Rủi ro

| Rủi ro | Giảm thiểu |
|---|---|
| Thêm token nhưng đổi màu Button toàn hệ thống mà không ai chủ động xem | Ảnh trước/sau cho **mọi route** hai theme; Owner duyệt; chỉ dùng token additive (DS §17) |
| Đụng màu Chart Wheel qua `accent-primary` | Không đổi giá trị token đó; diff không chạm `ChartWheel/*`; đo lại `KG-M6-08` |
| Hồi quy header 320px (từng làm đỏ CI) | Đo ngân sách bề rộng thật ở S6.3.3; test `scrollWidth`; chạy E2E responsive |
| Đổi `h1` hoặc nhãn làm vỡ selector E2E | Giữ chữ tiêu đề và tên truy cập; selector theo role |
| Mở rộng phạm vi âm thầm làm trượt ngân sách | Điểm cắt 15 giờ (trần 17,5); phần dở dang thành Known Gap. Nếu Button đổi toàn hệ thống được duyệt, ngân sách bổ sung dành **trước tiên** cho hồi quy ảnh trước/sau, rồi mới mở UI-05/UI-04 |
| Ảnh audit có thể lệch mã baseline | S6.3.1 đã ghi khác biệt ở header mobile. S6.3.3 đo lại trên mã baseline và ghi viewport/theme/SHA. |
| Nhầm bằng chứng preview consent với consent production | Mục §4 và Matrix M3 tách riêng; `EC-S6-05` giữ `NOT VERIFIED` |

---

## 9. Quyết định Owner (đã chốt 2026-12-16) và câu hỏi còn mở

| ID | Quyết định |
|---|---|
| **D-S6-13** | Phạm vi UI-01/02/03. Quyết định 2026-12-16: 12 giờ, mốc dừng 10 giờ. **Điều chỉnh 2026-12-17 theo D-M3-09: 15–17,5 giờ (trần 17,5), mốc dừng 15 giờ, khối thiết kế trần 8 giờ.** Nếu chọn đổi `Button` toàn hệ thống, ưu tiên dành ngân sách bổ sung cho chính phần hồi quy trước khi mở UI-05/UI-04 |
| **D-M3-09** | **Dùng Figma + Stitch** như §2.4, khoảng thời gian **15–17,5 giờ**. Figma là nguồn chuẩn; Stitch chỉ khám phá bố cục |
| D-M3-01 | Thêm **token accent theo vai trò**, giữ giá trị `accent-primary` mà Chart Wheel đang dùng. `#94651F` là ứng viên, chưa chốt; phải chốt màu cùng cách thể hiện hover/active rồi đo trên giao diện thực tế (xem §3.1 mục 3) |
| D-M3-02 | **Hoãn đổi `Button` toàn hệ thống** trong phạm vi M3 hiện hành; áp dụng màu đủ tương phản cho nút chính và link trong Auth, gồm link Privacy/Terms. Nếu duyệt đổi toàn hệ thống: ảnh trước/sau theo danh sách route ở cả hai theme, và xác định rõ gồm `Button` `primary`, `link` và các chỗ gắn class màu trực tiếp |
| D-M3-03 | **Nền theo theme** (UI Spec §10.1), thẻ đặc `bg-surface`; rà brand và footer (xem §2.2) |
| D-M3-04 | **Phương án (a)** cho header hẹp (xem §2.2) |
| D-M3-05 | Brand trong `AuthLayout` thành `Link` về `/`; tiêu đề trang là `h1` duy nhất; `AuthLayout.test.tsx` render trong Router |
| D-M3-06 | Giữ giá trị `text-muted`; chuyển nội dung cần đọc và nhãn điều khiển trong phạm vi sang cặp màu đạt contrast, dùng `text-secondary` khi số đo trên nền thực tế phù hợp |
| D-M3-07 | Ghi **hai Known Gap riêng**, trạng thái `OPEN`: (1) link "Bảng điều khiển" ở sidebar và drawer về `/` thay vì `/app`; (2) drawer thiếu xử lý focus và Escape, với tiêu chí đóng riêng gồm focus khi mở, Escape, trả focus về nút Menu. M3 phải kiểm chứng **không làm hành vi bàn phím hiện tại xấu đi** |
| D-M3-08 | Bằng chứng sau thay đổi ở `evidence/sprint6_m3_after/`; giữ `m3-ui-audit` làm ảnh trước. Baseline bổ sung (nếu cần) lưu riêng theo SHA, ghi route, viewport, theme và trạng thái dữ liệu |

**Còn mở:** chưa có. Cần xác nhận khi bắt đầu S6.3.2: gói Figma hiện dùng có đủ ≥2 variable mode, và Stitch dùng chế độ Standard để xuất sang Figma.

**Phần việc chuyển ra khỏi M3 với ngân sách 15–17,5 giờ:** UI-05, UI-04, mọi chỉnh riêng cho Knowledge Base, Privacy/Terms, dashboard, Settings, danh sách lá số, 404; hai Known Gap ở D-M3-07; kiểm trình đọc màn hình (`KG-F6-14`); đổi token nền liên quan `KG-M6-08`; đổi `Button` toàn hệ thống; thiết kế lại mọi màn hình ngoài ba phần trong phạm vi. Các mục này vào Known Gaps cùng ảnh và số đo hiện có; trang Hoãn vẫn nằm trong phạm vi hồi quy.

## 10. Lịch sử phiên bản

| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| v1.0 | 2026-12-15 | Bản đầu |
| v1.1 | 2026-12-16 | Tích hợp D-S6-13, D-M3-01…08; sửa mốc dừng 10.5 → 10.0 giờ; D-M3-02 theo hướng token mặc định không đổi và ghi đè chỉ trong Auth; thêm số hover/active; thêm §2.4 và D-M3-09 |
| v1.2 | 2026-12-17 | Chốt D-M3-09 (Figma + Stitch, 15–17,5 giờ); cập nhật D-S6-13, bảng ngân sách (khối thiết kế 5,5–8,0, trần 8; mốc dừng 15), thêm S6.3.3b, lưu trữ thiết kế trong repo, so sánh frame Figma ở S6.3.6 |
