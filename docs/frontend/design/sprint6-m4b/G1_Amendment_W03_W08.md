# G1 Amendment · W03 và W08 — Horizontal Card List

**Đã duyệt thiết kế · 2026-12-28 (UTC+7)**. Sau mốc `03f7e6c`, Owner AstroViet xác nhận qua chat “Đồng ý với đề xuất Horizontal Card List cho cả W03 và W08.” Phụ lục cập nhật phần danh sách của D-M4B-07 và D-M4B-08, thuộc phương án B. Giữ nguyên G1 gốc tại `8db8c78`, [phụ lục W09](G1_Amendment_W09.md), Dashboard, form và dialog. Ảnh W01–08 tại G1 là tài liệu lịch sử. Khi dựng hai danh sách, dùng [W03](Wireframes.md#w03-profiles) và [W08](Wireframes.md#w08-charts) hiện hành.

## Quyết định chung

Mỗi hồ sơ hoặc lá số chiếm trọn một hàng. Tên, dữ liệu và thao tác nằm ở các vị trí nhất quán để người dùng dò tên theo chiều dọc và phân biệt các bản ghi trùng tên. Chỉ đổi cách trình bày. Giữ thứ tự dữ liệu, truy vấn, phân trang và hành vi từng thao tác.

| Chiều rộng khả dụng của danh sách | Nội dung một thẻ |
|---|---|
| Từ 1024px | Tên bên trái, dữ liệu căn thẳng theo cột giữa các hàng, thao tác bên phải |
| 640–1023px | Tên và dữ liệu ở tầng trên, thao tác ở tầng dưới. Cho dữ liệu xuống dòng |
| Dưới 640px | Thẻ dọc. Ở 320px cho nhóm nút và phân trang xuống dòng theo thứ tự đọc |

Đo sau sidebar và padding. Hai ngưỡng 640/1024px là giá trị thử khi triển khai, cần kiểm hai phía ở G-B. W03 và W08 luôn có một thẻ mỗi hàng. Dùng [thông số trình bày](Design_Direction.md#lists-w03-w08) chung. Giữ toàn bộ tên và địa danh khi xuống dòng, cho hàng cao tự nhiên. Chỉ phần tử tương tác nhận hover và focus. Không thêm nút chuyển chế độ, tìm kiếm, lọc, sắp xếp, ảnh đại diện hay thao tác hàng loạt.

## Khác biệt giữa hai danh sách

| | [W03 · Hồ sơ sinh](../../../../frontend/src/pages/app/profiles/page.tsx) | [W08 · Lá số](../../../../frontend/src/pages/app/charts/page.tsx) |
|---|---|---|
| Nhận diện | Tên hoặc nhãn, ngày sinh, giờ khi biết và có giá trị, nơi sinh | Tên theo lookup hoặc nhãn dự phòng, badge hệ nhà, thời điểm tính |
| Thao tác | Tạo hồ sơ mới ở đầu trang. Mỗi hàng có Tính lá số → Sửa → Xóa, tách Xóa khỏi nhóm chính | Chỉ liên kết Xem lá số tới W09 trên từng hàng, giữ cả khi không tra được tên |
| Phân trang | 10 hồ sơ/trang. Chỉ hiện khi tổng >10. Trang trước · Trang n · Trang sau | Yêu cầu 12, dùng `effectivePageSize` theo server. Chỉ hiện khi tổng vượt kích thước hiệu dụng. Trước · Trang n / N · Sau |
| Chờ tải | Sáu thẻ chờ theo bố cục danh sách | Sáu thẻ chờ khi tải trang lần đầu. Khi chỉ chờ tên, giữ các dữ liệu khác và liên kết |

## Phạm vi nghiệm thu

G1 duyệt **bố cục**. [Evidence Matrix](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md) §5 ghi phê duyệt, §8 và §11 ghi các phép kiểm cần thực hiện tại S6.4b.4a và S6.4b.5. Đối chiếu cùng dữ liệu ở hai theme, tên dài, trang đầy và trang cuối, thao tác bàn phím, 320px và zoom 200%. Ảnh Stitch chỉ là mẫu thiết kế. Triển khai, kiểm thử và G-B vẫn **NOT VERIFIED**. Không thay đổi cổng duyệt, ngân sách hoặc trạng thái Known Gap.
