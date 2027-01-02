# M4b · Bàn giao trước Hosting

Ngày 2027-01-02 · Owner xác nhận G-E, đóng M4b và EC-S6-09B với trạng thái **PASS WITH KNOWN GAPS** theo [Matrix §17–18](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#17-ec-s6-09b). Mã nguồn `7fa0962` có CI 2/2 đạt. Bản bằng chứng `87cb9a4` có [Backend CI #621](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53122736379) đạt.

[Evidence Matrix](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md) · [Known Gaps](../../../implementation/archive/sprint-6/Sprint_6_Known_Gaps_Registry.md) · [Sprint 6 v1.6](../../../implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md) · [Biên bản kiểm thủ công](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/S6.4b.10-Manual-Test-Report.md)

## Phạm vi đã triển khai

- W01–W08 dùng Dashboard hai truy vấn độc lập, điều hướng tới `/app`, drawer quản lý focus, danh sách mỗi hàng một thẻ và form hai bước tối đa 720px.
- W09 tách điều hướng từng phần khỏi ChartWheel. Kiểm chiều rộng vùng chứa 1009/1010px và chiều cao khả dụng khi ghim. W10 giữ luồng xóa tài khoản và yêu cầu mật khẩu.
- W11–W13 dùng lưới 3→2→1, nền phủ main đến hai mép và cột đọc tối đa 65ch. W14/W15 giữ nguyên bản nháp. W16 độc lập với layout. W17 giữ thông báo tải. Không có API, route hoặc dependency mới.
- [UI §11, §13](../../Frontend_UI_Specification.md#13-page-specification), [tokens §17](../../Design_System_Specification.md#175-quy-ước-m4b-trên-b80f7f1) và [kiến trúc](../../Frontend_Architecture_Specification.md#6-routing-architecture) mô tả hành vi ở SHA trên và ghi riêng thay đổi cách tải layout đã được duyệt.

## Bằng chứng nghiệm thu G-E

Owner đã duyệt [W10/W17](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/follow-up/README.md) và sáu ảnh W16 ngày 2027-01-01. [CI hai workflow](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/follow-up/ci.txt) đạt tại `7fa0962`. [Biên bản bổ sung](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md) ghi nhận Owner xác nhận 04B đạt ở zoom 200% trên Light và Dark.

1. Owner xác nhận G-A và duyệt [manifest G-D v2](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_after/manifest.csv) SHA-256 `F4B31B3B9467708F7AC782525DCB6622B4C631E189EABF8BC21D2E5A728B1752` ngày 2026-12-31. G-B đã hoàn tất, G-C và G-D gốc theo biên bản. Ảnh router task 11 nằm ngoài gói.
2. Owner xác nhận [hydration sau sửa](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/follow-up/hydration-report.json) ngày 2027-01-01. Lượt local khớp mã đã commit. M6 theo dõi KG-F6-21 về CI hydration.
3. [Entry JS](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt) 77 635 byte gzip dưới trần 82 785. Owner đóng KG-S6-23. Đo tải đầu Auth/App và số request Landing tại M7.
4. Owner đóng KG-S6-12 đến KG-S6-15. KG-M6-08 và KG-S6-24 là hai ngoại lệ độc lập của W09. KG-S6-25 ghi giới hạn W16 không có lối khôi phục trong trang, theo G1. W03–08 đạt 100% và 200% theo Owner, ảnh Drive đã kiểm tại Matrix §7. Owner duyệt riêng mức tăng KB 17,19% tại Matrix §18.

## M5 · Hosting và domain

Đã đủ điều kiện bắt đầu M5 theo D-S6-21. Chọn host, vùng lưu trữ, domain và email hỗ trợ. Đối chiếu cấu hình site/API, mô hình cookie cùng site, chi phí dữ liệu tĩnh và các placeholder M2 trước khi khóa cấu hình.

## M6 · Hạ tầng và staging

- S6.6.3 kiểm Nginx bằng HTTP trực tiếp. `/` phục vụ `landing.html` với OG riêng. `/knowledge` dùng HTML danh sách, 15 slug dùng HTML tương ứng. Kiểm 17 tệp KB kể cả `knowledge/index.html`, sitemap 17 URL. Phân biệt slug thiếu với route lạ và liên kết sâu SPA. Kiểm mã HTTP và soft 404, giữ `index.html` trung tính. Xem [bàn giao Landing](../sprint6-m4/Landing_Seo_Handoff.md).
- [S6.6.5a](../../../implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#s665a) · KG-S6-26 còn mở. Trên iPhone thật, kiểm focus, Tab hai chiều, khóa cuộn, đóng, trả focus về Menu và đổi route. Ghi thiết bị, SHA và kết quả từng ca kể cả phần chưa kiểm. KG-S6-13 đã đóng cho phạm vi Chrome.
- S6.6.10 tích hợp hydration vào CI theo KG-F6-21. Kiểm desktop và mobile trên staging, focus khi chuyển trang, anchor sau refresh, zoom 200%, gradient hai theme và chuỗi tạo hồ sơ → tính → Diễn giải. Kiểm NVDA/VoiceOver theo KG-S6-06 và KG-F6-14.
- Đối chiếu KG-S6-20 với phụ thuộc được đóng gói thực tế. Không tự nâng major từ kết quả audit. Giữ hai cờ consent preview tắt mặc định, giữ banner và noindex.

## M7 · Hiệu năng và Go/No-Go

[S6.7.2a](../../../implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#s672a) bắt buộc đo Login, Register, Dashboard trên mạng chậm với cache lạnh và ấm. Ghi chuỗi request layout → trang, hai khoảng chờ, thời gian tới khi thao tác được và trace đã lọc thông tin phiên. Đo lại chunk KB và tải thực của danh sách, bài viết. Mốc M4b là 8 024 byte gzip. Lưu kết quả ở Matrix M7.

Dùng UI sau G-E cho EC-S6-15/16. Tại S6.7.2 chạy Lighthouse trên domain thật, đo tải 4G, thời gian tính lá số, kiểm Network Firefox/Safari, GPU và pin mobile (KG-S6-21). Đối chiếu KG-S6-23 với tổng JS tĩnh của Landing và số byte tải thực tế. Chạy lại hydration trên cấu hình gần production. KG-F6-07 còn phần OG của KB. Tại S6.7.6 kiểm lại toàn bộ Registry. **EC-S6-05 vẫn NOT VERIFIED, KG-S6-11 vẫn chặn go-live** đến khi Owner hoàn tất quyết định pháp lý.
