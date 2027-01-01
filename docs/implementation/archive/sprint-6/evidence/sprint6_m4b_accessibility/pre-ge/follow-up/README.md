# W10 và W17 · Đo lại trước G-E, 2027-01-01

Bản thử là dev `6e2b915e843658e82dce98da3cc20b859a85dee3` cộng [5 tệp](source.csv) gồm mã, CSS và test. Cột sha256LF dùng khi Git chuẩn hóa CRLF. [Matrix](../../../../Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md) · [Biên bản Owner](../Owner-Manual-Test-Report.md) · [Test](tests.txt) · [Xác minh](verification.txt)

## Kết quả

- [W10](settings.csv) ở 320/375/768/1024/1440 Light và Dark. Khung 37 → 46 px tính cả viền, input 35 → 44 px, mắt hiện và ẩn 30×18 → 44×44. Tab tới nút mắt, focus có outline đặc 2 px, Hủy trả focus. Chỉ áp dụng trong biểu mẫu của Settings. E2E xóa tài khoản chỉ dùng tài khoản thử riêng.
- [W17](fallback.csv) giữ request của chunk Terms khi mở /terms trong phiên sạch. Với reduce, animation none, không có chuyển động sau 250 ms. Khi no-preference vẫn quay 1 giây/vòng. Cả hai giữ status polite với nhãn “Đang tải trang...”, một main, không chuyển focus vào spinner khi đo. Status biến mất và h1 xuất hiện khi thả request. Chỉ thay SuspenseFallback.
- [W09](targets.csv) giữ 10 nút hành tinh SVG ở mỗi tổ hợp. Owner chấp nhận kích thước trực tiếp qua KG-S6-24. Mỗi nút SVG có nút HTML cùng hành tinh đạt 44×44 trở lên. KG-M6-08 áp dụng riêng màu nét góc chiếu.
- [W16](system.csv) cố ý ngắt tải module để tái tạo lỗi. Sáu hash PNG trùng [router.csv](../../../sprint6_m4b_regression/11/router.csv), Owner duyệt 6/6 ảnh ngày 2027-01-01. [Hydration](hydration-report.json) chạy tại workspace có thay đổi. Báo cáo ghi gitDirty=true. Owner đã xác nhận kết quả. [Kiểm tra sau commit](source-check.txt) khớp 5/5 tệp tại `7fa0962` và hash JSON gốc.
- [Đo lại](coverage.csv) 226 mẫu, [hành trình](journey.txt) 12 thao tác ở mỗi theme. Bảng [vùng chạm](targets.csv) chỉ trích SVG, nút HTML tương ứng và W10-confirm từ 3 032 lượt đo, [tương phản](contrast.csv) trích W10, W16 router và W17 từ 1 158 nhóm. Log xác minh kiểm toàn bộ trước khi trích. Ngoài W10-confirm, bảng DOM khớp [lượt trước](../targets.csv) sau khi bỏ qua giờ tính trong tên truy cập W08. Liên kết trong văn bản và footer vẫn được theo dõi riêng. Xem [phương pháp và giới hạn](../README.md).

## Tái tạo

Dùng môi trường như [lượt trước](../README.md), cổng 5173 trống, backend thử ở 3000, PostgreSQL 16 tạm, cờ Preview tắt, chạy một worker E2E. Dựng frontend bằng `npm run build` và `npm exec -- vite build --manifest --outDir ../dist-map`. Chép [measure.mjs](../measure.mjs) cùng [verify-fix.mjs](verify-fix.mjs) vào thư mục trống. Chạy tuần tự tại đó để không ghi đè bằng chứng. Các lệnh tạo tài khoản thử nên chỉ dùng DB tạm.

```powershell
node ./verify-fix.mjs $frontend
node ./measure.mjs $frontend
```

Trong lượt đo, manifest được đặt trong thư mục tạm riêng. Bản script lưu kèm dùng vị trí chuẩn cạnh frontend để tái tạo, đã định dạng lại và bỏ phần kiểm W11 không dùng của script bổ sung. Các ca W11 vẫn được kiểm bằng measure.mjs. Hai script không thay thế bộ Vitest, E2E hoặc kiểm thủ công.

Chạy format trước hoặc sau verify:hydration. Trong lúc chạy, công cụ hydration tạo hai thư mục build tạm mà Prettier có thể quét. Lần format đầu báo 120 tệp ở đúng hai thư mục này. Sau khi công cụ tự dọn, lần chạy đầy đủ tiếp theo đạt. Không thay cấu hình bỏ qua tệp.
