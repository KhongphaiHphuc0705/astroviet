# Swiss Ephemeris License & Provenance Record

> **Audit Status (Sprint 6 · M1 — 2026-12-09):** ✅ **TECHNICAL PROVENANCE AUDIT COMPLETED** (không còn trạng thái blocking go-live về mặt kiểm kê kỹ thuật). Chờ Owner ký xác nhận cuối trong M1 Evidence Matrix (`EC-S6-02`).
>
> **Lưu ý:** Tài liệu này là **rà soát kỹ thuật** về nguồn gốc mã nguồn, gói phần mềm, dữ liệu thiên văn và tương thích giấy phép — **không phải tư vấn pháp lý**.

---

## Field 1 — Package Name

- **Package name (npm):** `swisseph-wasm`
- **npm registry:** https://www.npmjs.com/package/swisseph-wasm
- **Source repository:** https://github.com/prolaxu/swisseph-wasm

## Field 2 — Exact Version Pinned

- **Version:** `0.1.0`
- **Pin strategy:** Exact pin (`"swisseph-wasm": "0.1.0"`, không dùng `^` hay `~`) — đảm bảo tính tất định (determinism) cho `engineVersion` constant `chart-engine-v0.2.0+swisseph-wasm-0.1.0`.
- **Source:** `backend/package.json` & `backend/package-lock.json`.

## Field 3 — Package License (npm wrapper)

- **SPDX License declared in `package.json`:** `GPL-3.0-or-later`
- **Copyright holder:** `Copyright (C) 2024 prolaxu`
- **Maintainer:** `prolaxu` (https://github.com/prolaxu)
- **Tarball `LICENSE` file:** Có mặt trực tiếp trong `backend/node_modules/swisseph-wasm/LICENSE` (1,498 bytes — trích nguyên văn ở Field 4).

## Field 4 — Upstream Swiss Ephemeris License (Astrodienst AG)

**License Extract (verified verbatim from `backend/node_modules/swisseph-wasm/LICENSE`):**

> GNU GENERAL PUBLIC LICENSE
> Version 3, 29 June 2007
>
> Copyright (C) 2024 prolaxu
>
> ADDITIONAL TERMS FOR SWISS EPHEMERIS
>
> This software is a JavaScript wrapper around the Swiss Ephemeris library.
> The Swiss Ephemeris is subject to the following license terms:
>
> Swiss Ephemeris License:
>
> - For non-commercial use: Free under GNU General Public License
> - For commercial use: Requires a commercial license from Astrodienst AG
>
> Astrodienst AG, Dammstrasse 23, CH-8702 Zollikon, Switzerland
> Email: swisseph@astro.com · Website: https://www.astro.com/swisseph/
>
> "This wrapper library (swisseph-wasm) is provided under GPL-3.0-or-later,
> but commercial use may require additional licensing for the underlying
> Swiss Ephemeris calculations."

**Upstream Swiss Ephemeris Dual-License (Astrodienst AG):**

- **Open-source / Non-commercial:** Miễn phí theo giấy phép GPL/AGPL (từ Swiss Ephemeris 2.10+, Astrodienst AG chuyển nhánh open-source sang AGPL-3.0-or-later).
- **Commercial / Closed-source:** Yêu cầu mua Swiss Ephemeris Commercial License trực tiếp từ Astrodienst AG.

## Field 5 — WASM / Core Provenance (Verified 2026-12-09)

- **Underlying Swiss Ephemeris C Library Version:** **`2.10.03`** (xác minh trực tiếp tại runtime bằng `swe.version()` từ `swisseph-wasm@0.1.0`).
- **Build Artifacts trong npm tarball (`backend/node_modules/swisseph-wasm/wasm/`):**
  - `swisseph.wasm` (`561,871` bytes) — WebAssembly binary biên dịch từ Swiss Ephemeris C `2.10.03` bằng Emscripten bởi tác giả wrapper (`prolaxu`).
  - `swisseph.js` (`74,272` bytes) — Emscripten glue & virtual filesystem loader.
  - `swisseph.data` (`2,151,204` bytes) — Emscripten preloaded ephemeris data bundle.
- **Integration Boundary trong AstroViet:** Toàn bộ gọi `swisseph-wasm` được cô lập tại Infrastructure Layer của module `chart` (`backend/src/modules/chart/infrastructure/adapters/swiss-ephemeris.adapter.ts` và `initialize-ephemeris-provider.ts`). Không có file nào ở Domain, Application hay Presentation import trực tiếp `swisseph-wasm`.

## Field 6 — Ephemeris Data Provenance (Verified 2026-12-09)

### 6.1 Runtime Ephemeris Data (Bundled trong `swisseph-wasm`)

Kiểm tra trực tiếp preloader trong `backend/node_modules/swisseph-wasm/wasm/swisseph.js` xác nhận `wasm/swisseph.data` đóng gói chính xác 3 file Swiss Ephemeris chuẩn:

- `/sweph/sepl_18.se1` — Main planets (`1800–2399 CE`)
- `/sweph/semo_18.se1` — Moon (`1800–2399 CE`)
- `/sweph/seas_18.se1` — Main asteroids / Chiron (`1800–2399 CE`)

- **Nguồn gốc dữ liệu:** Các file `.se1` được Astrodienst AG tạo từ dữ liệu thiên văn **NASA JPL DE431** và phân phối kèm Swiss Ephemeris theo cùng điều khoản giấy phép Swiss Ephemeris.
- **Phạm vi thời gian:** `1800–2399 CE` — khớp chính xác biên thiết kế của AstroViet (`1800–2399 CE`).
- **Phân phối trong repo AstroViet:** AstroViet **không** lưu hay copy file `.se1` rời vào git repository (không có thư mục `ephemeris-data/`); runtime nạp hoàn toàn từ npm package `swisseph-wasm@0.1.0`.

### 6.2 Golden Test Reference Data (NASA JPL DE441)

- **Phân phối file nhị phân DE441:** **KHÔNG.** Kiểm tra toàn bộ repo xác nhận không có bất kỳ file nhị phân ephemeris DE441 nào trong git.
- **Dữ liệu hiện có:** Chỉ gồm 5 file JSON tham chiếu nhỏ (`backend/tests/fixtures/golden/fixture-001.json`..`fixture-005.json`, mỗi file ~2.5–3.5 KB) chứa tọa độ hoàng đạo tham chiếu tra cứu từ NASA JPL Horizons API (`https://ssd.jpl.nasa.gov/api/horizons.api`) ngày 2026-09-05.
- **Điều khoản:** Dữ liệu thiên văn do NASA/JPL (cơ quan chính phủ Hoa Kỳ) công bố thuộc phạm vi công cộng (Public Domain — U.S. government work) và chỉ phục vụ test tự động (`tests/golden/`), không đưa vào bản build production.

## Field 7 — License Compatibility & Production Compliance Conclusion

### 7.1 Tương thích giữa `swisseph-wasm` (`GPL-3.0-or-later`) và AstroViet (`AGPL-3.0-only`)

- **Giấy phép dự án AstroViet (đã chốt `D-S6-17`, `D-S6-19`):** **`AGPL-3.0-only`**, chủ sở hữu bản quyền `Copyright (c) 2026 Hoang Hai Phuc (AstroViet)`, văn bản chuẩn đặt tại `LICENSE` ở gốc repo và SPDX `"license": "AGPL-3.0-only"` đồng bộ trong `backend/package.json` và `frontend/package.json`.
- **Kết luận tương thích kỹ thuật:** Theo điều khoản **GPLv3 §13** và **AGPLv3 §13** ("Remote Network Interaction; Use with the GNU General Public License"), mã nguồn phát hành dưới `GPL-3.0-or-later` được phép kết hợp (link/combine) với tác phẩm phát hành dưới `AGPL-3.0-only`, với điều kiện toàn bộ Combined Work tuân thủ nghĩa vụ cung cấp Corresponding Source qua mạng của AGPLv3 §13.
- **Kiểm kê toàn bộ dependency production (BE + FE):** Đã kiểm kê **281/281** production packages (`153` backend + `128` frontend) — **0 gói không tương thích với `AGPL-3.0-only`** (xem chi tiết tại [dependency-license-inventory.md](./dependency-license-inventory.md)).

### 7.2 Ranh giới Thương mại (Commercial Boundary) cho MVP `v0.6.0`

- **Xác nhận của Owner (2026-12-09):** Phiên bản MVP `v0.6.0` vận hành **100% miễn phí và phi thương mại** (không thu phí người dùng, không bán gói trả phí, không gắn quảng cáo).
- **Điều kiện khi thương mại hóa sau MVP:** Nếu AstroViet triển khai thu phí (freemium/subscription/quảng cáo) trong các phiên bản sau, Owner **bắt buộc** rà soát lại và mua **Swiss Ephemeris Commercial License** từ Astrodienst AG (hoặc đánh giá tư vấn pháp lý về điều kiện AGPL của Astrodienst AG) trước khi bật tính năng thương mại.

### 7.3 Nghĩa vụ bắt buộc trước Production Go-Live

1. **Giữ nguyên Copyright & License Notice:** Đã ghi nhận đầy đủ trong `LICENSE` và `THIRD_PARTY_NOTICES.md` (`S6.1.1`, `S6.1.4`).
2. **Công khai Corresponding Source (AGPL §13):** Toàn bộ mã nguồn monorepo (gồm cả `backend/` và `frontend/`) nằm tại `https://github.com/KhongphaiHphuc0705/astroviet` và phải ở chế độ **Public** trước khi mở dịch vụ cho người dùng bên ngoài.
3. **Liên kết "Mã nguồn" trong giao diện người dùng (AGPL §13):** Được triển khai trong footer dùng chung ở task `S6.1.3`.

## Field 8 — Source Publication Scope

Theo AGPLv3 §13 (Network-use trigger), toàn bộ Corresponding Source cần thiết để build và vận hành dịch vụ mạng phải được cung cấp công khai trước khi go-live:

- Toàn bộ thư mục **`backend/`** (TypeScript source, Prisma schema/migrations, cấu hình build/Docker)
- Toàn bộ thư mục **`frontend/`** (React/TypeScript source, cấu hình build/prerender)
- Lưu ý tách biệt giấy phép nội dung biên tập (252 đoạn diễn giải tiếng Việt & 15 bài Knowledge Base) được quy định riêng tại `docs/legal/content-license-record.md` (`D-S6-10`, `D-S6-16`, task `S6.1.6`).

---

## Lịch sử cập nhật & Xác nhận

| Ngày        | Người thực hiện | Nội dung cập nhật                                                                                                                                                                                            |
| ----------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Sprint 3 M2 | Agent           | Khởi tạo record — 5 mục ban đầu                                                                                                                                                                              |
| 2026-09-13  | Owner + Agent   | Chốt hướng AGPL-3.0 (G-11 RESOLVED) và xác định phạm vi công khai mã nguồn                                                                                                                                   |
| 2026-12-09  | Agent (S6.1.2)  | Hoàn tất provenance audit thực tế: xác minh `swe.version() = 2.10.03`, 3 file `.se1` (`1800–2399 CE`), kiểm kê 281 prod deps, cập nhật ranh giới phi thương mại MVP `v0.6.0` (chờ Owner sign-off `EC-S6-02`) |
