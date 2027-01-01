# Kiểm tra P0.2–3 trước G-E · 2027-01-01

Kết quả dưới đây là lượt trước sửa. Xem [kiểm tra sau sửa W10/W17](follow-up/README.md) và [xác nhận W03–08, KG-S6-24](Owner-Manual-Test-Report.md).

Mã `6e2b915e843658e82dce98da3cc20b859a85dee3` · [Matrix](../../../Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md) · [Checklist và biên bản Owner](Owner-Manual-Test-Report.md) · [Kiểm tra và hash](verification.txt)

## Tái tạo

Dùng bản sao cô lập của [build KG-S6-23](../../sprint6_m4b_regression/11/kg23/README.md), Windows, Node 22.18.0, Chromium 161.0.8219.4, locale vi-VN, DPR 1, giảm chuyển động. Đã so nguồn và manifest trong 481 tệp frontend, 201 tệp backend với workspace sạch riêng hai cây mã. `dist` từ `npm run build`, bản đồ chunk từ `npm exec -- vite build --manifest --outDir ../dist-map`. FE dùng site http://localhost:5173, API http://localhost:3000. Cả hai cờ Preview tắt.

1. Dùng PostgreSQL 16 trống, tạm thời và backend test tương ứng. Chạy `npm run prisma:deploy` (7 migration), `npm run prisma:seed:content` (252/252), rồi `node dist/server.js` trong bản sao backend, tắt rate limit cho test. Không dùng DB cá nhân hoặc production. Các lệnh sau đăng ký tài khoản giả và tạo bản ghi.
2. Chép [measure.mjs](measure.mjs) và [verify-ui.mjs](verify-ui.mjs) vào thư mục kết quả mới, chạy tuần tự tại đó để giữ log cũ. Tham số là đường dẫn tuyệt đối đến bản sao frontend có node_modules, dist và bản đồ chunk nằm cạnh thư mục frontend. Hai script tự phục vụ bản build ở 127.0.0.1:5173.

```powershell
node ./measure.mjs $frontend
node ./verify-ui.mjs $frontend
```

3. Đọc từng CSV trước khi kết luận. Mã thoát 0 cho biết phép đo chạy xong. Các kiểm tra quan sát như kích thước và chuyển động có thể ghi lỗi dù script không ném ngoại lệ. Dừng backend và DB thử sau lượt đo. Khi đổi SHA hoặc nội dung, lưu log riêng và duyệt lại theo hash. Thời điểm tính, dữ liệu phiên giả và ánh xạ chunk có thể thay đổi.

Lượt chuẩn bị đã gặp timeout khi kết nối API trong sandbox và lỗi request khi phục vụ HTML bằng interception. Đã chuyển sang HTTP loopback thật. Hai lần dừng kế tiếp do trình đo chưa điền ngày để bật ô nơi sinh, rồi tìm nhãn mật khẩu thiếu dấu bắt buộc. Đã sửa trình đo, chạy lại từ đầu, dùng label bao quanh từng radio. Lượt hoàn chỉnh không dùng ép click, không đổi mã ứng dụng.

## Cách đọc

- [Hành trình](journey.txt) đếm từ danh sách có một hồ sơ. Không tính đăng ký, đăng nhập, tạo dữ liệu đầu, chờ hoặc cuộn tự động. Chỉ gợi ý địa danh dùng fixture như baseline. Hai POST thật trả 201. Mỗi click hoặc fill là một bước. Hai theme đều đạt 12. Đây là số bước trên Chromium theo viewport, không đo số lần gõ phím trên thiết bị thật.
- [Phạm vi](coverage.csv) gồm 22 trạng thái × 5 chiều rộng × 2 theme và drawer ở 3 chiều rộng × 2 theme. 320/375/768 cao 812, 1024/1440 cao 1000. Không tràn ngang tài liệu trong 226 mẫu. Không thay thế zoom trình duyệt 200%.
- [Hộp DOM](targets.csv) ghi từng lần xuất hiện, gồm cả điều khiển bị vô hiệu. Đo getBoundingClientRect, giữ checkbox trong suốt có nhận click, lấy label bao quanh radio ẩn. Khi có dialog chỉ xét dialog. Loại sr-only, inert, phần tử ẩn hoặc ngoài chiều ngang. Không khẳng định vùng chạm thực trên mọi thiết bị. Chỉ tiêu §10.2 áp dụng điều khiển chính.
- 3 032 hộp, 1 936 đạt trực tiếp. Trong 1 096 hộp có chiều dưới 44 px, 174 là tiêu đề W11. [Kiểm riêng](cards.csv) cả 180 lượt thẻ, gồm 15 bài và 3 bài sau lọc Hành tinh ở mỗi tổ hợp. `::after` phủ thẻ, cả 5 điểm (giữa và 4 góc cách mép 15 px) trả đúng liên kết ở 180/180 lượt. Không tính lại 6 tiêu đề đã đạt.
- 922 hộp còn lại gồm 790 link footer, 12 link trong văn bản W12/W15, 100 nút SVG W09 và 20 điều khiển W10. Link trong dòng và footer được báo riêng. Không dùng số đếm này làm số lỗi độc lập. Trong mẫu W09, 10 hành tinh có nút HTML thay thế. Chờ quyết định về vùng chọn trực tiếp trong SVG. [W10](settings.csv) xác nhận không có vùng mở rộng bằng pseudo-element ở nút mắt. Chỉ mở rồi hủy, không gửi yêu cầu xóa.
- [Tương phản](contrast.csv) lấy mẫu 375 và 1440, bổ sung đủ năm bề rộng ở W16/17. Tính độ chói tương đối sRGB từ màu CSS và pixel nền ảnh khi ẩn chữ và icon được chọn. Lấy ba điểm ngang ở 15%, 50%, 85% giữa mỗi hộp dòng hoặc icon. Giữ tỷ lệ thấp nhất theo trạng thái, theme, chiều rộng, vùng, loại phần tử, màu và ngưỡng, xét trước khi làm tròn. Chữ ≥24 px và icon cần 3:1, còn lại 4,5:1. Không bao quát mọi pixel, nhãn SVG, placeholder, thành phần có opacity kế thừa khác 1, disabled hay mọi trạng thái hover/focus. Xem Matrix §9 cho viền, focus, token, KG-M6-08 và các kiểm tra trước.
- [W16 và W17](system.csv) sử dụng phiên mới, giữ request module Terms để quan sát status rồi hủy request tạo lỗi router thật. Với [lượt bổ sung](fallback.csv), giải phóng request thành công, kiểm h1 trang đích và status biến mất. Đo transform cách nhau 250 ms ở chế độ reduce khi không chụp ảnh. Cột tookFocus chỉ phản ánh thời điểm đo. W17 có spinner quay liên tục, trái [wireframe](../../../../../../frontend/design/sprint6-m4b/Wireframes.md). Các ảnh W16, log W17 và báo cáo hydration chờ Owner, chưa có phê duyệt mới.
