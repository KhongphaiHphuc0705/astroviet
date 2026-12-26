# Sprint 6 · M4 — S6.4.4 Preliminary Performance Findings (`PRELIMINARY`)

- **Trạng thái:** `PRELIMINARY` _(đo tự động cục bộ bằng Node + Playwright Chromium; số liệu DevTools/Lighthouse 4G thủ công của Owner hiện là `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`)_
- **Baseline SHA (S6.4.0):** `25f0523136a032a2b60939f0f6afbc76d310bc07` ([build.json](../sprint6_m4_before/build.json))
- **Codebase đo hiện tại:** `a12eff2` + chỉnh sửa `S6.4.4` (`hydrate.ts` giữ nguyên chunk splitting + preload `newsreader-semibold.woff2` riêng cho `dist/landing.html`)
- **Môi trường đo:** Windows 11, `Node v22.18.0`, `npm run build`, `VITE_SITE_URL=http://localhost:5173`, `PRERENDER_STRICT=false`; kích thước tính bằng bytes và `Node zlib.gzipSync` mặc định (cùng phương pháp với `build.json` tại `25f0523`).
- **Dữ liệu thô đi kèm:**
  - [perf-metrics.json](perf-metrics.json) — số liệu build, chunk isolation, LCP, CLS, render-blocking, font timing, kích thước ảnh/SVG, reduced motion.
  - [hydration-report.json](hydration-report.json) — kết quả `npm run verify:hydration` (`HYDRATION GATE PASS`, `KB_H01..KB_H05`).
- **Quyết định & Known Gaps tham chiếu:** `O-M4-10` (ngân sách sơ bộ M4), `O-M4-12` (motion `≤ 600ms`, `0` infinite), `KG-S6-21` (chỉ áp dụng cho animation vô hạn của Auth M3; Landing có `0` animation vô hạn).

---

## 1. So sánh Build Trước / Sau (`25f0523` vs `S6.4.4`) & Ngân sách `O-M4-10`

| Hạng mục                                              | Mốc S6.4.0 (`25f0523`)                           | Hiện tại (`S6.4.4`, `a12eff2` + preload)         | Chênh lệch                  | Ngân sách `O-M4-10`           | Trạng thái                  |
| ----------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------ | --------------------------- | ----------------------------- | --------------------------- |
| Shell `dist/index.html`                               | `2.770 B` raw (`1` file)                         | `2.815 B` raw (`1.050 B` gzip)                   | `+45 B` raw                 | Không ghi đè; giữ trung tính  | **Đạt** (`LP-P06 PASS`)     |
| `dist/landing.html`                                   | _(chưa có)_                                      | `41.308 B` raw (`7.434 B` gzip)                  | Mới                         | Prerender tĩnh tách file      | **Đạt** (`LP-P01..06 PASS`) |
| Tổng file `.html` trong `dist/`                       | `18` (`index` + `17` KB)                         | `19` (`index` + `landing` + `17` KB)             | `+1`                        | `19` file                     | **Đạt**                     |
| **JS entry** (`assets/index-*.js`)                    | `263.736 B` raw / **`80.245 B` gzip**            | `266.280 B` raw / **`80.790 B` gzip**            | **`+545 B` gzip**           | `≤ +2.048 B` (`+2 KB` gzip)   | **Đạt**                     |
| **CSS chính** (`assets/index-*.css`)                  | `72.886 B` raw / **`12.667 B` gzip**             | `87.765 B` raw / **`14.552 B` gzip**             | **`+1.885 B` gzip**         | `≤ +3.072 B` (`+3 KB` gzip)   | **Đạt**                     |
| **Chunk Landing** (`assets/page-Dssq_jKJ.js`)         | _(stub)_                                         | `23.519 B` raw / **`6.909 B` gzip**              | `6.909 B` gzip              | `≤ 15.360 B` (`15 KB` gzip)   | **Đạt**                     |
| Shared chunk `schemas` (`assets/schemas-DdppeUnA.js`) | `185.178 B` raw / `55.983 B` gzip                | `185.178 B` raw / `55.983 B` gzip                | `0 B`                       | Ngoài phạm vi M4 (ghi cho M7) | Không đổi                   |
| Tổng `dist/assets/`                                   | `65` file · `1.183.079 B` raw / `375.451 B` gzip | `66` file · `1.224.851 B` raw / `384.816 B` gzip | `+1` file · `+9.365 B` gzip | —                             | Đã ghi nhận                 |
| Font tự lưu trữ (`dist/fonts/`, `7` `.woff2`)         | `176.684 B` raw / `175.806 B` gzip               | `176.684 B` raw / `175.806 B` gzip               | `0 B`                       | `0` font mới                  | **Đạt**                     |
| Dependency mới (`package.json` / lockfile)            | —                                                | `0`                                              | `0`                         | `0` dependency mới            | **Đạt**                     |

### Phân tích tách chunk Landing (`assets/page-Dssq_jKJ.js`)

- `containsChartWheel`: **`false`** (không chứa `ChartWheel`, `drawZodiac`, `swisseph`).
- `containsKbContent`: **`false`** (không chứa `KNOWLEDGE_MANIFEST`, `react-markdown`, hay nội dung Markdown bài viết KB).
- Ghi nhận phát hiện tối ưu trong quá trình đo `S6.4.4`: loại bỏ dòng dynamic import phụ `import("@pages/knowledge/detail/page")` trong `hydrate.ts` (không cần thiết sau khi đã sửa race condition cache ở `features/auth/index.ts`), tránh việc Vite 8 / Rolldown gộp `schemas` và các chunk dùng chung vào `entryJs` (`178.954 B` → trở về `80.790 B` gzip, giữ `entryJs` ở mức `+545 B`).

---

## 2. Tài nguyên tĩnh mới của Landing (ngoài JS/CSS)

| File trong `dist/`                       | Raw (bytes)               | Vai trò & tải trang                                                                               |
| ---------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------- |
| `og/astroviet-landing-1200x630.png`      | `279.076 B` (`272,54 KB`) | Chỉ crawler/OG đọc (`≤ 300 KB`, không tải trên trình duyệt người dùng)                            |
| `images/landing-chart-preview-light.png` | `133.111 B` (`130,0 KB`)  | Ảnh tĩnh khối Xem trước Light (`loading="lazy"`, `decoding="async"`, `width="1144" height="848"`) |
| `images/landing-chart-preview-dark.png`  | `134.496 B` (`131,3 KB`)  | Ảnh tĩnh khối Xem trước Dark (`loading="lazy"`, `decoding="async"`, `width="1144" height="848"`)  |

---

## 3. LCP Candidate, CLS, Render-Blocking & Preload `newsreader-semibold`

Đo bằng Playwright Chromium trên bản build thật (`dist/landing.html` phục vụ tại `/` mô phỏng rule Nginx M6; `perf-metrics.json`):

| Kịch bản đo                                           | Boot mode | FCP (ms) | LCP candidate thực tế                     | LCP (ms) | CLS          | Render-blocking                  |
| ----------------------------------------------------- | --------- | -------- | ----------------------------------------- | -------- | ------------ | -------------------------------- |
| Desktop `1440×900` (local)                            | `hydrate` | `1032`   | `IMG` (`landing-chart-preview-light.png`) | `1040`   | **`0`**      | Chỉ `/assets/index-CMCQT3Gi.css` |
| Mobile `375×667` (local)                              | `hydrate` | `228`    | **`H1#landing-hero-heading`**             | `228`    | **`0`**      | Chỉ `/assets/index-CMCQT3Gi.css` |
| Desktop `1440×900` (CDP 4G `1,6 Mbps / 150ms`)        | `hydrate` | `2600`   | `IMG` (`landing-chart-preview-light.png`) | `4560`   | **`0,0002`** | Chỉ `/assets/index-CMCQT3Gi.css` |
| Mobile `375×667` (CDP 4G `1,6 Mbps / 150ms`)          | `hydrate` | `2560`   | **`H1#landing-hero-heading`**             | `2560`   | **`0`**      | Chỉ `/assets/index-CMCQT3Gi.css` |
| Desktop `1440×900` (`prefers-reduced-motion: reduce`) | `hydrate` | `140`    | `IMG` (`landing-chart-preview-light.png`) | `160`    | **`0,0002`** | Chỉ `/assets/index-CMCQT3Gi.css` |
| Mobile `375×667` (`prefers-reduced-motion: reduce`)   | `hydrate` | `148`    | `P` (hero subheadline)                    | `148`    | **`0`**      | Chỉ `/assets/index-CMCQT3Gi.css` |

### Nhận xét kỹ thuật quan trọng

1. **LCP candidate:**
   - Trên **Mobile (`375×667`)**: LCP là chữ hero (`H1#landing-hero-heading` ở chế độ thường, `P` mô tả hero ở reduced motion) — đúng như dự kiến của Plan §4.6.
   - Trên **Desktop (`1440×900`)**: do khoảng cách giữa Hero và khối Xem trước đã thu gọn ở G2, phần trên ảnh `ChartPreview` (`landing-chart-preview-light.png`, `207.831 px²`, `loading="lazy"`) lọt vào vùng hiển thị đầu `900px`, nên Chromium chọn ảnh này làm LCP candidate thay cho `<h1>`. Điểm cần theo dõi ở M7: nếu đo Lighthouse 4G Desktop thấy LCP ảnh bị trễ do `loading="lazy"` và kích thước `133 KB` PNG, có thể chuyển định dạng sang WebP/AVIF hoặc tinh chỉnh ưu tiên ảnh ở M7 (không thuộc phạm vi thay đổi tài sản ở M4).
2. **Preload `newsreader-semibold.woff2` chỉ cho `dist/landing.html` (Step 5):**
   - Trước khi preload, trên 4G `newsreader-semibold.woff2` (`28,7 KB`) chỉ bắt đầu tải sau khi CSS parse xong (`~1.332–1.358 ms`) và xong muộn hơn FCP/LCP (`~2.059–2.106 ms`), gây FOUT cho tiêu đề `<h1>`.
   - Sau khi tiêm `<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/newsreader/newsreader-semibold.woff2" />` **duy nhất vào `dist/landing.html`** (`entry-server.tsx` `LANDING_DISPLAY_FONT_PRELOAD`, không sửa `dist/index.html` và không tiêm vào 17 file KB), trình duyệt bắt đầu tải `newsreader-semibold.woff2` ngay ở `~186–188 ms` song song `inter-regular.woff2` và hoàn tất **trước FCP** (`2.487 ms < 2.560 ms` trên mobile 4G), đạt `CLS = 0` (mobile) và `0,0002` (desktop).
3. **Render-blocking & `schemas` modulepreload:**
   - Toàn bộ tài nguyên chặn render chỉ còn đúng **1 file CSS** (`/assets/index-CMCQT3Gi.css`, `14.552 B` gzip).
   - Toàn bộ `7/7` `@font-face` (`base.css`) đều dùng `font-display: swap`.
   - Shell kế thừa `12` `<link rel="modulepreload">` trong đó có `schemas-DdppeUnA.js` (`55.983 B` gzip) cạnh tranh băng thông trên 4G — giữ ngoài phạm vi M4, ghi nhận tiếp cho M7 (Plan §4.6).

---

## 4. Kiểm tra kích thước Ảnh/SVG, CLS Hydration & Reduced Motion

- **Kích thước ảnh & SVG (`perf-metrics.json`):**
  - `imgsMissingDimensions`: **`0`** (2/2 `<img>` trong `ChartPreview` đều có `width="1144" height="848"` tường minh).
  - `svgsMissingSizing`: **`0`** (toàn bộ `12/12` `<svg>` trên Landing đều có `viewBox` và kích thước/khung cố định; mọi SVG trang trí đều có `aria-hidden="true"`).
- **CLS trong `verify:hydration` ([hydration-report.json](hydration-report.json)):**
  - Tổng hợp: **`HYDRATION GATE PASS`** (`KB_H01..KB_H05` đều `true`).
  - Landing `/`: Desktop `1280×800` → **`CLS = 0,0003`** (`h1Removed: false`); Mobile `375×667` → **`CLS = 0`** (`h1Removed: false`).
  - `CLS` lớn nhất trên toàn bộ `34/34` lượt route hydrate (`17` route × `2` viewport): **`0,0003 < 0,1`**.
- **Reduced motion (`prefers-reduced-motion: reduce`, đối chiếu `KG-S6-21`):**
  - Desktop `1440×900` & Mobile `375×667`: `runningAnimations = 0`, `pendingReveals = 0`, `invisibleRevealItems = 0`.
  - `[data-landing-page]` có **`0` animation vô hạn** (đã khoá bằng `tokens.test.ts`); `KG-S6-21` chỉ liên quan animation vô hạn của Auth M3 và giữ nguyên trạng thái.

---

## 5. Đo thủ công DevTools / Lighthouse của Owner (4G Throttling)

> **Lưu ý tuân thủ Plan §5 `S6.4.4` AC:** Không ghi bất kỳ điểm số Lighthouse nào khi Owner chưa tự đo trực tiếp.

| Hạng mục đo thủ công (Chrome DevTools / Lighthouse, 4G throttling) | Trạng thái                                       | Ghi chú                                       |
| ------------------------------------------------------------------ | ------------------------------------------------ | --------------------------------------------- |
| Lighthouse Performance / LCP / CLS / TBT (Mobile & Desktop, 4G)    | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** | Chờ Owner chạy thủ công trên bản build cục bộ |
| Kiểm tra Network waterfall & FOUT trực quan trên 4G                | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** | Chờ Owner xác nhận                            |

### Hướng dẫn nhanh để Owner tự đo cục bộ (không cài thêm dependency)

1. Build bản mới nhất: `cd frontend && npm run build`.
2. Phục vụ `dist/landing.html` tại `/` (hoặc dùng `npm run preview` và mở `http://localhost:4173/landing.html` trong cửa sổ ẩn danh Chrome để tránh extension nhiễu).
3. Mở Chrome DevTools → tab **Lighthouse** → chọn **Performance** + **Navigation** + **Mobile** (sau đó lặp lại **Desktop**), chế độ throttling **Simulated 4G / Slow 4G** mặc định của Lighthouse → bấm **Analyze page load**.
4. Ghi lại điểm Performance, LCP (giây + phần tử), CLS, TBT và ghi nhãn **`PRELIMINARY`** vào Matrix §14 để đóng tick `S6.4.4` ở §19.
