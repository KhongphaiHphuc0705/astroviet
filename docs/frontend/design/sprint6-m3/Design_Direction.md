# Sprint 6 M3 · Định hướng thiết kế S6.3.2

**Phạm vi đã duyệt:** UI-01–03, gồm Đăng nhập, Đăng ký và header khu vực đã đăng nhập. Bám D-S6-13 và D-M3-01…09 trong plan M3 v1.2 _(tệp tạm đã xoá tại `83d0f70`; tổng hợp xem [Evidence Matrix M3](../../../implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md))_. Lưu ý hậu kiểm S6.3.3b/S6.3.7 (`KG-S6-18`): Figma không còn là nguồn chuẩn vận hành do thiếu xác nhận Variables binding; `frontend/src/app/styles/tokens.css` là nguồn chuẩn thực tế cho M4 trở đi. Hai tệp JSON trong thư mục này là **đầu vào import dựng từ mã**, đã đối chiếu trong [báo cáo S6.3.3b](Token_Audit.md).

## Hướng thị giác

Giữ định vị _Ephemeris Instrument_. Newsreader tạo dấu ấn ở thương hiệu và tiêu đề. Inter ưu tiên khả năng đọc biểu mẫu và điều hướng. IBM Plex Mono dành cho số liệu. Nền Auth theo theme, thẻ form đặc và dễ đọc, một điểm nhấn brass cho hành động chính. Nền trang trí nhẹ và tách khỏi vùng chữ. Header ưu tiên thao tác đang có, với icon Đăng xuất dưới `sm` và tên truy cập “Đăng xuất”.

## Figma Variables và styles

Import cùng lúc [Light.tokens.json](Light.tokens.json) và [Dark.tokens.json](Dark.tokens.json) vào một collection mới, rồi đặt tên hai mode Light và Dark. Kiểm tra khả năng thêm mode thứ hai trong workspace đích và xác nhận chọn mode làm đổi các biến của cùng component. [Tài liệu import mode của Figma](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/)

| Nhóm                                                   | Quy ước sử dụng                                                                                                                    |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `color/bg/*`, `color/text/*`, `color/border/*`         | Nền, chữ và viền theo theme. Mỗi token nhập có chú thích nguồn CSS. Dùng text secondary cho thông tin cần đọc khi cặp màu phù hợp. |
| `color/accent/*`, `color/focus/ring`, `color/status/*` | Accent hệ thống, focus ring và trạng thái theo token hiện hành. Các thay đổi ở Auth giữ giá trị accent dùng cho Chart Wheel.       |
| `color/auth/*`                                         | Ứng viên Auth cho hành động mặc định, hover, active và viền ô nhập. Các giá trị này chờ duyệt và đo trên giao diện thực tế.        |
| `spacing/*`, `radius/*`, `size/hit-area-min`           | Thang spacing hiện có, bán kính `md` 8 px và `lg` 12 px, vùng chạm tối thiểu 44 px theo plan.                                      |

Text/Elevation styles cần tạo trong Figma theo bảng dưới. JSON Variables chứa các loại dữ liệu import được và không đại diện cho text styles hay effect styles.

| Style                | Token và thông số                                               |
| -------------------- | --------------------------------------------------------------- |
| Display/Brand        | Newsreader Bold, `display-lg` 36 px / 120%                      |
| Heading/Auth         | Newsreader Semibold, `heading-md` 22 px / 130%                  |
| Body/Default         | Inter Regular, `body-md` 14 px / 150%                           |
| Body/Small           | Inter Regular, `body-sm` 13 px / 150%                           |
| Control/Label        | Inter Medium, `label` 13 px / 140%, letter spacing 2%           |
| Data/Default         | IBM Plex Mono Regular, `data-md` 15 px / 150%                   |
| Elevation/Auth/Light | `shadow-level-4` 0 × 12 px, blur 32 px, spread 0, ink-900 / 18% |
| Elevation/Auth/Dark  | `shadow-level-4` 0 × 12 px, blur 32 px, spread 0, đen / 25%     |

### Component nền

| Component | Thành phần và trạng thái để dựng                                                                                                                                                                                                                                      |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button    | Dùng kích thước `md` hiện có (44 px, radius 8 px). Auth primary và link dùng nhóm action theo vai trò. Hover/active chuyển màu đặc theo token. Focus dùng ring hiện có. Mẫu loading và disabled giữ phân biệt rõ với trạng thái sẵn sàng.                             |
| Input     | Label ở trên, surface đặc, giá trị text primary, placeholder/hướng dẫn cần đọc dùng text secondary. Viền ứng viên khi cần nhận diện ranh giới, focus ring theo theme. Mẫu lỗi dùng icon và nội dung lỗi cạnh trường. Giữ điều khiển hiện/ẩn mật khẩu có tên truy cập. |
| Alert     | Nền tint 10% theo trạng thái. Đề xuất dùng text primary đặc cho tiêu đề và mô tả Auth, giữ màu trạng thái cho icon. Lỗi và thành công có chữ rõ ràng.                                                                                                                 |
| Card      | Card nền đặc với surface và viền subtle. Mẫu Auth dùng radius 12 px, `shadow-level-4`, padding desktop 32 px và mobile 20 px. Dùng token hiện có cho khung này.                                                                                                       |

## Đối chiếu contrast ứng viên

Tính từ hex sRGB theo công thức relative luminance, làm tròn hai chữ số. Bảng ghi tỷ lệ thấp nhất giữa các nền chuẩn được xét. Nhãn nút dùng `text-on-accent` (#FFFFFF ở Light, #12141F ở Dark). Alert nền tint 10% được tính sau khi pha lên surface.

| Cặp màu                                                    | Light              | Dark               | Ngưỡng |
| ---------------------------------------------------------- | ------------------ | ------------------ | ------ |
| Nhãn trên nút mặc định / hover / active                    | 5,07 / 6,01 / 7,57 | 7,85 / 9,12 / 6,47 | 4,5:1  |
| Link action trên surface/canvas, mặc định / hover / active | 4,77 / 5,66 / 7,13 | 7,31 / 8,49 / 6,02 | 4,5:1  |
| Viền Input trên surface/canvas                             | 4,55               | 6,72               | 3:1    |
| Focus ring trên surface/canvas                             | 7,61               | 8,55               | 3:1    |
| Chữ Alert trên tint success/danger                         | 14,16 / 14,00      | 12,78 / 13,14      | 4,5:1  |
| Icon Alert trên tint success/danger                        | 4,32 / 4,63        | 5,61 / 4,82        | 3:1    |

Các số trên là kết quả tính cho token ứng viên. [Đối chiếu S6.3.3b](Token_Audit.md) ghi nhận sai lệch trên frame, gồm viền Input và chữ gợi ý ở Consent Preview Dark. S6.3.6 cần đo lại trên trình duyệt với nền thực tế và các trạng thái tương tác.

## Bằng chứng để đưa vào Matrix

Figma Desktop đang hiển thị hai collection riêng, mỗi collection một mode. KG-S6-18 cho phép dùng bảng đối chiếu DTCG trong đợt bàn giao này. Liên kết trên cùng component vẫn chờ xác minh. [Lịch sử năm vòng Stitch](stitch-prompts.md) và [Evidence Matrix §3–4](../../../implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md#3-bằng-chứng-theo-task) ghi kết quả, nguồn và các mục còn chờ xác nhận.
