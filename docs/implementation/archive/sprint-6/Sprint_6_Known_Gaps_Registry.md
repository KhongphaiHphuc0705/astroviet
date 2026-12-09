# Sprint 6 — Known Gaps Registry

> **Sprint:** Sprint 6 — Pre-Deploy Hardening & Production Readiness (`v0.6.0` target)
> **Parent Plan:** `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` (v1.2)
> **Initial Creation:** 2026-12-09 (Milestone M1 Closure — `S6.1.13`)
> **Last Updated:** 2026-12-09
> **Rule:** Chỉ ghi nhận các gap có bằng chứng thực tế; không tự chứng nhận `PASS` cho phần chưa kiểm chứng; mọi `ACCEPTED GAP` cần Owner sign-off.

---

## 1. Known Gaps Phát sinh / Quản lý tại M1 (Licensing, Compliance & Security Hardening)

| ID           | Milestone      | Tóm tắt Hiện tượng / Giới hạn Kỹ thuật                                                                                                                                                                                                                                                                                                                                         | Phân loại        | Trạng thái                                                    | Dự kiến đóng / Mitigation                                                                                                                                          |
| ------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **KG-S6-07** | M1 (`S6.1.9`)  | Rate limit backend dùng store **in-memory** (`D-S6-12`): bộ đếm bị reset khi restart tiến trình và không chia sẻ giữa nhiều worker/replica.                                                                                                                                                                                                                                    | Known Gap        | **ACCEPTED GAP** _(đã chốt `D-S6-12`)_                        | Phù hợp cho MVP 1 tiến trình backend. Nếu **M5 (Hosting)** chọn kiến trúc nhiều replica/worker, chốt chuyển sang store dùng chung (ví dụ Redis) trước deploy ở M6. |
| **KG-S6-08** | M1 (`S6.1.7b`) | `backend/` còn **14 lỗ hổng dev-only** (`vitest@2.1.9`, `@vitest/coverage-v8@2.1.9`, `tinypool`, `vite` — 3 critical, 1 high, 6 moderate; và `eslint@8.57.0` chain — 4 moderate). Toàn bộ yêu cầu nâng semver-major (`vitest@5.x`, `eslint@10.x` flat config). Không đi vào `dist/` hay production Docker image; Vitest UI server không bao giờ chạy; không xử lý input ngoài. | Known Gap        | **ACCEPTED GAP** _(theo `D-S6-M1-07`, chờ Owner sign-off M1)_ | Production audit `npm audit --omit=dev` đã về **0** trên cả BE và FE. Nâng major Vitest & ESLint ở đợt tooling chore riêng sau MVP.                                |
| **KG-S6-09** | M1 (`S6.1.2`)  | Ảnh nền `frontend/src/assets/background/pngtree-15731971.jpg` (đang được import trong `frontend/src/widgets/auth-layout/index.tsx:6`) chưa có hồ sơ xác minh quyền sử dụng/attribution từ Pngtree.                                                                                                                                                                             | Unverified asset | **OPEN** _(chờ Owner quyết định)_                             | Owner xác nhận giấy phép Pngtree hợp lệ **hoặc** thay thế bằng nền CSS / asset tự tạo hoặc giấy phép rõ ràng trong **M3 (UI Redesign)** trước production go-live.  |

---

## 2. Known Gaps Dự kiến cho Các Milestone Tiếp theo (M2–M7, theo Parent Plan §8)

| ID           | Nội dung                                                                                                         | Trạng thái     | Dự kiến đóng ở |
| ------------ | ---------------------------------------------------------------------------------------------------------------- | -------------- | -------------- |
| **KG-S6-01** | Điều khoản "nơi lưu dữ liệu" trong Privacy Policy dùng placeholder cho đến khi chọn host ở M5                    | **SCHEDULED**  | M5 / M6        |
| **KG-S6-02** | Khi xoá tài khoản tự phục vụ, bản sao trong backup tồn tại đến hết vòng đời backup — ghi rõ trong Privacy Policy | **SCHEDULED**  | M2 / M6        |
| **KG-S6-03** | Quên mật khẩu tự động, xác minh email chưa có (MVP dùng quy trình hỗ trợ thủ công)                               | **DEFERRED**   | Sau go-live    |
| **KG-S6-04** | Cảnh báo Mặt Trăng khi chưa biết giờ sinh (`KG-S4-06` / `FG-01`)                                                 | **DEFERRED**   | v1.1           |
| **KG-S6-05** | Rủi ro bảo trì lâu dài của gói `swisseph-wasm` (`G-14`, exact pin `0.1.0`)                                       | **MONITORING** | Theo dõi       |
| **KG-S6-06** | Narrator / contrast (`KG-F6-14`, `KG-M6-08`: nét "tense" 2.56:1 ở light theme) nếu chưa xử lý hết ở M3           | **OPEN**       | M3 hoặc sau    |

---

## 3. Known Gaps Kế thừa Đã Đóng trong Sprint 6 · M1

| ID           | Nguồn gốc | Nội dung                                                                                                     | Trạng thái   | Bằng chứng đóng                                                                                                 |
| ------------ | --------- | ------------------------------------------------------------------------------------------------------------ | ------------ | --------------------------------------------------------------------------------------------------------------- |
| **KG-F6-24** | Sprint F6 | `README.md` gốc còn ghi MIT License, thiếu file `LICENSE`, roadmap còn mô tả cũ "Sprint 5 — Knowledge Base". | **RESOLVED** | `bbf7002` (`S6.1.1` thêm `LICENSE` AGPL-3.0-only & SPDX), `df7c0ef` (`S6.1.5` đồng bộ `README.md` & `D-S6-09`). |
| **KG-F6-08** | Sprint F6 | 4 lỗ hổng production kế thừa ở frontend (`axios`, `zod`, `follow-redirects`, `fast-uri`).                    | **RESOLVED** | `591c341` (`S6.1.7` nâng non-breaking deps → frontend `npm audit` = **0 vulnerabilities** cả prod & full).      |
