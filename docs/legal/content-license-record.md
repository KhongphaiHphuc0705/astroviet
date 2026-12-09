# Content License & Provenance Record (Sprint 6 · M1 · `S6.1.6`)

> **Ngày lập:** 2026-12-09 · **Quyết định căn cứ:** `D-S6-10`, `D-S6-16`, `D-S6-17`, `D-S6-19`
> **Chủ sở hữu bản quyền:** `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)` (`D-S6-19`)
> **Trạng thái:** Technical record complete — chờ Owner xác nhận trong M1 Evidence Matrix (`EC-S6-02`).
>
> **Lưu ý:** Tài liệu này là **rà soát kỹ thuật về ranh giới cấp phép mã nguồn và nội dung**, **không phải tư vấn pháp lý**. Các điểm liên quan hiệu lực thực thi pháp lý độc lập được đánh dấu `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

---

## 1. Mục đích & Nguyên tắc Tách biệt (`D-S6-10`, `D-S6-16`)

Giấy phép **`AGPL-3.0-only`** (`LICENSE`) áp dụng cho **mã nguồn phần mềm** của AstroViet để tuân thủ chuỗi giấy phép của `swisseph-wasm` (`GPL-3.0-or-later`) và nghĩa vụ AGPL §13. Tuy nhiên, AGPL-3.0 chỉ phủ phần mã chương trình; **nội dung biên tập tiếng Việt** (diễn giải lá số và bài viết kiến thức) là tài sản nội dung riêng và được **tách biệt rõ ràng** khỏi giấy phép mã nguồn.

Theo quyết định của Owner (`D-S6-10`, `D-S6-16`):

- **Mã nguồn (Code):** `AGPL-3.0-only`
- **Nội dung biên tập do AstroViet kiểm soát (Editorial Content):** **All Rights Reserved (Bảo lưu mọi quyền)** đối với phần biên tập, tuyển chọn, cấu trúc và diễn đạt của AstroViet.

---

## 2. Phạm vi Nội dung & Kiểm kê Tài sản

### 2.1 Bộ 1 — Ngân hàng Diễn giải Lá số Tiếng Việt (`252` đoạn)

| Trường              | Giá trị xác minh từ repo                                                                                                                                                                                          |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Đường dẫn**       | `backend/prisma/content/interpretations.vi.json`                                                                                                                                                                  |
| **Ngôn ngữ**        | `vi` (Tiếng Việt)                                                                                                                                                                                                 |
| **Phiên bản**       | `1.0` (`status: "Published"`)                                                                                                                                                                                     |
| **Số lượng**        | **252** mục (`PlanetInSign`, `AngleInSign`, `PlanetInHouse`)                                                                                                                                                      |
| **Nguồn gốc**       | `contentSource: "Hybrid"` (biên soạn & hiệu đính có hỗ trợ công cụ)                                                                                                                                               |
| **Xác nhận Owner**  | Đã xác nhận ngày 2026-12-08 (`D-S6-16`): không sao chép tác phẩm bên thứ ba; được tạo và biên tập riêng cho AstroViet.                                                                                            |
| **Chế độ cấp phép** | **All Rights Reserved** — bảo lưu quyền đối với phần biên tập, tuyển chọn và cấu trúc của AstroViet; **không tuyên bố quyền độc quyền vượt quá phần biên tập/tuyển chọn** (do có yếu tố hỗ trợ công cụ `Hybrid`). |

### 2.2 Bộ 2 — Thư viện Kiến thức Chiêm tinh MVP (`15` bài viết tiếng Việt)

| Trường              | Giá trị xác minh từ repo                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Đường dẫn**       | `frontend/src/features/knowledge-base/content/{fundamentals,planets,signs,houses,aspects}/*.md` (5 danh mục × 3 bài = **15 bài**)                                              |
| **Manifest**        | `frontend/src/features/knowledge-base/content/manifest.ts` (được Owner duyệt 15/15 `Approved` ở Sprint F6.6)                                                                   |
| **Nguồn gốc**       | Biên soạn & hiệu đính riêng cho AstroViet (có hỗ trợ công cụ trong quy trình tạo/biên tập)                                                                                     |
| **Xác nhận Owner**  | Đã xác nhận ngày 2026-12-08 (`D-S6-16`): không sao chép tác phẩm bên thứ ba.                                                                                                   |
| **Chế độ cấp phép** | **All Rights Reserved** — bảo lưu quyền đối với phần biên tập, tuyển chọn và trình bày của AstroViet; không tuyên bố quyền vượt quá phạm vi biên tập/tuyển chọn của AstroViet. |

### 2.3 Bộ 3 — Nội dung, Dữ liệu & Tài nguyên Bên thứ ba

Không thuộc sở hữu của AstroViet; tuân theo điều khoản gốc của từng chủ sở hữu (xem chi tiết tại [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md), [swisseph-license-record.md](./swisseph-license-record.md), và [dependency-license-inventory.md](./dependency-license-inventory.md)):

- Dữ liệu thiên văn `.se1` (`1800–2399 CE`) trong `swisseph-wasm@0.1.0`: Astrodienst AG / NASA JPL DE431 (Swiss Ephemeris License).
- 5 file JSON tọa độ tham chiếu test (`backend/tests/fixtures/golden/fixture-001..005.json`): NASA JPL Horizons DE441 (Public Domain — test only).
- Dữ liệu địa danh: GeoNames (`CC-BY-4.0`).
- Dữ liệu ranh giới múi giờ trong `geo-tz`: `timezone-boundary-builder` / OpenStreetMap (`ODbL-1.0`).
- Web fonts tự host (`Newsreader`, `Inter`, `IBM Plex Mono`): `OFL-1.1`.
- Ảnh nền `frontend/src/assets/background/pngtree-15731971.jpg`: **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** (cần Owner xác nhận giấy phép Pngtree hoặc thay thế ở M3 trước go-live).

---

## 3. Cơ chế Cùng tồn tại giữa `AGPL-3.0-only` (Mã) và `All Rights Reserved` (Nội dung) trong Repo Công khai

Do `backend/prisma/content/interpretations.vi.json` (dữ liệu seed) và 15 file Markdown của Knowledge Base nằm trực tiếp trong monorepo công khai phát hành dưới `AGPL-3.0-only`, tài liệu này phân định rõ ranh giới để tránh xung đột với nghĩa vụ phân phối mã nguồn và build/seed:

1. **Phạm vi `AGPL-3.0-only` (Mã nguồn & Hạ tầng):**
   - Bao phủ toàn bộ mã nguồn ứng dụng, engine tính lá số, schema DB, migrations, script seed (`backend/prisma/seed.ts`, `seed-content.ts`), pipeline prerender và các thành phần giao diện (`backend/src/**`, `frontend/src/**` ngoại trừ thư mục nội dung biên tập nêu tại §2.1–§2.2).
2. **Phạm vi `All Rights Reserved` (Dữ liệu Nội dung Biên tập):**
   - Áp dụng riêng cho `backend/prisma/content/interpretations.vi.json` và `frontend/src/features/knowledge-base/content/**/*.md`.
3. **Quyền phân phối cần thiết cho Seed & Build của AstroViet:**
   - Chủ sở hữu (`Hoang Hai Phuc / AstroViet`) cho phép lưu trữ hai bộ nội dung này trong repo để phục vụ quy trình CI/CD, build production (`vite build` + static prerender) và seed cơ sở dữ liệu (`npm run prisma:seed:content`) cho hệ thống AstroViet chính thức, cũng như cho phép đọc/chạy thử cục bộ khi kiểm chứng mã nguồn từ repo.
   - **Không cấp quyền cho bên thứ ba** sao chép, tái xuất bản, phân phối thương mại, hoặc khai thác bộ 252 đoạn diễn giải và 15 bài KB sang sản phẩm/trang web khác khi chưa có chấp thuận bằng văn bản của chủ sở hữu.
4. **Tính độc lập khi Fork mã nguồn `AGPL-3.0-only`:**
   - Kiến trúc AstroViet tách biệt hoàn toàn engine phần mềm khỏi dữ liệu nội dung (nạp qua JSON seed và Markdown manifest). Bất kỳ bên thứ ba nào fork/sử dụng lại mã nguồn AstroViet theo `AGPL-3.0-only` đều có thể thay thế `interpretations.vi.json` và thư mục `knowledge-base/content/` bằng bộ nội dung riêng của họ mà không bị cản trở quyền theo AGPL-3.0.

---

## 4. Tùy chọn Chuyển đổi Giấy phép Nội dung trong Tương lai (`D-S6-10`)

Hiện tại dự án giữ mặc định **All Rights Reserved**. Nếu trong tương lai Owner muốn mở quyền tái sử dụng cộng đồng (ví dụ cho 15 bài viết giáo dục ở Knowledge Base):

- **Phương án 1 (`CC-BY-NC-SA-4.0`):** Cho phép cộng đồng chia sẻ/chuyển thể phi thương mại kèm ghi công AstroViet và chia sẻ tương tự.
- **Phương án 2 (`CC-BY-SA-4.0`):** Cho phép tái sử dụng rộng rãi (kể cả thương mại) kèm ghi công và chia sẻ tương tự.
- Việc chuyển đổi (nếu chọn) chỉ cần cập nhật hồ sơ này, bổ sung file giấy phép nội dung riêng (ví dụ `CONTENT_LICENSE.md`) và ghi rõ trong `README.md` — không ảnh hưởng tới `AGPL-3.0-only` của mã nguồn.

---

## 5. Điểm Chưa Xác Minh Pháp lý (`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`)

| Hạng mục                                                                                                          | Trạng thái                                   | Ghi chú                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mức độ bảo hộ bản quyền theo pháp luật Việt Nam đối với nội dung `Hybrid` (có hỗ trợ công cụ tạo sinh)            | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Hồ sơ đã áp dụng hướng thận trọng (`D-S6-16`: chỉ bảo lưu quyền cho phần biên tập/tuyển chọn); cần tư vấn pháp lý độc lập nếu muốn khởi kiện/đăng ký bản quyền chính thức. |
| Hiệu lực pháp lý của việc đặt file nội dung `All Rights Reserved` chung trong cùng git repository `AGPL-3.0-only` | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Về mặt kỹ thuật đã phân tách ranh giới file và quyền seed/build rõ ràng (§3); cân nhắc tách repo content riêng nếu sau này thương mại hóa quy mô lớn.                      |
