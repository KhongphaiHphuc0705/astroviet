# Sprint 6 · M1 — Licensing, Compliance & Security Hardening · Milestone Plan

| Trường | Giá trị |
|---|---|
| Phiên bản | v1.2 (đã đối chiếu mã `dev@6d0b196`; toàn bộ quyết định §4 `D-S6-M1-01..07`, `OQ-S6-12`/`D-S6-19` và `OQ-S6-13`/`D-S6-20` đã chốt ngày 2026-12-08; sẵn sàng triển khai) |
| Ngày | 2026-12-08 (v1.0: 2026-12-05) |
| Thuộc | `Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` v1.1 |
| Baseline git | `main` = `e5de655` (tag `v0.5.0`), `dev` = `6d0b196` |
| Nhánh làm việc | `dev` (cập nhật `main` sau khi Owner sign-off milestone) |
| Vòng đời file | **Tạm thời**: xoá sau khi M1 đóng; chỉ giữ `archive/sprint-6/Sprint_6_M1_Exit_Criteria_Evidence_Matrix.md` |
| Tiêu chí thoát | Nhóm A: EC-S6-01, EC-S6-02 · Nhóm B: EC-S6-03, EC-S6-04 (D-S6-08) |

> v1.1 đã đối chiếu với bản clone `dev@6d0b196` (cấu trúc `backend/`, `frontend/`, `docs/`; manifest; README; `app.ts`; kết quả audit tái lập từ lockfile). Chi tiết file cụ thể bên trong `src/` vẫn phải khảo sát ở từng task trước khi sửa. Phần pháp lý chỉ là rà soát kỹ thuật, không phải tư vấn pháp lý.

---

## 1. Mục tiêu và phạm vi

**Mục tiêu:** (A) repo hợp lệ về giấy phép và nghĩa vụ ghi công; (B) backend có chống lạm dụng cơ bản và dependency không còn lỗ hổng nghiêm trọng đã biết.

**Trong phạm vi:** `LICENSE`, SPDX, provenance audit, kiểm kê giấy phép dependency, liên kết mã nguồn và attribution trong UI, README/roadmap, hồ sơ giấy phép nội dung, xác minh audit dependency, rate limiting, `trust proxy`, giảm tải GeoNames, cổng audit CI (tuỳ chọn).

**Ngoài phạm vi (để milestone khác):** Privacy/Terms và consent (M2), redesign (M3), host/domain (M5), cấu hình proxy thực tế và Redis (M5/M6), tag và bump `0.6.0` (M7).

---

## 2. Đầu vào và mâu thuẫn cần giải quyết

| Điểm | Chi tiết | Xử lý |
|---|---|---|
| Audit | Số 0 vulnerabilities là do chạy ở gốc repo, nơi `package-lock.json` chỉ là bản rỗng. Từng package (`--omit=dev`): BE 6 (critical `proxy-addr`; high `zod`, `zod-to-openapi`, `body-parser`, `compression`; moderate `qs`), FE 6 (high `axios`, `follow-redirects`, `react-router`, `zod`; moderate `react-router-dom`, `fast-uri`). Full audit: BE 31 (8 critical), FE 25 (4 critical) | S6.1.0 ghi lại; S6.1.7/8 xử lý; D-S6-15 |
| License | README ghi MIT và dẫn tới file `LICENSE` không tồn tại; `backend/package.json` và `frontend/package.json` chưa có trường `license`; dự án đã chốt `AGPL-3.0-only` | S6.1.1, S6.1.5 |
| Roadmap | README (dòng ~281) còn ghi "Sprint 5 — Knowledge Base"; "Rate Limiting" ở mục roadmap (dòng ~298) | S6.1.5 theo D-S6-09, cùng KG-F6-24 |
| Nội dung | AGPL chỉ phủ mã; 252 đoạn diễn giải và 15 bài KB cần hồ sơ riêng | S6.1.6, OQ-S6-10 |

---

## 3. Task

### S6.1.0 `[DOC]` Baseline re-audit

- Clone sạch `dev@6d0b196` (hoặc `git status` sạch), `npm ci` ở từng package.
- Ghi vào matrix, **tách riêng backend / frontend / root**: `node -v`, `npm -v`, lint, typecheck, `format:check`, build, test (số file/số test), `npm audit --omit=dev`, và `npm audit` đầy đủ (kể cả devDependencies, chỉ để tham khảo).
- Ghi phiên bản đang cài của: `proxy-addr`, `zod`, `@asteasolutions/zod-to-openapi` (hoặc tên gói thực tế), `body-parser`, `compression`, `axios`, `follow-redirects`, `react-router` (`npm ls <gói>`).
- Đối chiếu với `Summary.md`. Đã biết: audit ở gốc repo cho 0 vì `package-lock.json` gốc rỗng (OQ-S6-13: xoá hay giữ kèm ghi chú). Matrix ghi rõ lệnh phải chạy trong `backend/` và `frontend/`.
- **Đầu ra:** bảng baseline trong matrix; trả lời OQ-S6-09.
- **Người chạy:** Owner (cần Postgres/Prisma cho test BE); Claude đọc log và đối chiếu.

### Nhóm A — Giấy phép & tuân thủ

**S6.1.1 `[DOC]` LICENSE và SPDX**
- Thêm `LICENSE` (văn bản chuẩn AGPL-3.0) ở gốc repo.
- Thêm trường `"license": "AGPL-3.0-only"` (D-S6-17) vào `backend/package.json` và `frontend/package.json` (hiện chưa có). Repo hiện không có `package.json` ở gốc nên không thêm ở gốc, trừ khi OQ-S6-13 quyết định khác.
- Dòng bản quyền trong `LICENSE` header/`NOTICE`/README theo OQ-S6-12 (còn chờ Owner chọn một trong hai dòng).
- Lưu ý tương thích: wrapper `swisseph-wasm` là `GPL-3.0-or-later` (README đã ghi); kết hợp với `AGPL-3.0-only` là hợp lệ theo điều khoản kết hợp GPLv3/AGPLv3; S6.1.2 vẫn phải xác nhận không có dependency nào ngoài vùng tương thích (ví dụ GPL-2.0-only).
- **Chấp nhận khi:** `LICENSE` có mặt, 2 `package.json` khớp nhau, README không còn ghi MIT hay dẫn tới file không tồn tại.

**S6.1.2 `[DOC]` Provenance audit và kiểm kê giấy phép**
- Hoàn tất `docs/legal/swisseph-license-record.md` (đổi trạng thái khỏi "Pending provenance audit — blocking production go-live"). Ghi:
  - Gói `swisseph-wasm`: phiên bản, `license` trong manifest, repo nguồn, file LICENSE trong tarball, nơi build ra WASM và phiên bản Swiss Ephemeris tương ứng.
  - Giấy phép Swiss Ephemeris (AGPL hoặc giấy phép thương mại của Astrodienst) và cách dự án thoả điều kiện (dự án phát hành AGPL).
  - File ephemeris đóng gói/được nạp (nếu có): nguồn và điều khoản.
  - DE441 chỉ dùng cho golden test (ghi rõ có hay không được phân phối trong repo).
  - Tương thích giấy phép giữa wrapper và AGPL-3.0 (kết luận kỹ thuật, ghi người xác nhận).
- Kiểm kê giấy phép toàn bộ dependency production (BE+FE) bằng công cụ liệt kê giấy phép; đánh dấu mọi gói không phải MIT/ISC/BSD/Apache/AGPL-tương thích để Owner xem xét.
- **Chấp nhận khi:** record không còn trạng thái blocking; bảng kiểm kê đính kèm; mọi gói "cần xem xét" đã có kết luận hoặc `ACCEPTED GAP` do Owner ký.

**S6.1.3 `[FE]` Liên kết mã nguồn và attribution**
- Khảo sát: tìm kiếm tên file trong `frontend/src` không thấy file footer riêng; có thể footer chưa tồn tại hoặc nằm trong layout. Nếu chưa có, tạo footer tối thiểu dùng chung trong Layout (nằm trong phạm vi M1 vì là nghĩa vụ giấy phép; M3 sẽ thiết kế lại). Thêm: liên kết "Mã nguồn" tới repo (nghĩa vụ AGPL §13 cho dịch vụ truy cập qua mạng) và ghi công GeoNames (CC-BY).
- Nếu không đủ chỗ ở footer, dùng khối "Ghi công/Giấy phép" gọn; **không** tạo route mới ở M1 (route Privacy/Terms thuộc M2; có thể gộp vào đó nếu Owner muốn).
- Test component: footer có link repo đúng URL và attribution; E2E chỉ cần smoke (link tồn tại).
- **Chấp nhận khi:** hiển thị trên mọi trang dùng chung Layout, đạt a11y (link có tên, focus visible), test xanh.

**S6.1.4 `[DOC]` Mã nguồn backend công khai và thông báo bên thứ ba**
- Xác minh repo công khai chứa cả backend và frontend, hoặc ghi rõ vị trí mã backend nếu ở nơi khác; README nêu đường dẫn.
- Thêm `THIRD_PARTY_NOTICES` (hoặc mục trong `NOTICE`) cho các thành phần yêu cầu ghi công (GeoNames, Swiss Ephemeris, font/asset nếu có).
- **Chấp nhận khi:** người ngoài từ README tìm được mã nguồn của toàn bộ dịch vụ.

**S6.1.5 `[DOC]` Đồng bộ README và roadmap**
- Mục License (AGPL-3.0), trạng thái frontend (không còn "Planned"), Known Issues, rate limiting (chuyển khỏi roadmap khi S6.1.9 xong).
- Roadmap Knowledge Base: ghi đúng câu theo D-S6-09: "Knowledge Base MVP đã hoàn tất ở Frontend Sprint F6. Backend/CMS không thuộc phạm vi MVP."
- Xử lý KG-F6-24 cùng đợt (đọc nội dung KG này trong registry F6 trước khi sửa).
- **Chấp nhận khi:** README không mâu thuẫn với `LICENSE`, `package.json`, và `Summary`/CHANGELOG.

**S6.1.6 `[DOC]` Hồ sơ giấy phép nội dung**
- Tạo `docs/legal/content-license-record.md`: phạm vi (252 đoạn diễn giải; 15 bài KB; nội dung bên thứ ba), nguồn gốc/quyền của từng bộ (theo D-S6-16: Owner đã xác nhận nội dung không sao chép tác phẩm bên thứ ba; ghi rõ nguồn gốc `Hybrid`/có hỗ trợ công cụ và không tuyên bố quyền vượt quá phần biên tập/tuyển chọn của AstroViet), điều khoản mặc định "bảo lưu mọi quyền" theo D-S6-10, quyền cần thiết để phân phối seed/build (seed nằm trong repo công khai nên cần nêu rõ cách hai điều này cùng tồn tại với AGPL của mã), và ghi chú nếu Owner sau này muốn chuyển sang Creative Commons.
- **Chấp nhận khi:** hồ sơ có đủ các mục trên; điểm Owner chưa xác nhận ghi `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`. Đây là rà soát kỹ thuật, không phải tư vấn pháp lý.

### Nhóm B — Bảo mật

**S6.1.7 `[BE][FE]` Xử lý dependency production (có bản sửa, đã xác nhận)**
- Backend, nâng không phá vỡ (một commit/nhóm, chạy lint/typecheck/test sau mỗi nhóm): `proxy-addr` (critical, transitive qua `express` — dùng `npm audit fix` hoặc nâng `express` 4.x trong cùng major), `body-parser`, `compression` (direct, ^1.7.4 → ≥1.8.2), `qs`.
- Frontend, nâng không phá vỡ (`npm audit fix` đủ): `axios` (direct), `follow-redirects`, `react-router`/`react-router-dom` (direct), `zod` (đã ở major 4, chỉ nâng lên ≥4.6.6), `fast-uri`. Không dùng `--force`.
- Sau khi nâng `proxy-addr`/`express`: chạy lại các test liên quan IP/`trust proxy` (S6.1.10).
- **Chấp nhận khi:** `npm audit --omit=dev` trong `backend/` chỉ còn các mục thuộc S6.1.8 (zod, zod-to-openapi) và trong `frontend/` về 0 high/critical; `npm ls` ghi lại; test xanh.

**S6.1.7b `[BE][FE]` Phân loại lỗ hổng devDependencies**
- Full audit: backend 31 (8 critical), frontend 25 (4 critical). Critical dev-only gồm `vitest` + `@vitest/coverage-v8` + `tinypool` (backend), `eslint-plugin-boundaries` + `@boundaries/elements`, `cross-spawn`, `handlebars` (cả hai).
- Phân loại từng gói: có bản sửa không phá vỡ → nâng; cần nâng major của công cụ test/lint → đánh giá chi phí; không đi vào build/production → `ACCEPTED GAP` có lý do (KG-S6-08). Ưu tiên công cụ chạy trên CI hoặc máy dev nhận input ngoài.
- Không nằm trong EC-S6-03 (`--omit=dev`) nhưng phải có kết luận trong matrix.
- **Chấp nhận khi:** mỗi gói critical có trạng thái (đã nâng / ACCEPTED GAP kèm lý do).

**S6.1.8 `[BE]` Nâng major Zod (bắt buộc cho backend)**
- Hiện trạng: `zod` ^3.23.8 và `@asteasolutions/zod-to-openapi` ^7.3.0; bản sửa là `zod` ≥4.6.7 và `zod-to-openapi` 9.x (đều major). Backend có 31 file import zod, 14 file dùng `zod-to-openapi` (gồm các lời gọi `extendZodWithOpenApi`).
- Task riêng (D-S6-08), commit riêng để revert nguyên khối:
  - Trước khi nâng: sinh và lưu bản OpenAPI hiện tại làm mốc (`docs/api` hoặc artifact), lưu ví dụ response/validation error của các endpoint chính.
  - Nâng, sửa API thay đổi của zod 4 và zod-to-openapi 9; sinh lại OpenAPI và `diff` với mốc; mọi khác biệt phải giải thích được.
  - Kiểm thử hợp đồng: validation error shape (đang được FE ánh xạ qua `ErrorCode`/`error-messages.ts`) không đổi; Swagger UI tải được; FE (zod 4) và BE dùng cùng phiên bản major.
  - Thử rollback bằng `git revert` trên nhánh tạm.
- **Chấp nhận khi:** `npm audit --omit=dev` trong `backend/` hết high/critical; full test BE xanh; OpenAPI diff được duyệt; E2E real-backend của FE xanh (Owner dán log).

**S6.1.9 `[BE][FE]` Rate limiting (G-05)**
- Cơ chế: middleware rate limit in-memory (D-S6-12), một instance, không dùng store ngoài.
- Nhóm giới hạn **đề xuất** (cần Owner xác nhận §4):

| Nhóm | Endpoint | Khoá | Ngưỡng đề xuất |
|---|---|---|---|
| Auth nhạy cảm | `POST /auth/login` | IP, thêm theo email | 10 lần / 15 phút |
| Đăng ký | `POST /auth/register` | IP | 5 lần / giờ |
| Làm mới phiên | `POST /auth/refresh` | IP | 60 lần / 15 phút |
| Tính lá số | `POST /charts/natal` | IP (và user nếu đã đăng nhập) | 30 lần / phút |
| Tìm địa điểm | `GET /locations/search` | IP | 30 lần / phút |

- Phản hồi: HTTP 429, mã lỗi mới trong `ErrorCode` (ví dụ `RATE_LIMITED`), header `Retry-After`; cập nhật OpenAPI.
- Frontend: thêm thông điệp tiếng Việt vào `error-messages.ts`; đảm bảo interceptor làm mới token **không lặp vô hạn** khi `/auth/refresh` trả 429; form đăng nhập hiển thị lỗi 429 rõ ràng.
- `/live` và `/ready` không bị giới hạn (health check).
- Giới hạn đã biết (ghi KG-S6-07): bộ đếm mất khi restart, không chia sẻ giữa nhiều worker/replica (D-S6-12).
- Test: unit/integration chứng minh vượt ngưỡng → 429 và hết cửa sổ → hợp lệ trở lại; test khoá theo IP không cho một IP chiếm hạn mức của IP khác; FE test thông điệp 429.
- **Chấp nhận khi:** các nhóm trên có test xanh; OpenAPI khớp; README ghi hành vi.

**S6.1.10 `[BE]` Cấu hình `trust proxy`**
- Hiện trạng đã xác nhận: `backend/src/app.ts` đặt cứng `app.set('trust proxy', 1)`. Khi backend bị truy cập trực tiếp (ví dụ `docker-compose.prod.yml` đang mở thẳng cổng 3000), client có thể giả `X-Forwarded-For` để lách rate limit theo IP.
- Đổi thành cấu hình bằng biến môi trường (mặc định **không** tin proxy; một proxy = `1`); tài liệu hoá giá trị cho các kiến trúc. Giá trị cuối chốt ở M6 theo host đã chọn.
- Test: với `X-Forwarded-For` giả, limiter chỉ tin header khi cấu hình bật.
- **Chấp nhận khi:** test chứng minh cả hai trạng thái; không giá trị mặc định nào cho phép giả mạo IP.

**S6.1.11 `[BE]` Giảm tải GeoNames**
- Khảo sát cách gọi hiện tại và hạn mức tài khoản GeoNames đang dùng.
- Đề xuất: cache kết quả tìm kiếm ngắn hạn (theo chuỗi truy vấn chuẩn hoá) kèm giới hạn kích thước; nếu Owner không muốn thêm cache ở M1, ghi Known Gap và dựa vào rate limit S6.1.9.
- **Chấp nhận khi:** cache có test hit/miss/hết hạn, hoặc KG được Owner duyệt.

**S6.1.12 `[OPS]` (tuỳ chọn, cần Owner duyệt) Cổng audit trong CI**
- Thêm bước `npm audit --omit=dev --audit-level=high` vào CI hoặc workflow riêng theo lịch; quyết định chặn merge hay chỉ cảnh báo.
- Cân nhắc cấu hình cập nhật phụ thuộc tự động (ví dụ Dependabot) với nhóm cập nhật nhỏ.
- **Chấp nhận khi:** workflow chạy xanh trên `dev`, hoặc Owner ghi "không làm" vào matrix.

### S6.1.13 `[DOC]` Đóng milestone

- Viết Evidence Matrix, cập nhật Known Gaps, ghi evidence commit và CI run xanh, xoá file plan này, lưu matrix vào `archive/sprint-6/`.

---

## 4. Quyết định cần Owner xác nhận trước khi viết code

| ID | Nội dung | Đề xuất |
|---|---|---|
| D-S6-M1-01 | Ngưỡng rate limit (bảng ở S6.1.9) | Dùng đề xuất; điều chỉnh sau khi đo ở staging |
| D-S6-M1-02 | Khoá giới hạn login: chỉ IP hay IP + email | IP + email (chống brute-force nhắm một tài khoản); chấp nhận rằng key email lưu trong RAM chỉ để đếm |
| D-S6-M1-03 | Cache GeoNames ở M1 hay để Known Gap | Cache TTL ngắn nếu khảo sát thấy gọi lặp; nếu không, KG |
| D-S6-M1-04 | Liên kết mã nguồn và attribution đặt ở footer (không route mới) | Footer; chuyển sang trang riêng nếu M2/M3 muốn |
| D-S6-M1-05 | S6.1.12 (CI audit gate/Dependabot): làm hay không; chặn merge hay cảnh báo | Làm ở dạng cảnh báo trước; cân nhắc chặn sau khi ổn định |
| D-S6-M1-06 | Thứ tự thực hiện (§6): làm nhóm A trước hay song song | Làm S6.1.0 trước, rồi A và B xen kẽ theo §6 |

**Trạng thái (2026-12-08): Toàn bộ `D-S6-M1-01…07` và 2 câu hỏi mở cuối đã được Owner chốt:**

| ID | Nội dung | Quyết định đã chốt |
|---|---|---|
| D-S6-M1-07 | S6.1.7b: nâng hay ACCEPTED GAP cho critical ở devDependencies | **ĐÃ CHỐT (theo mặc định):** Nâng nếu không phá vỡ; công cụ test/lint cần major thì ghi KG-S6-08 với lý do, trừ khi gói chạy trên CI với input ngoài |
| D-S6-19 (`OQ-S6-12`) | Dòng bản quyền trong `LICENSE`/`NOTICE`/README | **ĐÃ CHỐT:** `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)` |
| D-S6-20 (`OQ-S6-13`) | Xử lý `package-lock.json` rỗng ở gốc repo | **ĐÃ CHỐT:** Xoá `package-lock.json` rỗng ở gốc repo **trước S6.1.0** |

*(Không còn câu hỏi mở chặn triển khai M1.)*

---

## 5. Evidence Matrix (khung)

| EC | Tiêu chí | Lệnh/bằng chứng | Người chạy | Trạng thái |
|---|---|---|---|---|
| EC-S6-01 | `LICENSE` AGPL-3.0; SPDX nhất quán; README đúng; liên kết mã nguồn + attribution trong UI | `ls LICENSE`; `grep license` trong 3 `package.json`; test footer; ảnh chụp footer | Claude đọc repo + Owner chụp | _chưa chạy_ |
| EC-S6-02 | Provenance audit hoàn tất; record hết blocking; kiểm kê giấy phép | Nội dung `swisseph-license-record.md`; bảng kiểm kê | Owner xác nhận | _chưa chạy_ |
| EC-S6-03 | `npm audit --omit=dev` từng package sạch critical/high có bản sửa; OQ-S6-09 giải quyết | Log audit BE, FE, root; `npm ls` | Owner | _chưa chạy_ |
| EC-S6-04 | Rate limit cho 5 nhóm endpoint, 429 + `Retry-After`; `trust proxy` đúng | Kết quả test BE; test FE 429; OpenAPI diff | CI + Owner | _chưa chạy_ |
| EC-S6-05* | Toàn bộ lint/typecheck/format/build/test BE+FE không thấp hơn baseline S6.1.0 | Log đầy đủ trước/sau; CI run | CI + Owner | _chưa chạy_ |

\*Tiêu chí chung của milestone (regression), không thuộc danh sách EC-S6 cấp sprint; ghi trong matrix M1.

Trạng thái chỉ dùng: `PASS` · `PASS WITH KNOWN GAPS` · `ACCEPTED GAP` · `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`. Lệnh cần Postgres/Prisma/Docker do Owner chạy và dán log; "Claude chạy được" và "Owner xác nhận" là hai sự kiện tách biệt.

---

## 6. Thứ tự thực hiện đề xuất

0. **Tiền S6.1.0 (`D-S6-20` / `OQ-S6-13`):** Chuyển sang nhánh `dev` (nếu đang ở `main`) và **xoá `package-lock.json` rỗng ở gốc repo** trước khi chạy baseline.
1. S6.1.0 baseline (và xác nhận lại OQ-S6-09 sau khi xoá lockfile gốc).
2. S6.1.7 + S6.1.7b + S6.1.8 (nâng dependency prod & phân loại devDeps & nâng major Zod BE), vì nâng dependency ảnh hưởng mọi bước sau.
3. S6.1.9 → S6.1.10 → S6.1.11 (rate limit, `trust proxy`, GeoNames).
4. S6.1.1 → S6.1.2 → S6.1.4 (giấy phép, provenance audit, thông báo bên thứ ba).
5. S6.1.3 (UI footer), S6.1.5 (README), S6.1.6 (hồ sơ nội dung theo `D-S6-16`).
6. S6.1.12 (cổng audit CI dạng cảnh báo theo `D-S6-M1-05`), rồi S6.1.13.

Mỗi bước một nhóm commit nhỏ trên `dev`, đúng convention tiền tố (`[feat]`, `[fix]`, `[docs]`, `[chore]`…), chạy lại test sau mỗi nhóm.

---

## 7. Rủi ro và Known Gap dự kiến

| Rủi ro / KG | Giảm thiểu |
|---|---|
| Audit chạy nhầm thư mục gốc (lockfile rỗng) cho kết quả 0 | S6.1.0 ghi rõ lệnh chạy trong `backend/` và `frontend/`; OQ-S6-13 |
| Nâng major Zod (31 file, 14 dùng zod-to-openapi) làm đổi hợp đồng API/OpenAPI | S6.1.8 tách riêng, có mốc OpenAPI và diff, rollback bằng commit riêng |
| Rate limit chặn nhầm người dùng sau proxy (mọi người cùng một IP) | S6.1.10: mặc định không tin proxy; cấu hình đúng ở M6; test XFF |
| Interceptor FE lặp vô hạn khi `/auth/refresh` trả 429 | Test FE riêng cho nhánh này |
| Giới hạn đếm mất khi restart / nhiều replica | KG-S6-07; chốt store chung ở M5/M6 nếu cần |
| Provenance audit không kết luận được | `ACCEPTED GAP` có điều kiện do Owner ký, hoặc tư vấn pháp lý bên ngoài |
| Nội dung seed công khai trong repo nhưng bảo lưu quyền | S6.1.6 ghi rõ cách hai giấy phép cùng tồn tại; Owner chốt OQ-S6-10 |
| Không chạy được E2E/Prisma/Docker trong sandbox của Claude | Owner chạy và dán log; matrix ghi rõ người chạy |
| `trust proxy` đặt cứng bằng `1` trong `app.ts` cho phép giả IP khi backend bị truy cập trực tiếp | S6.1.10: cấu hình bằng env, mặc định tắt; chốt giá trị ở M6 |
