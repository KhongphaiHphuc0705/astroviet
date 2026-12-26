# AstroViet — Landing Page SEO, Prerender & Deployment Handoff (M4 → M5/M6/M7)

- **Milestone nguồn:** Sprint 6 — M4 (`S6.4.3a`..`S6.4.3d`)
- **Trạng thái:** `APPROVED — READY FOR M5/M6 HANDOFF` (Owner duyệt ngày 2026-12-26; bàn giao sang M5/M6 triển khai hạ tầng & M7 xác minh live)
- **Quyết định liên quan:** `O-M4-06` (prerender `dist/landing.html`, giữ `dist/index.html` trung tính), `O-M4-07` (P1 `og:image` tĩnh `1200×630`), `O-M4-07b` (không sinh `twitter:*`), `O-M4-08` (canonical root `${siteUrl}/`), `O-M4-09` (chính sách `VITE_SITE_URL`)
- **Known Gaps liên quan:** `KG-F6-07` (OG image: hoàn thành P1 cho Landing; P2 cho KB ngoài phạm vi M4), `KG-F6-20` (cấu hình Nginx cần xác minh thực tế trên staging M6)

---

## 1. Tóm tắt đầu ra build (`frontend/dist/`)

Sau lệnh `npm run build` (`vite build && vite build --ssr ... && node scripts/prerender.mjs`), thư mục `frontend/dist/` chứa:

| Đường dẫn trong `dist/`                  | Vai trò                                                                              | Ghi chú quan trọng                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `index.html`                             | SPA shell trung tính (`<title>AstroViet</title>`, `0` canonical, `0` OG, `0` marker) | **Không bao giờ** bị ghi đè bởi prerender; dùng làm fallback cho `/login`, `/app/*`... |
| `landing.html`                           | Bản prerender tĩnh của `/` (`LandingPage`)                                           | Đủ `<h1>`, `<main id="main-content">`, canonical `${siteUrl}/`, `og:image*`, marker    |
| `knowledge.html`, `knowledge/index.html` | Bản prerender tĩnh của `/knowledge` (2 bản giống hệt nhau)                           | Giữ nguyên từ F6 (`0` thẻ `og:image`)                                                  |
| `knowledge/<slug>.html` (15 file)        | Bản prerender tĩnh của 15 bài Kiến thức                                              | Bố cục phẳng từ F6 (`0` thẻ `og:image`)                                                |
| `og/astroviet-landing-1200x630.png`      | Ảnh Open Graph tĩnh cho Landing (`1200×630`, PNG, ≤ 300 KB)                          | Tự lưu trữ trong `frontend/public/og/`, không phụ thuộc CDN ngoài                      |
| `sitemap.xml`                            | `17` URL: `${siteUrl}/` (đầu tiên) + `${siteUrl}/knowledge` + `15` bài viết          | `/` chỉ được phép có trong sitemap khi `landing.html` hợp lệ qua `LP-P01..LP-P06`      |
| `robots.txt`                             | `User-agent: *` / `Disallow: /app/` / `Sitemap: ${siteUrl}/sitemap.xml`              | Giữ nguyên quy tắc từ F6                                                               |

Tổng cộng: **19 file `.html`** (`index.html` + `landing.html` + `17` file KB). Mọi lần build đều chạy tự kiểm tra `KB-P01..KB-P11` và `LP-P01..LP-P06`.

---

## 2. Biến môi trường bắt buộc khi build Production / Staging (M5 / M6)

| Biến môi trường         | Giá trị yêu cầu khi deploy Staging / Production                    | Hành vi kiểm soát                                                                                                              |
| ----------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `VITE_SITE_URL`         | `https://<domain-thật>` (origin thuần, vd. `https://astroviet.vn`) | Dùng chung cho canonical, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`. Không chứa path/query/hash/user:pass.             |
| `PRERENDER_STRICT`      | `true`                                                             | **Bắt buộc ở deploy.** Fail build ngay nếu thiếu `VITE_SITE_URL`, dùng `http://`, localhost, domain RFC 2606/6761, hoặc 0 bài. |
| `VITE_ENABLE_HYDRATION` | Không đặt (mặc định bật `true`) hoặc `false`                       | Đặt `false` chỉ khi cần cầu dao hồi lui toàn bộ về CSR `createRoot` trong sự cố khẩn cấp.                                      |

> **Lưu ý:** Không hardcode tên miền trong mã nguồn hoặc cấu hình build tĩnh; mọi URL tuyệt đối đều phải sinh từ `VITE_SITE_URL` tại thời điểm build.

---

## 3. Yêu cầu định tuyến Nginx cho M6

> **Cảnh báo (nhất quán với `KG-F6-20`):** Đoạn cấu hình dưới đây là **mẫu yêu cầu triển khai cho M6**, **chưa được kiểm chứng trên môi trường Nginx thực tế**. M6 chịu trách nhiệm chạy thử và xác minh bằng `curl` trên staging trước khi đánh dấu hoàn tất.

### 3.1 Nguyên tắc bắt buộc

1. **Ánh xạ chính xác `location = /` → `landing.html` (nội bộ):**
   - HTTP status `200`, **không** redirect `301`/`302`, **không** để lộ `/landing.html` trên URL.
   - Không biến `landing.html` thành fallback chung cho các route khác.
2. **Bảo toàn định tuyến Knowledge Base & tài nguyên tĩnh:**
   - `/knowledge` và `/knowledge/` phục vụ `knowledge/index.html` (hoặc `knowledge.html`).
   - `/knowledge/<slug>` phục vụ `knowledge/<slug>.html` khi tồn tại.
   - Tài nguyên tĩnh (`/assets/*`, `/fonts/*`, `/images/*`, `/og/*`, `/sitemap.xml`, `/robots.txt`) phục vụ trực tiếp với đúng MIME type (`image/png` cho `/og/*.png`).
3. **Fallback SPA về `index.html` trung tính:**
   - Các route ứng dụng/auth/pháp lý (`/login`, `/register`, `/app`, `/app/*`, `/privacy`, `/terms`) luôn nhận `index.html` trung tính (không chứa thẻ SEO/OG của Landing).
   - Xử lý slug lạ dưới `/knowledge/<unknown>` (trả HTTP `404` thật so với soft-404 SPA) tiếp tục theo dõi và chốt ở `KG-F6-20` khi dựng staging M6.

### 3.2 Mẫu cấu hình tham khảo cho Nginx (chưa kiểm chứng staging)

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # 1. Trang chủ `/` phục vụ file prerender landing.html nội bộ (HTTP 200, không 301, không lộ .html)
    location = / {
        try_files /landing.html =404;
    }

    # 2. Chặn truy cập trực tiếp /landing.html nếu muốn tránh trùng URL (tuỳ chọn cho M6 chốt)
    # location = /landing.html {
    #     return 404;
    # }

    # 3. Trang danh sách Kiến thức (/knowledge và /knowledge/)
    location = /knowledge {
        try_files /knowledge.html /knowledge/index.html =404;
    }
    location = /knowledge/ {
        try_files /knowledge/index.html /knowledge.html =404;
    }

    # 4. Chi tiết bài Kiến thức (bố cục phẳng knowledge/<slug>.html)
    # Lưu ý KG-F6-20: kiểm chứng hành vi 404 thật vs SPA fallback cho slug lạ trên staging M6
    location ~ ^/knowledge/([a-z0-9-]+)$ {
        try_files /knowledge/$1.html /index.html;
    }

    # 5. Tài nguyên tĩnh (bao gồm /og/astroviet-landing-1200x630.png, /assets/*, /fonts/*, /images/*)
    location ~* ^/(assets|fonts|images|og)/ {
        try_files $uri =404;
    }

    # 6. Fallback SPA mặc định về index.html trung tính (/login, /register, /app/*, /privacy, /terms)
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 3.3 Rủi ro cấu hình sai

- Nếu cấu hình nhầm phục vụ `landing.html` cho `/login` hoặc `/app/*`: guard `shouldHydrate` (`frontend/src/app/hydrate.ts`) sẽ từ chối hydrate với lý do `not-knowledge-route` và chạy `createRoot` để render đúng route SPA, tuy nhiên người dùng có thể thoáng thấy nội dung Landing trước khi JS thực thi. Do đó bắt buộc dùng `location = /` (exact match).

---

## 4. Hành vi suy giảm an toàn khi thiếu rule `location = /`

Nếu môi trường deploy tạm thời chưa bật rule `location = /` (ví dụ `vite preview` mặc định hoặc cấu hình SPA chỉ có `try_files $uri /index.html`):

1. Yêu cầu `GET /` nhận `index.html` trung tính (không có `data-prerendered="1"`).
2. `shouldHydrate` trả `{ hydrate: false, reason: "no-marker" }`, `mountApp` chuyển sang `createRoot` (CSR) mà không báo lỗi hydration hay crash.
3. `HomePage` render bình thường và `usePageMeta` vẫn cập nhật `<title>`, canonical, `og:*` và `og:image` ở phía trình duyệt sau khi JS chạy.
4. **Hạn chế duy nhất:** Các crawler/bot chia sẻ mạng xã hội không chạy JS (Facebook, Zalo, Slack, Telegram, LinkedIn) sẽ không thấy thẻ OG và `<h1>` trong HTML thô cho tới khi rule `location = /` được bật.

Hành vi đối chứng này đã được tự động hoá trong `npm run verify:hydration` (`controlResults`).

---

## 5. Checklist xác minh trên Staging / Production (M6 & M7)

Thay `<DOMAIN>` bằng tên miền HTTPS thật đã dùng trong `VITE_SITE_URL`.

### 5.1 Kiểm tra HTML thô của Landing (`GET /`)

```bash
curl -sS -D - "https://<DOMAIN>/" -o /tmp/landing.html | head -n 20
```

Kỳ vọng:

- HTTP `200 OK` (không `301`/`302`, không header `Location` chứa `landing.html`).
- `Content-Type: text/html; charset=utf-8`.
- Trong `/tmp/landing.html` (chưa chạy JS):
  - Có đúng 1 `<title ...>AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh</title>`.
  - Có `<link rel="canonical" href="https://<DOMAIN>/" data-prerendered="1" />`.
  - Có đủ 8 thẻ OG (`og:type="website"`, `og:title`, `og:description`, `og:url="https://<DOMAIN>/"`, `og:image="https://<DOMAIN>/og/astroviet-landing-1200x630.png"`, `og:image:width="1200"`, `og:image:height="630"`, `og:image:alt`).
  - Có `0` thẻ `twitter:*`.
  - Có `<div id="root" data-prerendered="1" data-prerender-route="/" data-prerender-version="1">`, đúng 1 `<h1>`, `<main id="main-content">`, không có `"Coming soon"`.

### 5.2 Kiểm tra ảnh Open Graph (`HEAD /og/astroviet-landing-1200x630.png`)

```bash
curl -sI "https://<DOMAIN>/og/astroviet-landing-1200x630.png"
```

Kỳ vọng:

- HTTP `200 OK`.
- `Content-Type: image/png`.
- `Content-Length` khớp file build (`≤ 307200` bytes / `300 KB`).

### 5.3 Kiểm tra `sitemap.xml`, `robots.txt` và SPA shell trung tính

```bash
curl -sS "https://<DOMAIN>/sitemap.xml"
curl -sS "https://<DOMAIN>/robots.txt"
curl -sS "https://<DOMAIN>/login" | head -n 30
```

Kỳ vọng:

- `sitemap.xml`: HTTP `200`, đúng `17` thẻ `<loc>`, mục đầu tiên là `https://<DOMAIN>/`, không chứa `localhost` hay `http://`, không trùng lặp.
- `robots.txt`: HTTP `200`, có `Disallow: /app/` và `Sitemap: https://<DOMAIN>/sitemap.xml`.
- `/login`: HTTP `200`, trả `index.html` trung tính (`<title>AstroViet</title>`, `0` canonical, `0` `og:*`, `0` `data-prerendered`).

### 5.4 Kiểm tra bài Kiến thức không bị rò rỉ `og:image`

```bash
curl -sS "https://<DOMAIN>/knowledge" | grep -i "og:image" || echo "OK: 0 og:image"
curl -sS "https://<DOMAIN>/knowledge/what-is-astrology" | grep -i "og:image" || echo "OK: 0 og:image"
```

Kỳ vọng: cả hai lệnh đều trả `OK: 0 og:image`.

### 5.5 Kiểm tra Social Preview công khai (M7 / Go-Live)

Sau khi domain HTTPS công khai hoạt động:

- Kiểm tra thẻ chia sẻ bằng Facebook Sharing Debugger / OpenGraph / LinkedIn Post Inspector / chia sẻ thử trên Zalo & Slack.
- Xác nhận hiển thị đúng ảnh `1200×630` (Dark Celestial — Midnight & Brass), tiêu đề và mô tả tiếng Việt không lỗi dấu, không cắt chữ trong safe area `630×630`.

---

## 6. Trạng thái Known Gaps Registry

Theo `Sprint_6_M4_Landing_Page_Plan.md` §5 (`S6.4.3d`), sau khi Owner duyệt `S6.4.3c` và tài liệu này (2026-12-26):

- `docs/implementation/archive/sprint-6/Sprint_6_Known_Gaps_Registry.md`: đã cập nhật mục `KG-F6-07` sang **`PARTIALLY RESOLVED`** (đã hoàn thành P1: asset tĩnh `1200×630` + prerender OG cho Landing `/`; P2 cho 17 trang Knowledge Base giữ `DEFERRED` ngoài phạm vi M4; ghi nhận sửa có chủ đích `D-F6-S1` cho `sitemap.xml` 17 URL).
- `docs/implementation/archive/sprint-f6/Sprint_F6_Known_Gaps_Registry.md`: **chỉ đọc**, bảo toàn nguyên lịch sử F6, chỉ dẫn chiếu chéo từ Registry Sprint 6.
