# S6.3.3b · Đối chiếu token và contrast

**2026-12-21 · ACCEPTED GAP cho bản thiết kế.** Giữ nguyên [bộ frame S6.3.3](proposed/), PNG, DTCG và mã ứng dụng. [Matrix M3 §3.3](../../../implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md#33-sai-lệch-được-chấp-nhận-trong-bản-thiết-kế-s633b) ghi phạm vi KG-S6-16…19. Cần chốt token trước S6.3.4 và sửa hai nhóm màu ở §1 khi triển khai Auth.

## 1. Hai điểm cần sửa

Đo chữ thường ở ngưỡng 4,5:1, icon có nghĩa, biên điều khiển và vòng focus ở 3:1 theo [UI Spec §10](../../Frontend_UI_Specification.md#10-authentication-screens). Bảng dùng tỷ lệ trên 1. Với Input, hai số theo thứ tự **viền so với nền bên trong / nền bên ngoài**. Một ô được đếm một lần.

| Phạm vi                                                                                  | Hiện tại (màu, nền)                  | Kết quả                    | Phương án trên chính nền đó, tính từ token      |
| ---------------------------------------------------------------------------------------- | ------------------------------------ | -------------------------- | ----------------------------------------------- |
| [Login](proposed/login/) và [Register](proposed/register/) Light, 1440/375/320, 18 ô     | `#D6DAE6` trên `#F7F8FA` / `#FFFFFF` | **1,31 / 1,40**            | `auth/input-boundary` · `#6B7280` → 4,55 / 4,83 |
| Dark, 1440/375, 12 ô                                                                     | `#2E3859` trên `#10172D` / `#121B35` | **1,54 / 1,48**            | `auth/input-boundary` · `#9CA3AF` → 7,00 / 6,70 |
| Dark, 320, 6 ô                                                                           | `#2A314A` trên `#10131F` / `#161B2E` | **1,44 / 1,33**            | Cùng token Dark → 7,29 / 6,72                   |
| [Consent Preview](proposed/states/registration-consent-preview.png) Dark, 16 placeholder | `#6B7280` trên `#10131F`             | **3,82 Figma / 3,83 sRGB** | `text/secondary` · `#9CA3AF` → 7,29             |

Trong Preview, sửa cả bốn trường trên từng card Desktop, 375, 320 mặc định và 320 có lỗi. Màu `#6B7280` khớp `text/muted` của Dark nhưng không đủ cho chữ gợi ý. Cùng màu đó làm **viền** đạt 3,83 / 3,53 trên Dark. Nên đồng bộ viền theo `auth/input-boundary` và placeholder theo `text/secondary` ở cả hai theme. Light Preview hiện đạt 4,83 trên trắng, chuyển chữ sang `#4B5563` sẽ đạt 7,56. Giữ nguyên giá trị `text/muted` theo D-M3-06.

## 2. Phạm vi và cách kiểm tra

- Nguồn là [Figma · Proposed](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=46-61), bản lưu cục bộ `AstroViet-S6.3.3-P0.fig` và Git `3dc7c39`. Đã xác nhận kích thước 1× và SHA-256 của **25/25 PNG** khớp tệp xuất cục bộ. Loại frame ẩn. Không suy ra trạng thái đồng bộ cloud.
- [Log đối chiếu](../../../implementation/archive/sprint-6/evidence/sprint6_m3_design_audit.json) có SHA nguồn, ID frame, tệp, kích thước, màu theo theme, ví dụ layer ngoài bảng màu và các dòng đo theo `contrastColumns`. Tách `figmaDesktop` ở [Matrix §4](../../../implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md#4-contrast) khỏi số tính. Để mở layer, thay `46-61` trong URL bằng ID của layer, đổi dấu `:` thành `-`.
- Dùng Node 22.18.0, giải mã `canvas.fig` bằng `kiwi-schema` 0.5.0 trong thư mục tạm. Duyệt cây hiển thị của 12 màn Auth, 6 header và 7 bảng trạng thái. Kiểm tra fill, stroke, màu từng đoạn chữ, điểm màu gradient và effect. Phân theme theo frame và nền từng nhóm trên bảng chung. Tính cả lớp lót và effect trong kiểm kê RGB, bỏ qua alpha khi so tên màu. Màu sau pha và pixel khử răng cưa không tạo thêm token.
- **74/74 biến** trùng tên và giá trị giữa bản lưu và [Light](Light.tokens.json) / [Dark](Dark.tokens.json). Mỗi bên có 21 màu, 11 spacing, 4 radius và 1 kích thước vùng chạm. Figma Desktop và bản lưu cho thấy hai collection `Light Theme` và `Dark Theme`, mỗi collection một mode. Khác với thử nghiệm một collection hai mode ở S6.3.2. Trên 3.020 node không thấy tham chiếu Variables qua `parameterConsumptionMap` hoặc dữ liệu màu của paint, effect và style override. Cần xác nhận binding và thử chuyển mode trên component thật.
- Tính độ chói tương đối sRGB sau khi pha alpha lên nền, làm tròn kênh RGB tới 8 bit. Tỷ lệ bằng `(Lmax + 0.05) / (Lmin + 0.05)`, xét ngưỡng trước khi làm tròn hai chữ số. Dùng nền Input dưới icon mắt, lớp đệm cạnh vòng focus và cung chính của spinner. Loại Orbit trang trí và rãnh spinner 25%. Với gradient, dùng `pngjs` 7.0.0 lấy hai hàng pixel sát trên và dưới hộp chữ, giữ tỷ lệ thấp nhất từng hộp. Đây là mẫu tham khảo, chưa bao phủ mọi pixel sau chữ.
- Trong log, `text` gồm cả link trong đoạn, `glyph` là Material Symbols, `vector` là icon, `inside/outside` là hai phía viền Input. `ring` đo vòng focus và `checkbox` đo biên ngoài. `PASS` chỉ áp dụng cho cặp đo đó. `SAMPLE` và `LOW_DISABLED` được tách riêng. Xác minh lại nền thực, bàn phím, vùng bấm và trạng thái động ở S6.3.6.

## 3. Đối chiếu màu với DTCG

Trong các bảng dưới, tên token màu lược tiền tố `color/`. **Light có 13/23 RGB trùng**, **Dark có 14/33 RGB trùng**. Khớp hex chỉ xác nhận giá trị. Những vai trò cùng hex cần chọn theo chức năng.

| Vai trò                                | Light / Dark                                                  | Token nguồn hoặc đề xuất                                                                                                                                |
| -------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canvas, surface, surface nổi           | `#F7F8FA / #10131F`, `#FFFFFF / #161B2E`, `#FFFFFF / #1D2338` | `bg/canvas`, `bg/surface`, `bg/surface-raised`                                                                                                          |
| Chữ chính, phụ, muted                  | `#1B2036 / #EEF0F4`, `#4B5563 / #9CA3AF`, `#9CA3AF / #6B7280` | `text/primary`, `text/secondary`, `text/muted`. Xem ngoại lệ ở §1.                                                                                      |
| Nhãn CTA, focus                        | `#FFFFFF / #12141F`, `#3B4C8C / #A8B6E8`                      | `text/on-accent`, `focus/ring`                                                                                                                          |
| Biên nhẹ, nền disabled/pressed         | `#E5E7EB / #2A3150`                                           | `border/subtle` cho biên. Nếu giữ nền này thì đặt alias theo trạng thái, tránh dùng tên viền cho nền.                                                   |
| Success, danger                        | `#3F7D58 / #6FAE86`, `#B14A4A / #D97575`                      | `status/success`, `status/danger`. Alert dùng tint 10%, viền 32%, chữ primary.                                                                          |
| Primary và link Auth                   | `#94651F / #D4A05E`, `#865A1C / #DFAE74`, `#754B15 / #C58F4D` | Ứng viên `auth/action`, `auth/action-hover`, `auth/action-pressed`. Giữ màu đặc.                                                                        |
| Viền nhận diện Input và checkbox       | `#6B7280 / #9CA3AF`                                           | Ứng viên `auth/input-boundary`. Áp dụng cho trạng thái mặc định, giữ màu focus và lỗi riêng.                                                            |
| Brand và icon theme đang chọn ở header | `#94651F / #D4A05E`                                           | Cùng hex action, ngoài AuthLayout. Đề xuất `header/brand` và `header/theme-selected` nếu giữ màu này. Không mở rộng override của Auth ra toàn hệ thống. |

### Màu ngoài bảng và cách xử lý

Mỗi giá trị ngoài DTCG có ví dụ ID tại `unmatchedExamples`. Theo [DS §17](../../Design_System_Specification.md#17-design-tokens-governance), ưu tiên dùng lại token. Tên mới dưới đây là ứng viên bổ sung nếu Owner giữ khác biệt thị giác. Khi triển khai, thay màu viền không đạt ở §1. Giữ nguyên Button ngoài Auth, `accent-primary` và Chart Wheel theo D-M3-02.

| Nhóm                                         | Light                                        | Dark                                                   | Đề xuất                                                                                                                              |
| -------------------------------------------- | -------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Biên thẻ, phân cách và Input                 | `#D6DAE6`                                    | `#2E3859`, `#2A314A`, `#2B3554`                        | Tách `border/subtle` cho thẻ và phân cách khỏi `auth/input-boundary` cho ô nhập.                                                     |
| Chữ phụ, placeholder, mắt, dữ liệu trang trí | `#585D76`                                    | `#A5AAC6`                                              | Dùng `text/secondary`. Trên nền gradient có tỷ lệ thấp nhất đã lấy mẫu, màu thay thế đạt 5,95 / 5,83.                                |
| Nền card và ô nhập ở 1440/375                | Đã có token                                  | `#121B35`, `#10172D`                                   | Đồng bộ `bg/surface`, `bg/canvas` như Dark 320.                                                                                      |
| Nền hover header và ô bị khóa                | `#F3F4F6`                                    | `#1F2540`                                              | Thử `bg/surface-hover` cho hover. Nếu giữ nguyên, tách `header/hover` và `auth/input-disabled`.                                      |
| Lỗi Input, nền / biên / chữ và icon          | `#FEF3F2 / #D92D20 / #B42318`                | `#2A151B / #F04438 / #F97066`                          | Ứng viên `auth/error-surface`, `auth/error-boundary`, `auth/error-text`. Có thể dùng `status/danger` cho biên và chữ sau khi đo lại. |
| Nền lỗi Consent                              | `#FEF2F2`                                    | `#261923`                                              | Ứng viên `auth/consent-error-surface` hoặc hợp nhất với `auth/error-surface`.                                                        |
| Viền checkbox khóa                           | Đã có `#9CA3AF`                              | `#4B5563`                                              | Dùng lại `auth/input-boundary` nếu muốn đạt 3:1 khi bị khóa.                                                                         |
| Nền Auth và ba lớp radial                    | Canvas, `#5C7CB2` 13%, action 12%, focus 14% | `#111932`, `#0F2033` 92%, `#382A22` 58%, `#212656` 95% | Ứng viên `auth/backdrop`, `auth/glow-1…3` theo theme. Mỗi lớp giảm về 0%. Đo lại chữ trên nền khi thay đổi.                          |
| Nét Orbit                                    | `#BFC5D6`                                    | `#2D385C`                                              | Ứng viên `auth/orbit-line`, chỉ trang trí.                                                                                           |
| Shadow và lớp lót của bản xuất               | `#000000` 5%                                 | `#000000` 5%, `#FFFFFF`                                | Dùng `shadow-level-4` theo spec. Trắng là lớp lót bị che hoặc overlay 0,2% của shadow, loại khi dựng lại.                            |

## 4. Các trạng thái đã kiểm tra

Tỷ lệ tính từ layer hiện tại. Mỗi dòng dùng cùng thứ tự trạng thái ở hai theme. Các cặp foreground/background và ID cụ thể nằm trong log JSON.

| Thành phần                                                                                                                  | Light                 | Dark                  | Ngưỡng                         |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------- | --------------------- | ------------------------------ |
| [Button](proposed/states/auth-button-states.png) · mặc định / hover / nhấn                                                  | 5,07 / 6,01 / 7,57    | 7,85 / 9,12 / 6,47    | 4,5                            |
| [Link](proposed/states/auth-link-states.png) trên surface · mặc định / hover / nhấn                                         | 5,07 / 6,01 / 7,57    | 7,31 / 8,49 / 6,02    | 4,5                            |
| Button bị khóa · chữ / spinner khi gửi                                                                                      | 6,10 / 4,75           | 5,00 / 7,31           | 4,5 / 3                        |
| [Input](proposed/states/auth-input-states.png) · biên focus / biên lỗi, lấy phía thấp hơn                                   | 7,61 / 4,44           | 8,53 / 4,53           | 3                              |
| [Alert](proposed/states/auth-alert-states.png) và [Feedback](proposed/states/auth-form-feedback.png) · chữ lỗi / thành công | 14,00 / 14,16         | 13,13 / 12,74         | 4,5                            |
| Icon lỗi / thành công trên tint 10%                                                                                         | 4,63 / 4,32           | 4,82 / 5,59           | 3                              |
| Consent · chữ lỗi / viền checkbox mặc định / vòng focus                                                                     | 4,86 / 4,55 / 7,61    | 5,42 / 6,13 / 7,80    | 4,5 / 3 / 3                    |
| Consent · viền checkbox đã khóa, 3 mẫu mỗi theme                                                                            | **2,39**              | **2,06**              | Dưới 3, theo dõi riêng         |
| [Header](proposed/states/header-signed-in-states.png) · chữ và icon Cài đặt, Đăng xuất mặc định / hover / nhấn              | 16,07 / 14,61 / 12,98 | 14,96 / 13,18 / 11,13 | 4,5 / 3                        |
| Header · vòng focus / cung spinner                                                                                          | 8,08 / 5,36           | 8,55 / 5,06           | 3                              |
| Chữ trên gradient · thấp nhất trong 40 mẫu mỗi theme                                                                        | 5,10                  | 6,47                  | 4,5, kiểm lại trên trình duyệt |

Sáu viền checkbox thấp thuộc trạng thái 08 và mẫu “Disabled (Checked)”. Đề xuất dùng viền mặc định cho cả sáu để đạt 4,55 / 6,13. Giữ khác biệt bằng nền và dấu chọn. KG-S6-17 chỉ áp dụng cho mẫu disabled trong bản thiết kế.

## 5. Kích thước và styles cần thống nhất

| Hạng mục    | Đối chiếu với [định hướng](Design_Direction.md) và [UI Spec §10–11](../../Frontend_UI_Specification.md#10-authentication-screens)                                                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Thẻ và CTA  | 12 thẻ rộng 448/343/288 px, padding 32/20/20 px, radius 12 px. CTA cao 44 px, radius 8 px. Khớp `spacing/8`, `spacing/5`, `radius/lg`, `radius/md`. Preview dùng radius 6 px cho Input và CTA, nên đồng bộ về 8.                                             |
| Input       | 8 ô Login 1440/375 cao 46 px, 4 ô mẫu focus/lỗi cao 42 px. Chuẩn hóa về 44 px như Register và Login 320.                                                                                                                                                     |
| Vùng chạm   | Header 320 có ba nút 44 px, hai khe 2 px theo §11. Auth có nút theme 24 px, mắt 28 px và mắt Preview 36 px. Kiểm tra vùng bấm thực theo `size/hit-area-min` 44 px.                                                                                           |
| Chữ và bóng | Đối chiếu mẫu Login `62:118`, `62:155`, `62:157`, `79:2904`. Tiêu đề 24 so với 22 px, brand SemiBold 36/28 so với Bold 36 px, số liệu 12 so với 15 px. Bóng thẻ `62:116` có offset Y 1, blur 2, khác level 4. Cần chốt style theo vai trò trước khi áp dụng. |

**Điều kiện kiểm lại.** Dùng số đo hiện tại làm mốc. Sau khi triển khai, đo lại các cặp màu trên hai theme ở S6.3.6 và ghi rõ mọi sai khác với frame gốc. Nếu sửa Figma, lưu bản xuất và hash mới riêng để giữ bằng chứng của lượt này.
