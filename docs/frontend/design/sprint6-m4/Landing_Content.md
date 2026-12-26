# Sprint 6 · M4 — Nội dung & Wireframe Low-fi cho Landing Page (`/`)

| Trường                     | Giá trị                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phiên bản                  | **v1.2** _(cập nhật ngày 2026-12-25: chốt làm khối Xem trước Light/Dark và đưa Kiến thức lên trước 4 bước)_                                                                                                                                                                                                                                                                                                                                                                                                          |
| Task                       | **S6.4.1a / S6.4.1b** — Content inventory, copy draft, CTA matrix, wireframe & G1 approval                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Trạng thái tài liệu        | **`APPROVED — G1 PASSED (2026-12-25 · O-M4-01 RESOLVED)`** _(Owner đã duyệt toàn bộ `K-01..K-08` và `WF-G1`, mở cổng triển khai toàn bộ `S6.4.2`)_                                                                                                                                                                                                                                                                                                                                                                   |
| Ngày lập / Cập nhật        | 2026-12-24 · v1.1 & v1.2 ngày 2026-12-25                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Baseline tham chiếu        | `dev@25f0523` (Plan M4 v1.1 tại `cd1bf79`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Quyết định đầu vào đã chốt | `O-M4-02` (wireframe low-fi G1, không vòng Figma/Stitch) · `O-M4-03` (Phương án B: bỏ `"Giới thiệu"`, giữ `"Trang chủ"` `NavLink end` + `"Kiến thức"`) · `O-M4-04` (Hero/CTA cuối dùng anonymous rồi đổi theo phiên; Header giữ chỗ khi `resolving`) · `O-M4-05` (scope `[data-marketing-layout]`, vùng chạm `≥ 44×44 px`) · `O-M4-07` (`og:image` chỉ cho Landing) · `O-M4-11` (không thêm `ThemeToggle` ở header marketing) · `O-M4-12` (minh hoạ tĩnh, không animation vô hạn) · `O-M4-14` (`Recommended 30–35h`) |
| Nguồn chuẩn giao diện      | `frontend/src/app/styles/tokens.css` (`KG-S6-18`) & `docs/frontend/Design_System_Specification.md` §17.4                                                                                                                                                                                                                                                                                                                                                                                                             |

### Quy ước thuật ngữ thống nhất

- **Phân biệt phạm vi dùng từ:** `<h1>` và metadata SEO/OG dùng **`"bản đồ sao"`**, nêu đúng một lần **`"(lá số natal)"`** ở subheadline Hero để người mới định vị ngữ cảnh; toàn bộ các bước hướng dẫn, thẻ mô tả và nút hành động dùng **`"lá số"`** để khớp với giao diện ứng dụng sau khi đăng nhập (`"Tính lá số"`, `"Lá số"` xuất hiện 47 lần trong app). **Không** dùng cụm `"lá số sinh"`.
- **Eyebrow cố định trên Hero:** giữ cố định **`"Chiêm tinh học phương Tây"`** (không để tuỳ chọn) nhằm phân biệt rõ với tử vi Đông phương khi người đọc tiếng Việt gặp từ `"lá số"` _(ghi chú minh bạch: đây là nhận định biên tập của Owner, chưa có số liệu tìm kiếm kiểm chứng)_.

---

## 1. Cấu trúc 6 khối chốt cho Landing Page (`/`)

Thứ tự 6 khối đã chốt cho v1.2: **`Hero → Xem trước → 3 thẻ giá trị → Kiến thức → 4 bước + Dải tin cậy → CTA cuối + Disclaimer đầy đủ`** (theo `O-M4-03` Phương án B, không tách section neo `"Giới thiệu"`):

| Thứ tự | Khối (Section)                                                            | Thẻ tiêu đề                              | Mục đích sản phẩm                                                                                                                                                                                                                             | Nguồn / Component dự kiến                                                                           |
| ------ | ------------------------------------------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 0      | **Header** (`MarketingLayout`)                                            | Logo `<Link to="/">` _(không dùng `h1`)_ | Điều hướng `Trang chủ` (`NavLink end`), `Kiến thức`, và CTA theo trạng thái đăng nhập                                                                                                                                                         | Có sẵn trong `widgets/marketing-layout/index.tsx` (chỉnh tại S6.4.2b/c)                             |
| 1      | **Hero** (`LandingHero`)                                                  | **`<h1>`** _(duy nhất trên trang)_       | Eyebrow cố định, nêu giá trị rõ, 1 nút chính + 1 nút phụ (`Đọc kiến thức chiêm tinh`), 1 dòng disclaimer ngắn, minh hoạ SVG tĩnh "dụng cụ thiên văn" (`≤ 5 KB`)                                                                               | `features/landing/ui/LandingHero.tsx` + `AstroIllustration.tsx` (`S6.4.2d`)                         |
| 2      | **Xem trước lá số** (`ChartPreview`)                                      | `<h2>`                                   | Cho khách thấy giao diện lá số thật trước khi đăng ký bằng **ảnh mẫu tĩnh cho cả Light & Dark** chụp 1 lần từ app bằng Playwright với **dữ liệu hư cấu** (`Ví dụ minh hoạ`, `loading="lazy"`, không ảnh hưởng LCP, không import `ChartWheel`) | `features/landing/ui/ChartPreview.tsx` + 2 ảnh mẫu tĩnh (`light` & `dark`) trong `frontend/public/` |
| 3      | **3 thẻ giá trị cốt lõi** (`ValueCards`)                                  | `<h2>` + 3 × `<h3>`                      | 3 trụ cột: Swiss Ephemeris (Placidus / Whole Sign), bánh xe & bảng trực quan, diễn giải cơ bản tiếng Việt                                                                                                                                     | `features/landing/ui/ValueCards.tsx`                                                                |
| 4      | **Kiến thức chiêm tinh** (`KnowledgeTeaser`)                              | `<h2>`                                   | Đặt sớm ngay sau 3 thẻ giá trị: mang lại giá trị đọc ngay không cần đăng ký + cửa vào SEO; dùng đúng 5 nhãn chủ đề trên `/knowledge`                                                                                                          | `features/landing/ui/KnowledgeTeaser.tsx`                                                           |
| 5      | **4 bước cách hoạt động + Dải tin cậy** (`HowItWorks`)                    | `<h2>` + 4 × `<h3>`                      | 4 bước lập và xem lá số; gộp lý do cần tài khoản vào Bước 1 + 1 dải tin cậy mỏng (lưu hồ sơ · tự xoá trong Cài đặt · liên kết pháp lý kèm cảnh báo `KG-S6-11`)                                                                                | `features/landing/ui/HowItWorks.tsx`                                                                |
| 6      | **CTA cuối trang + Disclaimer đầy đủ** (`FinalCta` + `LandingDisclaimer`) | `<h2>`                                   | Chốt hành động cuối trang (có link `Đăng nhập` ở đây cho anonymous) + khối lưu ý tham khảo đầy đủ khớp `INTERPRETATION_COPY.disclaimer`                                                                                                       | `features/landing/ui/FinalCta.tsx` + `LandingDisclaimer.tsx`                                        |
| 7      | **Footer** (`SiteFooter`)                                                 | —                                        | Liên kết pháp lý (`/privacy`, `/terms`), Mã nguồn (AGPL-3.0), GeoNames                                                                                                                                                                        | Giữ nguyên từ M2 (`widgets/marketing-layout`)                                                       |

> **Tác động ước lượng lên Plan M4 (`PROPOSED`, cập nhật vào Plan sau khi Owner duyệt G1):** gộp `"Vì sao cần tài khoản"` vào Bước 1 + dải tin cậy giảm khoảng **`~0,5 giờ`**; bổ sung khối **Xem trước** với 2 ảnh mẫu tĩnh Light & Dark xuất từ app bằng Playwright tăng khoảng **`+1,5–2,5 giờ`** (tăng ròng ~`1–2 giờ`, vẫn nằm trong khung `Recommended 30–35h` của `O-M4-14`). **Kích thước file ảnh mẫu thực tế (Light & Dark) sẽ được đo sau khi xuất trước khi cam kết ngân sách hiệu năng S6.4.4.**

---

## 2. Bản nháp Copy & Ánh xạ Nguồn kiểm chứng (`DRAFT v1.2`)

> **Quy tắc kiểm chứng (Plan §3.1 & S6.4.1a AC):** Mọi tuyên bố đều gắn nguồn kiểm chứng trong mã nguồn/tài liệu hiện hữu hoặc nhãn **`Cần Owner xác nhận`**. Không dùng ngôn ngữ định mệnh; không suy luận nguyên nhân thiếu dữ liệu nhà từ cờ `isHouseDataAvailable`.

### 2.1 Khối 1 — Hero (`K-01`)

| Mã câu   | Vị trí                                         | Nội dung nháp (tiếng Việt)                                                                                                                          | Nguồn kiểm chứng / Trạng thái                                                                                                                                                           |
| -------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `K-01.1` | Eyebrow _(cố định, bắt buộc)_                  | `Chiêm tinh học phương Tây`                                                                                                                         | `[Mã]` `features/knowledge-base/model/manifest.ts:9,63` · giữ cố định để phân biệt với tử vi Đông phương _(nhận định biên tập, chưa có số liệu tìm kiếm kiểm chứng)_                    |
| `K-01.2` | **`<h1>`**                                     | `Khám phá bản đồ sao phương Tây của bạn`                                                                                                            | `[Tài liệu]` Plan M4 §3.3 + quy ước thuật ngữ (`"bản đồ sao"` ở H1) · **`Cần Owner xác nhận`**                                                                                          |
| `K-01.3` | Subheadline                                    | `Nhập ngày sinh, nơi sinh và giờ sinh nếu biết để lập bản đồ sao cá nhân (lá số natal), xem bánh xe lá số và đọc diễn giải cơ bản bằng tiếng Việt.` | `[Mã]` `features/birth-profile`, `features/chart`, `interpretationCopy.ts` — nêu đúng 1 lần `"(lá số natal)"`, bỏ `"lá số sinh"` · **`Cần Owner xác nhận`**                             |
| `K-01.4` | CTA chính (`resolving` / `unauthenticated`)    | `Tạo tài khoản để bắt đầu` → `/register`                                                                                                            | `[Mã]` `app/router.tsx` (`/register`), PRD §4.1 (MVP đăng ký trước) · **`Cần Owner xác nhận`**                                                                                          |
| `K-01.5` | CTA chính (`authenticated`)                    | `Vào ứng dụng` → `/app`                                                                                                                             | `[Mã]` `app/router.tsx` (`/app`), `widgets/marketing-layout/index.tsx` · **`Cần Owner xác nhận`**                                                                                       |
| `K-01.6` | **CTA phụ — nút secondary** _(mọi trạng thái)_ | `Đọc kiến thức chiêm tinh` → `/knowledge`                                                                                                           | `[Mã]` `app/router.tsx` (`/knowledge`) — nâng từ link thành nút phụ; **bỏ link `"Đã có tài khoản? Đăng nhập"` khỏi Hero** (đã có ở Header và CTA cuối trang) · **`Cần Owner xác nhận`** |
| `K-01.7` | Dòng ngắn Disclaimer dưới CTA                  | `Nội dung chiêm tinh chỉ mang tính tham khảo.`                                                                                                      | `[Tài liệu]` Plan M4 §3.2 (`"hiển thị rõ, không ẩn cuộn quá xa"`); bản đầy đủ nằm tại khối 6 (`K-07`) · **`Cần Owner xác nhận`**                                                        |

### 2.2 Khối 2 — Xem trước lá số (`K-02`, đã chốt triển khai bằng ảnh mẫu tĩnh Light & Dark)

| Mã câu   | Vị trí                          | Nội dung nháp (tiếng Việt)                                                                                                                          | Nguồn kiểm chứng / Trạng thái                                                                                                                                                                                                                                                                                                                                      |
| -------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `K-02.0` | `<h2>` tiêu đề khối             | `Xem trước giao diện lá số trên AstroViet`                                                                                                          | Phạm vi đã Owner đồng ý ngày 2026-12-25; câu chữ **`Cần Owner xác nhận`** tại G1                                                                                                                                                                                                                                                                                   |
| `K-02.1` | Mô tả ngắn                      | `Bánh xe lá số phương Tây kèm bảng hành tinh, 12 nhà và các góc chiếu chính — giao diện bạn sẽ thấy sau khi nhập hồ sơ sinh.`                       | `[Mã]` `features/chart/ui/ChartWheel`, `PlanetTable`, `HouseTable`, `AspectTable` · **`Cần Owner xác nhận`**                                                                                                                                                                                                                                                       |
| `K-02.2` | Nhãn minh hoạ (caption / badge) | `Ví dụ minh hoạ · Dữ liệu sinh hư cấu`                                                                                                              | Bắt buộc ghi rõ dữ liệu giả (không dùng thông tin thật của cá nhân nào) · **`Cần Owner xác nhận`**                                                                                                                                                                                                                                                                 |
| `K-02.3` | Thuộc tính `alt` của ảnh mẫu    | `Ảnh minh hoạ giao diện xem lá số trên AstroViet với dữ liệu giả: bánh xe lá số 12 cung hoàng đạo, vị trí các hành tinh, hệ nhà và bảng góc chiếu.` | Xuất 1 lần từ chính app bằng Playwright trên dữ liệu sinh hư cấu cho **cả Light và Dark theme**, lưu tĩnh trong `frontend/public/`, hiển thị đúng theo `data-theme`, đặt `loading="lazy"` + `width`/`height` cố định (không ảnh hưởng LCP/CLS, **không** import `ChartWheel`); đo dung lượng thực tế trước khi cam kết ngân sách S6.4.4 · **`Cần Owner xác nhận`** |

### 2.3 Khối 3 — 3 thẻ giá trị cốt lõi (`K-03`)

| Mã câu   | Vị trí              | Nội dung nháp (tiếng Việt)                                                                                                                            | Nguồn kiểm chứng / Trạng thái                                                                                                                                                                                                                                                                                          |
| -------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `K-03.0` | `<h2>` tiêu đề khối | `Những gì bạn làm được với AstroViet`                                                                                                                 | **`Cần Owner xác nhận`** _(tiêu đề biên tập)_                                                                                                                                                                                                                                                                          |
| `K-03.1` | Thẻ 1 · `<h3>`      | `Tính lá số từ dữ liệu sinh`                                                                                                                          | `[Mã]` `features/birth-profile`, `features/chart` (dùng `"Tính lá số"` khớp nút app)                                                                                                                                                                                                                                   |
| `K-03.2` | Thẻ 1 · Mô tả       | `AstroViet dùng Swiss Ephemeris để tính vị trí hành tinh, hỗ trợ hai hệ nhà Placidus và Whole Sign. Nhà và Cung Mọc hiển thị khi đủ dữ liệu để tính.` | `[Mã]` `docs/legal/swisseph-license-record.md`, `features/chart/model/labels.ts:119-125,136-142`, `interpretationCopy.ts:15-16` — ngắn gọn, bớt giọng phòng thủ, vẫn trung tính và không suy luận lý do thiếu dữ liệu nhà · **`Cần Owner xác nhận`** _(nêu tên `"Swiss Ephemeris"` ở thẻ giá trị, không đưa vào meta)_ |
| `K-03.3` | Thẻ 2 · `<h3>`      | `Xem bánh xe lá số trực quan`                                                                                                                         | `[Mã]` `features/chart/ui/ChartWheel`, `PlanetTable`, `HouseTable`, `AspectTable`                                                                                                                                                                                                                                      |
| `K-03.4` | Thẻ 2 · Mô tả       | `Quan sát bánh xe lá số cùng bảng vị trí hành tinh, 12 nhà và các góc chiếu chính trong giao diện rõ ràng trên máy tính lẫn điện thoại.`              | `[Mã]` `features/chart/ui/*`, `manifest.ts:117` · **`Cần Owner xác nhận`**                                                                                                                                                                                                                                             |
| `K-03.5` | Thẻ 3 · `<h3>`      | `Diễn giải cơ bản bằng tiếng Việt`                                                                                                                    | `[Tài liệu]` UI Spec §12.6, `backend/prisma/content/interpretations.vi.json` (`252/252`)                                                                                                                                                                                                                               |
| `K-03.6` | Thẻ 3 · Mô tả       | `Đọc phần diễn giải nền tảng cho hành tinh theo cung hoàng đạo và, khi đủ dữ liệu, hành tinh theo nhà và Cung Mọc.`                                   | `[Mã]` `interpretationCopy.ts:4-18` (đúng phạm vi `bySign`, `byHouse`, `ascendantTitle`; không tuyên bố diễn giải góc chiếu hay tổng hợp toàn lá số)                                                                                                                                                                   |

### 2.4 Khối 4 — Kiến thức chiêm tinh (`K-04`, đặt sớm ngay sau 3 thẻ giá trị)

| Mã câu   | Vị trí                                    | Nội dung nháp (tiếng Việt)                                                                                             | Nguồn kiểm chứng / Trạng thái                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `K-04.0` | `<h2>` tiêu đề khối                       | `Chưa sẵn sàng đăng ký? Đọc trước kiến thức chiêm tinh`                                                                | Đặt ngay sau 3 thẻ giá trị (trước 4 bước) để mang lại giá trị miễn phí không cần tài khoản + cửa vào SEO · **`Cần Owner xác nhận`**                                                                                                                                                                                                                                                                                                    |
| `K-04.1` | Mô tả                                     | `Bạn có thể đọc ngay 15 bài viết tiếng Việt công khai về các thành phần cốt lõi của lá số mà không cần tạo tài khoản.` | `[Mã]` `features/knowledge-base/model/manifest.ts` (`15` bài), `app/router.tsx` (route công khai), `KB-P09`                                                                                                                                                                                                                                                                                                                            |
| `K-04.2` | 5 chủ đề _(khớp nguyên văn `/knowledge`)_ | `Khái niệm cơ bản` · `Hành tinh` · `Cung` · `Nhà` · `Góc chiếu`                                                        | `[Mã]` khớp nguyên văn `KNOWLEDGE_CATEGORY_LABELS` tại `frontend/src/features/knowledge-base/model/types.ts:11-19`. Triển khai bằng hằng tĩnh trong `features/landing/model/content.ts` (**không** import KB vào bundle Landing). **Yêu cầu test bắt buộc (S6.4.2a/S6.4.6):** unit test riêng (`content.test.ts`) import `KNOWLEDGE_MANIFEST` và `KNOWLEDGE_CATEGORY_LABELS` để khóa số `15` và 5 nhãn không bị trôi khi thêm bài mới. |
| `K-04.3` | CTA khối                                  | `Đọc 15 bài viết kiến thức` → `/knowledge`                                                                             | `[Mã]` `app/router.tsx` (`/knowledge`) · **`Cần Owner xác nhận`**                                                                                                                                                                                                                                                                                                                                                                      |

### 2.5 Khối 5 — 4 bước cách hoạt động + Dải tin cậy tài khoản (`K-05`)

| Mã câu   | Vị trí                                    | Nội dung nháp (tiếng Việt)                                                                                                     | Nguồn kiểm chứng / Trạng thái                                                                                                   |
| -------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `K-05.0` | `<h2>` tiêu đề khối                       | `Bốn bước lập và xem lá số`                                                                                                    | `[Tài liệu]` Plan M4 §3.2–3.3 · **`Cần Owner xác nhận`**                                                                        |
| `K-05.1` | Bước 1 _(gộp lý do cần tài khoản)_        | **`1. Tạo tài khoản`** — `Đăng ký bằng email và mật khẩu để lưu nhiều hồ sơ sinh và lá số, mở lại bất cứ lúc nào.`             | `[Mã]` `pages/auth/register/page.tsx`, `features/birth-profile` (`/app/profiles*`), `features/chart` (`/app/charts*`), PRD §4.1 |
| `K-05.2` | Bước 2                                    | **`2. Nhập hồ sơ sinh`** — `Điền ngày sinh, nơi sinh (hỗ trợ tìm địa danh) và giờ sinh nếu bạn biết.`                          | `[Mã]` `features/birth-profile`, `pages/legal/privacy/page.tsx:53` (gợi ý nơi sinh qua GeoNames)                                |
| `K-05.3` | Bước 3                                    | **`3. Tính và xem lá số`** — `Chọn hệ nhà Placidus hoặc Whole Sign để dựng bánh xe lá số và các bảng chi tiết.`                | `[Mã]` `features/chart/model/labels.ts:119-125`, `features/chart`                                                               |
| `K-05.4` | Bước 4                                    | **`4. Đọc diễn giải và kiến thức`** — `Xem diễn giải cơ bản gắn với từng yếu tố trên lá số và tra cứu thêm tại mục Kiến thức.` | `[Mã]` `features/chart/ui/InterpretationPanel`, `features/knowledge-base`                                                       |
| `K-05.5` | **Dải tin cậy mỏng** _(ngay dưới 4 bước)_ | `Lưu nhiều hồ sơ & lá số · Tự xoá tài khoản trong Cài đặt · Chính sách riêng tư (/privacy) · Điều khoản sử dụng (/terms)`      | `[Mã]` `pages/app/settings/page.tsx`, `pages/legal/privacy/page.tsx:71` · **`Cần Owner xác nhận`**                              |

> **Cảnh báo rủi ro pháp lý khi go-live (`KG-S6-11`):** Liên kết `/privacy` và `/terms` trong dải tin cậy `K-05.5` (và `SiteFooter`) hiện trỏ tới **bản nháp** có banner `"Bản nháp chờ duyệt pháp lý"` và `robots: noindex`. **Gỡ nhãn bản nháp và hoàn tất duyệt pháp lý cho `/privacy` và `/terms` là điều kiện bắt buộc trước khi go-live công khai** (Go/No-Go checklist tại M7 `S6.7.6`).

### 2.6 Khối 6 — CTA cuối trang (`K-06`) + Lưu ý tham khảo đầy đủ (`K-07`)

| Mã câu   | Vị trí                                      | Nội dung nháp (tiếng Việt)                                                                                                                                                                                         | Nguồn kiểm chứng / Trạng thái                                                                                                                                                      |
| -------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `K-06.0` | `<h2>` tiêu đề CTA cuối                     | `Sẵn sàng lập lá số đầu tiên của bạn?`                                                                                                                                                                             | Đồng bộ từ `"lá số"` (bỏ `"lá số sinh"`) · **`Cần Owner xác nhận`**                                                                                                                |
| `K-06.1` | Mô tả ngắn                                  | `Tạo tài khoản cá nhân để lưu hồ sơ sinh và mở lại lá số bất cứ lúc nào.`                                                                                                                                          | `[Mã]` `features/birth-profile`, `features/chart` · **`Cần Owner xác nhận`**                                                                                                       |
| `K-06.2` | CTA chính (`resolving` / `unauthenticated`) | `Tạo tài khoản` → `/register` _(kèm liên kết phụ `Đã có tài khoản? Đăng nhập` → `/login`)_                                                                                                                         | `[Mã]` `app/router.tsx` · **`Cần Owner xác nhận`**                                                                                                                                 |
| `K-06.3` | CTA chính (`authenticated`)                 | `Vào ứng dụng` → `/app` _(kèm liên kết phụ `Đọc kiến thức chiêm tinh` → `/knowledge`)_                                                                                                                             | `[Mã]` `app/router.tsx` · **`Cần Owner xác nhận`**                                                                                                                                 |
| `K-07.0` | Nhãn khối Disclaimer đầy đủ                 | `Lưu ý về tính chất tham khảo`                                                                                                                                                                                     | `[Tài liệu]` Plan M4 §3.2–3.3                                                                                                                                                      |
| `K-07.1` | Nội dung Disclaimer đầy đủ                  | `Nội dung chiêm tinh trên AstroViet chỉ mang tính tham khảo và giúp bạn suy ngẫm về bản thân, không phải dự đoán chắc chắn tương lai và không thay thế tư vấn y tế, tài chính hay pháp lý từ người có chuyên môn.` | `[Mã]` khớp tinh thần trực tiếp với `INTERPRETATION_COPY.disclaimer` (`frontend/src/features/chart/ui/InterpretationPanel/interpretationCopy.ts:19-20`) · **`Cần Owner xác nhận`** |

### 2.7 Metadata SEO & Copy cho `og:image` (`K-08`, dùng cho S6.4.3a/b)

| Mã câu   | Trường                                                        | Nội dung nháp (tiếng Việt)                                                                                                                           | Độ dài đo bằng Node / Ghi chú                                                                                                                           |
| -------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `K-08.1` | `<title>` & `og:title`                                        | `AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh`                                                                                          | **`57` ký tự** (`≤ 60`, tránh bị cắt trên Google SERP; dùng `"bản đồ sao"`) · **`Cần Owner xác nhận`**                                                  |
| `K-08.2` | `<meta name="description">` & `og:description`                | `Lập bản đồ sao cá nhân (lá số natal), xem bánh xe lá số trực quan, đọc diễn giải cơ bản và 15 bài kiến thức chiêm tinh phương Tây bằng tiếng Việt.` | **`146` ký tự** (`≤ 160`; đã bỏ `"Swiss Ephemeris"` khỏi meta, giữ ở thẻ giá trị `K-03.2`) · **`Cần Owner xác nhận`**                                   |
| `K-08.3` | `og:image:alt`                                                | `AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh bằng tiếng Việt`                                                                          | **`73` ký tự**; mô tả trung thực ảnh OG · **`Cần Owner xác nhận`**                                                                                      |
| `K-08.4` | Văn bản trên ảnh `og:image` (`1200×630`, safe area `630×630`) | Dòng chính: `AstroViet` · Dòng định vị: `Bản đồ sao phương Tây và kiến thức chiêm tinh`                                                              | Ngắn gọn, hiển thị rõ dấu tiếng Việt với font OFL (Newsreader/Inter) trong vùng vuông trung tâm khi Zalo/Messenger cắt vuông · **`Cần Owner xác nhận`** |

---

## 3. Danh sách Điều cấm Tuyên bố (Forbidden Claims)

Bất kỳ bản chỉnh sửa nào tại S6.4.1b và khi triển khai S6.4.2 **tuyệt đối không được chứa**:

1. **Social proof / số liệu chưa kiểm chứng:** số lượng người dùng, lượt lập lá số, đánh giá/testimonial, giải thưởng.
2. **Độ chính xác / đối chứng chưa hoàn tất:** `"chính xác 99,9%"`, `"chuẩn thiên văn tuyệt đối"`, hay `"đã đối chiếu với Astro.com"` _(đối chứng Astro.com thuộc M7, chưa thực hiện)_.
3. **Giá cả / gói dịch vụ:** `"miễn phí vĩnh viễn"`, `"không giới hạn miễn phí"`, bảng giá, gói Pro/Premium _(pricing ngoài phạm vi M4)_.
4. **Tính năng chưa có trong MVP:**
   - Lập lá số không cần đăng nhập (**guest chart** — thuộc v1.1; tuyệt đối **không** đặt form nhập ngày sinh lên Landing).
   - **AI** / phân tích bằng trí tuệ nhân tạo.
   - **Transit, Synastry** (tương hợp), tử vi hàng ngày, dự báo vận hạn.
   - **Diễn giải góc chiếu** hay **nhận định tổng hợp toàn lá số** _(`interpretationCopy.ts:18` xác nhận chưa có nội dung)_.
   - **Quên mật khẩu tự động / xác minh email** (`KG-S6-03`), **đăng nhập mạng xã hội**, **bản tin/newsletter**.
   - **Giao diện tiếng Anh** hoặc đa ngôn ngữ.
   - **Công tắc đổi Light/Dark trên header công khai** (`O-M4-11`: `MarketingLayout` không có `ThemeToggle`).
5. **Ngôn ngữ định mệnh / khẳng định tuyệt đối:** `"biết trước tương lai"`, `"giải mã vận mệnh chắc chắn"`, `"lời khuyên tài chính/y tế/tình duyên chuẩn xác"`.
6. **Tuyên bố pháp lý / bảo mật / vận hành sai thực tế:** `"bảo mật tuyệt đối"`, `"đã được kiểm duyệt pháp lý"`, `"đã vận hành chính thức trên production"` _(khi `/privacy`, `/terms` vẫn là bản nháp theo `KG-S6-11`)_.
7. **Suy luận nguyên nhân thiếu dữ liệu nhà:** không viết câu như _"nếu thiếu nhà thì do bạn chưa nhập giờ sinh"_ vì ở vĩ độ cao hệ nhà cũng có thể không hội tụ (`HOUSE_SYSTEM_NOT_CONVERGING` trong `labels.ts:139-142`); luôn giữ diễn đạt trung tính _"khi đủ dữ liệu để tính"_.
8. **Dữ liệu thật trong ảnh xem trước:** ảnh mẫu Light & Dark ở khối 2 (`ChartPreview`) **bắt buộc** sinh từ hồ sơ hư cấu và có nhãn `"Ví dụ minh hoạ · Dữ liệu sinh hư cấu"`.

---

## 4. CTA Matrix theo Trạng thái `authStore.status` (`O-M4-04`)

> **Quy tắc bắt buộc:** Không redirect tự động người dùng đã đăng nhập khỏi `/`. HTML prerender (`dist/landing.html`) render ở trạng thái mặc định `resolving` để khớp 100% lần render đầu phía client trước khi hydrate. Hero chỉ có đúng **2 nút** (1 nút chính + 1 nút phụ `Đọc kiến thức chiêm tinh`); link `Đăng nhập` chỉ đặt ở Header và CTA cuối trang.

| Trạng thái `authStore.status`                                         | Header Desktop (`≥ 1024px`)                                                                          | Header Mobile (`< 1024px`, thanh trên & Drawer)                                                                                          | Hero (`LandingHero`)                                                                                                            | CTA cuối trang (`FinalCta`)                                                                  | Ghi chú kỹ thuật                                              |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **`resolving`** _(SSR / prerender / lần render đầu trước `/auth/me`)_ | **Giữ chỗ cố định kích thước** _(placeholder `aria-hidden="true"`, không render nút bấm, tránh CLS)_ | Thanh trên: giữ chỗ ngang bằng vùng CTA + nút `Menu` (`44×44px`). Drawer: `Trang chủ`, `Kiến thức`                                       | Nút chính: `Tạo tài khoản để bắt đầu` (`/register`) · Nút phụ: `Đọc kiến thức chiêm tinh` (`/knowledge`) · Dòng ngắn disclaimer | Nút chính: `Tạo tài khoản` (`/register`) · Link phụ: `Đã có tài khoản? Đăng nhập` (`/login`) | Link thật có sẵn trong HTML tĩnh; khớp SSR ↔ CSR khi hydrate. |
| **`unauthenticated`**                                                 | `Đăng nhập` (ghost, `/login`) + `Đăng ký` (primary, `/register`) — vùng chạm `≥ 44×44px`             | Thanh trên: `Đăng nhập` (`/login`) + `Menu` (`44×44px`). Drawer: `Trang chủ`, `Kiến thức`, `Đăng nhập`, `Đăng ký` (đóng drawer khi chọn) | Giữ nguyên 2 nút như `resolving` (không nháy)                                                                                   | Giữ nguyên như `resolving` (không nháy)                                                      | Toàn bộ dùng React Router `<Link>`.                           |
| **`authenticated`**                                                   | `Vào ứng dụng` (primary, `/app`) — vùng chạm `≥ 44×44px`                                             | Thanh trên: `Vào app` (`/app`) + `Menu` (`44×44px`). Drawer: `Trang chủ`, `Kiến thức`, `Vào ứng dụng` (`/app`)                           | Nút chính: `Vào ứng dụng` (`/app`) · Nút phụ: `Đọc kiến thức chiêm tinh` (`/knowledge`)                                         | Nút chính: `Vào ứng dụng` (`/app`) · Link phụ: `Đọc kiến thức chiêm tinh` (`/knowledge`)     | Đổi trạng thái **sau** hydrate; không redirect khỏi `/`.      |

**Điều hướng Header (`O-M4-03` — Phương án B):**

- Desktop (`<nav aria-label="Điều hướng chính">`): **`Trang chủ`** (`NavLink to="/" end` → có `aria-current="page"` khi ở `/`) và **`Kiến thức`** (`NavLink to="/knowledge"`). **Xoá `"Giới thiệu"`** khỏi cả desktop và mobile drawer.
- Mobile drawer: đóng khi chọn liên kết; ghi nhận giới hạn focus trap hiện hữu (`TODO(Core)`, `KG-S6-13`), không mở rộng phạm vi ngoài M4.

---

## 5. Information Hierarchy, Hướng thị giác & Wireframe Low-fi (Cổng G1 — `O-M4-02`)

### 5.1 Wireframe Desktop (`≥ 1024px`, ví dụ `1440px`)

```text
+----------------------------------------------------------------------------------+
| [SkipLink (focus-only)]                                                          |
| HEADER (sticky, h=64px, bg-surface, border-b, data-marketing-layout)             |
|  [AstroViet (/)]       [Trang chủ*]  [Kiến thức]      [Đăng nhập]  [Đăng ký]     |
|  (≥44px height)        (NavLink end)                  (hoặc [Vào ứng dụng])      |
+----------------------------------------------------------------------------------+
| <main id="main-content" tabIndex="-1">                                           |
|                                                                                  |
|  1. HERO (2 cột: 7fr / 5fr, nền vòng đồng tâm mảnh "dụng cụ thiên văn" tĩnh)     |
|  +-------------------------------------------+  +-----------------------------+  |
|  | CHIÊM TINH HỌC PHƯƠNG TÂY   (cố định)     |  |    .---.  (vạch chia độ     |  |
|  | <h1> Khám phá bản đồ sao phương Tây       |  |   /  o  \  brass mảnh tĩnh, |  |
|  |      của bạn </h1>  (Newsreader, 1 h1)    |  |  | - + - | aria-hidden=true,|  |
|  |                                           |  |   \  o  /  SVG ≤ 5 KB,      |  |
|  | Nhập ngày sinh, nơi sinh và giờ sinh      |  |    '---'   0 animation)     |  |
|  | nếu biết để lập bản đồ sao cá nhân        |  +-----------------------------+  |
|  | (lá số natal), xem bánh xe lá số...       |                                   |
|  |                                           |                                   |
|  | [ Tạo tài khoản để bắt đầu ]  [ Đọc kiến thức chiêm tinh ]                    |
|  | Nội dung chiêm tinh chỉ mang tính tham khảo.                                  |
|  +-------------------------------------------+                                   |
|                                                                                  |
|  2. XEM TRƯỚC LÁ SỐ (dưới Hero — không ảnh hưởng LCP, không import ChartWheel)   |
|  <h2> Xem trước giao diện lá số trên AstroViet </h2>                             |
|  +----------------------------------------------------------------------------+  |
|  | [ Ảnh mẫu tĩnh Light & Dark xuất bằng Playwright · dữ liệu hư cấu ·        |  |
|  |   loading="lazy" · width/height cố định ]                                  |  |
|  | Caption: Ví dụ minh hoạ · Dữ liệu sinh hư cấu                              |  |
|  +----------------------------------------------------------------------------+  |
|                                                                                  |
|  3. 3 THẺ GIÁ TRỊ CỐT LÕI (3 cột đều, thẻ đặc bg-surface + border-subtle)       |
|  <h2> Những gì bạn làm được với AstroViet </h2>                                  |
|  +----------------------+  +----------------------+  +------------------------+  |
|  | <h3> Tính lá số từ   |  | <h3> Xem bánh xe lá  |  | <h3> Diễn giải cơ bản  |  |
|  | dữ liệu sinh </h3>   |  | số trực quan </h3>   |  | bằng tiếng Việt </h3>  |  |
|  | Swiss Ephemeris,     |  | Bánh xe + bảng hành  |  | Hành tinh theo cung,   |  |
|  | Placidus/Whole Sign. |  | tinh, 12 nhà, góc    |  | và khi đủ dữ liệu,     |  |
|  | Nhà & Cung Mọc...    |  | chiếu chính...       |  | theo nhà & Cung Mọc.   |  |
|  +----------------------+  +----------------------+  +------------------------+  |
|                                                                                  |
|  4. KIẾN THỨC CHIÊM TINH (ngay sau 3 thẻ giá trị · đọc trước không cần đăng ký)  |
|  <h2> Chưa sẵn sàng đăng ký? Đọc trước kiến thức chiêm tinh </h2>                |
|  +--------------------------------------+  +----------------------------------+  |
|  | Đọc ngay 15 bài viết tiếng Việt công |  | • Khái niệm cơ bản               |  |
|  | khai không cần tạo tài khoản...      |  | • Hành tinh                      |  |
|  |                                      |  | • Cung                           |  |
|  | [ Đọc 15 bài viết kiến thức ]        |  | • Nhà                            |  |
|  |                                      |  | • Góc chiếu                      |  |
|  +--------------------------------------+  +----------------------------------+  |
|                                                                                  |
|  5. 4 BƯỚC CÁCH HOẠT ĐỘNG + DẢI TIN CẬY TÀI KHOẢN (<ol> 4 cột trên lg / 2x2 md) |
|  <h2> Bốn bước lập và xem lá số </h2>                                            |
|  +---------------+  +---------------+  +---------------+  +-------------------+  |
|  | 01            |  | 02            |  | 03            |  | 04                |  |
|  | Tạo tài khoản |  | Nhập hồ sơ    |  | Tính và xem   |  | Đọc diễn giải &   |  |
|  | (lưu nhiều hồ |  | sinh ...      |  | lá số ...     |  | kiến thức ...     |  |
|  | sơ & lá số)   |  |               |  |               |  |                   |  |
|  +---------------+  +---------------+  +---------------+  +-------------------+  |
|  [ Lưu nhiều hồ sơ & lá số · Tự xoá tài khoản trong Cài đặt ·                   |
|    Chính sách riêng tư (/privacy) · Điều khoản sử dụng (/terms) ]                |
|                                                                                  |
|  6. CTA CUỐI TRANG + DISCLAIMER ĐẦY ĐỦ (thẻ đặc bg-surface)                      |
|  +----------------------------------------------------------------------------+  |
|  | <h2> Sẵn sàng lập lá số đầu tiên của bạn? </h2>                            |  |
|  | Tạo tài khoản cá nhân để lưu hồ sơ sinh và mở lại lá số bất cứ lúc nào.    |  |
|  |        [ Tạo tài khoản ]    Đã có tài khoản? Đăng nhập                     |  |
|  | -------------------------------------------------------------------------- |  |
|  | Lưu ý về tính chất tham khảo: Nội dung chiêm tinh trên AstroViet chỉ mang  |  |
|  | tính tham khảo và giúp bạn suy ngẫm về bản thân, không phải dự đoán chắc   |  |
|  | chắn tương lai và không thay thế tư vấn y tế, tài chính hay pháp lý...     |  |
|  +----------------------------------------------------------------------------+  |
| </main>                                                                          |
+----------------------------------------------------------------------------------+
| SITE FOOTER (giữ nguyên M2: Kiến thức · Chính sách riêng tư · Điều khoản · Mã)   |
+----------------------------------------------------------------------------------+
```

### 5.2 Wireframe Mobile (`320px` & `375px`)

```text
+-----------------------------------+
| HEADER (h=64px, 0 tràn ngang)     |
| [AstroViet]   [Đăng nhập] [Menu]  |  <- tất cả target ≥44x44px
+-----------------------------------+
| 1. HERO (1 cột, ẩn SVG trang trí) |
| CHIÊM TINH HỌC PHƯƠNG TÂY         |
| <h1> Khám phá bản đồ sao          |
|      phương Tây của bạn </h1>     |
| Subheadline (wrap tự nhiên)       |
| [   Tạo tài khoản để bắt đầu   ]  |  <- full-width, h ≥ 44px
| [    Đọc kiến thức chiêm tinh  ]  |  <- full-width, h ≥ 44px
| Nội dung chiêm tinh chỉ mang tính |
| tham khảo.                        |
+-----------------------------------+
| 2. XEM TRƯỚC LÁ SỐ                |
| [ Ảnh mẫu tĩnh Light/Dark, bo góc,|
|   border, loading="lazy" ]        |
| Ví dụ minh hoạ · Dữ liệu hư cấu   |
+-----------------------------------+
| 3. 3 THẺ GIÁ TRỊ (xếp dọc)        |
| [ Thẻ 1 · bg-surface ]            |
| [ Thẻ 2 · bg-surface ]            |
| [ Thẻ 3 · bg-surface ]            |
+-----------------------------------+
| 4. KIẾN THỨC CHIÊM TINH (1 cột)   |
| Chưa sẵn sàng đăng ký? Đọc trước  |
| 5 nhãn (/knowledge) + nút CTA     |
| [   Đọc 15 bài viết kiến thức  ]  |  <- full-width, h ≥ 44px
+-----------------------------------+
| 5. 4 BƯỚC + DẢI TIN CẬY (xếp dọc) |
| [ 01 Tạo tài khoản ]              |
| [ 02 Nhập hồ sơ sinh ]            |
| [ 03 Tính và xem lá số ]          |
| [ 04 Đọc diễn giải & kiến thức ]  |
| [ Dải tin cậy + /privacy, /terms ]|
+-----------------------------------+
| 6. CTA CUỐI + DISCLAIMER ĐẦY ĐỦ   |
| [       Tạo tài khoản       ]     |  <- full-width, h ≥ 44px
| Đã có tài khoản? Đăng nhập        |  <- min-h 44px
| [ Khối Disclaimer đầy đủ ]        |
+-----------------------------------+
| SITE FOOTER (giữ nguyên M2)       |
+-----------------------------------+
```

### 5.3 Định hướng Thị giác "Dụng cụ thiên văn" & Ràng buộc A11y / Hiệu năng

- **Ngôn ngữ thị giác "dụng cụ thiên văn" (Astronomical Instrument):**
  - Minh hoạ Hero (`AstroIllustration`, `≤ 5 KB`, `aria-hidden="true"`) và họa tiết nền tĩnh dùng các **vòng đồng tâm mảnh + vạch chia độ (degree ticks)** mô phỏng dụng cụ đo thiên văn cổ điển, hoàn toàn **tĩnh** (không animation vô hạn theo `O-M4-12` & `KG-S6-21`).
  - Màu đồng thau (**brass** — `--color-accent-primary` / `--color-auth-orbit-line`) **chỉ dùng cho nét trang trí**; tuyệt đối không dùng làm màu chữ hay nút sáng.
  - Mọi văn bản luôn đặt trên **thẻ đặc `bg-surface`** hoặc nền **`bg-canvas`** (DS §17.4 mục 2); chữ chính `text-primary`, chữ phụ `text-secondary` (cấm `text-muted` cho nội dung cần đọc); CTA dùng token marketing scoped `[data-marketing-layout]` (`O-M4-05`, màu đặc cho hover/pressed).
- **Ảnh Xem trước (`ChartPreview`, khối 2 — Light & Dark):**
  - Xuất 1 lần từ app bằng Playwright trên dữ liệu sinh hư cấu cho cả **Light** và **Dark** theme; lưu tĩnh trong `frontend/public/` và hiển thị đúng bản theo `data-theme` (không import `ChartWheel`, 0 KB JS tăng thêm).
  - Đặt dưới Hero với `loading="lazy"` và `width`/`height` cố định để **không ảnh hưởng LCP/CLS**; đo kích thước pixel & dung lượng file thực tế sau khi xuất trước khi cam kết ngân sách S6.4.4.
- **Responsive `320px`, zoom `200%` & Dấu tiếng Việt trên `og:image`:**
  - Mọi nút CTA đều `min-h-hit-area` (`44px`), nhãn gọn (`≤ 26` ký tự), wrap an toàn ở `320px`; header mobile chỉ gồm `Logo + 1 CTA + Menu (44×44px)` nên không tràn ngang.
  - Kiểm tra riêng độ sắc nét dấu tiếng Việt trên PNG `og:image` (`1200×630`, safe area `630×630`) tại S6.4.3b.

---

## 6. Biên bản Duyệt Copy & Wireframe — Cổng G1 (`S6.4.1b` / `O-M4-01`)

> **Trạng thái hiện tại:** **`APPROVED — G1 PASSED (2026-12-25)`**. Owner đã duyệt toàn bộ `K-01..K-08` và `WF-G1` theo v1.2, chuyển `O-M4-01` sang **`RESOLVED`** và mở cổng triển khai toàn bộ **S6.4.2** (`4.2c`, `4.2a`, `4.2b`, `4.2d`).

| Khối            | Phạm vi                                                                                                                | Điểm Owner đã chốt tại cổng G1                                                                    | Trạng thái duyệt | Ghi chú của Owner           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------- | --------------------------- |
| `K-01`          | Hero (`Eyebrow` cố định, `h1` `"bản đồ sao"`, subheadline `"(lá số natal)"`, 2 nút, 1 dòng disclaimer)                 | Bỏ link Đăng nhập khỏi Hero, giữ eyebrow cố định và câu disclaimer ngắn                           | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `K-02`          | Xem trước lá số (ảnh mẫu tĩnh Light & Dark xuất bằng Playwright từ dữ liệu hư cấu)                                     | Đồng ý triển khai khối Xem trước bằng 2 ảnh mẫu tĩnh Light/Dark dữ liệu giả, xuất bằng Playwright | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `K-03`          | 3 thẻ giá trị cốt lõi                                                                                                  | Giữ `"Swiss Ephemeris"` ở thẻ 1 và câu gọn về Placidus/Whole Sign & Nhà/Cung Mọc                  | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `K-04`          | Kiến thức chiêm tinh _(đặt trước 4 bước)_                                                                              | Tiêu đề `"Chưa sẵn sàng đăng ký? Đọc trước..."`, đúng 5 nhãn `/knowledge`, và test khoá số `15`   | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `K-05`          | 4 bước + Dải tin cậy tài khoản                                                                                         | Gộp `"Vì sao cần tài khoản"` vào Bước 1 + dải tin cậy (kèm ghi nhận `KG-S6-11` go-live)           | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `K-06` & `K-07` | CTA cuối trang + Disclaimer đầy đủ                                                                                     | Câu `"Sẵn sàng lập lá số đầu tiên của bạn?"` và Disclaimer đầy đủ                                 | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `K-08`          | Metadata SEO (`57` / `146` ký tự) & Copy `og:image`                                                                    | Bỏ `"Swiss Ephemeris"` khỏi meta và văn bản trên PNG `1200×630`                                   | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |
| `WF-G1`         | Wireframe 6 khối (`Hero → Xem trước → 3 thẻ → Kiến thức → 4 bước → CTA + Disclaimer`) & hướng "dụng cụ thiên văn" (§5) | Bố cục desktop/mobile 6 khối với Kiến thức đặt trước 4 bước                                       | **`APPROVED`**   | Chấp nhận v1.2 (2026-12-25) |

- **Người duyệt:** Owner (`Hoàng Hải Phúc`)
- **Ngày duyệt:** `2026-12-25`
- **Đối chiếu quyết định `O-M4-02..05` và `O-M4-14`:** Giữ nguyên toàn bộ mặc định đã chốt; ghi nhận mở rộng khối Xem trước (`K-02`, Light & Dark tĩnh xuất bằng Playwright) ước tính tăng ròng ~`1–2h` vẫn nằm trong khung `Recommended 30–35h` (đo dung lượng ảnh thực tế trước khi cam kết S6.4.4).
