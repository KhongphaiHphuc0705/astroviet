# Sprint 6 — Pre-Deploy Hardening & Production Readiness · Implementation Plan

| Trường             | Giá trị                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phiên bản plan | v1.7 · Đóng M4b tại G-E |
| Ngày               | 2027-01-02 (v1.6: 2026-12-31, v1.5: 2026-12-26, v1.0: 2026-12-04; v1.1: 2026-12-05; v1.2: 2026-12-08; v1.3: 2026-12-09; v1.4: 2026-12-15)                                                   |
| Phạm vi            | Backend + Frontend + Docs + Ops (một sprint gộp, thuộc chuỗi Sprint BE)                                                                                 |
| Nhánh làm việc     | `dev` (merge vào `main` sau mỗi milestone đã đóng, theo convention hiện hành)                                                                           |
| Nguồn đầu vào      | `Summary.md` (pre-deploy readiness review, 2026-12-04) + quyết định của Owner cùng ngày                                                                 |
| Phiên bản mục tiêu | `0.6.0` cho cả Backend và Frontend (D-S6-07)                                                                                                            |

> **Baseline đã xác nhận (git log, 2026-12-05).** `main` = `e5de655` (tag `v0.5.0`, merge PR #74 từ `dev`); `dev` = `6d0b196`, chưa có commit mới sau sprint F6. Sprint 6 bắt đầu từ trạng thái này.
>
> **Audit đã làm rõ (D-S6-15).** Số 0 vulnerabilities trước đó là do chạy ở thư mục gốc, nơi `package-lock.json` chỉ là bản rỗng (`packages: {}`). Chạy đúng từng package (đã tái lập từ lockfile trên `dev@6d0b196`): backend 6 (1 critical, 4 high, 1 moderate), frontend 6 (4 high, 2 moderate) với `--omit=dev`; full audit gồm devDependencies: backend 31 (8 critical), frontend 25 (4 critical). Khớp với `Summary.md`.
>
> Phần pháp lý trong plan chỉ là rà soát kỹ thuật, không phải tư vấn pháp lý.

---

## 1. Mục tiêu

Đưa AstroViet từ "lõi sản phẩm xong" đến trạng thái **có thể deploy MVP**: hợp lệ về giấy phép, đủ tối thiểu về quyền riêng tư, chống lạm dụng ở backend, có landing page thật, có hạ tầng và quy trình triển khai lặp lại được, và có bằng chứng độ chính xác.

### Không thuộc Sprint 6 (non-goals)

- Guest chart flow (`/chart/new`, `/chart/:id`) — đã chuyển sang v1.1 (quyết định 2026-11-12); Sprint 6 chỉ **ghi tài liệu**.
- Aspect interpretation, FR-08 summary report — v1.1.
- Quên mật khẩu tự động, xác minh email, Google OAuth — sau go-live; Sprint 6 chỉ làm quy trình hỗ trợ thủ công.
- Sửa nội dung 252 đoạn diễn giải (KG-M3-14: giữ nguyên v1.0 `Hybrid`) — Sprint 6 chỉ **kiểm tra disclaimer hiển thị**.
- Beta kín với người dùng thật (PRD Phase 6) — sau Sprint 6, trước go-live chính thức.
- Thay đổi hình học Chart Wheel (các quyết định D-S45-_, D-M9-_ giữ nguyên).

---

## 2. Quy ước (như các Sprint BE trước)

- **Tên file:**
  - Plan sprint: `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md`
  - Plan milestone: `docs/implementation/Sprint_6_M{n}_{Tên_ngắn}_Plan.md` — **tạm thời**, xoá sau khi milestone đóng
  - Evidence Matrix: `docs/implementation/archive/sprint-6/Sprint_6_M{n}_Exit_Criteria_Evidence_Matrix.md` — **lưu trữ**
  - Known Gaps registry và Final Review Report: `archive/sprint-6/`
- **ID:** quyết định `D-S6-xx`, câu hỏi mở `OQ-S6-xx`, tiêu chí thoát `EC-S6-xx`, Known Gap `KG-S6-xx`, task `S6.{milestone}.{số}` kèm nhãn phạm vi `[BE]` `[FE]` `[DOC]` `[OPS]`.
- **Trạng thái bằng chứng:** `PASS` / `PASS WITH KNOWN GAPS` / `ACCEPTED GAP` (cần Owner duyệt) / `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.
- **Quy tắc bằng chứng:** "Claude chạy được" và "Owner xác nhận đã chạy thật" là hai sự kiện tách biệt. Các lệnh cần Postgres/Docker/Prisma binary (E2E, migrate, docker build) do Owner chạy và dán log. Mỗi milestone kết thúc bằng evidence commit + CI run xanh được ghi vào matrix.
- **Kết luận đóng sprint:** một trong `PASS`, `PASS WITH KNOWN GAPS`, `Completed with accepted limitations`.

---

## 3. Tổng quan milestone

| M   | Tên                                        | Phạm vi       | Phụ thuộc                         | Quyết định/đầu ra chính                                              | Trạng thái                                                                                                                       |
| --- | ------------------------------------------ | ------------- | --------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| M1  | Licensing, Compliance & Security Hardening | BE, FE, DOC   | —                                 | LICENSE, README, provenance audit, nâng dependency, rate limiting    | **Đã đóng** ([Matrix M1](archive/sprint-6/Sprint_6_M1_Exit_Criteria_Evidence_Matrix.md))                                         |
| M2  | Privacy & Legal Minimum                    | BE, FE, DOC   | M1                                | Trang Privacy/Terms, consent, quyền dữ liệu tối thiểu, ghi PRD guest | **Đã đóng** _(còn `KG-S6-11` go-live blocker → M7)_ ([Matrix M2](archive/sprint-6/Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md)) |
| M3  | UI Improvement (redesign từng trang)       | FE, DOC       | M2                                | Design direction + spec + triển khai cho các trang hiện có           | **Đã đóng (2026-12-23, `EC-S6-08 PASS`)** ([Matrix M3](archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md))           |
| M4  | Landing Page                               | FE, DOC       | M3                                | Landing thật, og:image, sửa UI Spec §13                              | **Đã đóng (2026-12-26, `EC-S6-09 PASS`)** ([Matrix M4](archive/sprint-6/Sprint_6_M4_Exit_Criteria_Evidence_Matrix.md))           |
| M4b | Redesign các trang còn lại | FE, DOC | M4 | Đồng bộ App, KB, Legal và trạng thái hệ thống | Đã đóng 2027-01-02 · **PASS WITH KNOWN GAPS** · [Matrix M4b](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md) |
| M5  | Hosting & Domain Decision                  | DOC (so sánh) | — (nghiên cứu có thể bắt đầu sớm) | **Owner chọn** host/domain trước M6                                  | Chưa bắt đầu                                                                                                                     |
| M6  | Infrastructure & Deploy Runbook            | OPS, BE, FE   | M5 (+ M1, M2, M4)                 | Compose prod, migrate/seed job, Nginx, backup, staging, giám sát     | Chưa bắt đầu                                                                                                                     |
| M7  | Verification & Sprint Closure              | DOC, OPS      | M1–M6                             | Đối chiếu độ chính xác, hiệu năng, E2E staging, Go/No-Go             | Chưa bắt đầu                                                                                                                     |

**Ghi chú thứ tự:**

1. M1 giữ một milestone, có tiêu chí thoát riêng cho nhóm A (giấy phép: EC-S6-01/02) và nhóm B (bảo mật: EC-S6-03/04) (D-S6-08). Plan tạm M1–M4 đã xoá sau khi từng milestone đóng; bằng chứng lưu tại `archive/sprint-6/`.
2. Việc **nghiên cứu** của M5 không phụ thuộc gì và có thể chạy song song từ M1; chỉ bước **chọn** phải xong trước M6. Privacy Policy (M2) cần biết nơi lưu dữ liệu nên điều khoản này để placeholder và đóng ở M6 (KG-S6-01).
3. M3 chỉ làm giao diện: **không** thêm route, **không** đổi hợp đồng API, **không** làm giảm baseline test/a11y.

---

## 4. Quyết định đã xác nhận (Owner, 2026-12-04)

| ID      | Quyết định                                                                                                 |
| ------- | ---------------------------------------------------------------------------------------------------------- |
| D-S6-01 | Guest flow và diễn giải nhạy cảm chuyển từ blocker sang "ghi tài liệu / kiểm tra". MVP = đăng ký trước.    |
| D-S6-02 | Gộp BE + FE trong một sprint, đặt tên Sprint 6, theo convention plan và Evidence Matrix của các Sprint BE. |
| D-S6-03 | Thêm bước so sánh host/domain (M5) để Owner chọn trước khi deploy.                                         |
| D-S6-04 | Thêm milestone cải tiến UI (M3) nằm giữa legal/privacy (M2) và landing (M4).                               |

---

## 5. Quyết định từ câu hỏi mở (Owner, 2026-12-05) và câu hỏi còn lại

| ID      | Nguồn    | Quyết định                                                                                                                                                                                                                                                                                                                                            |
| ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-S6-07 | OQ-S6-01 | Dùng `0.6.0` cho cả BE và FE khi phát hành AstroViet như một bản chung; đây là quyết định release của repo. Bump manifest, lockfile và changelog tại M7. Owner tạo tag `v0.6.0` trên commit `main` đã nghiệm thu.                                                                                                                                     |
| D-S6-08 | OQ-S6-02 | Giữ một M1, có tiêu chí thoát riêng cho nhóm A và B. Nếu phải nâng major Zod: tách thành task riêng trong nhóm B, có kiểm thử hợp đồng API và OpenAPI.                                                                                                                                                                                                |
| D-S6-09 | OQ-S6-03 | Roadmap ghi: "Knowledge Base MVP đã hoàn tất ở Frontend Sprint F6. Backend/CMS không thuộc phạm vi MVP." Dùng cách viết này để không tạo ấn tượng Backend Sprint 5 đã giao API hoặc CMS. Xử lý cùng README và KG-F6-24.                                                                                                                               |
| D-S6-10 | OQ-S6-04 | Tách giấy phép mã và nội dung. Mặc định bảo lưu quyền đối với nội dung dự án kiểm soát, áp dụng sau khi Owner xác nhận quyền đối với hai bộ nội dung. Ghi rõ phạm vi 252 đoạn diễn giải, 15 bài KB, nội dung bên thứ ba và quyền cần thiết để phân phối seed/build. Chỉ chọn Creative Commons nếu Owner muốn cấp quyền tái sử dụng theo điều kiện đó. |
| D-S6-11 | OQ-S6-05 | Giữ nút tự xoá tài khoản có xác nhận mật khẩu; xuất dữ liệu qua yêu cầu hỗ trợ; quên mật khẩu thủ công. M2 chốt: xác minh danh tính, cách gửi bản xuất an toàn, thời hạn xử lý, vòng đời backup.                                                                                                                                                      |
| D-S6-12 | OQ-S6-06 | Rate limit in-memory cho MVP một tiến trình backend. Ghi giới hạn khi restart hoặc chạy nhiều worker/replica. Nếu M5 chọn kiến trúc nhiều tiến trình, chốt store dùng chung trước deploy.                                                                                                                                                             |
| D-S6-13 | OQ-S6-07 | Redesign: giữ phạm vi trang hiện có sau M2 + shared primitives/tokens; giữ hình học Chart Wheel. Chốt danh sách trang ưu tiên và ngân sách tại S6.3.1; phần chưa làm chuyển thành Known Gap.                                                                                                                                                          |
| D-S6-14 | OQ-S6-08 | Một email hỗ trợ trên domain chính thức. M2 xác định quy trình và người phụ trách; M5 chốt địa chỉ sau khi chọn domain; M6 kiểm tra gửi/nhận trước khi công bố.                                                                                                                                                                                       |

(D-S6-05 và D-S6-06 dành cho quyết định host và domain ở M5.)

Quyết định bổ sung (Owner, 2026-12-08):

| ID      | Quyết định                                                                                                                                                                                                                                                                                                                                            |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-S6-15 | OQ-S6-09 đóng: baseline audit là số liệu theo từng package (backend 6, frontend 6 với `--omit=dev`; full: backend 31, frontend 25). Lệnh audit phải luôn chạy trong `backend/` và `frontend/`, không chạy ở gốc repo.                                                                                                                                 |
| D-S6-16 | OQ-S6-10 đóng: Owner xác nhận 252 đoạn diễn giải (`Hybrid`) và 15 bài KB không sao chép tác phẩm bên thứ ba, được tạo/biên tập riêng cho AstroViet. Mã: `AGPL-3.0`. Nội dung: All Rights Reserved (bảo lưu quyền đối với phần biên tập/tuyển chọn của AstroViet; ghi rõ quyền phân phối đi kèm seed/build; ghi nguồn gốc `Hybrid`/có hỗ trợ công cụ). |
| D-S6-17 | OQ-S6-11 (một phần): SPDX = `AGPL-3.0-only`. S6.1.2 vẫn phải xác nhận không có dependency nào không tương thích.                                                                                                                                                                                                                                      |
| D-S6-18 | Chấp nhận mặc định D-S6-M1-01…07 của plan M1 (`D-S6-M1-07` chốt ngày 2026-12-08).                                                                                                                                                                                                                                                                     |
| D-S6-19 | OQ-S6-12 đóng: Dòng bản quyền ghi trong `LICENSE`/`NOTICE`/README là **`Copyright (c) 2026 Hoang Hai Phuc (AstroViet)`**.                                                                                                                                                                                                                             |
| D-S6-20 | OQ-S6-13 đóng: **Xoá `package-lock.json` rỗng ở gốc repo**; thực hiện task dọn dẹp này **trước S6.1.0** để đảm bảo baseline re-audit sạch và không lặp lại việc audit nhầm thư mục gốc.                                                                                                                                                               |
| D-S6-21 | Sau M4, mở lại UI-04/05/06 trong M4b theo phương án B. Chủ dự án ưu tiên hoàn tất trước triển khai M5. Nghiên cứu hosting vẫn độc lập. Giữ số các milestone và EC cũ, bổ sung EC-S6-09B. |

### Câu hỏi còn mở

_(Không còn câu hỏi mở chặn M1. D-S6-05 và D-S6-06 sẽ chốt tại M5 — Hosting & Domain Decision.)_

---

## 6. Milestone

### M1 — Licensing, Compliance & Security Hardening

> **Trạng thái:** **Đã đóng** — bằng chứng tại [Matrix M1](archive/sprint-6/Sprint_6_M1_Exit_Criteria_Evidence_Matrix.md) (plan tạm M1 đã xoá sau khi đóng).

**Mục tiêu:** hết blocker giấy phép và các rủi ro bảo mật backend đã biết.

**Task nền**

- S6.1.0 `[DOC]` Baseline re-audit trên clone sạch `dev@6d0b196`: lint/typecheck/format/build/test (BE+FE), `npm audit --omit=dev` **chạy riêng từng package**, ghi vào matrix; giải quyết OQ-S6-09.

**Nhóm A — Giấy phép & tuân thủ (EC-S6-01, EC-S6-02)**

- S6.1.1 `[DOC]` `LICENSE` (AGPL-3.0), SPDX trong `package.json` (root/BE/FE), copyright holder (OQ-S6-11).
- S6.1.2 `[DOC]` Provenance audit `swisseph-wasm` + Swiss Ephemeris + file ephemeris; kiểm kê giấy phép dependency; cập nhật `docs/legal/swisseph-license-record.md`.
- S6.1.3 `[FE]` Liên kết "Mã nguồn" (AGPL §13) và attribution GeoNames (CC-BY) trong giao diện.
- S6.1.4 `[DOC]` Xác minh mã backend công khai và có đường dẫn rõ trong README; `THIRD_PARTY`/`NOTICE`.
- S6.1.5 `[DOC]` Đồng bộ README (License, roadmap, trạng thái FE, Known Issues) theo D-S6-09; xử lý KG-F6-24.
- S6.1.6 `[DOC]` Hồ sơ giấy phép nội dung theo D-S6-10 (phạm vi 252 đoạn, 15 bài KB, nội dung bên thứ ba, quyền phân phối seed/build); phụ thuộc OQ-S6-10.

**Nhóm B — Bảo mật (EC-S6-03, EC-S6-04)**

- S6.1.7 `[BE][FE]` Nâng dependency production có bản sửa (backend: `proxy-addr`, `body-parser`, `compression`, `qs`; frontend: `axios`, `follow-redirects`, `react-router(-dom)`, `zod`, `fast-uri`), không dùng `--force`.
- S6.1.7b `[BE][FE]` Phân loại lỗ hổng devDependencies (backend 31 / 8 critical; frontend 25 / 4 critical): nâng hoặc `ACCEPTED GAP` (KG-S6-08).
- S6.1.8 `[BE]` Nâng major Zod (**bắt buộc cho backend**: `zod` ^3.23.8 → ≥4.6.7, `@asteasolutions/zod-to-openapi` ^7.3.0 → 9.x; 31 file dùng zod, 14 file dùng zod-to-openapi): task riêng, kiểm thử hợp đồng API và OpenAPI (D-S6-08). Frontend đã ở zod 4, chỉ cần nâng bản vá.
- S6.1.9 `[BE][FE]` Rate limiting in-memory (D-S6-12) cho login/register/refresh/natal/search; mã lỗi 429; thông điệp tiếng Việt ở FE.
- S6.1.10 `[BE]` `trust proxy` theo biến môi trường + test.
- S6.1.11 `[BE]` Giảm tải GeoNames (cache ngắn hạn hoặc ghi Known Gap).
- S6.1.12 `[OPS]` (tuỳ chọn, cần Owner duyệt) Cổng audit trong CI để hạn chế tái phát.

**Đóng milestone**

- S6.1.13 `[DOC]` Evidence Matrix M1, Known Gaps cập nhật, evidence commit + CI.

---

### M2 — Privacy & Legal Minimum

> **Trạng thái:** **Đã đóng** (`EC-S6-06/07 PASS`; `EC-S6-05` giữ `NOT VERIFIED` với go-live blocker `KG-S6-11` chuyển sang M7 `S6.7.6`) — bằng chứng tại [Matrix M2](archive/sprint-6/Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md).

**Mục tiêu:** đủ tối thiểu về dữ liệu cá nhân (ngày giờ, nơi sinh) để go-live trong phạm vi D-S6-11.

> Căn cứ: Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 và Nghị định 356/2025/NĐ-CP (hiệu lực 1/1/2026, thay thế Nghị định 13/2023). Task S6.2.1 phải rà lại theo văn bản này (không dùng Nghị định 13). Cần người có chuyên môn pháp lý rà bản cuối.

- S6.2.1 `[DOC]` Ma trận dữ liệu: liệt kê dữ liệu cá nhân đang thu thập/lưu (email, mật khẩu băm, họ tên, ngày giờ và nơi sinh, lá số đã lưu, log, cookie refresh), mục đích, nơi lưu, thời hạn, và phân loại theo Luật/Nghị định hiện hành.
- S6.2.2 `[FE]` Trang Chính sách riêng tư và Điều khoản (route công khai, link ở footer và form đăng ký); nội dung gồm đơn vị xử lý, mục đích, quyền của chủ thể dữ liệu, kênh liên hệ (D-S6-14), cookie, nơi lưu dữ liệu (placeholder → KG-S6-01 đóng ở M6).
- S6.2.3 `[BE][FE]` Consent khi đăng ký: checkbox bắt buộc; backend lưu `consentedAt` và `policyVersion` (migration), từ chối đăng ký nếu thiếu; mã lỗi và thông điệp tiếng Việt.
- S6.2.4 `[BE]` Xoá tài khoản tự phục vụ: `DELETE /users/me` (xác nhận mật khẩu) xoá **cứng** dữ liệu liên quan (user, refresh tokens, birth profiles **kể cả bản ghi đã soft-delete**, charts/snapshots). Lưu ý: xoá mềm hiện có (không restore) vẫn giữ dữ liệu cá nhân nên phải được purge khi xoá tài khoản.
- S6.2.5 `[DOC]` Xuất dữ liệu qua yêu cầu hỗ trợ (D-S6-11): runbook gồm xác minh danh tính, cách gửi bản xuất an toàn, thời hạn xử lý, định dạng bản xuất. Endpoint tự phục vụ để v1.1 trừ khi Owner đổi quyết định.
- S6.2.6 `[FE]` UI tối thiểu cho xoá tài khoản (trong `/app/settings` hoặc trang riêng) — thiết kế lại trong M3 nếu cần.
- S6.2.7 `[DOC]` Quy trình quên mật khẩu thủ công (kênh hỗ trợ, xác minh danh tính, thời hạn), ghi vào runbook.
- S6.2.8 `[BE]` Rà log (pino): không ghi ngày giờ/nơi sinh hay token; thêm test/kiểm tra redaction.
- S6.2.9 `[DOC]` Cập nhật PRD §4.1: ghi rõ MVP = đăng ký trước; guest flow = v1.1; chỉ số chuyển đổi guest→đăng ký loại khỏi MVP; cập nhật Backlog (`/chart/new`, `/chart/:id`).
- S6.2.10 `[FE]` Kiểm tra disclaimer "chỉ mang tính tham khảo" cho nội dung diễn giải: hiển thị rõ ở panel diễn giải; chốt wording cuối với Owner (PRD vẫn Draft, P-06).
- S6.2.11 `[DOC]` Chốt phần M2 theo D-S6-11 và D-S6-14: xác minh danh tính khi xoá/xuất/đặt lại mật khẩu, thời hạn xử lý, vòng đời backup (KG-S6-02), người phụ trách hộp thư hỗ trợ (địa chỉ để M5 chốt).

**Tiêu chí hoàn thành (rút gọn):** trang Privacy/Terms có thật và liên kết từ đăng ký; đăng ký không consent bị từ chối (test BE + E2E); xoá tài khoản xoá sạch bản ghi liên quan (test tích hợp kiểm tra cả bản ghi soft-deleted); PRD đồng bộ; migration chạy trên DB dev và test (Owner dán log).

---

### M3 — UI Improvement (redesign từng trang)

> **Trạng thái:** **Đã đóng ngày 2026-12-23 (`EC-S6-08 PASS`)** — bằng chứng tại [Matrix M3](archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md) và [UI Audit M3](archive/sprint-6/Sprint_6_M3_UI_Audit.md) (gói Auth B+C ghi tại `D-M3-10`, `tokens.css` là nguồn chuẩn thực tế theo `KG-S6-18`; UI-04/05/06 hoãn tại `KG-S6-14`/`KG-S6-15`; theo dõi `KG-S6-20/21/22`).

**Mục tiêu:** cải thiện nhất quán thị giác và UX cho các trang hiện có trước khi viết landing.

**Guardrail (bắt buộc):**

- Không thêm route, không đổi hợp đồng API, không đổi hình học Chart Wheel (trừ khi Owner yêu cầu rõ trong M3.1).
- Không làm giảm baseline: toàn bộ test hiện có (E2E dùng semantic selector) phải xanh; không hạ a11y (focus ring, `aria-*`, contrast, reduced motion).
- Time-box: nếu M3 vượt ngân sách đã chốt ở S6.3.1, phần còn lại chuyển thành Known Gap, không chặn deploy.

**Task**

- S6.3.1 `[FE][DOC]` UI audit: chụp ảnh hiện trạng từng trang (Auth, Profiles list/create/edit, Charts list, Chart Viewer, Knowledge Base list/detail, Privacy/Terms), liệt kê vấn đề, **Owner chốt danh sách trang ưu tiên và ngân sách thời gian (D-S6-13); phần chưa làm chuyển thành Known Gap**.
- S6.3.2 `[DOC]` Design direction: tokens (màu, typography, spacing, radius, elevation), light/dark, thông điệp thương hiệu; cập nhật Design System doc.
- S6.3.3 `[DOC]` Spec cho từng trang (wireframe/mô tả + trạng thái loading/empty/error), Owner duyệt trước khi code.
- S6.3.4 `[FE]` Triển khai tokens và shared primitives (Button, Input, Card, Alert, Layout/Navbar/Footer), giữ API props tương thích.
- S6.3.5 `[FE]` Triển khai redesign theo từng trang (một commit/PR nhỏ cho mỗi trang).
- S6.3.6 `[FE]` Hồi quy: lint/typecheck/format/build, full suite, E2E real-backend (Owner dán log), kiểm tra a11y bằng công cụ có thể chạy và manual, đối chiếu contrast (KG-M6-08 đang mở: nét "tense" 2.56:1 ở light theme).
- S6.3.7 `[DOC]` Cập nhật UI Spec as-built.

**Tiêu chí hoàn thành (rút gọn):** các trang trong phạm vi đã chốt đạt spec đã duyệt; test không giảm so với baseline (số file/test ghi trong matrix); không thêm route; Owner duyệt thị giác bằng ảnh chụp desktop và mobile.

---

### M4 — Landing Page

> **Trạng thái:** **Đã đóng ngày 2026-12-26 (`EC-S6-09 PASS`)** — bằng chứng tại [Matrix M4](archive/sprint-6/Sprint_6_M4_Exit_Criteria_Evidence_Matrix.md), [Landing_Content.md](../frontend/design/sprint6-m4/Landing_Content.md) và [Landing_Seo_Handoff.md](../frontend/design/sprint6-m4/Landing_Seo_Handoff.md) (`KG-F6-07` → `PARTIALLY RESOLVED`, `sitemap.xml` = 17 URL, `KG-F6-21` mở rộng gồm `/` chuyển sang M6/M7).

**Mục tiêu:** thay stub "Coming soon" bằng trang chủ thật, đúng PRD (MVP = đăng ký trước).

- S6.4.1 `[DOC]` Nội dung landing (giá trị cốt lõi, cách hoạt động, CTA đăng ký/đăng nhập, liên kết Knowledge Base, câu "chỉ mang tính tham khảo"); Owner duyệt copy.
- S6.4.2 `[FE]` Triển khai theo design của M3; "Giới thiệu" không còn trỏ về `/` (hoặc gộp vào landing và đổi nhãn menu).
- S6.4.3 `[FE]` SEO: title/description/Open Graph; **og:image** (đóng Known Gap F6), thêm `/` vào sitemap/prerender nếu quyết định prerender landing.
- S6.4.4 `[FE]` Hiệu năng sơ bộ: ảnh tối ưu, không chặn render (đo chính thức ở M7).
- S6.4.5 `[DOC]` Sửa UI Spec §13: Landing từ "✅ Đã triển khai" thành trạng thái đúng; xoá mâu thuẫn.
- S6.4.6 `[FE]` Test: component + E2E (CTA dẫn tới đăng ký), kiểm tra không còn text "Coming soon".

**Tiêu chí hoàn thành (rút gọn):** `/` không còn stub; link menu nhất quán; og:image hợp lệ; UI Spec đồng bộ; CI xanh.

---

### M4b — Redesign các trang còn lại và đồng bộ trải nghiệm

**Phụ thuộc M4.** S6.4b.0–2 xác lập baseline, thiết kế, token, điều hướng và drawer. S6.4b.3–7 triển khai Dashboard từ hai truy vấn sẵn có, danh sách, form, Viewer và Settings. S6.4b.8–10 cập nhật KB, Legal, trạng thái hệ thống và kiểm tra khả năng truy cập. S6.4b.11–12 đối chiếu hồi quy, SEO, hydration, kích thước bundle và hồ sơ bàn giao.

Không thêm API, route hoặc dependency. Giữ nguyên ChartWheel, hợp đồng consent, Auth, Landing và nội dung pháp lý. [Bằng chứng](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md) phân biệt kiểm tự động và kiểm thủ công. [Bàn giao](../frontend/design/sprint6-m4b/M4b_Handoff.md) ghi các mục cần M5–M7 xử lý. G-E được Owner xác nhận ngày 2027-01-02.

**EC-S6-09B · PASS WITH KNOWN GAPS.** [Biên bản §18](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#18-owner-sign-off) ghi mã `7fa0962` và bằng chứng `87cb9a4`. Giữ ngoại lệ W09 (KG-M6-08, KG-S6-24), W16 (KG-S6-25) và mức tăng KB 17,19% chỉ cho M4b. M6 kiểm trình đọc màn hình, Safari iOS và hydration trong CI. M7 đo lại KB và chuỗi tải layout. Điều kiện về thứ tự triển khai M5 theo D-S6-21 đã đạt. EC-S6-05 và điều kiện go-live giữ nguyên.

### M5 — Hosting & Domain Decision

**Mục tiêu:** Owner chọn host/domain có căn cứ trước khi viết hạ tầng. Milestone **chỉ tạo tài liệu quyết định**, không triển khai.

- S6.5.1 `[DOC]` Ràng buộc kỹ thuật cần thỏa: backend Node 22 + Postgres 17 + `swisseph-wasm`; frontend static + prerender (Nginx); cookie refresh `SameSite=Strict`, `Path=/api/v1/auth` → frontend và API **cùng site** (cùng registrable domain); cần TLS, reverse proxy, backup DB, ngân sách hằng tháng, khả năng staging.
- S6.5.2 `[DOC]` So sánh 3–4 phương án (ví dụ VPS tự quản + Docker Compose, PaaS container + Postgres quản lý, tách frontend static hosting + backend PaaS, nhà cung cấp trong nước), theo bảng tiêu chí: chi phí, vận hành solo, vị trí dữ liệu (liên quan quy định dữ liệu cá nhân và chuyển dữ liệu xuyên biên giới), độ trễ từ Việt Nam, backup/PITR, TLS, staging, rủi ro vendor lock-in. **Giá và điều khoản phải kiểm tra lại tại thời điểm làm** (không dùng số cũ).
- S6.5.3 `[DOC]` So sánh domain: TLD (`.vn` vs `.com`/khác), yêu cầu đăng ký `.vn`, chi phí gia hạn, DNS/CDN, cấu trúc subdomain (`app.`/`api.` cùng site), email hỗ trợ trên domain (D-S6-14: M5 chốt địa chỉ sau khi chọn domain).
- S6.5.6 `[DOC]` Kiến trúc tiến trình: nếu phương án chọn chạy nhiều tiến trình/replica backend, chốt store rate limit dùng chung (ví dụ Redis) trước M6 (D-S6-12).
- S6.5.4 `[DOC]` Khuyến nghị kèm ma trận quyết định; **Owner chọn** và ghi `D-S6-05` (host), `D-S6-06` (domain).
- S6.5.5 `[DOC]` Cập nhật điều khoản "nơi lưu dữ liệu" của Privacy Policy theo lựa chọn (đóng KG-S6-01).

**Tiêu chí hoàn thành:** tài liệu so sánh được Owner duyệt; D-S6-05/06 ghi rõ; không task hạ tầng nào bắt đầu trước khi có quyết định.

---

### M6 — Infrastructure & Deploy Runbook

**Mục tiêu:** deploy lặp lại được lên staging và production theo lựa chọn ở M5.

- S6.6.1 `[OPS]` Sửa `docker-compose.prod.yml` (hoặc tương đương theo host): bỏ fallback mật khẩu DB `"postgres"`; không mở cổng 3000 ra ngoài (chỉ qua reverse proxy); thêm service frontend/Nginx; healthcheck dùng `/live`, `/ready`; volume DB.
- S6.6.2 `[BE][OPS]` Migrate/seed trong production: runner image hiện không có Prisma CLI/tsx/thư mục `prisma/`. Phương án: stage/target "migrator" riêng hoặc job một lần chạy `prisma migrate deploy` và `prisma:seed:content` (idempotent). **Bắt buộc seed bộ 252 đoạn** và kiểm tra bằng truy vấn đếm; thiếu seed sẽ làm diễn giải trống.
- S6.6.3 `[OPS]` Reverse proxy/Nginx + TLS: cấu hình phục vụ trang prerender (`location = / → dist/landing.html`, `dist/knowledge.html`, các bài KB theo [Landing_Seo_Handoff.md](../frontend/design/sprint6-m4/Landing_Seo_Handoff.md) — đóng `KG-F6-20`), quyết định xử lý 404 thật vs soft-404 cho slug KB không tồn tại, kiểm `HEAD /og/astroviet-landing-1200x630.png` (`200 image/png`), fallback SPA, header bảo mật, cache; đồng thời sửa hướng dẫn trong tài liệu (hiện chưa đúng, như đã nêu ở review F6.7).
- S6.6.4 `[OPS]` Biến môi trường và secrets: `CORS_ORIGIN`, `JWT` secrets, `DATABASE_URL`, `VITE_API_BASE_URL`, `VITE_SITE_URL` (https thật) kèm `PRERENDER_STRICT=true`; không commit secrets; tài liệu hoá bảng biến.
- S6.6.5 `[OPS]` Staging: môi trường riêng cùng quy trình với production; seed dữ liệu thử.
  - [ ] <a id="s665a"></a>**S6.6.5a · Safari iOS / KG-S6-26.** Trên iPhone thật với Safari, mở drawer bằng Menu. Kiểm focus vào trong, Tab và Shift+Tab không thoát khi dùng bàn phím ngoài, nền khóa cuộn. Thử đóng bằng nút và Escape, kiểm focus về Menu và cuộn được trở lại. Chọn một route khác, kiểm drawer đóng và focus không bị kẹt ở phần tử đã ẩn. Ghi bản iOS/Safari, thiết bị, SHA, các bước, kết quả từng ca và ảnh hoặc log trong Matrix M6. Thiếu thiết bị hay bàn phím thì giữ ca tương ứng NOT VERIFIED và KG mở. Chỉ đề xuất đóng sau khi tất cả ca đạt.
- S6.6.6 `[OPS]` Backup/restore: lịch `pg_dump` (hoặc tính năng của host), lưu ngoài máy chủ, **thử restore thật** và ghi thời gian/kết quả.
- S6.6.7 `[OPS]` Giám sát tối thiểu: uptime check vào `/ready`, cảnh báo; thu log (stdout → nơi lưu); error tracking nếu Owner chọn (OQ mới nếu cần).
- S6.6.8 `[BE]` Cấu hình `trust proxy` thực tế theo kiến trúc đã chọn; test rate limit sau proxy.
- S6.6.11 `[OPS]` Kiểm tra gửi/nhận email hỗ trợ trước khi công bố (D-S6-14).
- S6.6.9 `[DOC]` Runbook: deploy, rollback, migrate, seed, backup/restore, xoay secrets, xử lý quên mật khẩu thủ công; checklist trước/sau deploy.
- S6.6.10 `[OPS]` CI/CD: workflow deploy (tay hoặc tự động) tới staging; **tích hợp cổng `npm run verify:hydration` cho cả Landing `/` và 16 route `/knowledge*` trong CI (`KG-F6-21`)**; cân nhắc nâng cảnh báo Node 20 trong CI.

**Tiêu chí hoàn thành (rút gọn):** deploy staging từ `main`/tag theo runbook thành công (Owner dán log); migrate + seed chạy và đếm đủ 252 đoạn; backup + restore thử thành công; trang prerender trả đúng qua proxy; đăng nhập làm mới phiên được trên domain thật (cùng site).

---

### M7 — Verification & Sprint Closure

**Mục tiêu:** có bằng chứng cho các điều kiện go-live mà tự động hoá không chứng minh được.

- S6.7.1 `[DOC][OPS]` Đối chiếu độ chính xác ≥10 lá số với Astro.com (Owner thực hiện, ghi bảng so sánh): hành tinh, Ascendant/MC, cung nhà (Placidus và Whole Sign), dung sai đề xuất ghi rõ. **Bộ ca bắt buộc** gồm: ca có giờ sinh và không có giờ; ca vĩ độ cao; ca sinh trước 1975 và ở cả hai miền (Việt Nam từng đổi múi giờ/DST; golden JPL chỉ kiểm vị trí hành tinh chứ không kiểm xử lý giờ sinh). Sai lệch → ghi KG hoặc tạo fix task.
- S6.7.2 `[OPS]` Đo hiệu năng thật (PRD: trang chủ <3 giây trên 4G, tính lá số <5 giây; Lighthouse chính thức cho Landing thay mốc `PRELIMINARY` M4) trên thiết bị/trình duyệt thật; chạy lại `verify:hydration` (bao gồm cả Landing `/` và `/knowledge*`, theo `KG-F6-21`) với dữ liệu production-like; kiểm tra thêm tab Network trên Firefox/Safari đối với ảnh xem trước ẩn `display:none` + `loading="lazy"` (tuỳ chọn chuyển WebP cho 2 PNG ~133 KB) và đánh giá `KG-S6-21` trên mobile.
  - [ ] <a id="s672a"></a>**S6.7.2a · Đo bắt buộc trên mạng chậm.** Mở trực tiếp `/login`, `/register` khi chưa đăng nhập và `/app` với phiên hợp lệ, mỗi lần bằng tài liệu mới, cache lạnh. Đo lại với cache ấm. Ghi cấu hình băng thông, độ trễ, máy, trình duyệt và SHA. Tách thời gian bootstrap/guard, tải layout, tải trang con và dữ liệu. Dùng Network và Performance ghi thứ tự, thời điểm bắt đầu/kết thúc từng chunk, số request, byte truyền, thời gian hiện spinner ngoài/trong layout và mốc dùng được của form hoặc Dashboard. Lưu bảng từng route và trace đã bỏ thông tin phiên trong Matrix M7. Nêu tác động của hai lượt chờ và đề xuất xử lý nếu có hồi quy. KG-S6-23 đã đóng cho dung lượng entry.
  - [ ] **Đo lại KB trong S6.7.2a.** Cùng phiên bản Node và `gzipSync` mặc định, so chunk dùng chung của `/knowledge` và trang bài với B-05 (6 847 byte) và M4b (8 024 byte). Ghi tên tệp, SHA, byte gzip, chênh lệch và request thực trên mạng chậm. Nếu cách tách chunk đổi, ghi thành phần tương đương. Owner chỉ duyệt +17,19% cho M4b, không tự miễn ngưỡng cho M7.
- S6.7.3 `[OPS]` Smoke test E2E trên staging: đăng ký (có consent) → tạo hồ sơ → tính lá số → xem diễn giải → đăng xuất/đăng nhập → làm mới phiên → xoá tài khoản.
- S6.7.4 `[FE]` Xác nhận disclaimer, Privacy/Terms, liên kết mã nguồn, attribution hiển thị trên staging.
- S6.7.5 `[DOC]` Known Gaps registry Sprint 6, Final Review Report, Evidence Matrix tổng hợp (M1–M7), cập nhật README/CHANGELOG (BE + FE), bump manifest, lockfile và CHANGELOG (BE+FE) lên `0.6.0` (D-S6-07); Owner tạo tag `v0.6.0` trên commit `main` đã nghiệm thu.
- S6.7.6 `[DOC]` **Go/No-Go checklist** cho production (xem §7) và kế hoạch beta kín. **Bắt buộc xác minh các hạng mục blocker từ M2 (`KG-S6-11`, `KG-S6-03`):**
  1. Thay thế bản nháp `/privacy` và `/terms` (đang được liên kết ở footer) bằng bản đã được Owner và luật sư duyệt: gỡ banner nháp, gỡ `noindex`, điền đủ họ tên pháp lý Owner, email hỗ trợ và thông tin nhà cung cấp hạ tầng M5.
  2. Gỡ hai cờ preview (`REGISTRATION_CONSENT_PREVIEW`, `VITE_REGISTRATION_CONSENT_PREVIEW`) và hằng `2026-12-14-draft` ở cả Backend và Frontend; bật thu consent chính thức (`EC-S6-05`) kèm màn hình xác nhận lại cho tài khoản cũ (`D-M2-01`) và kiểm chứng CI xanh.
  3. Nếu go-live không bật đặt lại mật khẩu tự động (`KG-S6-03`), xác nhận Privacy Policy công bố rõ giới hạn này và đường dẫn yêu cầu xoá tài khoản hộ qua hỗ trợ (`runbook-data-export.md` §3.1 / `runbook-manual-password-reset.md` §3.1).
- S6.7.7 `[DOC]` Xoá các plan milestone tạm thời; lưu matrix vào `archive/sprint-6/`.

**Tiêu chí hoàn thành:** mọi EC ở §7 có trạng thái và bằng chứng; kết luận sprint do Owner sign-off.

---

## 7. Tiêu chí thoát cấp sprint (Exit Criteria)

| ID       | Tiêu chí                                                                                                                                                             | Milestone | Xác nhận bởi          | Trạng thái                                   |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------- | -------------------------------------------- |
| EC-S6-01 | `LICENSE` AGPL-3.0 có mặt; README/`package.json` nhất quán; liên kết mã nguồn + attribution GeoNames trong UI                                                        | M1        | Claude (đọc repo)     | **PASS (M1)**                                |
| EC-S6-02 | Provenance audit hoàn tất; `swisseph-license-record.md` hết trạng thái blocking                                                                                      | M1        | Owner                 | **PASS (M1)**                                |
| EC-S6-03 | `npm audit --omit=dev` chạy riêng từng package (BE, FE) không còn critical/high có bản sửa, trừ ngoại lệ `ACCEPTED GAP`; mâu thuẫn OQ-S6-09 được giải quyết bằng log | M1        | Owner (log)           | **PASS (M1; theo dõi `KG-S6-20` từ M3)**     |
| EC-S6-04 | Rate limiting hoạt động cho login/register/refresh/natal/search, có test 429                                                                                         | M1        | CI + Owner            | **PASS (M1)**                                |
| EC-S6-05 | Privacy/Terms công khai; consent bắt buộc khi đăng ký (BE+FE+E2E)                                                                                                    | M2        | CI + Owner            | **NOT VERIFIED — BLOCKER (`KG-S6-11` → M7)** |
| EC-S6-06 | Xoá tài khoản xoá cứng toàn bộ dữ liệu cá nhân, kể cả bản ghi soft-deleted                                                                                           | M2        | CI + Owner            | **PASS (M2)**                                |
| EC-S6-07 | PRD ghi rõ MVP = đăng ký trước; guest = v1.1; quy trình quên mật khẩu thủ công có tài liệu                                                                           | M2        | Claude                | **PASS (M2)**                                |
| EC-S6-08 | Redesign đúng phạm vi đã duyệt; không giảm baseline test/a11y; không thêm route                                                                                      | M3        | CI + Owner (thị giác) | **PASS (M3, 2026-12-23)**                    |
| EC-S6-09 | Landing thật; og:image; UI Spec §13 đúng sự thật                                                                                                                     | M4        | CI + Owner            | **PASS (M4, 2026-12-26)**                    |
| EC-S6-09B | Các trang còn lại theo G1 và phụ lục, giữ chức năng, a11y và SEO. Không thêm API, route hay dependency. Cần CI đúng SHA, duyệt thị giác và xử lý các ngoại lệ. | M4b | CI + Owner | **PASS WITH KNOWN GAPS** · G-E ngày 2027-01-02 · [danh sách §17](archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#17-ec-s6-09b). |
| EC-S6-10 | Tài liệu so sánh host/domain được duyệt; D-S6-05/06 ghi nhận                                                                                                         | M5        | Owner                 | Chưa thực hiện                               |
| EC-S6-11 | Deploy staging theo runbook; migrate + seed đủ 252 đoạn; trang prerender qua proxy đúng                                                                              | M6        | Owner (log)           | Chưa thực hiện                               |
| EC-S6-12 | Backup + restore thử thành công; giám sát/uptime hoạt động                                                                                                           | M6        | Owner                 | Chưa thực hiện                               |
| EC-S6-13 | Phiên làm mới được trên domain thật (cùng site); CORS/secrets/env đúng                                                                                               | M6        | Owner                 | Chưa thực hiện                               |
| EC-S6-14 | Đối chiếu ≥10 lá số với Astro.com đã ghi bằng chứng (gồm ca lịch sử múi giờ VN)                                                                                      | M7        | Owner                 | Chưa thực hiện                               |
| EC-S6-15 | Hiệu năng đo thật đạt (hoặc ghi KG)                                                                                                                                  | M7        | Owner                 | Chưa thực hiện                               |
| EC-S6-16 | Smoke E2E trên staging xanh; disclaimer hiển thị                                                                                                                     | M7        | Owner                 | Chưa thực hiện                               |
| EC-S6-17 | Known Gaps registry, Final Review Report, Evidence Matrix hoàn tất; version/CHANGELOG đồng bộ                                                                        | M7        | Claude + Owner        | Chưa thực hiện                               |

---

## 8. Known Gaps dự kiến (đăng ký trước, cập nhật khi thực hiện)

| ID                  | Nội dung                                                                                                                                                                                                                                                                                                                                                                                                                                  | Dự kiến đóng ở                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| KG-S6-01            | Điều khoản "nơi lưu dữ liệu" trong Privacy Policy dùng placeholder cho đến khi chọn host                                                                                                                                                                                                                                                                                                                                                  | M5/M6                                             |
| KG-S6-02            | Khi dùng xoá tài khoản tự phục vụ, bản sao trong backup sẽ tồn tại đến hết vòng đời backup — ghi rõ trong chính sách                                                                                                                                                                                                                                                                                                                      | M2/M6                                             |
| KG-S6-03            | Quên mật khẩu tự động, xác minh email chưa có (quy trình thủ công)                                                                                                                                                                                                                                                                                                                                                                        | Sau go-live                                       |
| KG-S6-04            | Cảnh báo Mặt Trăng khi chưa biết giờ sinh (KG-S4-06/FG-01)                                                                                                                                                                                                                                                                                                                                                                                | v1.1                                              |
| KG-S6-05            | Rủi ro bảo trì `swisseph-wasm` (G-14)                                                                                                                                                                                                                                                                                                                                                                                                     | Theo dõi                                          |
| KG-S6-06 | NVDA/VoiceOver chưa kiểm (KG-F6-14). Owner chấp nhận riêng ngoại lệ KG-M6-08 tại M4b. | OPEN · M6/M7 |
| KG-S6-07            | Rate limit in-memory: mất bộ đếm khi restart, không chia sẻ giữa nhiều worker/replica (D-S6-12)                                                                                                                                                                                                                                                                                                                                           | M5/M6 hoặc v1.1                                   |
| KG-S6-08            | 14 lỗ hổng dev-only ở `backend/` (`vitest@2.1.9` chain + `eslint@8.57.0` chain) — không đi vào bản production; nâng lên `vitest` & `@vitest/coverage-v8` `^4.1.12` (cùng bản `frontend/`) giảm 14 → 5 moderate thuộc `eslint@8` (cần kiểm tra `vitest.config.ts` và chạy full test); ghi `ACCEPTED GAP` ở M1 theo `D-S6-M1-07`                                                                                                            | Tooling chore sau M1                              |
| KG-S6-09            | Ảnh nền `frontend/src/assets/background/pngtree-15731971.jpg` (cả Pngtree Free và Premium/PRF đều cấm tái phân phối file gốc trên repo public) — **RESOLVED ở M1**: đã thay bằng nền CSS thuần ở `AuthLayout` và chạy `git filter-repo` xoá sạch khỏi toàn bộ lịch sử git (`main`, `dev`, tags `v0.3.0`/`v0.4.0`/`v0.5.0`)                                                                                                                | **RESOLVED (M1)**                                 |
| KG-S6-10            | File seed `backend/prisma/content/interpretations.vi.json` (`All Rights Reserved`) nằm chung trong repo `AGPL-3.0-only` trong khi Astrodienst AG yêu cầu toàn bộ dự án dưới AGPL/tương thích — đã triển khai lớp giảm thiểu chi phí thấp (`CONTENT_LICENSE.md`, `_license` trong JSON, ghi chú đầu 15 bài KB, biến `CONTENT_DIR`); vẫn cần tư vấn pháp lý trước go-live                                                                   | Trước go-live (M6/M7)                             |
| KG-S6-11            | **GO-LIVE BLOCKER (M2):** Hai cờ consent preview mặc định tắt (chưa thu consent thật ở production, `EC-S6-05` = `NOT VERIFIED`), còn hardcode `2026-12-14-draft` ở BE/FE, và `/privacy`, `/terms` bản nháp (banner nháp + `noindex`) đang được liên kết công khai ở footer                                                                                                                                                                | Go/No-Go M7 (`S6.7.6`) — bắt buộc trước mở public |
| KG-S6-12…22         | Các Known Gaps phát sinh/theo dõi từ M3 (`KG-S6-12/13` điều hướng và drawer, `KG-S6-14/15` UI-04/05/06 đã triển khai M4b. Owner đóng KG-S6-12…15 ngày 2027-01-01, `KG-S6-16..19` `ACCEPTED GAP` Figma, `KG-S6-20` Backend `npm audit --omit=dev` 5 lỗ hổng Prisma peer, `KG-S6-21` hiệu năng GPU/pin animation Auth vô hạn trên mobile, `KG-S6-22` Dependabot `open-pull-requests-limit: 0`) — chi tiết tại [Sprint_6_Known_Gaps_Registry.md](archive/sprint-6/Sprint_6_Known_Gaps_Registry.md) | M6 / M7 hoặc sau go-live                          |
| KG-S6-23 | Entry JS 83 402 → 77 609 → [77 635 byte gzip](archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt) tại `7fa0962`, dưới trần 82 785. | CLOSED · Owner xác nhận 2027-01-01. Đo tải thực tại [S6.7.2a](#s672a). |
| KG-S6-24 | W09, vùng chọn SVG có nút HTML tương ứng. | ACCEPTED GAP · giữ ChartWheel |
| KG-S6-25 | W16 độc lập, không có nút khôi phục theo G1, O-M4B-14. | ACCEPTED GAP · M4b, rà lại tại S6.6.3 |
| KG-S6-26 | Drawer trên Safari iOS chưa kiểm thiết bị thật. | OPEN · [S6.6.5a](#s665a) |
| KG-F6-07 & KG-F6-21 | **Cập nhật M4:** `KG-F6-07` (`og:image`) → **`PARTIALLY RESOLVED`** (xong Landing `/` P1; KB hoãn P2); `KG-F6-21` (`verify:hydration` chưa chạy trong CI) → **`OPEN`** với phạm vi mở rộng gồm **Landing `/` + 16 route `/knowledge*`** (đưa vào M6 `S6.6.10` và M7 `S6.7.2`)                                                                                                                                                             | M6 (`S6.6.10`) / M7 (`S6.7.2`)                    |

---

## 9. Rủi ro chính

| Rủi ro                                                             | Giảm thiểu                                                                                            |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Nâng `zod`/`axios`/`react-router` làm vỡ schema, OpenAPI hoặc test | Nâng từng nhóm nhỏ, chạy full suite sau mỗi bước, tách task riêng nếu phải nâng major                 |
| M3 trượt phạm vi (redesign không có điểm dừng)                     | Owner chốt phạm vi và ngân sách ở S6.3.1; guardrail "không route mới/không đổi API/không Chart Wheel" |
| Redesign làm vỡ E2E hoặc a11y                                      | Giữ semantic selector; hồi quy bắt buộc ở S6.3.6                                                      |
| M4b tăng số request JS, còn thiếu kiểm trình đọc màn hình | Theo dõi số request sau khi đóng KG-S6-23, kiểm focus và trình đọc màn hình trên staging, đo lại M7 |
| Chọn host muộn làm trễ Privacy Policy và hạ tầng                   | Bắt đầu nghiên cứu M5 song song từ M1; điều khoản dữ liệu để placeholder có KG                        |
| Xoá tài khoản bỏ sót bản ghi soft-deleted/snapshot                 | Test tích hợp liệt kê mọi bảng chứa dữ liệu người dùng                                                |
| Seed content bị bỏ khỏi quy trình production                       | Task S6.6.2 + kiểm tra đếm 252 trong smoke test M7                                                    |
| Cookie `SameSite=Strict` hỏng khi khác site                        | Ràng buộc cùng registrable domain ở M5; EC-S6-13                                                      |
| Môi trường sandbox không chạy được E2E/Prisma/Docker               | Owner chạy và dán log; tách "Claude chạy" khỏi "Owner xác nhận" trong matrix                          |

---

## 10. Định nghĩa hoàn thành (Definition of Done) cho mỗi milestone

1. Mọi task có commit rõ ràng trên `dev`; lint, typecheck, format:check, build, test xanh (BE và FE khi liên quan).
2. Evidence Matrix của milestone được viết bằng **lệnh thật**, không tự chứng nhận; log Owner cung cấp được ghi kèm.
3. Evidence commit + CI run xanh được ghi vào matrix.
4. Known Gaps cập nhật; không có "PASS" cho phần chưa kiểm chứng.
5. Plan milestone tạm thời bị xoá sau khi đóng; chỉ matrix được lưu trữ.
6. Owner sign-off milestone, rồi mới cập nhật `main` theo convention.

---

## 11. Lịch sử phiên bản plan

| Phiên bản | Ngày       | Thay đổi                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v1.0      | 2026-12-04 | Bản đầu: 7 milestone, OQ-S6-01…08                                                                                                                                                                                                                                                                                                                                                                                                 |
| v1.1      | 2026-12-05 | Tích hợp quyết định OQ-S6-01…08 thành D-S6-07…14; thêm baseline git, mâu thuẫn audit (OQ-S6-09), OQ-S6-10/11; viết lại M1 (đánh số lại S6.1.x, thêm S6.1.0, S6.1.8, S6.1.12, S6.1.13); thêm S6.2.11, S6.5.6, S6.6.11; làm rõ EC-S6-03; chỉnh KG-S6-07                                                                                                                                                                             |
| v1.2      | 2026-12-08 | Đóng OQ-S6-09/10 (D-S6-15/16), SPDX `AGPL-3.0-only` (D-S6-17), chấp nhận mặc định M1 (D-S6-18), chốt OQ-S6-12/13 (D-S6-19/20); S6.1.8 chuyển thành bắt buộc cho backend; thêm KG-S6-08; giải thích kết quả audit gốc repo                                                                                                                                                                                                         |
| v1.3      | 2026-12-09 | Tích hợp phản hồi review M1: chỉnh mô hình dual-license Swiss Ephemeris (AGPL vs Professional License, chọn AGPL trước go-live); sửa lộ trình `KG-S6-08` (`vitest@^4.1.12`); thêm `KG-S6-09` (xoá `pngtree-15731971.jpg` khỏi `HEAD` + lưu ý lịch sử git) & `KG-S6-10` (tư vấn pháp lý / tách repo nội dung seed JSON); cập nhật bằng chứng CI M1 `#488`/`#401` tại `f997809`                                                     |
| v1.4      | 2026-12-15 | Tích hợp phản hồi review M2: thêm `KG-S6-11` (blocker go-live: consent chính thức chưa bật, gỡ cờ preview + hằng `2026-12-14-draft`, thay bản nháp `/privacy` & `/terms` đang liên kết ở footer) và mở rộng Go/No-Go checklist ở M7 (`S6.7.6`) kèm ràng buộc công bố giới hạn quên mật khẩu & xoá hộ (`KG-S6-03`)                                                                                                                 |
| v1.5      | 2026-12-26 | Đồng bộ đóng **M3** (`EC-S6-08 PASS`, 2026-12-23) và **M4** (`EC-S6-09 PASS`, 2026-12-26): cập nhật trạng thái M1–M4 tại §3, §6, §7; ghi nhận `KG-S6-12..22`, `KG-F6-07` (`PARTIALLY RESOLVED`) và `KG-F6-21` mở rộng gồm Landing `/` vào §8; bổ sung bàn giao `dist/landing.html` + 404/soft-404 Nginx (`S6.6.3`), cổng `verify:hydration` trong CI (`S6.6.10`) và kiểm chứng hiệu năng/Firefox-Safari/WebP (`S6.7.2`) vào M6/M7 |
| v1.6 | 2026-12-31 | D-S6-21 thêm M4b và EC-S6-09B, cập nhật bàn giao, các rủi ro và Registry trước G-E. |
| v1.6 · bổ sung trước G-E | 2027-01-02 | Ghi KG-S6-24–26, kiểm Safari iOS tại S6.6.5a và đo bắt buộc chuỗi tải layout cùng KB tại S6.7.2a. |
| v1.7 | 2027-01-02 | Owner xác nhận G-E, đóng M4b và EC-S6-09B với trạng thái PASS WITH KNOWN GAPS. Giữ các mục bàn giao M6/M7. |
