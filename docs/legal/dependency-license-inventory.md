# Production Dependency & Asset License Inventory (Sprint 6 · M1 · `S6.1.2`)

> **Ngày kiểm kê:** 2026-12-09 · **Baseline:** `dev@317fe39` (sau `S6.1.7`, `S6.1.8`, `S6.1.9–11`)
> **Giấy phép dự án mục tiêu:** `AGPL-3.0-only` (`D-S6-17`) · **Bản quyền:** `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)` (`D-S6-19`)
>
> **Lưu ý:** Tài liệu này là rà soát kỹ thuật tự động trích từ `backend/package-lock.json` và `frontend/package-lock.json` (chỉ tính production dependencies, loại trừ `dev: true`), không phải tư vấn pháp lý.

---

## 1. Tóm tắt Phân bổ Giấy phép Production Dependencies

Tổng cộng **281 production packages** (direct + transitive): **153** ở `backend/` và **128** ở `frontend/`.

### 1.1 Backend (`backend/package-lock.json` — 153 prod packages)

| SPDX License       | Số gói | Tương thích `AGPL-3.0-only`   | Ghi chú                                                                  |
| ------------------ | ------ | ----------------------------- | ------------------------------------------------------------------------ |
| `MIT`              | 127    | ✅ Tương thích                | Permissive; giữ copyright/license trong distribution                     |
| `BSD-3-Clause`     | 10     | ✅ Tương thích                | Permissive; giữ copyright/notice (liệt kê ở §2)                          |
| `ISC`              | 7      | ✅ Tương thích                | Permissive (tương đương MIT)                                             |
| `Apache-2.0`       | 4      | ✅ Tương thích                | Tương thích GPLv3/AGPLv3; giữ NOTICE & bản quyền (liệt kê ở §2)          |
| `Unlicense`        | 2      | ✅ Tương thích                | Public domain dedication (`robust-predicates`, `text-encoding`)          |
| `BSD-2-Clause`     | 1      | ✅ Tương thích                | Permissive (`dotenv`)                                                    |
| `0BSD`             | 1      | ✅ Tương thích                | Zero-clause BSD (`tslib`)                                                |
| `GPL-3.0-or-later` | 1      | ✅ Tương thích (có điều kiện) | `swisseph-wasm@0.1.0` — tương thích AGPL-3.0 theo GPLv3 §13 / AGPLv3 §13 |
| **Khác / Unknown** | **0**  | —                             | **Không có gói `GPL-2.0-only`, `SSPL`, `UNLICENSED` hay `UNKNOWN`**      |

### 1.2 Frontend (`frontend/package-lock.json` — 128 prod packages)

| SPDX License       | Số gói | Tương thích `AGPL-3.0-only` | Ghi chú                                                  |
| ------------------ | ------ | --------------------------- | -------------------------------------------------------- |
| `MIT`              | 126    | ✅ Tương thích              | Permissive                                               |
| `ISC`              | 2      | ✅ Tương thích              | Permissive                                               |
| **Khác / Unknown** | **0**  | —                           | **100% permissive (MIT/ISC), không có gói cần ngoại lệ** |

---

## 2. Chi tiết Các Gói Ngoài Nhóm MIT / ISC (Backend — 19 gói)

Mọi gói production không thuộc `MIT` hoặc `ISC` đều đã được kiểm tra từng mục:

| Package                      | Version  | SPDX License       | Loại       | Kết luận kỹ thuật & Nghĩa vụ                                                                                                                                                   |
| ---------------------------- | -------- | ------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `swisseph-wasm`              | `0.1.0`  | `GPL-3.0-or-later` | Direct     | ✅ Tương thích `AGPL-3.0-only` (GPLv3 §13); AGPL đã được chọn trước go-live theo dual-license của Astrodienst AG. Xem `swisseph-license-record.md` & `THIRD_PARTY_NOTICES.md`. |
| `@prisma/client`             | `5.22.0` | `Apache-2.0`       | Direct     | ✅ Tương thích AGPLv3; ghi nhận tại `THIRD_PARTY_NOTICES.md`.                                                                                                                  |
| `swagger-ui-dist`            | `5.32.8` | `Apache-2.0`       | Transitive | ✅ Tương thích AGPLv3 (qua `swagger-ui-express`); ghi nhận tại `THIRD_PARTY_NOTICES.md`.                                                                                       |
| `ecdsa-sig-formatter`        | `1.0.11` | `Apache-2.0`       | Transitive | ✅ Tương thích AGPLv3 (qua `jsonwebtoken`/`jws`); ghi nhận tại `THIRD_PARTY_NOTICES.md`.                                                                                       |
| `@scarf/scarf`               | `1.4.0`  | `Apache-2.0`       | Transitive | ✅ Tương thích AGPLv3 (qua `geo-tz` / dependency chain); ghi nhận tại `THIRD_PARTY_NOTICES.md`.                                                                                |
| `dotenv`                     | `16.6.1` | `BSD-2-Clause`     | Direct     | ✅ Permissive; tương thích AGPLv3.                                                                                                                                             |
| `qs`                         | `6.16.2` | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `express`); tương thích AGPLv3.                                                                                                                             |
| `pbf`                        | `3.3.0`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `geo-tz`); tương thích AGPLv3.                                                                                                                              |
| `ieee754`                    | `1.2.1`  | `BSD-3-Clause`     | Transitive | ✅ Permissive; tương thích AGPLv3.                                                                                                                                             |
| `buffer-equal-constant-time` | `1.0.1`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `jsonwebtoken`); tương thích AGPLv3.                                                                                                                        |
| `shapefile`                  | `0.6.6`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `geo-tz` chain); tương thích AGPLv3.                                                                                                                        |
| `array-source`               | `0.0.4`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `shapefile`); tương thích AGPLv3.                                                                                                                           |
| `file-source`                | `0.6.1`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `shapefile`); tương thích AGPLv3.                                                                                                                           |
| `path-source`                | `0.1.3`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `shapefile`); tương thích AGPLv3.                                                                                                                           |
| `slice-source`               | `0.4.1`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `shapefile`); tương thích AGPLv3.                                                                                                                           |
| `stream-source`              | `0.3.5`  | `BSD-3-Clause`     | Transitive | ✅ Permissive (qua `shapefile`); tương thích AGPLv3.                                                                                                                           |
| `robust-predicates`          | `3.0.3`  | `Unlicense`        | Transitive | ✅ Public domain dedication; tương thích hoàn toàn.                                                                                                                            |
| `text-encoding`              | `0.6.4`  | `Unlicense`        | Transitive | ✅ Public domain dedication; tương thích hoàn toàn.                                                                                                                            |
| `tslib`                      | `2.8.1`  | `0BSD`             | Transitive | ✅ Zero-clause BSD; tương thích hoàn toàn.                                                                                                                                     |

---

## 3. Kiểm kê Dịch vụ ngoài, Dữ liệu & Tài nguyên tĩnh (Assets / Fonts)

| Thành phần                                                 | Vị trí / Sử dụng                                                                               | Giấy phép / Điều khoản                                                              | Trạng thái & Hành động                                                                                                                                                                                                                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GeoNames WebService API**                                | `backend/.../geonames-location-search.adapter.ts`                                              | `CC-BY-4.0`                                                                         | ✅ Đã ghi nhận trong `THIRD_PARTY_NOTICES.md`; bổ sung ghi công UI ở footer trong `S6.1.3`.                                                                                                                                                                      |
| **`geo-tz` + `timezone-boundary-builder` (OSM data)**      | `backend/.../geo-tz-timezone.adapter.ts` (`geo-tz@8.1.8`)                                      | Code `MIT` · Boundary data `ODbL-1.0`                                               | ✅ Đã ghi nhận nguồn OpenStreetMap / `timezone-boundary-builder` trong `THIRD_PARTY_NOTICES.md`.                                                                                                                                                                 |
| **Fonts tự host (`Newsreader`, `Inter`, `IBM Plex Mono`)** | `frontend/public/fonts/` (tải qua `frontend/download-fonts.js`)                                | `OFL-1.1` (SIL Open Font License 1.1)                                               | ✅ Hợp lệ cho web self-hosting; đã ghi nhận chủ sở hữu & giấy phép trong `THIRD_PARTY_NOTICES.md`.                                                                                                                                                               |
| **NASA JPL Horizons DE441 JSON fixtures**                  | `backend/tests/fixtures/golden/fixture-001..005.json` (test only)                              | Public Domain (U.S. Government work)                                                | ✅ Chỉ dùng trong test; không có file nhị phân DE441 trong repo.                                                                                                                                                                                                 |
| **`frontend/src/assets/background/pngtree-15731971.jpg`**  | _(Đã xoá khỏi `HEAD` và xoá sạch khỏi toàn bộ lịch sử git; trước đây import tại `AuthLayout`)_ | **Pngtree Stock License (không cho phép tái phân phối file thô trong repo public)** | ✅ **RESOLVED (`KG-S6-09`):** Đã thay bằng nền CSS thuần tự viết trong `AuthLayout` và chạy `git filter-repo --invert-paths` xoá sạch khỏi toàn bộ lịch sử git của `main`, `dev`, và tags `v0.3.0`/`v0.4.0`/`v0.5.0` (`0` object còn sót trong branches & tags). |
| **`frontend/src/assets/hero.png`, `vite.svg`**             | Template assets còn trong `frontend/src/assets/` (không import)                                | Vite template / chưa sử dụng                                                        | ℹ️ Không được import trong bundle production; nên dọn dẹp trong M3/M4.                                                                                                                                                                                           |

---

## 4. Kết luận Rà soát `S6.1.2`

1. **Dependencies phần mềm (281 gói production):** **0 xung đột giấy phép** với `AGPL-3.0-only`.
2. **Swiss Ephemeris:** Đã hoàn tất kiểm tra provenance thực tế (`swisseph-wasm@0.1.0`, C core `2.10.03`, 3 file `.se1` giai đoạn `1800–2399 CE`). Dưới mô hình dual-license của Astrodienst AG (**AGPL** vs **Professional License**), **AGPL (`AGPL-3.0-only`) đã được chọn trước go-live**; monetization không tự kích hoạt giấy phép trả phí miễn là giữ toàn bộ dự án dưới AGPL (hoặc tương thích) và công khai mã nguồn. _(Rà soát kỹ thuật, không phải tư vấn pháp lý; xem thêm lưu ý về file seed `All Rights Reserved` tại `content-license-record.md` §5.)_
3. **Tài sản tĩnh (`KG-S6-09`):** Ảnh `pngtree-15731971.jpg` đã bị xoá khỏi `HEAD` và thay bằng nền CSS thuần trong `AuthLayout`; lưu ý lịch sử git công khai ghi nhận tại `Sprint_6_Known_Gaps_Registry.md`.
