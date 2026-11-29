# Sprint F6 — Known Gaps Registry

> **Sprint:** F6 — Knowledge Base (MVP, Frontend-only)  
> **Release Target:** `0.5.0` (Frontend, đồng bộ theo `D-F6.7-01`)  
> **Initial Creation:** 2026-11-20 (Milestone F6.2 Closure)  
> **Last Updated:** 2026-11-29 (Milestone F6.7 Closure — `T4.1`)  
> **Status:** **FINALIZED FOR SPRINT F6 CLOSURE (PENDING OWNER SIGN-OFF)**  
> **Rule:** Chỉ ghi nhận các gap có bằng chứng kỹ thuật thực tế; không ghi nhận phỏng đoán; không đóng gap khi chưa có evidence; không biến hạng mục hoãn có chủ đích (`Deferred scope`) thành lỗi (`Bug-defect`).

---

## 1. Phân loại & Quy ước Trạng thái

### 1.1 Trạng thái vòng đời (`Status`)
- **OPEN:** Gap đang tồn tại, chưa được đóng bằng evidence và cần tiếp tục theo dõi/xử lý.
- **DEFERRED:** Phạm vi hoặc giới hạn đã nhận diện rõ và chủ động lùi sang đợt/sprint kế tiếp (ví dụ Deploy Readiness, Backlog UI/A11y, hoặc biên tập sau MVP).
- **ACCEPTED:** Đánh đổi kỹ thuật hoặc giới hạn MVP đã được Product Owner phê duyệt chấp nhận giữ nguyên ở Sprint F6.
- **RESOLVED:** Gap đã được giải quyết triệt để và có bằng chứng kiểm thử / đo đạc / ảnh chụp xác minh.

### 1.2 Loại bản chất (`Category` — Phân loại bắt buộc theo F6.7 `T4.1`)
- **Known Gap:** Khoảng trống đã biết so với kỳ vọng lý tưởng hoặc nợ biên tập/tài liệu.
- **Deferred scope:** Tính năng/hạng mục cố ý hoãn ngoài phạm vi MVP (không phải lỗi).
- **Environment limitation:** Giới hạn hạ tầng, thiết bị, trình duyệt hoặc môi trường triển khai chưa tồn tại (staging/Nginx/domain/Windows Narrator).
- **Unverified assumption:** Giả định hoặc tiêu chí chưa kiểm chứng được trực tiếp trong môi trường hiện tại.
- **Bug-defect:** Lỗi sai lệch hành vi sản phẩm *(hiện tại Sprint F6 không có `Bug-defect` mở nào)*.

---

## 2. Bảng theo dõi Known Gaps (Sprint F6)

| Gap ID | Tóm tắt Hiện tượng / Khoảng cách Kỹ thuật | Loại bản chất | Tác động | Milestone / Quyết định | Trạng thái | Giải pháp / Mitigation & Điều kiện đóng |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| **KG-F6-01** | Bài viết mẫu `what-is-astrology.md` là bài kỹ thuật phục vụ kiểm thử pipeline, chưa qua phê duyệt nội dung | Known Gap | Cao *(đã đóng)* | F6.2 → F6.6.8 | **RESOLVED** | Đã viết lại cùng 14 bài chính thức (`db0e836..ac3413f`); Owner duyệt **15/15 `Approved`** tại [Sprint_F6_Content_Approval_Tracker.md](./Sprint_F6_Content_Approval_Tracker.md) (`DoD #16`). |
| **KG-F6-02** | Chỉ có 1 bài mẫu ở danh mục `fundamentals`; 4 danh mục còn lại chưa có bài | Deferred scope *(đã đóng)* | Cao *(đã đóng)* | F6.2 → F6.6 | **RESOLVED** | Đã hoàn thiện đủ 15 bài (5 danh mục × 3 bài), `KB-U03b-1..6`, parity `KB-U27`, lint `KB-U29`, prerender 17 HTML `PRERENDER OK`. |
| **KG-F6-03** | Ảnh remote/CDN bị từ chối theo `D-F6.2-04`; chưa triển khai kiểm tra file ảnh vật lý trong `public/knowledge/images/` và CLS ảnh | Deferred scope | Thấp | `D-F6.2-04`, `D-F6.6-09` | **DEFERRED** | 15 bài MVP không chèn ảnh minh họa (`D-F6.6-09`). **Điều kiện đóng:** khi Owner cung cấp asset ảnh đầu tiên, bổ sung kiểm tra tồn tại file + `width`/`height` chống CLS. |
| **KG-F6-04** | Heading sinh từ Markdown chưa tự động gán `id`; liên kết nội bộ dạng `#anchor` chưa hỗ trợ ở MVP | Deferred scope | Thấp | Backlog MVP | **ACCEPTED** | Giữ nguyên CommonMark thuần, không tự ý cài `remark-slug`/`rehype-slug`. |
| **KG-F6-05** | Chưa hiển thị icon liên kết ngoài và nhãn screen reader `"mở trong tab mới"` tại `MarkdownRenderer` | Deferred scope | Thấp | Backlog UI/A11y | **DEFERRED** | Đã đảm bảo bảo mật `target="_blank" rel="noopener noreferrer"` và chỉ cho `https:`; 15 bài MVP không chứa link ngoài (`D-F6.6-05`). **Điều kiện đóng:** bổ sung icon + SR cue ở đợt tinh chỉnh UI sau. |
| **KG-F6-06** | Content Lint L1 (HTML thô) và L4 (GFM) dùng regex tĩnh sau khi tách code block, có thể sót ca biên phức tạp | Known Gap | Thấp | F6.2 | **ACCEPTED** | Bảo vệ 2 lớp bằng `skipHtml` của `react-markdown` và allow-list components ở runtime (`KB-U10..U12`). |
| **KG-F6-07** | Không sinh thẻ `og:image` tại phạm vi MVP (`D-F6-D1`) | Deferred scope | Thấp | `D-F6-D1`, `KB-P04` | **ACCEPTED** | Xác nhận `KB-P04` = 0 `og:image` trong 17 file HTML prerender (không sinh URL ảnh giả). Bổ sung khi có bộ asset ảnh xã hội chính thức. |
| **KG-F6-08** | Còn 4 lỗ hổng phụ thuộc production kế thừa (`axios`, `zod`, `follow-redirects`, `fast-uri`) | Known Gap | Trung bình | Baseline F6.0 | **ACCEPTED** | `react-markdown@10.1.0` không phát sinh lỗ hổng production mới; không chạy `npm audit fix` tự ý trong F6; xử lý ở đợt nâng cấp dependency riêng. |
| **KG-F6-09** | Tiêu chí `F6-AC-L5` (kiểm thị giác độ dài nhãn góc chiếu `"Trùng tụ"` so với `"Hợp"` trên `320`/`375`/`768`/`1280px` cho `AspectBadge`, `AspectLegend`, `AspectTable`) trước đây ở trạng thái `UNVERIFIED` | Unverified assumption *(đã đóng)* | Thấp *(đã đóng)* | F6.0b → F6.7 (`2026-11-29`) | **RESOLVED** | Đã kiểm chứng trực tiếp bằng Playwright Chromium trên gói build production (`vite preview`) ở cả **4 viewport** (`320`, `375`, `768`, `1280px`) với đủ 5 nhãn chuẩn (`Trùng tụ`, `Lục hợp`, `Vuông góc`, `Tam hợp`, `Đối đỉnh`): **`docOverflow: 0`**, **`truncatedBadges: 0`** trên toàn bộ 10/10 `.truncate` badge, **`overflowBadges: 0`**, **`legendAnyOverflow: false`**, **`aspectSectionOverflow: 0`**, 0 nhãn cũ. Lưu 6 ảnh minh chứng `f6_0b_aspect_legend_{320,1280}.png` & `f6_0b_aspect_table_{320,375,768,1280}.png` tại `./evidence/`. |
| **KG-F6-10** | Pipeline Prerender, Hydration client, `sitemap.xml` và `robots.txt` chưa triển khai | Deferred scope *(đã đóng)* | Cao *(đã đóng)* | F6.5 | **RESOLVED** | Đã triển khai pipeline P1 tích hợp `npm run build` (`KB-P01..P11` PASS) và conditional hydration PASS trên 15 bài. |
| **KG-F6-11** | Link `/knowledge/:slug` từ Listing tạm rơi về `*` tới khi có trang chi tiết | Known Gap *(đã đóng)* | Cao *(đã đóng)* | F6.4 | **RESOLVED** | Đã triển khai route lazy `/knowledge/:slug`, `KnowledgeArticleView` và `ArticleNotFound`. |
| **KG-F6-12** | Navbar và Footer của `MarketingLayout` chưa có link `"Kiến thức"` (`KB-AC-06`) | Known Gap *(đã đóng)* | Trung bình *(đã đóng)* | F6.5 (`D-F6-N1`) | **RESOLVED** | Đã thêm `NavLink` `"Kiến thức"` (desktop + mobile drawer) và `<nav aria-label="Chân trang">` ở Footer kèm `KB-U-nav-1..6` & `KB-E09`. |
| **KG-F6-13** | `document.title` của `/knowledge` giữ nguyên `"AstroViet"` tới khi có `usePageMeta` | Known Gap *(đã đóng)* | Trung bình *(đã đóng)* | F6.4 | **RESOLVED** | Đã triển khai `shared/hooks/usePageMeta.ts` dùng chung cho Listing, Detail và `ArticleNotFound` kèm cleanup. |
| **KG-F6-14** | Đã hoàn tất 100% `vitest-axe` (Listing + 15/15 bài), đo tương phản Chromium 2 theme (link bài viết đổi sang `text-accent-secondary` đạt `7,61:1` sáng / `5,99:1` tối), 0 tràn ngang lập trình trên **40/40** tổ hợp viewport×theme và chụp **14 ảnh lấy mẫu đại diện** `./evidence/f6_6_*.png` (26/40 tổ hợp còn lại không chụp ảnh riêng). **Phần còn mở:** (1) chưa chạy kiểm thử trình đọc màn hình thực tế bằng Windows Narrator/NVDA trên `/knowledge` & `/knowledge/:slug`; (2) token màu toàn cục `Button primary` (`--color-accent-primary`, `3,02:1` sáng) & `--color-text-muted` thuộc tầng Design System ngoài phạm vi F6 | Environment limitation / Unverified assumption | Trung bình | F6.3 / F6.4 / F6.6 | **OPEN** | **Mitigation:** Cấu trúc ngữ nghĩa ARIA/axe = 0 vi phạm trên toàn bộ 15 bài & Listing. **Điều kiện đóng:** (1) Owner/QA chạy Narrator/NVDA thủ công và ghi log xác nhận; (2) điều chỉnh token toàn cục trong task Design System riêng (xem thêm `OQ-M8-1`/`OQ-M8-2`). |
| **KG-F6-15** | Khi dynamic `import()` chunk Markdown lỗi mạng (`load-failed`), trình duyệt có thể cache promise lỗi nên bấm `"Thử lại"` có thể cần reload trang | Known Gap | Thấp | F6.4 | **ACCEPTED** | Chấp nhận ở MVP theo quyết định không dựng cơ chế cache-busting ngoài TanStack Query; theo dõi sau triển khai. |
| **KG-F6-16** | Bài mẫu ban đầu chỉ có `h2`/`p`; phần tử Markdown giàu (`ul`/`ol`/`blockquote`/link nội bộ) và E2E chuyển bài A→B chưa kiểm trên nội dung thật ở F6.4 | Unverified assumption *(đã đóng)* | Trung bình *(đã đóng)* | F6.6 (`a4128f7`, `ca178af`) | **RESOLVED** | Đã xác minh trên 15 bài thật: `KnowledgeArticleView.test.tsx` (`T6.5`), E2E `Scenario D` (15/15 bài), `Scenario E` (chuyển bài SPA A→B 3 bài đại diện), và 14 ảnh `f6_6_*.png`. *(15 bài phổ thông không dùng code block/ảnh — giữ kiểm phủ bằng fixture F6.2/F6.4.)* |
| **KG-F6-18** | `pages/app/charts/detail/page.tsx` vẫn tự quản lý `document.title` độc lập (route `/app`) | Known Gap | Thấp | F6.4 / Backlog | **ACCEPTED** | Giữ nguyên để không chạm mã F4/F5; cân nhắc hợp nhất về `shared/hooks/usePageMeta.ts` ở đợt refactor core. |
| **KG-F6-19** | Tên miền production chưa có (`[UNK]`) và chưa có pipeline deploy production ⇒ `PRERENDER_STRICT=true` chưa được ép tự động ở tầng deploy (CI hiện chạy non-strict với `.env.example`) | Environment limitation | Cao *(trước deploy)* | `D-F6-P4`/`P4b`, Deploy readiness | **DEFERRED** | Đã khóa logic chặn `localhost`/IP nội bộ/tên miền RFC 2606/6761 bằng unit test `KB-U24` (`siteUrl.test.ts` 14/14, `validate.test.ts` 14/14) & CLI test `KB-P11`. **Điều kiện đóng:** Owner cung cấp domain và cấu hình `VITE_SITE_URL=https://<domain>` + `PRERENDER_STRICT=true` trong pipeline build/deploy production. |
| **KG-F6-20** | Cấu hình Hosting/Nginx phục vụ file prerender phẳng chưa được xây dựng và kiểm thử trên môi trường staging (`D-F6-H`; `vite preview` ≠ Nginx). Yêu cầu cần đáp ứng: `/knowledge` → `dist/knowledge.html` (không lộ `.html`, không 301 sang `/knowledge/`); `/knowledge/` → `dist/knowledge/index.html` (hoặc 301 về canonical `/knowledge`); `/knowledge/<slug>` hợp lệ → `dist/knowledge/<slug>.html`; slug lạ tại MVP chấp nhận soft-404 qua `dist/index.html` (HTTP 200 + `robots="noindex"`), mục tiêu nâng cấp trên Nginx staging là trả HTTP 404 thật nhưng vẫn giữ giao diện SPA `ArticleNotFound` | Environment limitation | Cao *(trước deploy)* | `D-F6-H`, Deploy readiness | **DEFERRED** | Đã ghi rõ yêu cầu hành vi (không kèm snippet chưa kiểm chứng) trong `Frontend_Architecture_Specification.md` §5.1.1 và `frontend/README.md` §11. **Điều kiện đóng:** cấu hình và kiểm chứng thực tế trên staging/Nginx trước khi mở traffic production. |
| **KG-F6-21** | Cổng kiểm chứng hydration (`npm run verify:hydration`, `KB-H01..H05`) chạy cục bộ bởi Owner (cần Chromium), chưa tự động hóa trong GitHub Actions CI | Deferred scope | Trung bình | `D-F6-P2b`, Backlog CI | **DEFERRED** | Đã chạy PASS 5/5 trên toàn bộ **15 bài thật** ở cả 2 chế độ (`f6_6_hydration_report.json` & `f6_6_hydration_fallback_report.json` @ `fdb2299`, 36 lượt/chế độ, max CLS `0.0021`/`0.0032`, 0 lỗi, `h1Removed: false`). **Điều kiện đóng:** tích hợp job `verify:hydration` vào CI khi mở rộng hạ tầng CI. |
| **KG-F6-22** | `robots.txt` theo văn bản đã duyệt `D-F6-S1` dùng `Disallow: /app/` nên không phủ đường dẫn `/app` trần không có `/` cuối (route `/app` vẫn bị `ProtectedRoute` chặn) | Known Gap | Thấp | `D-F6-S1`, MVP | **ACCEPTED** | Giữ đúng văn bản đã duyệt `D-F6-S1`; cân nhắc thêm `Disallow: /app` nếu cần ở đợt sau. |
| **KG-F6-23** | Cụm tiếng Anh `"Natal Chart"` còn xuất hiện dạng trần (ngoài ngoặc đơn) tại 6 vị trí trong 5 bài `.md` (`what-is-astrology.md:36`, `elements-and-modalities.md:39`, `sign-rulerships.md:3,53`, `zodiac-signs-overview.md:47`, `major-aspects.md:56`) | Known Gap | Thấp | F6.7 Audit (`T1.3`) | **DEFERRED** | Không sửa nội dung bài đã phê duyệt trong F6.7 theo quy tắc đóng băng content. **Điều kiện đóng:** chuẩn hóa sang `"bản đồ sao cá nhân"` trong đợt biên tập nội dung tiếp theo (kèm cập nhật SHA duyệt). |
| **KG-F6-24** | File `README.md` gốc ở thư mục root dự án còn ghi `"MIT License"` (chưa khớp `AGPL-3.0` đã chốt), thiếu file `LICENSE`, và roadmap còn mô tả cũ `"Sprint 5 — Knowledge Base"` (kèm mục Search) | Known Gap | Thấp | `D-F6.7-09` | **DEFERRED** | Nằm ngoài phạm vi Frontend Sprint F6 theo `D-F6.7-09`. **Điều kiện đóng:** cập nhật `README.md` gốc và bổ sung file `LICENSE` trong task repository housekeeping riêng. |

> **Ghi chú gộp mục:** `KG-F6-17` (trước đây tách riêng cho F6.4) đã được gộp vào `KG-F6-14` sau khi xử lý dứt điểm tương phản dòng ngày cập nhật (`text-secondary`) để tránh trùng lặp nội dung theo dõi Narrator/NVDA và token màu toàn cục.

---

## 3. Liên kết các Gap kế thừa từ Sprint trước (Chỉ trỏ — không sao chép)

Các giới hạn frontend kế thừa từ các sprint trước vẫn còn hiệu lực tổng thể trên toàn ứng dụng được quản lý tại [Sprint_F5_Known_Gaps_Registry.md](../sprint-f5/Sprint_F5_Known_Gaps_Registry.md):
- **Domain / Backend:** `KG-F5-01` / `FG-07` (độ bất định vị trí Mặt Trăng khi thiếu giờ sinh), `KG-F5-02` / `KG-F5-03` (phạm vi diễn giải v1.0).
- **A11y / Cross-browser / Devices:** `KG-F5-07` (QA thiết bị thật iOS/Android & VoiceOver/TalkBack), `KG-F5M4-01` (Windows Narrator live-region audio — `ACCEPTED GAP`), `KG-F5M4-03` (E2E chỉ chạy Chromium Desktop, chưa WebKit/Firefox).
- **Core Routing / Layout (`FG-10`):** `OQ-M8-1` (`<title>` động đã triển khai cho Knowledge Base qua `usePageMeta`, vẫn mở cho các route còn lại), `OQ-M8-2` (focus management sau điều hướng), và mobile drawer focus trap (`MarketingLayout` / `AppLayout`).
- **Tài liệu:** Phần mô tả chi tiết trạng thái F4–F5 trong `frontend/README.md` §2 chỉ cập nhật tóm tắt theo Phương án A (`D-F6.7-03`), tham chiếu báo cáo đóng sprint lưu trữ trong `docs/implementation/archive/`.

---

## 4. Tổng kết Trạng thái Gaps (Tính đến F6.7 — 2026-11-29)

- **Tổng số Gaps được theo dõi (`KG-F6-01`–`KG-F6-24`, trừ `KG-F6-17` đã gộp):** **23**
- **OPEN:** **1** (`KG-F6-14`)
- **DEFERRED:** **7** (`KG-F6-03`, `KG-F6-05`, `KG-F6-19`, `KG-F6-20`, `KG-F6-21`, `KG-F6-23`, `KG-F6-24`)
- **ACCEPTED:** **7** (`KG-F6-04`, `KG-F6-06`, `KG-F6-07`, `KG-F6-08`, `KG-F6-15`, `KG-F6-18`, `KG-F6-22`)
- **RESOLVED:** **8** (`KG-F6-01`, `KG-F6-02`, **`KG-F6-09`**, `KG-F6-10`, `KG-F6-11`, `KG-F6-12`, `KG-F6-13`, `KG-F6-16`)
- **Bug-defect đang mở:** **0**
