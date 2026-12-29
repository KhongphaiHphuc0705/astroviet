# G1 Amendment · W11 — Thư viện kiến thức

**Đã duyệt thiết kế · 2026-12-28 (UTC+7)**. Owner AstroViet xác nhận qua chat “Đồng ý giữ Grid 3→2→1 cho W11 và áp dụng các đề xuất P0, P1.” Phụ lục cụ thể hóa D-M4B-12 cho `/knowledge`, thuộc phương án B và task S6.4b.8a. Giữ biên bản G1 gốc tại `8db8c78`, các phụ lục W03/W08 và W09, W12–13 và phạm vi M4b.

[Wireframe W11](Wireframes.md#w11-library) · [Thông số thiết kế](Design_Direction.md#w11-grid) · [Evidence Matrix §5](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#5-phê-duyệt-thiết-kế-g1)

## Quyết định

W11 giúp người đọc chọn bài qua tiêu đề và mô tả. [Manifest](../../../../frontend/src/features/knowledge-base/model/manifest.ts) hiện có 15 bài thuộc 5 chủ đề, mỗi chủ đề 3 bài. Khi đủ rộng, người đọc có thể xem cả ba lựa chọn sau một lần lọc. Dùng một lưới liên tục theo thứ tự manifest. Không gắn cứng mỗi hàng với một chủ đề hoặc số bài cố định.

| Ưu tiên | Thay đổi đã duyệt | Dấu hiệu cần kiểm ở G-D |
|---|---|---|
| P0 · Nhịp đọc | Thẻ cao theo nội dung, bằng nhau trong từng hàng. Mô tả cách tiêu đề 8px. Chỉ đẩy khối ngày về đáy | Tiêu đề ngắn hoặc dài đều sát mô tả. Ngày thẳng hàng, không cắt chữ |
| P0 · Tương tác | Giữ một liên kết tiêu đề phủ thẻ. Hover đổi viền Brass và nâng 2px, nhấn trở về vị trí gốc | Mở đúng bài từ vùng trống hoặc bằng Enter. Một điểm Tab mỗi bài. Vòng focus bao thẻ. Touch và reduced motion không nâng |
| P1 · Đầu trang | Thu gọn khoảng cách từ header tới kết quả. Giữ sáu nút lọc, trạng thái đang chọn và số bài | Hàng đầu xuất hiện sớm, nút được xuống dòng và có vùng chạm ≥44×44px |
| P1 · Chủ đề | Đặt icon Lucide nhỏ cạnh tên chủ đề trong badge của thẻ. Giữ chữ trên bộ lọc | Đủ năm chủ đề, icon trang trí không đọc lặp, không tạo điểm Tab hoặc màu riêng cho từng nhóm |

## Giới hạn và xác nhận tiếp theo

- Thử 3 cột từ 1008px, 2 cột từ 656px đến dưới 1008px và 1 cột dưới 656px, theo chiều rộng thực của lưới. Với gap 24px, bề rộng thẻ tại hai mốc lần lượt là 320px và 316px. Đây là điểm đo để chốt ở 8a. Có thể giữ breakpoint hiện tại nếu đo đạt cùng mục tiêu và ghi lại kết quả.
- Giữ lọc cục bộ, thứ tự đọc, URL, nội dung, SEO và prerender. Không thêm ảnh bìa, nút Đọc tiếp, phân trang, tìm kiếm, mục lục hoặc thư viện mới. Giữ hiệu ứng hiện một lần dưới nếp gấp, không phát lại khi lọc, không phụ thuộc JS để đọc danh sách ban đầu.
- **G1 PASS cho thiết kế.** 8a, kiểm thử, hydration và G-D vẫn **NOT VERIFIED**. Lưu số đo và ảnh tại Matrix §7–10, log chức năng và build tại §11/13, Owner nghiệm thu tại §6. Ảnh G1 ban đầu và mẫu Stitch chỉ dùng để đối chiếu. Không đổi trạng thái KG-S6-15.
