# G1 Amendment · W09 — Lá số sinh

**Đã duyệt thiết kế · 2026-12-28 (UTC+7)**. Owner AstroViet xác nhận qua chat “Tôi duyệt các đề xuất trên cho W09.” Phụ lục này cập nhật riêng W09 của phương án B sau G1 tại `8db8c78`. Giữ nguyên biên bản gốc, W01–08, W10–17 và ảnh lịch sử. Nếu sơ đồ cũ khác với tài liệu hiện hành, dùng [W09 trong Wireframes](Wireframes.md#w09-viewer) và phụ lục này.

[Design Direction §6](Design_Direction.md#6-biên-bản-g1--s64b1c) · [Evidence Matrix §5](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#5-phê-duyệt-thiết-kế-g1) · [Ảnh trước thay đổi, 1440×1000](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_before/images/m4b_before_viewer_ready_0_dark_1440.png)

## A · Bố cục và điều hướng (D-M4B-09)

Mục tiêu là giữ biểu đồ trong tầm nhìn khi đối chiếu lần lượt ba bảng. Bản trước đã có hai cột nhưng khung Wheel bắt đầu ở y=587px và chỉ ghim khi màn hình cao từ 1000px. [KG-M9-01 của F4](../../../implementation/archive/sprint-f4/Sprint_F4_M10_Exit_Criteria_Evidence_Matrix.md) giải thích rủi ro che chân cột khi thiếu chiều cao. Thay điều kiện ghim riêng cho M4b, giữ kết luận lịch sử của F4.

- **Đủ rộng** khi vùng Viewer thực còn ≥1010px sau sidebar và padding. Giữ lưới `minmax(448px,5fr) minmax(0,7fr)`, cách 24px. Tổng quan gọn một hàng khi vừa, “Phiên bản engine” ở cấp phụ. Cho phép tên và cảnh báo xuống dòng. Đưa Wheel lên sớm bằng khoảng cách và vị trí chú giải.
- **Đủ cao** khi toàn bộ cột trái, kể cả padding, điều khiển, chú giải và chi tiết, vừa vùng nhìn thấy. Trong lưới hai cột, ghim cả cột ở y=88px khi `H_trái ≤ H_viewport − 88px − 24px`. Đo chiều cao tự nhiên sau khi nội dung ổn định. Tính lại khi đổi kích thước, sidebar, zoom, font, chú giải hoặc lựa chọn. Chưa đo được hoặc không vừa thì cuộn tự nhiên. Cột phải quyết định khoảng cuộn đối chiếu. Kết thúc ghim ở cuối lưới, trước Diễn giải.
- **Vùng hẹp** dưới 1010px xếp một cột. Chỉ ghim thanh liên kết dưới header 64px. Giữ một lần chạm tới Diễn giải nếu có, đích focus không bị che. Dùng một luồng cuộn dọc của trang trong mọi bố cục. Giữ cuộn trong vùng zoom hiện có. Không thu nhỏ SVG để ép vừa, cắt nội dung hay tạo thanh cuộn dọc riêng cho cột.

## B · Đối chiếu dữ liệu (D-M4B-09/11)

Cột phải xếp Vị trí hành tinh → Nhà và các góc (cusp và các góc chính) → Góc chiếu. Giữ đầy đủ nhãn, cột số, trạng thái, chip lọc và liên kết chọn giữa Wheel, bảng và Diễn giải. Dưới 640px viewport dùng thẻ. Không suy luận giờ sinh từ tình trạng thiếu nhà.

**Ngoại lệ duy nhất về thứ tự trong khối Wheel** là chuyển chú giải tĩnh xuống ngay dưới Wheel, trước Chi tiết đang chọn, trong cả hai bố cục. Thực hiện ở lớp bao của Viewer, giữ thứ tự DOM khớp hình ảnh và thứ tự Tab của các điều khiển. Giữ switch phía trên và zoom ngay trước Wheel khi có. Chú giải gọn, tự xuống dòng, tối đa năm loại hiện có theo dữ liệu thực. Giữ mẫu nét, tên, tính chất và mô tả nét khi đường bật. Giữ switch hiện có làm điều khiển hiển thị, không tạo nút thu gọn riêng. Giữ nguyên `ChartWheel/*`, màu, hình học, logic, dữ liệu và cảnh báo.

## C · Đọc diễn giải (D-M4B-10)

Diễn giải chiếm toàn bộ chiều rộng Viewer sau lưới. Giữ một danh sách mục mở độc lập theo nhóm. Trong **cùng một mục mở**, đặt “Theo cung” và “Theo nhà · Nhà n” cạnh nhau khi cả hai phần được render và đủ chỗ. Hai cột bằng nhau, cách 24px, nhãn riêng, căn trên. Khi hẹp, xếp theo cung trước rồi theo nhà. Một phần duy nhất dùng một cột đọc, không để ô trống. Giữ quy tắc ẩn nhà, thông báo thiếu nội dung và disclaimer hiện có.

Dùng Inter 16px, line-height 1,6, tối đa 65ch **cho từng đoạn**. Không cắt ký tự hoặc chia dòng văn bản liên tục qua hai cột. Giữ nguyên nhóm, số đếm, liên kết, focus hai chiều và trạng thái mở.

## Đo tại 6a–6f và nghiệm thu G-C

- **Mục tiêu thiết kế** cho fixture ready mặc định 1440×1000 là đỉnh vùng cuộn Wheel ở y=250–350px. Đo cùng selector với baseline. Tại 375×812 giữ y≤596px. Không giấu dữ liệu để đạt mục tiêu.
- **Thông số thử cho 6e** là 480px mỗi phần, tức vùng trong mục ≥984px sau padding (2 × 480 + 24). Kiểm 983/984px với tiếng Việt và zoom 200%. Xác nhận bằng số đo ở G-C, tách biệt ngưỡng này với 1010px của Viewer.
- Ghi kích thước, trạng thái ghim, ảnh cuộn qua từng bảng và lúc vào Diễn giải, phép đo văn bản, focus và log test vào Matrix §8/12. G-C, code, kết quả chạy và ngoại lệ tương phản vẫn **NOT VERIFIED**. KG-M6-08 vẫn OPEN. Phụ lục không thay đổi thứ tự task hoặc các cổng duyệt.
