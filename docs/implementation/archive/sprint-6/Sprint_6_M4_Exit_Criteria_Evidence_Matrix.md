# Sprint 6 — M4 Exit Criteria Evidence Matrix

**Phạm vi bằng chứng hiện tại.** Đã hoàn tất thu thập và đối chiếu baseline **S6.4.0** trên nhánh `dev` tại `25f0523136a032a2b60939f0f6afbc76d310bc07` (sau khi merge loạt PR Dependabot gồm **Tailwind CSS `3.4.19 → 4.3.5`**, Vitest `5.1.2` và TypeScript `7.1.2` ở backend). Đã có đủ: (1) log CI xanh tại chính `25f0523` ([Frontend CI #576](evidence/sprint6_m4_before/logs/ci-576.txt) và [Backend CI #598](evidence/sprint6_m4_before/logs/ci-598.txt)), (2) log chạy cục bộ Windows ([local.txt](evidence/sprint6_m4_before/logs/local.txt) — có ghi nhận trung thực lỗi timeout/concurrency cục bộ trên Node `22.18.0`), (3) số đo build Windows ([build.json](evidence/sprint6_m4_before/build.json)), (4) **48 ảnh baseline** (`8 route × 3 viewport × 2 theme`) kèm đối chiếu pixel và kích thước vùng chạm trong [audit.json](evidence/sprint6_m4_before/audit.json), và (5) xác minh `npm ci`, `format:check`, `lint`, `typecheck` (exit 0, 0 cảnh báo Tailwind) trên workspace đã đồng bộ `tailwindcss@4.3.5`. **Owner đã chấp thuận baseline S6.4.0 ngày 2026-12-24 (`O-M4-15 = RESOLVED`), mở cổng chuyển sang S6.4.1a.**

- **Plan:** [Sprint 6 M4 Landing Page Plan v1.1](../../Sprint_6_M4_Landing_Page_Plan.md) và [plan cha §6 M4](../../Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#m4--landing-page).
- **Baseline workspace / SHA bằng chứng S6.4.0:** `dev@25f0523136a032a2b60939f0f6afbc76d310bc07` (`13` commit sau mốc `83d0f70`, `12` commit sau `d317024` đóng M3).
- **Môi trường:** Windows (`Node v22.18.0`, `npm 10.9.3`, `tailwindcss@4.3.5`, Playwright `1.66.1`, Chromium `161.0.8219.4`); CI GitHub Actions (`Node v22.23.5`, `npm 10.9.9`).
- **Trạng thái `EC-S6-09`:** **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** _(chỉ mới hoàn tất tiền đề S6.4.0; S6.4.1–S6.4.6 chưa triển khai)_.

---

## 1. Baseline và CI

Mốc tham chiếu M3 kế thừa (trước Tailwind 4, SHA `36c24a1` / mã `6430704`): Frontend CI `#556` (`183/183` file, `1578/1578` test; E2E Default `79 passed / 1 skipped`; E2E Preview `1 passed`) và Backend CI `#583` (`114/114` file, `809/809` test). Dưới đây là kết quả CI thực chạy trên đúng baseline M4 **`25f0523`**:

| Nguồn                                                                                                                    | Kiểm tra                                                                                                    | Kết quả thực tế tại `25f0523`                                                                                                                                                                                                                        | Trích log lưu trữ                                        |
| ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [Frontend CI #576, `25f0523`](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51247215456/job/158297619430) | Format, Lint, Typecheck, `test:coverage`, Build/Prerender                                                   | **Thành công (`success`)** — **`183/183` Test Files, `1578/1578` Tests PASS**; `npm run build` đạt **`PRERENDER OK`**, `KB-P01..KB-P11 PASS` (`17` file KB, `16` URL sitemap, `0 og:image`). CI hiện **không** chạy `verify:hydration` (`KG-F6-21`). | [ci-576.txt](evidence/sprint6_m4_before/logs/ci-576.txt) |
| Cùng Frontend CI #576                                                                                                    | E2E Default Contract (`npm run test:e2e`, backend thật, cờ preview tắt)                                     | **Thành công (`success`)** — **`79 passed, 1 skipped, 0 failed`** (`2.2m`; khớp kiểm kê `80 tests in 13 files` và baseline M3 `#556`).                                                                                                               | [ci-576.txt](evidence/sprint6_m4_before/logs/ci-576.txt) |
| Cùng Frontend CI #576                                                                                                    | E2E Registration Consent Preview (`npx playwright test e2e/registration-consent.spec.ts`, bật 2 cờ preview) | **Thành công (`success`)** — **`1 passed`** (`5.3s`; chỉ kiểm chứng **preview**, không thay thế `EC-S6-05` production).                                                                                                                              | [ci-576.txt](evidence/sprint6_m4_before/logs/ci-576.txt) |
| [Backend CI #598, `25f0523`](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51247215408/job/158297619233)  | Job Backend `build-and-test (22.x)` (Lint & Format, OpenAPI, Typecheck, Tests + Coverage, Build)            | **Thành công (`success`)** — **`114/114` Test Files, `809/809` Tests PASS** (khớp baseline M3 `#583`). Cảnh báo non-blocking: `npm audit --omit=dev` báo `5 vulnerabilities (1 moderate, 4 high)` (`KG-S6-20`).                                      | [ci-598.txt](evidence/sprint6_m4_before/logs/ci-598.txt) |

Trích dòng tổng kết từ [ci-576.txt](evidence/sprint6_m4_before/logs/ci-576.txt) và [ci-598.txt](evidence/sprint6_m4_before/logs/ci-598.txt) tại `25f0523`:

```text
# Frontend CI #576 (Node v22.23.5, npm 10.9.9)
 Test Files  183 passed (183)
      Tests  1578 passed (1578)
PRERENDER OK
  1 skipped
  79 passed (2.2m)
  1 passed (5.3s)

# Backend CI #598 (Node v22.23.5, npm 10.9.9)
 Test Files  114 passed (114)
      Tests  809 passed (809)
```

---

## 2. Lệnh thực chạy và trích log

### 2.1 Lượt chạy cục bộ S6.4.0 trên Windows (`dev@25f0523`)

| Nguồn / Thời điểm                                                                                                       | Thư mục     | Lệnh thực chạy                                                                                        | Exit    | Kết quả thực tế                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [local.txt](evidence/sprint6_m4_before/logs/local.txt) (2026-12-24 17:04–17:22, bản sao `git archive`, Node `v22.18.0`) | `frontend/` | `npm ci --prefer-offline`                                                                             | `0`     | `added 667 packages` (cảnh báo `EBADENGINE`: `jsdom@31.3.0` và `w3c-xmlserializer@6.0.0` yêu cầu `Node ^22.22.2`, `undici@8.14.1` yêu cầu `>=22.19.0`; `1 moderate severity vulnerability` dev-only).                                                                                                                                         |
| Cùng lượt `local.txt`                                                                                                   | `backend/`  | `npm ci --prefer-offline`, `prisma:generate`, `prisma:deploy`, `prisma:seed:content`, `npm run build` | `0`     | Toàn bộ đạt (`Coverage: 252/252`, `Seed successful`, `tsc` TypeScript 7 đạt).                                                                                                                                                                                                                                                                 |
| Cùng lượt `local.txt`                                                                                                   | `frontend/` | `npm run format:check`, `npm run lint`, `npm run typecheck`                                           | `0`     | Toàn bộ đạt (0 errors, 0 warnings).                                                                                                                                                                                                                                                                                                           |
| Cùng lượt `local.txt` (17:08–17:22, **chạy song song với E2E và Playwright capture**)                                   | `frontend/` | `npm test` (`vitest run --passWithNoTests`)                                                           | **`1`** | **Lỗi cục bộ:** `Test Files 2 failed \| 181 passed (183)`, `Tests 5 failed \| 1573 passed (1578)` (`840.14s`) — thất bại timeout tìm element trên `src/app/router.test.tsx` (3 ca: `R1`, `KB-U-route-1`, `KB-U-route-4`) và `src/app/chart-flow.integration.test.tsx` (2 ca: `I1`, `I2`). Trên CI `#576` cùng SHA đạt `183/183`, `1578/1578`. |
| Cùng lượt `local.txt` (17:07–17:20, **chạy song song với Vitest và capture**)                                           | `frontend/` | `npm run test:e2e` (Default Contract, Postgres 16 cục bộ)                                             | **`1`** | **Lỗi cục bộ:** `1 failed` (`e2e/knowledge-base.spec.ts:604` timeout `30000ms` qua cả 2 retry), `1 flaky` (`e2e/account-delete.spec.ts:5` timeout chờ `/login`), `1 skipped`, `77 passed` (`12.5m`). Trên CI `#576` cùng SHA đạt `79 passed / 1 skipped`.                                                                                     |
| Cùng lượt `local.txt` (17:13–17:18)                                                                                     | `frontend/` | Playwright capture + PNG comparison (`Chromium 161.0.8219.4`)                                         | `0`     | Thu đủ **48 ảnh** + `audit.json` (chi tiết §6, §8).                                                                                                                                                                                                                                                                                           |
| Cùng lượt `local.txt` (17:20–17:21)                                                                                     | `frontend/` | `npx playwright test e2e/registration-consent.spec.ts` (Preview)                                      | `0`     | `1 passed (50.5s)`.                                                                                                                                                                                                                                                                                                                           |
| [build.json](evidence/sprint6_m4_before/build.json) (Node `v22.18.0`)                                                   | `frontend/` | `npm run build` (`VITE_SITE_URL=http://localhost:5173`, `PRERENDER_STRICT=false`)                     | `0`     | `18` HTML (`index.html` + `17` KB), `16` `<loc>` sitemap, `landingExists: false` (chi tiết §14).                                                                                                                                                                                                                                              |
| **Xác minh bổ sung trên workspace chính** (2026-12-24 19:54–19:56, Node `v22.18.0`, `dev@25f0523`)                      | `frontend/` | `npm ci --prefer-offline` → `npm run format:check` → `npm run lint` → `npm run typecheck`             | `0`     | Đồng bộ `frontend/node_modules/tailwindcss` từ `3.4.19` lên **`4.3.5`**; `format:check` đạt **0 cảnh báo Tailwind** (`All matched files use Prettier code style!`); `eslint .` 0 lỗi/cảnh báo; `typecheck` exit 0.                                                                                                                            |
| Lượt chạy lại cục bộ (`test-repeat`, `e2e-repeat`) và `npm run verify:hydration`                                        | `frontend/` | `npm run verify:hydration` / chạy lại tuần tự trên Node `22.23.5`                                     | —       | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** _(ghi chú: dòng đầu [local.txt](evidence/sprint6_m4_before/logs/local.txt) có nhắc `test-repeat, e2e-repeat and hydration: Node 22.23.5` nhưng tệp log chỉ lưu đến bước `e2e-preview` lúc 17:21; không tự điền số liệu chưa có trong log)_.                                                  |

---

## 3. Bằng chứng từng task (S6.4.0–S6.4.6)

| Task       | Tiêu chí chính                                                                                                                                                   | Bằng chứng hiện có                                                                                                                                                                                                                                                                                                                                                                      | Trạng thái                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **S6.4.0** | Re-baseline tại `25f0523` sau Tailwind 4 (số test FE/E2E/BE tách CI & local, 48 ảnh, phân tích sai khác + giới hạn nguyên nhân, dừng trình Owner theo `O-M4-15`) | §1, §2, §6, §8, §14, §17; [audit.json](evidence/sprint6_m4_before/audit.json), [build.json](evidence/sprint6_m4_before/build.json), [ci-576.txt](evidence/sprint6_m4_before/logs/ci-576.txt), [ci-598.txt](evidence/sprint6_m4_before/logs/ci-598.txt), [local.txt](evidence/sprint6_m4_before/logs/local.txt) và 48 PNG tại [evidence/sprint6_m4_before/](evidence/sprint6_m4_before/) | **Hoàn tất — Owner đã chấp thuận baseline S6.4.0 ngày 2026-12-24 (`O-M4-15 = RESOLVED`)** |
| **S6.4.1** | Copy draft (`4.1a`) + biên bản duyệt copy & wireframe G1 (`4.1b`)                                                                                                | [Landing_Content.md](../../../frontend/design/sprint6-m4/Landing_Content.md) (v1.2, §4, §5)                                                                                                                                                                                                                                                                                             | **Hoàn tất — Owner duyệt cổng G1 ngày 2026-12-25 (`O-M4-01 = RESOLVED`)**                 |
| **S6.4.2** | Token marketing (`4.2c`), Landing sections (`4.2a`), Session-aware CTA & nav (`4.2b`), Illustration (`4.2d`), cổng G2                                            | Chưa triển khai                                                                                                                                                                                                                                                                                                                                                                         | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`                                              |
| **S6.4.3** | SEO CSR (`4.3a`), `og:image` (`4.3b`), Prerender `landing.html` + sitemap + `LP-P*` + hydration (`4.3c`), handoff M5/M6 (`4.3d`)                                 | Chưa triển khai                                                                                                                                                                                                                                                                                                                                                                         | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`                                              |
| **S6.4.4** | Hiệu năng sơ bộ trước/sau (`PRELIMINARY`)                                                                                                                        | Mới có mốc **trước** tại §14 ([build.json](evidence/sprint6_m4_before/build.json))                                                                                                                                                                                                                                                                                                      | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`                                              |
| **S6.4.5** | Đồng bộ tài liệu as-built (`UI Spec §13`, `§11.1`, `DS §17.4`, `Registry`)                                                                                       | Chưa triển khai                                                                                                                                                                                                                                                                                                                                                                         | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`                                              |
| **S6.4.6** | Unit/component, build-output spec, E2E Default + Preview, hồi quy M1–M3                                                                                          | Chưa triển khai                                                                                                                                                                                                                                                                                                                                                                         | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`                                              |

---

## 4. Owner Copy Approval (`S6.4.1b` / `O-M4-01`)

- **Trạng thái:** **`APPROVED` (2026-12-25)** — Owner đã duyệt toàn bộ các khối `K-01..K-08` trong [Landing_Content.md](../../../frontend/design/sprint6-m4/Landing_Content.md) v1.2 (§2 & §6):
  - Quy ước thuật ngữ: `<h1>` và metadata dùng `"bản đồ sao"`, subheadline nêu 1 lần `"(lá số natal)"`, các bước và nút dùng `"lá số"`; giữ cố định eyebrow `"Chiêm tinh học phương Tây"`.
  - Hero giữ đúng 2 nút (`Tạo tài khoản để bắt đầu` / `Vào ứng dụng` + nút phụ `Đọc kiến thức chiêm tinh`, bỏ link Đăng nhập khỏi Hero) kèm dòng ngắn disclaimer dưới CTA.
  - Khối Xem trước (`K-02`) dùng 2 ảnh mẫu tĩnh Light & Dark xuất từ app bằng Playwright trên dữ liệu sinh hư cấu (`Ví dụ minh hoạ`, `loading="lazy"`, không import `ChartWheel`).
  - Khối Kiến thức (`K-04`) đặt trước 4 bước, dùng đúng 5 nhãn `/knowledge` (`Khái niệm cơ bản`, `Hành tinh`, `Cung`, `Nhà`, `Góc chiếu`), kèm unit test khoá số `15` và 5 nhãn.
  - Khối 4 bước (`K-05`) gộp lý do cần tài khoản vào Bước 1 + dải tin cậy mỏng (ghi chú điều kiện go-live `KG-S6-11`).
  - Metadata SEO (`K-08`): title `57` ký tự, description `146` ký tự (bỏ `"Swiss Ephemeris"` khỏi meta, giữ ở thẻ giá trị `K-03.2`).

---

## 5. Owner Design Approval (`G1` / `G2`)

- **Cổng G1 (wireframe low-fi 6 khối & hướng "dụng cụ thiên văn", trước toàn bộ S6.4.2):** **`APPROVED` (2026-12-25)** — Owner duyệt `WF-G1` trong [Landing_Content.md](../../../frontend/design/sprint6-m4/Landing_Content.md) v1.2 §5 (`Hero → Xem trước Light/Dark tĩnh → 3 thẻ giá trị → Kiến thức → 4 bước + Dải tin cậy → CTA cuối + Disclaimer đầy đủ`).
- **Cổng G2 (duyệt ảnh bản dựng thực Light/Dark 1440/375/320 sau S6.4.2, trước S6.4.3c):** `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

---

## 6. Ảnh trước/sau & Đối chiếu Baseline S6.4.0 sau Tailwind 4

### 6.1 Đối chiếu 48 ảnh baseline `sprint6_m4_before/` (`25f0523`) với ảnh M3 (`6430704`)

Nguồn: [audit.json](evidence/sprint6_m4_before/audit.json) (`48/48` ảnh: 8 route × 3 viewport `1440/375/320` × 2 theme `light/dark`; `reducedMotion: "reduce"`, Chromium `161.0.8219.4`, so pixel vùng chồng lấp với ngưỡng lệch kênh RGB > 16; `top64` = 64 CSS px đầu trang; toàn bộ cặp có đối chứng đều `matchesAuditHash: true` với bộ ảnh M3).

| Nhóm route                                 | Số ảnh (`25f0523`) | Cặp đối chiếu M3                  | `deltaHeight` (px)                                                 | `overlapChangedPct`   | `top64ChangedPct` | Quan sát trực tiếp                                                                                                                                                                                   |
| ------------------------------------------ | ------------------ | --------------------------------- | ------------------------------------------------------------------ | --------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/login` (`login`)                         | 6                  | 6/6                               | `0`                                                                | `0,496% – 1,776%`     | `1,365% – 4,233%` | Bố cục, chiều cao (`1000` / `884px`) và vùng chạm `44px` giữ nguyên; sai khác pixel nhỏ tập trung ở anti-aliasing/font hinting, nền sao và chỉ số Julian Date desktop đổi theo ngày.                 |
| `/register` (`register`)                   | 6                  | 6/6                               | `0`                                                                | `0,768% – 3,156%`     | `1,365% – 4,214%` | Bố cục, chiều cao (`1000` / `884` / `914px`) và vùng chạm `44px` giữ nguyên; không vỡ thẻ hay nút.                                                                                                   |
| `/app` (`dashboard`, header đã đăng nhập)  | 6                  | 6/6                               | `0`                                                                | `0,013% – 0,028%`     | `0,020% – 0,381%` | Gần như trùng khớp tuyệt đối; header cố định `64px`, mọi nút giữ nguyên `44×44px` / `76×44px` / `98,7×44px`.                                                                                         |
| `/` (`home`, stub)                         | 6                  | 4/6 _(320px không có cặp M3)_     | `0`                                                                | `0% – 0,001%`         | `0% – 0,016%`     | Khớp gần như tuyệt đối; vẫn là stub `<h1>Trang chủ</h1>`.                                                                                                                                            |
| `/knowledge` (`knowledge`)                 | 6                  | 4/6 _(320px không có cặp M3)_     | `0`                                                                | `0,001% – 0,021%`     | `0% – 0,016%`     | Khớp gần như tuyệt đối.                                                                                                                                                                              |
| `/knowledge/what-is-astrology` (`article`) | 6                  | 4/6 _(320px không có cặp M3)_     | `0`                                                                | `0,001%`              | `0% – 0,016%`     | Khớp gần như tuyệt đối.                                                                                                                                                                              |
| **`/privacy` (`privacy`)**                 | **6**              | **4/6** _(320px không có cặp M3)_ | **`+24`** (`1185→1209` ở 1440; `1640→1664` ở 375; cả Light & Dark) | **`0,684% – 1,625%`** | `0% – 0,016%`     | **Độ lệch chiều cao `+24px` rõ rệt ở cuối trang:** liên kết `"Điều khoản sử dụng"` dịch xuống dưới thêm `24px` so với đoạn cuối của `<section>` cuối cùng (không vỡ bố cục, tạo khoảng thở tốt hơn). |
| `/terms` (`terms`)                         | 6                  | 4/6 _(320px không có cặp M3)_     | `0`                                                                | `0% – 0,001%`         | `0% – 0,016%`     | Khớp gần như tuyệt đối (`<Link>` nằm trong `<p>` nên không chịu tác động `space-y-6` như `/privacy`).                                                                                                |

**Giải thích cơ chế kỹ thuật cho độ lệch `/privacy` (`+24px`) và giới hạn suy luận nguyên nhân:**

- **Cơ chế đã xác minh bằng mã nguồn cho `/privacy` (`+24px`):** `LegalDraft.tsx:15` đặt `space-y-6` (`24px`) trên `<article>`, còn `PrivacyPage.tsx:85` đặt `<Link to={TERMS_PATH}>Điều khoản sử dụng</Link>` (thẻ `<a>` dạng `display: inline`) làm con trực tiếp của `<article>` ngay sau `<section>`. Ở Tailwind CSS v3, `space-y-6` áp `margin-top: 1.5rem` lên phần tử con phía sau (bị bỏ qua trên phần tử `inline` `<a>`); khi nâng lên **Tailwind CSS v4** (`6a6c1ad`), `space-y-6` áp `margin-block-end: 1.5rem` lên các phần tử con phía trước (`<section>` là phần tử block), nên phát sinh khoảng cách dọc **`+24px`** phía trên liên kết. Không sửa mã ở S6.4.0 theo ràng buộc task.
- **Giới hạn suy luận nguyên nhân cho toàn bộ sai khác pixel nhỏ (`0,001% – 4,233%`):** giữa lượt chụp M3 (`6430704`, 2026-12-22) và lượt chụp S6.4.0 (`25f0523`, 2026-12-24) có đồng thời **3 biến thay đổi**: (1) nâng Tailwind CSS `3.4.19 → 4.3.5` và sắp xếp lại class ở 48 file (`6a6c1ad`), (2) phiên bản trình duyệt Chromium khác (`1255` ở M3 vs `161.0.8219.4` ở M4, làm khác nhẹ font hinting/subpixel), và (3) ngày dương lịch đổi `2026-12-22 → 2026-12-24` (làm đổi chuỗi Julian Date trên `AuthLayout` desktop). Do đó, ngoại trừ cơ chế `space-y-6` đã kiểm chứng rõ cho `/privacy`, **không** quy kết toàn bộ sai khác pixel nhỏ chỉ cho riêng Tailwind 4.

### 6.2 Đối chiếu ảnh sau triển khai Landing (`sprint6_m4_after/`)

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` _(chờ S6.4.2 / G2)_.

---

## 7. Contrast

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` _(sẽ đo và ghi số cụ thể cho cả Light & Dark sau S6.4.2c và S6.4.2a)_.

---

## 8. Responsive & Kích thước Vùng chạm

### 8.1 Baseline S6.4.0 trước thay đổi (`25f0523`, nguồn [audit.json](evidence/sprint6_m4_before/audit.json))

- **Tràn ngang & Landmark:** **`48/48` lượt chụp** (8 route × `1440/375/320px` × Light/Dark) đạt `overflow: false` (`scrollWidth === innerWidth`), đúng `1 <main>` và đúng `1 <h1>`.
- **Kích thước vùng chạm hiện hữu (trước S6.4.2c / `O-M4-05`):**

| Layout / Route                                                                              | Viewport             | `headerHeight`              | Thành phần đo                                    | Kích thước `w × h` (px)                             | So với chuẩn `≥ 44×44 px`           |
| ------------------------------------------------------------------------------------------- | -------------------- | --------------------------- | ------------------------------------------------ | --------------------------------------------------- | ----------------------------------- |
| `MarketingLayout` (`/`, `/knowledge`, `/knowledge/what-is-astrology`, `/privacy`, `/terms`) | `1440px`             | `64px`                      | Logo `AstroViet`                                 | `94,9 × 28,6`                                       | **Dưới 44px** _(sửa tại S6.4.2c)_   |
| Cùng `MarketingLayout`                                                                      | `1440px`             | `64px`                      | Nav `Trang chủ` / `Giới thiệu` / `Kiến thức`     | `69,1 × 24` / `68,4 × 24` / `66,2–68,8 × 24`        | **Dưới 44px** _(sửa tại S6.4.2b/c)_ |
| Cùng `MarketingLayout`                                                                      | `1440px`             | `64px`                      | CTA `Đăng nhập` / `Đăng ký` (`Button size="sm"`) | `88,9 × 35,5` / `72,5 × 35,5`                       | **Dưới 44px** _(sửa tại S6.4.2c)_   |
| Cùng `MarketingLayout`                                                                      | `375px` & `320px`    | `64px`                      | Logo `AstroViet` / `Đăng nhập` / nút `Menu`      | `94,9 × 28,6` / `88,9 × 35,5` / `40 × 40`           | **Dưới 44px** _(sửa tại S6.4.2c)_   |
| `AuthLayout` (`/login`, `/register`)                                                        | `1440 / 375 / 320px` | `92` / `87,19` / `105,38px` | `AstroViet`, `Giao diện tối`, CTA submit         | Chiều cao toàn bộ **`44px`** (`44×44` cho nút icon) | **Đạt** (giữ nguyên)                |
| `AppLayout` (`/app`)                                                                        | `1440 / 375 / 320px` | `64px`                      | `Menu`, `Giao diện tối`, `Cài đặt`, `Đăng xuất`  | Desktop `76×44`, `98,7×44`; Mobile **`44×44`**      | **Đạt** (giữ nguyên)                |

### 8.2 Sau triển khai Landing & Marketing Layout (`S6.4.2`)

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

---

## 9. Keyboard & Accessibility

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` _(sẽ kiểm chứng sau S6.4.2 và ghi biên bản thủ công của Owner)_.

---

## 10. Raw HTML Metadata (`dist/landing.html` vs `dist/index.html`)

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` _(chờ S6.4.3a/c)_.

---

## 11. Open Graph Image (`og:image`)

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` _(chờ S6.4.3b/c)_.

---

## 12. Sitemap và Robots

- **Baseline S6.4.0 (`25f0523`, [build.json](evidence/sprint6_m4_before/build.json)):** `sitemap.xml` có **`16` `<loc>`** (`/knowledge` + `15` bài viết, chưa có `/`); `robots.txt` chứa `User-agent: *`, `Disallow: /app/`, `Sitemap: http://localhost:5173/sitemap.xml`.
- **Sau S6.4.3c (mục tiêu 17 `<loc>`, có `/` đúng 1 lần):** `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

---

## 13. Prerender và Hydration

- **Baseline S6.4.0 (`25f0523`):** `npm run build` đạt **`PRERENDER OK`**, `KB-P01..KB-P11 PASS` (`18` file HTML = `index.html` + `17` file KB; `landingExists: false`). `npm run verify:hydration` cục bộ: **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** _(chưa có output lưu trong `local.txt`; Frontend CI không chạy bước này theo `KG-F6-21`)_.
- **Sau S6.4.3c (`LP-P01..LP-P06`, `KB-P01..KB-P11`, `verify:hydration` cho `/`):** `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

---

## 14. Hiệu năng sơ bộ (`PRELIMINARY`)

### 14.1 Mốc Windows tại S6.4.0 (`dev@25f0523`, nguồn [build.json](evidence/sprint6_m4_before/build.json))

Môi trường đo: Windows, `Node v22.18.0`, `npm run build`, `VITE_SITE_URL=http://localhost:5173`, `PRERENDER_STRICT=false`, kích thước tính bằng bytes và `Node zlib.gzipSync` mặc định (dùng làm mốc so sánh cùng môi trường cho S6.4.4).

| Hạng mục                | Số lượng / Tên file                   | Raw (bytes) | Gzip (bytes) | Ghi chú                                                                                 |
| ----------------------- | ------------------------------------- | ----------- | ------------ | --------------------------------------------------------------------------------------- |
| Shell `dist/index.html` | `1` file (`<title>AstroViet</title>`) | `2,770`     | —            | `landingExists: false`; preload `1` font (`inter-regular.woff2`) + `12` `modulepreload` |
| Tổng HTML trong `dist/` | `18` file (`index.html` + `17` KB)    | —           | —            | Mốc trước khi thêm `landing.html`                                                       |
| JS entry                | `assets/index-54ek9nmV.js`            | `263,736`   | `80,245`     | Ngân sách M4 (`O-M4-10`): tăng ≤ `2 KB` gzip                                            |
| CSS chính               | `assets/index-C-RbOomu.css`           | `72,886`    | `12,667`     | Ngân sách M4 (`O-M4-10`): tăng ≤ `3 KB` gzip                                            |
| Shared chunk `schemas`  | `assets/schemas-DdppeUnA.js`          | `185,178`   | `55,983`     | Đang `modulepreload` ở mọi route (ngoài phạm vi M4, ghi nhận cho M7)                    |
| Tổng `dist/assets/`     | `65` file                             | `1,183,079` | `375,451`    | Tổng cộng từng file                                                                     |
| Font tự host (`woff2`)  | `7` file                              | `176,684`   | `175,806`    | `font-display: swap`                                                                    |

### 14.2 So sánh sau Landing & Đo thủ công DevTools/Lighthouse (`S6.4.4`)

`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` _(không ghi số liệu Lighthouse/LCP/CLS khi chưa đo)_.

---

## 15. Hồi quy M1 / M2 / M3

- **Tại mốc S6.4.0 (`25f0523`):** Frontend CI `#576` (gồm E2E Default `79 passed / 1 skipped`, E2E Consent Preview `1 passed`, `KB-P01..P11 PASS`) và Backend CI `#598` (`114/114`, `809/809`) đều xanh; 48 ảnh so sánh với M3 đã lưu tại §6 (0 tràn ngang, header `/app` và Auth bảo toàn bố cục/vùng chạm `44px`; `/privacy` tăng `+24px` chiều cao do `space-y-6` của Tailwind 4).
- **Hồi quy sau triển khai M4 (`S6.4.6`):** `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

---

## 16. Known Gaps liên quan & Quan sát S6.4.0

- **Kế thừa liên quan M4** (xem chi tiết tại [Sprint_6_Known_Gaps_Registry.md](Sprint_6_Known_Gaps_Registry.md)):
  - `KG-F6-07` (`og:image`): hiện `ACCEPTED` (0 `og:image`); M4 sẽ chuyển sang `PARTIALLY RESOLVED` (chỉ Landing theo `O-M4-07` P1) **chỉ sau khi S6.4.3b/c hoàn tất và Owner duyệt**.
  - `KG-F6-19` (`VITE_SITE_URL` / `PRERENDER_STRICT` ở tầng deploy), `KG-F6-20` (Nginx phục vụ file prerender phẳng — M4 bổ sung handoff `location = / → landing.html` cho M6), `KG-F6-21` (`verify:hydration` chưa chạy trong CI), `KG-F6-22` (`robots.txt` `Disallow: /app/`).
  - `KG-S6-11` (`OPEN — GO-LIVE BLOCKER`, M2 consent/legal), `KG-S6-12/13` (drawer mobile), `KG-S6-14/15` (UI-04/05/06 `DEFERRED`), `KG-S6-18` (`ACCEPTED GAP`, `tokens.css` là nguồn chuẩn), `KG-S6-20` (Backend `npm audit --omit=dev` 5 lỗ hổng), `KG-S6-21` (animation Auth vô hạn), `KG-S6-22` (Dependabot `open-pull-requests-limit: 0`) — **không xử lý ngoài phạm vi M4**.
- **Quan sát phát sinh ở S6.4.0 (không sửa mã tại S6.4.0):**
  1. `/privacy` tăng `+24px` chiều cao sau nâng Tailwind 4 (`space-y-6` tác động lên `<section>` trước `<Link>` inline) — ghi nhận ở §6.1, không lỗi bố cục.
  2. Máy Windows cục bộ đang dùng `Node v22.18.0`, phát cảnh báo `EBADENGINE` với `jsdom@31.3.0` (`^22.22.2`) và `undici@8.14.1` (`>=22.19.0`); chạy Vitest + E2E + capture song song ở lượt 17:07–17:22 gây timeout cục bộ (§2.1), trong khi CI (`Node v22.23.5`) xanh 100%.

---

## 17. Ánh xạ CI URL ↔ SHA

| Vai trò SHA                 | Commit SHA                                   | Frontend CI                                                                                                                                                             | Backend CI                                                                                                                           | Ghi chú đối chiếu                                                                                                                                                            |
| --------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Baseline M4 (S6.4.0)**    | `25f0523136a032a2b60939f0f6afbc76d310bc07`   | [Frontend CI #576](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51247215456/job/158297619430) — `success` (`183/1578`, E2E `79+1 skipped`, Preview `1`) | [Backend CI #598](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51247215408/job/158297619233) — `success` (`114/809`) | Log lưu tại [ci-576.txt](evidence/sprint6_m4_before/logs/ci-576.txt) và [ci-598.txt](evidence/sprint6_m4_before/logs/ci-598.txt); cùng SHA với `audit.json` và `build.json`. |
| Commit baseline docs S6.4.0 | _Chờ tạo sau Owner review_                   | —                                                                                                                                                                       | —                                                                                                                                    | Chỉ thêm docs/ảnh; không đổi `frontend/`, `backend/`, `.github/`.                                                                                                            |
| SHA mã nguồn cuối M4        | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | `NOT VERIFIED`                                                                                                                                                          | `NOT VERIFIED`                                                                                                                       | Cập nhật khi đóng M4.                                                                                                                                                        |

---

## 18. Trạng thái Exit Criterion `EC-S6-09`

- **`EC-S6-09` ("Landing thật; `og:image`; UI Spec §13 đúng sự thật"):** **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`**.
- Tiến độ hiện tại: hoàn tất và đã duyệt tiền đề **S6.4.0** (`O-M4-15 = RESOLVED` ngày 2026-12-24), chuyển sang **S6.4.1a**.

---

## 19. Sign-off

- [x] **S6.4.0 / `O-M4-15`:** Owner chấp thuận baseline tại `25f0523` ngày 2026-12-24 (CI `#576`/`#598`, lỗi cục bộ §2.1, 48 ảnh & độ lệch `/privacy` `+24px` tại §6, vùng chạm marketing < 44px tại §8, mốc build Windows tại §14) và cho phép chuyển sang **S6.4.1a**.
- [x] **S6.4.1b / G1 (`O-M4-01`):** Owner duyệt toàn bộ copy (`K-01..K-08`) và wireframe low-fi 6 khối (`WF-G1`, gồm khối Xem trước Light/Dark tĩnh và đưa Kiến thức lên trước 4 bước) ngày 2026-12-25 tại [Landing_Content.md](../../../frontend/design/sprint6-m4/Landing_Content.md), mở cổng sang toàn bộ **S6.4.2**.
- [ ] **G2:** Owner duyệt ảnh bản dựng thực Landing (Light/Dark, `1440/375/320`) sau S6.4.2, trước khi làm prerender S6.4.3c.
- [ ] **S6.4.3c:** Owner review diff validator (`LP-P01..06`, `KB-P05`) và chạy `npm run verify:hydration`.
- [ ] **S6.4.4:** Owner xác nhận đo hiệu năng sơ bộ (`PRELIMINARY`) trên DevTools/Lighthouse.
- [ ] **Đóng M4 (`EC-S6-09`):** Owner hoàn tất kiểm tra thủ công (bàn phím/focus ring, zoom 200%, reduced motion), duyệt thị giác `evidence/sprint6_m4_after/`, xác nhận CI xanh theo §17 và ký nghiệm thu đóng M4 _(chỉ xoá plan tạm `Sprint_6_M4_Landing_Page_Plan.md` bằng commit riêng sau khi tick mục này)_.
