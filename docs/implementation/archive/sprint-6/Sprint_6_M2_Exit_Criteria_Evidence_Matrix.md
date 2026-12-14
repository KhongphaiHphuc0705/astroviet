# Sprint 6 · M2 Evidence Matrix

**Milestone:** Privacy & Legal Minimum. **Plan cha:** v1.3. **Baseline:** `dev@e29f79b`. **HEAD đối chiếu:** `da01ed8dc29e23eb834661edd515b7134d7f4661`.

**Trạng thái milestone:** `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`. Matrix ghi kết quả theo phạm vi từng lần chạy. Owner đã review các tài liệu vận hành. Xác nhận pháp lý, diễn tập của Owner và CI M2 vẫn theo dõi riêng. [Plan cha](../../Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md) · [Known Gaps](Sprint_6_Known_Gaps_Registry.md)

## 1. Tiền đề C0 và chỉ mục CI

| Phạm vi                       | SHA                                        | Kết quả                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1 trước khi viết lại lịch sử | `f997809` → `64e7cfb`                      | Run lịch sử [Backend #488](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48298076398) và [Frontend #401](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48298076541) theo [Matrix M1 §7.9–7.10](Sprint_6_M1_Exit_Criteria_Evidence_Matrix.md#79-complete-m1-commit-index-dev-branch--post-git-filter-repo-purge). |
| Baseline M2                   | `e29f79bff56b6b975d969ba3efaf9453598e58f6` | Truy vấn GitHub Actions theo đúng SHA và sự kiện push trả về `success` cho [Backend #490](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48447051148) và [Frontend #406](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/48447051033).                                                                              |
| HEAD kỹ thuật M2              | `da01ed8dc29e23eb834661edd515b7134d7f4661` | Commit cục bộ, chưa push. `origin/dev` trong checkout đang ở `e29f79b`. CI của SHA M2 còn chờ.                                                                                                                                                                                                                                                 |

## 2. Kiểm tra cục bộ

| Phạm vi                     | Lệnh và kết quả đã ghi nhận                                                                                                                                                                                            | Giới hạn bằng chứng                                                                                           |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Backend                     | S6.2.4 chạy `npm run test` với Vitest trỏ vào PostgreSQL 16 test cô lập, đạt 805 test trong 114 file. `npm run typecheck` và `npm run generate:openapi` đạt.                                                           | Kết quả ở đợt S6.2.4.                                                                                         |
| Frontend                    | S6.2.2 chạy `npm run build` và đạt 11 kiểm tra prerender Knowledge Base. S6.2.6 có 165 test hồi quy trong 26 file và lượt kiểm tra cuối 17 test trong 3 file. Playwright chạy xóa tài khoản với Backend thật, đạt 1/1. | Các lượt test có phạm vi giao nhau. Kết quả được ghi theo từng lượt. Full suite và E2E trên SHA cuối còn chờ. |
| Lint, Prettier và typecheck | Lượt C10, cả hai package đạt `npm run lint`, `npm run format:check` và `npm run typecheck`. Backend có 3 cảnh báo import `jsonwebtoken`.                                                                               | Chạy trên workspace còn thay đổi chuẩn bị S6.2.3. Plan M2 tạm có cảnh báo định dạng toàn file từ trước.       |
| Audit và CI M2              | Bằng chứng audit tại M1 xem Matrix M1.                                                                                                                                                                                 | Audit production, full lint/typecheck/build/test và E2E cần tổng hợp trên SHA cuối khi consent sẵn sàng.      |

## 3. Task và bằng chứng

Các SHA dưới đây là commit của thay đổi. Kết quả cục bộ đến từ đợt kiểm tra của từng task. CI đúng SHA cuối theo §1.

| Task    | SHA và bằng chứng cục bộ                                                                                                                                 | Trạng thái và phần còn lại                                                                                                                |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| S6.2.1  | `2fe223b` · Agent đối chiếu 90/90 trường scalar trong kiểm kê kỹ thuật.                                                                                  | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` · Pháp lý duyệt phân loại, căn cứ và thời hạn giữ.                                           |
| S6.2.2  | `9cf85e4` · Agent chạy Vitest 97/97 và Playwright 2/2 với phiên mô phỏng, build/prerender đạt.                                                           | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` · Quyết định công bố Privacy/Terms, proxy M6.                                                |
| S6.2.3  | C3 `528d2d1` · C6 preview `da01ed8`. Owner đã review. Migration, test PostgreSQL và E2E preview đạt theo §4.                                             | `PASS` cho kỹ thuật preview. Consent chính thức và EC-S6-05 chờ duyệt, triển khai và kiểm chứng.                                          |
| S6.2.4  | `472f651` · Agent chạy cascade trước khi sửa API và toàn bộ 805 test Backend sau triển khai.                                                             | `PASS` cho test cục bộ. M6 kiểm tra JSON DELETE và cookie qua proxy thật.                                                                 |
| S6.2.5  | `7a1af14` · Owner review runbook. Agent chạy truy vấn PostgreSQL chỉ đọc với hai tài khoản giả, kiểm tra bản ghi đã duyệt và loại dữ liệu ngoài phạm vi. | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` · Owner diễn tập. Pháp lý và Owner duyệt thủ tục, phạm vi và cách giao. M5/M6 kiểm tra kênh. |
| S6.2.6  | `cd83b4e` · Owner review UI. Agent chạy Vitest và E2E Backend thật, kiểm cookie và thông tin xác thực cũ, dọn cache và phiên.                            | `PASS` cho test cục bộ.                                                                                                                   |
| S6.2.7  | `d782451` · Owner review runbook. Agent đối chiếu bốn tình huống giả trên tài liệu.                                                                      | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` · Owner diễn tập và quyết định điều kiện go-live D-M2-11.                                    |
| S6.2.8  | `2fc9d49` · Trước sửa, test phát hiện fixture refresh token lọt log. Sau sửa, 142 test trong 29 file đạt, gồm PostgreSQL và lỗi Prisma P2002.            | `PASS` cho test redaction cục bộ. Retention IP/log chờ D-M2-09 và M6.                                                                     |
| S6.2.9  | `f444967`, `472f651`, `cd83b4e` · Đối chiếu PRD đăng ký trước, route guest v1.1, Settings và REST DELETE.                                                | `PASS` cho đối chiếu tài liệu.                                                                                                            |
| S6.2.10 | `6ac1158` · Owner duyệt disclaimer. Agent chạy 166/166 Vitest và 1/1 Playwright responsive với API mô phỏng.                                             | `PASS` cho test cục bộ. Assert bổ sung trong suite Backend thật chờ CI.                                                                   |
| S6.2.11 | `a6487cc` · Owner review tài liệu quyết định vận hành.                                                                                                   | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` · Các quyết định mở theo §7.                                                                 |

## 4. S6.2.3 · Triển khai kỹ thuật và hồ sơ pháp lý

C3 thêm bảng sự kiện `identity.user_consents`. C6 có chế độ thử nghiệm với dữ liệu giả, cần bật đồng thời `REGISTRATION_CONSENT_PREVIEW=true` ở Backend ngoài production và `VITE_REGISTRATION_CONSENT_PREVIEW=true` ở Frontend. Production giữ hợp đồng hiện tại. Bản thử dùng `2026-12-14-draft` và không đưa vào hồ sơ consent chính thức. [Ma trận dữ liệu cập nhật](../../../legal/personal-data-matrix.md)

PostgreSQL 16 test cô lập áp đủ 6 migration. Ca nâng cấp riêng giữ nguyên 1 tài khoản giả cũ và tạo 0 sự kiện backfill. API/tích hợp đạt 8/8, gồm lưu hai lựa chọn, sai hoặc thiếu giá trị, lệch phiên bản và cascade khi xoá tài khoản. Playwright với Backend thật đạt 1/1 ở preview.

Đợt S6.2.3 đạt 60 test đơn vị Backend và 56 test Frontend, sinh được OpenAPI và qua lint, Prettier, typecheck ở cả hai package. Hook commit chạy lại kiểm tra trên các file staged. Các lượt kiểm tra chức năng cục bộ được ghi theo phạm vi đã chạy, còn CI trên SHA M2 chờ.

**Đã chốt phía Owner:** tách chấp nhận Điều khoản khỏi consent xử lý dữ liệu. Thu consent riêng theo từng mục đích khi căn cứ là consent. Backend ghi thời điểm và đối chiếu phiên bản. Tài khoản thật chỉ có ở dev, giữ dữ liệu cũ, không backfill và hỏi xác nhận ở lần đăng nhập kế tiếp sau khi bật luồng.

**Trước khi dùng schema với dữ liệu thật:** dùng ma trận S6.2.1 để lập một dòng cho mỗi mục đích. Ghi dữ liệu và chủ thể, điều/khoản áp dụng, lý do dữ liệu cần thiết, thời điểm thu thập, hành vi khi từ chối hoặc rút, và bằng chứng cần giữ. Yêu cầu pháp lý xác nhận từng dòng, gồm nội dung bằng chứng và thời hạn giữ. Đối với tài khoản/phiên, đánh giá Điều 19 khoản 1 điểm d theo thỏa thuận thực tế. Đánh giá riêng việc tính lá số, lưu hồ sơ/lá số, IP/log, dữ liệu người khác và truy vấn GeoNames có chứa dữ liệu cá nhân. Rà Điều 17/20 khi có chuyển giao hoặc xử lý xuyên biên giới. [Ma trận S6.2.1](../../../legal/personal-data-matrix.md) · [Luật 91/2025/QH15](https://vanban.chinhphu.vn/?docid=214590&pageid=27160)

**Trước khi bật consent chính thức:** duyệt bản Terms, Privacy và nguyên văn lựa chọn theo mục đích, phiên bản đầu tiên và ngày hiệu lực. Các lựa chọn consent để trống mặc định, hiển thị đủ thông tin theo Điều 9 và đặt trước khi thu thập theo Điều 11 khi áp dụng. Chốt quy trình rút theo Điều 10 và phạm vi được dùng khi tài khoản dev cũ bỏ qua hoặc từ chối. Bằng chứng consent phải truy được ai, khi nào và nội dung cụ thể. Đề xuất lưu mã chủ thể được xác minh, mục đích, hành động, giờ UTC của Backend và liên kết tới bản thông báo/lựa chọn bất biến đã duyệt. [Luật 91/2025/QH15](https://vanban.chinhphu.vn/?docid=214590&pageid=27160) · [Nghị định 356/2025/NĐ-CP, Điều 6](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf)

**Migration:** kiểm tra dev thật và test theo phạm vi Owner cho phép, lưu log `prisma migrate deploy` và `prisma migrate diff` khi schema được duyệt. Đã kiểm chứng 6 migration trong PostgreSQL test cô lập, gồm case nâng cấp với tài khoản giả cũ. Chưa chạy C3 trên dev có dữ liệu thật hoặc production.

## 5. Bằng chứng xoá và redaction

- Cascade PostgreSQL 16 ở S6.2.4. Tài khoản A có 1 user, 2 refresh token, 2 hồ sơ sinh, 2 chart, 4 hành tinh, 2 nhà, 2 góc, 2 góc chiếu, 2 mẫu hình và 4 liên kết mẫu hình. Sau xoá, cả 10 nhóm về 0. So sánh toàn bộ dữ liệu tài khoản B trước và sau cho kết quả giống nhau.
- Redaction S6.2.8. Ca trước sửa phát hiện giá trị fixture trong log. Sau sửa, API và unit suite xác nhận token/cookie, email, từ khóa địa danh và dữ liệu đầu vào nhạy cảm được che. Kết quả chỉ ghi trên fixture.

## 6. Exit Criteria

| EC         | Trạng thái                                   | Điều kiện còn lại                                                                                                                             |
| ---------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| EC-S6-05   | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Preview đã pass. Chính sách và các lựa chọn chính thức, xác nhận lại tài khoản cũ, migration môi trường thật, consent bắt buộc và CI còn chờ. |
| EC-S6-06   | `PASS` cục bộ                                | Test PostgreSQL và E2E đạt. Gắn CI đúng SHA và xác minh qua proxy ở M6.                                                                       |
| EC-S6-07   | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | PRD/backlog và runbook đã review. Owner diễn tập và xác nhận; nếu reset thật là điều kiện go-live, cần duyệt và kiểm chứng luồng đó.          |
| EC-S6-M2-R | `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` | Full test/build/audit trên SHA cuối và CI đúng SHA.                                                                                           |
| EC-S6-M2-L | `PASS` cục bộ                                | CI đúng SHA và xác nhận retention theo D-M2-09.                                                                                               |

## 7. Xác nhận và bàn giao

- **Owner:** phạm vi truy cập và dữ liệu đã lưu khi người dùng cũ bỏ qua hoặc từ chối, cách diễn tập S6.2.5/7, quyết định reset thật ở go-live, họ tên pháp lý dùng khi công bố, triển khai BE/FE đồng bộ hay C5.
- **Luật sư và Owner:** căn cứ và bằng chứng S6.2.3, xử lý bằng chứng sau khi xóa tài khoản, phạm vi xuất, kênh giao, xác minh, thời hạn theo quyền, retention IP/log/backup, khả năng giữ định danh nếu dùng nhật ký xoá, duyệt Privacy/Terms và consent trước công bố. Luật sư xác nhận DPIA và CTIA theo luồng dữ liệu thực tế, gồm dữ liệu thật đã xử lý ở dev.
- **M5:** nhà cung cấp, hosting/domain, nơi lưu và địa chỉ email chính thức. **M6:** xác minh nơi xử lý, luồng dữ liệu và email, kênh giao bản xuất, proxy SPA/DELETE và cookie, cấu hình retention và diễn tập restore.
- **Khi đóng M2:** xác nhận đủ điều kiện C3/C6 và CI đúng SHA, lưu log migration, cập nhật Known Gaps theo quyết định của Owner, rồi ghi sign-off. Giữ plan tạm đến khi Owner nghiệm thu milestone.

## 8. Bàn giao tạm sang M3

Owner đã đồng ý bàn giao tạm để bắt đầu S6.3.1 trên các route và hợp đồng hiện tại. M2 giữ trạng thái `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` và giữ plan tạm. EC-S6-05 còn chờ bật và kiểm chứng consent chính thức. EC-S6-07 còn chờ Owner diễn tập. CI trên SHA M2 vẫn chờ.

Production tiếp tục tắt consent bắt buộc. Hai cờ preview mặc định tắt, Backend vô hiệu preview khi `NODE_ENV=production`. Giữ cờ frontend tắt khi build production. Bản nháp tiếp tục dùng cho dữ liệu giả ở môi trường thử nghiệm riêng.
