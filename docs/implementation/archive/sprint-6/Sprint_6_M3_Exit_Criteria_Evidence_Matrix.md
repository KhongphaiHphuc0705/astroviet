# Sprint 6 — M3 Exit Criteria Evidence Matrix

**Phạm vi bằng chứng hiện tại.** Owner đã review S6.3.1 và duyệt bộ frame cuối S6.3.3. Xem §3.1–3.2 về Figma, Stitch và số đo trước triển khai. S6.3.3b ghi nhận `ACCEPTED GAP` cho bản thiết kế ở §3.3. [Số đo §4](#4-contrast) vẫn có các cặp dưới ngưỡng. `EC-S6-08` còn chờ triển khai, hồi quy S6.3.6 và nghiệm thu.

- **Plan:** [Sprint 6 M3 v1.2](../../Sprint_6_M3_UI_Improvement_Plan.md) và [plan cha §6 M3](../../Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#m3--ui-improvement-redesign-từng-trang).
- **Baseline workspace:** `dev@abb1880b52304997d889e92cce62c97d8ff7d994`.
- **SHA mã M2 dùng cho Frontend CI:** `3f40cfdf22db0e136f5954aa2c84cac16d526217`. `git diff --exit-code 3f40cfd abb1880 -- frontend backend .github` không có khác biệt. Hai commit chỉ khác ở plan tạm và Matrix M2 trong `docs/`.

## 1. Baseline và CI

| Nguồn                                                                                                                  | Kiểm tra                                           | Kết quả thực tế                                                                                                     |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [Frontend CI #511, 3f40cfd](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/49439402185/job/152184640521) | Format, lint, typecheck, coverage, build/prerender | Các bước đạt. **180/180 file, 1549/1549 test Vitest đạt.**                                                          |
| Cùng Frontend CI #511                                                                                                  | E2E Default Contract, bước 20                      | **78 đạt, 1 skip theo điều kiện preview, 0 lỗi**, 79 test được liệt kê.                                             |
| Cùng Frontend CI #511                                                                                                  | E2E Registration Consent Preview, bước 22          | **1/1 đạt**, chạy riêng với cả hai cờ preview bật trong môi trường test.                                            |
| [Backend CI #552, 3f40cfd](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/49439401964/job/152184640674)  | Job Backend                                        | Thành công.                                                                                                         |
| [Backend CI, abb1880](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/49440766993/job/152189322379)       | Job Backend đúng SHA HEAD                          | Thành công, **114/114 file và 809/809 test đạt**.                                                                   |
| GitHub Actions, push tại `abb1880`                                                                                     | Frontend CI                                        | Chỉ tìm thấy Backend CI. Áp dụng baseline Frontend từ #511 theo phương án tại plan M3 §1.1 cho commit chỉ đổi docs. |

## 2. Lệnh thực chạy và trích log

| Môi trường                                   | Lệnh hoặc bằng chứng                                                                                | Kết quả                                                                                  |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Windows, Node `22.18.0`, npm `10.9.3`        | `npm run test:e2e -- --list` trong `frontend/`                                                      | `Total: 79 tests in 13 files`, exit 0. Đây là kiểm kê, E2E thực chạy lấy từ log CI #511. |
| GitHub Actions, Node `22.23.5`, npm `10.9.9` | `npm run test:coverage`, `npm run test:e2e`, `npx playwright test e2e/registration-consent.spec.ts` | Cả ba bước thành công ở Frontend CI #511.                                                |
| Local E2E với Backend thật                   | Docker Engine không khả dụng khi kiểm tra                                                           | Dùng bằng chứng CI #511 tại §1.                                                          |

Lượt đối chiếu cục bộ `npm run test:coverage -- --maxWorkers=2 --reporter=dot` tại `abb1880` đã chạy với Vitest 4.1.12 trên Windows. Đã dừng lượt này sau khi lấy đủ baseline từ CI. Tiến trình trả exit 1 khi bị ngắt, chưa in tổng kết. Baseline lấy từ lượt CI đã hoàn tất.

Trích các dòng tổng kết từ log job Frontend CI #511, theo thứ tự coverage, E2E mặc định và E2E preview.

```text
 Test Files  180 passed (180)
      Tests  1549 passed (1549)
Running 79 tests using 1 worker
  1 skipped
  78 passed (2.1m)
Running 1 test using 1 worker
  1 passed (6.2s)
```

Khi triển khai, bổ sung SHA, môi trường, lệnh, exit code và số pass/fail/skip của kiểm tra cuối. Lưu hai lượt Playwright riêng và giữ log của các bước có lỗi để đối chiếu.

## 3. Bằng chứng theo task

| Task                     | Tiêu chí                                                                                            | Bằng chứng                                                                                                                                                                                                                                                                                                                            | Trạng thái                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| S6.3.1                   | M2 đã bàn giao. Audit có ảnh và vấn đề. Baseline có số chạy thật và CI đúng nguồn. D-S6-13 đã chốt. | [Matrix M2 §8](Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md#8-bàn-giao-sang-m3), [audit UI](../../Sprint_6_M3_UI_Audit.md), §1–2 của matrix này, [quyết định Owner trong plan](../../Sprint_6_M3_UI_Improvement_Plan.md#9-quyết-định-owner-đã-chốt-2026-12-16-và-câu-hỏi-còn-mở). Phạm vi UI-01–03, 15–17,5 giờ, trần thiết kế 8 giờ. | **Hoàn tất, Owner đã review.**                                            |
| S6.3.2                   | Định hướng, hai mode, text styles, component mẫu và thử chuyển thiết kế từ Stitch sang Figma.       | [Định hướng](../../../frontend/design/sprint6-m3/Design_Direction.md) và §3.1.                                                                                                                                                                                                                                                        | Đã có đầu ra thiết kế. Cần xác minh lại mode và binding ở §3.1.           |
| S6.3.3                   | Login, Register, header hai theme, trạng thái, focus, số đo bề rộng và duyệt thiết kế.              | [UI Spec §10](../../../frontend/Frontend_UI_Specification.md#10-authentication-screens), [§11](../../../frontend/Frontend_UI_Specification.md#11-app-layout-phase-2) và [§3.2](#32-bằng-chứng-s633).                                                                                                                                  | **Owner đã duyệt bộ frame cuối.** Đã ghi spec và bằng chứng để đóng task. |
| S6.3.3b                  | Truy từng màu về token, đối chiếu theo theme và đo contrast bằng công cụ.                           | [Bảng đối chiếu](../../../frontend/design/sprint6-m3/Token_Audit.md), [số đo](#4-contrast) và [log](evidence/sprint6_m3_design_audit.json).                                                                                                                                                                                           | **ACCEPTED GAP** cho frame (§3.3). Chờ duyệt token.                       |
| S6.3.4, S6.3.5a, S6.3.5b | Token/primitive, Auth và header theo spec                                                           | Bổ sung diff, test và ảnh ở task tương ứng.                                                                                                                                                                                                                                                                                           | Chờ triển khai                                                            |
| S6.3.6, S6.3.7           | EC-S6-08, hồi quy và as-built                                                                       | Bổ sung log CI cuối, ảnh, số đo và sign-off.                                                                                                                                                                                                                                                                                          | Chờ triển khai                                                            |

### 3.1 Bằng chứng định hướng thiết kế S6.3.2

| Hạng mục                                | Quan sát / đầu ra                                                                                                                                                                                                                                           | Trạng thái                                                                                          |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Figma và quyền tạo hai mode             | Owner xác nhận đã tạo một collection Light/Dark từ hai tệp DTCG và đổi màu thành công trên một frame. Đã chỉnh layer và xuất PNG từ [AstroViet · Proposed](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=46-61) trên Figma Desktop. | Có bằng chứng thao tác cục bộ. Chưa xác nhận đồng bộ cloud sau lần chỉnh cuối.                      |
| Variables, text styles và component mẫu | [Thiết kế nguồn](../../../frontend/design/sprint6-m3/Design_Direction.md) ghi typography, elevation, Button, Input, Alert và Card. Có ảnh ở §3.2.                                                                                                           | PNG không xác minh được toàn bộ liên kết Variables, text styles hay cấu trúc component trong Figma. |
| Google Stitch                           | Owner xác nhận hoàn tất năm vòng P0. Đã đọc lịch sử trong dự án AstroViet UI Redesign, ghi [năm prompt và kết quả](../../../frontend/design/sprint6-m3/stitch-prompts.md), gồm hai lượt phụ trong vòng Consent.                                             | Xác nhận được nội dung và thứ tự. Chưa có thông tin chế độ/model từng lượt.                         |
| Contrast tính từ token                  | Số thấp nhất của cặp chữ ứng viên là **4,77:1**. Cặp viền Input thấp nhất **4,55:1**, focus ring **7,61:1**, icon Alert **4,32:1**. Phép tính bằng sRGB, gồm nền tint của Alert. Xem bảng đầy đủ trong định hướng thiết kế.                                 | Đạt ngưỡng tính cho các cặp đã liệt kê. Số đo trên frame ở §4. Chờ đo trong trình duyệt.            |

Kiểm tra tệp đầu vào ở S6.3.2 ghi nhận **37 biến mỗi mode** cùng tên và kiểu, đã đối chiếu với CSS, kênh sRGB và hex. Prettier và liên kết nội bộ đã đạt ở lượt đó. Lúc lập bản ghi ban đầu, ba prompt mới ở dạng nháp và các phiên trình duyệt dừng ở trang đăng nhập. Bảng trên cập nhật theo bằng chứng ngày 2026-12-21.

**Đối chiếu S6.3.3b.** Figma Desktop và bản lưu P0 có hai collection `Light Theme` và `Dark Theme` với một mode mỗi collection. Chưa tái xác nhận cấu hình một collection hai mode mà Owner thử trước đó. Trong 3.020 node hiển thị của Proposed, chưa tìm thấy tham chiếu Variables khi kiểm tra dữ liệu layer. Cần xác minh việc đổi theme trên cùng component. Xem [phương pháp và giới hạn](../../../frontend/design/sprint6-m3/Token_Audit.md).

### 3.2 Bằng chứng S6.3.3

**Biên bản duyệt ngày 2026-12-21 (UTC+7).** Sau lượt chỉnh P0 và xuất lại từ Figma, Owner xác nhận “Tôi đã duyệt bộ frame cuối cùng.” Phạm vi gồm UI-01, UI-02 và UI-03 tại [Proposed](../../../frontend/design/sprint6-m3/proposed/). Đây là duyệt thiết kế trước triển khai. S6.3.3b, nghiệm thu giao diện chạy thật và duyệt pháp lý có bước riêng.

| Nhóm                       | Bằng chứng Figma PNG 1×                                                                                                            | Kết quả đối chiếu                                                                                                                                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Login và Register mặc định | [Login](../../../frontend/design/sprint6-m3/proposed/login/) và [Register](../../../frontend/design/sprint6-m3/proposed/register/) | 12 ảnh, mỗi màn có 1440 × 1024, 375 × 884 và 320 × 884 px ở Light/Dark. Card mobile rộng 343/288 px, lề 16 px. Cả tám footer mobile có Mã nguồn. Register mặc định không có checkbox.                                             |
| Header đã đăng nhập        | [Header](../../../frontend/design/sprint6-m3/proposed/header/)                                                                     | 6 ảnh rộng 1440/375/320 px, cao 64 px ở Light/Dark. Vùng brand cao 44 px theo kiểm tra layer Figma. Thay đổi vùng bấm không làm đổi pixel.                                                                                        |
| Trạng thái                 | [Bảy bảng Light/Dark](../../../frontend/design/sprint6-m3/proposed/states/)                                                        | Input, Button, Link, Alert, Auth Form Feedback, Signed-in Header States và Registration Consent Preview. Có focus, loading, disabled, lỗi và thành công theo ngữ cảnh. Preview giữ thông báo M2, hai checkbox và chín trạng thái. |

**Kiểm tra bản xuất.** 25/25 PNG đọc được, 25 SHA-256 khác nhau và từng tệp khớp bản xuất cục bộ tương ứng. So với bộ trước chỉnh P0, tám ảnh Auth mobile và bảng Input thay đổi, 16 ảnh giữ nguyên, gồm cả Consent Preview. Đã ẩn bản Auth States trùng và loại khỏi export. Bản PNG trong repo là mốc đối chiếu cho S6.3.6. Chưa kiểm chứng tương tác bằng ảnh tĩnh.

#### Bề rộng header trước khi triển khai UI-03

[Log Playwright gốc](evidence/sprint6_m3_header_baseline.json) đo ngày 2026-12-21 tại `6da6ecae8b56362274dc2f8dd234268cc836cfdd` trên Windows, Chromium 159.0.8154.6, Vite cục bộ, route `/app`, phiên đăng nhập giả lập. Chiều cao viewport 884 px. Dùng `getBoundingClientRect()` sau khi font tải xong, so `document.documentElement.scrollWidth` với `window.innerWidth` và đếm dòng chữ Đăng xuất. Lượt đo kết thúc với exit 0. Hai theme cho cùng kết quả, đơn vị CSS px.

| Viewport | scrollWidth | Menu  | Brand       | Theme | Cài đặt | Đăng xuất | Số dòng Đăng xuất | Bốn khoảng cách từ trái qua phải |
| -------- | ----------- | ----- | ----------- | ----- | ------- | --------- | ----------------- | -------------------------------- |
| 320      | 320         | 40×40 | 94,88×28,59 | 56×32 | 18×34   | 71,13×64  | 2                 | 8 / 0 / 4 / 4                    |
| 360      | 360         | 40×40 | 94,88×28,59 | 56×32 | 18×34   | 90,69×40  | 1                 | 8 / 20,44 / 4 / 4                |
| 375      | 375         | 40×40 | 94,88×28,59 | 56×32 | 18×34   | 90,69×40  | 1                 | 8 / 35,44 / 4 / 4                |
| 414      | 414         | 40×40 | 94,88×28,59 | 56×32 | 18×34   | 90,69×40  | 1                 | 8 / 74,44 / 4 / 4                |

Padding hai bên 16 px. Margin trái âm 8 px của Menu đưa mép trái thực tế về 8 px, mép phải còn 16 px. **8/8 trường hợp không tràn ngang.** Ở 320 px khoảng cách brand–theme bằng 0, Đăng xuất xuống hai dòng. Menu, Theme và Cài đặt còn nhỏ hơn 44 × 44 px. Theo D-M3-04, dùng icon Đăng xuất dưới 640 px, giữ tên truy cập và kiểm lại vùng chạm, focus cùng độ tràn sau S6.3.5b. KG-S6-12 và KG-S6-13 vẫn mở theo D-M3-07.

### 3.3 Sai lệch được chấp nhận trong bản thiết kế S6.3.3b

Ngày 2026-12-21, sau khi xem kết quả audit, Owner yêu cầu ghi các vấn đề có thể chấp nhận thành `ACCEPTED GAP`. Phạm vi chấp thuận là giữ nguyên 25 PNG tại `3dc7c39` làm mốc thị giác. Khi triển khai, ưu tiên tiêu chí đọc được và thao tác được trong UI Spec. Nếu khác ảnh gốc, ghi rõ token, lý do và số đo đối chiếu ở S6.3.6. [Registry §3.1](Sprint_6_Known_Gaps_Registry.md#31-sai-lệch-thiết-kế-s633b) theo dõi từng mục.

| ID       | Phạm vi `ACCEPTED GAP`                                                                                                                  | Việc còn phải xác minh                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| KG-S6-16 | Viền 36 ô Login/Register mặc định và 16 placeholder Dark của Consent Preview dưới ngưỡng ở §4.                                          | S6.3.4 chuẩn bị token Auth. S6.3.5a áp dụng cho cả Default và Preview. S6.3.6 đo lại viền ≥3:1 và chữ ≥4,5:1 trên hai theme.                         |
| KG-S6-17 | Sáu viền checkbox đã khóa có tương phản thấp trong Preview. Chỉ áp dụng cho trạng thái disabled.                                        | Kiểm tra lại cả hai theme khi gửi form, phân biệt checked, disabled và focus. Giữ yêu cầu ≥3:1 cho biên cần nhận diện và vòng focus.                 |
| KG-S6-18 | Hai collection một mode và chưa xác nhận binding trên Proposed. Chấp nhận đối chiếu theo vai trò và giá trị DTCG cho lượt bàn giao này. | Binding vẫn `NOT VERIFIED`. Muốn xác nhận phải có bằng chứng chuyển Light/Dark trên cùng component. Kiểm tra riêng token ở hai theme trong ứng dụng. |
| KG-S6-19 | RGB ngoài bảng, sai lệch kích thước, chữ và bóng được liệt kê ở [báo cáo §3–5](../../../frontend/design/sprint6-m3/Token_Audit.md).     | Chốt màu dùng trong S6.3.4 theo DS §17. S6.3.5a/b đối chiếu UI Spec §10–11, kiểm kích thước và vùng chạm thực tế ở S6.3.6.                           |

Việc giữ bộ ảnh hiện tại không yêu cầu xuất lại Figma để chuẩn bị S6.3.4. D-M3-01 vẫn cần quyết định về màu hành động và hover/active. Phần duyệt token trước khi code được theo dõi ở §9.

## 4. Contrast

**S6.3.3b · 2026-12-21 · ACCEPTED GAP cho bản thiết kế (§3.3).** Tại `dev@3dc7c39`, đã đối chiếu 25/25 frame với [Light](../../../frontend/design/sprint6-m3/Light.tokens.json) và [Dark](../../../frontend/design/sprint6-m3/Dark.tokens.json). [Báo cáo đối chiếu](../../../frontend/design/sprint6-m3/Token_Audit.md) ghi các ứng viên theo DS §17, trạng thái tương tác, kích thước và phương án sửa. [Log JSON](evidence/sprint6_m3_design_audit.json) lưu hash nguồn, ID Figma, màu, số đo và ngưỡng. Các kết quả dưới đây áp dụng cho bản thiết kế trước triển khai.

### Đo trực tiếp trong Figma Desktop

Chọn layer chữ trên Proposed, mở Fill → Check color contrast → View details. Ngưỡng AA cho các mẫu chữ là 4,5:1. Hai cột cuối tách số hiển thị của công cụ khỏi phép tính sRGB làm tròn đến hai chữ số. Sai khác 0,01 không thay đổi kết luận.

| Mẫu                                                                                                               | Theme | Chữ / nền           | Figma              | Tính từ hex |
| ----------------------------------------------------------------------------------------------------------------- | ----- | ------------------- | ------------------ | ----------- |
| [Input · Mật khẩu không khớp.](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=81-4044)     | Light | `#B42318 / #FFFFFF` | 6,57 đạt           | 6,57        |
| [Input · Mật khẩu không khớp.](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=81-4095)     | Dark  | `#F97066 / #121B35` | 6,10 đạt           | 6,11        |
| [Preview 375 · Nhập địa chỉ email](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=77-2364) | Light | `#6B7280 / #FFFFFF` | 4,83 đạt           | 4,83        |
| [Preview 375 · Nhập địa chỉ email](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=77-2431) | Dark  | `#6B7280 / #10131F` | **3,82 không đạt** | **3,83**    |

### Kiểm tra theo layer và PNG

| Kiểm tra                                                | Light                                 | Dark                                     | Kết luận                                                                                                  |
| ------------------------------------------------------- | ------------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Giá trị DTCG và màu trên frame                          | 37/37 biến khớp, 10/23 RGB ngoài bảng | 37/37 biến khớp, 19/33 RGB ngoài bảng    | Đã phân loại tại báo cáo §3. Chưa xác nhận liên kết Variables.                                            |
| Viền Input mặc định, ngưỡng 3:1, lấy phía thấp hơn      | 18 ô ở cả 3 cỡ đều 1,31               | 1,48 ở 1440/375 (12 ô), 1,33 ở 320 (6 ô) | **36/36 ô không đạt.** Đề xuất `color/auth/input-boundary`, tính lại trên cùng nền tối thiểu 4,55 / 6,70. |
| Placeholder Consent, ngưỡng 4,5:1                       | 16 mẫu đạt 4,83                       | 16 mẫu chỉ 3,83                          | **Dark không đạt.** Đề xuất `color/text/secondary` cho hai theme, dự kiến 7,56 / 7,29.                    |
| Viền checkbox đã khóa                                   | 3 mẫu 2,39                            | 3 mẫu 2,06                               | Dưới 3:1, ghi riêng và đề xuất đồng bộ viền mặc định.                                                     |
| Nhãn CTA mặc định / hover / nhấn, ngưỡng 4,5:1          | 5,07 / 6,01 / 7,57                    | 7,85 / 9,12 / 6,47                       | Đạt trên màu đặc.                                                                                         |
| Vòng focus thấp nhất / icon Alert thấp nhất, ngưỡng 3:1 | 7,61 / 4,32                           | 7,80 / 4,82                              | Đạt trên các nền đã đo.                                                                                   |

**Kiểm tra log.** Node 22.18.0 đối chiếu lại SHA-256 và kích thước 25 PNG, hash hai tệp DTCG, danh sách RGB và tính độc lập 171 nhóm đo. Có 126 nhóm đạt, 7 nhóm không đạt, 2 nhóm viền disabled thấp và 36 nhóm lấy mẫu gradient. Sáu nhóm viền không đạt là ba cặp nền, mỗi cặp đo cả hai phía trên cùng 36 ô. Nhóm còn lại gồm 16 placeholder Dark. Kiểm tra dữ liệu, đường dẫn nội bộ, `prettier --check` và `git diff --check` đều trả exit 0.

**Kiểm lại trên ứng dụng.** S6.3.6 đo bằng công cụ trên nền thực tế, gồm gradient, focus và từng trạng thái tương tác. Các tỷ lệ dự kiến khi thay màu ở trên chưa phải bằng chứng thực thi. Theo dõi riêng nét `tense` (KG-M6-08) và trình đọc màn hình (KG-S6-06).

## 5. Ảnh trước/sau

[Audit hiện có](evidence/m3-ui-audit/measurements.json) có 34 ảnh và 26 dòng đo ở 1440/375 px, theme sáng. Bổ sung baseline 320 px và theme tối cho các so sánh tương ứng trước khi đổi UI. Ảnh sau thay đổi lưu tại `evidence/sprint6_m3_after/` ở S6.3.6.

## 6. Hồi quy trang hoãn

Phạm vi được chốt tại audit và plan M3 §1.4. Ghi kết quả khi kiểm tra các màn hình dùng chung header hoặc primitive, gồm Profiles, Charts, Knowledge Base, Privacy/Terms, dashboard và Settings.

## 7. Bảo toàn M2

`EC-S6-05` và `EC-S6-07` giữ trạng thái `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` theo Matrix M2. Kết quả preview ở §1 xác nhận luồng thử nghiệm. `KG-S6-11` tiếp tục ở Go/No-Go M7. S6.3.6 bổ sung bằng chứng bảo toàn link pháp lý, banner nháp/`noindex` và luồng xoá tài khoản.

### Duyệt câu chữ bản nháp Terms & Privacy

- **2026-12-19 · Owner đã duyệt diff câu chữ bản nháp.** `/terms` nêu phạm vi sử dụng hiện tại cho hồ sơ sinh của chính chủ. `/privacy` tách phần tìm địa danh qua GeoNames khỏi lưu trữ, nêu cách tự xoá trong Cài đặt khi đã đăng nhập và ghi rõ kênh tiếp nhận, quy trình xác minh cùng thời hạn xử lý đang chờ xác nhận. Hai trang dùng nhãn “Phiên bản nháp”, giữ banner chờ duyệt pháp lý, ngày hiệu lực chờ xác nhận và `noindex`.
- **Kiểm tra cục bộ.** `npm run lint`, Prettier và `git diff --check` đạt. `npm run test -- src/pages/legal/LegalDraft.test.tsx --pool=threads --maxWorkers=1` đạt 2/2 test cho tiêu đề, liên kết chéo, nhãn bản nháp, `noindex` và axe. Lượt `npm run test` toàn Frontend dừng sau khi báo lỗi ở các nhóm chart và router. Hồi quy S6.3.6 vẫn chờ xác minh.
- **Trạng thái công bố.** Ghi nhận duyệt câu chữ ở M3. Bản công bố, ngày hiệu lực và consent chính thức vẫn chờ xử lý theo `KG-S6-11` ở M7 (`S6.7.6`). `EC-S6-05` giữ `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`. [Matrix M2 §6](Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md#6-exit-criteria)

## 8. EC-S6-08 và Known Gaps

`EC-S6-08`: **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED** cho tới khi có CI và Owner duyệt thị giác. [Registry](Sprint_6_Known_Gaps_Registry.md) giữ nguyên KG-S6-06 và KG-S6-12…15. KG-S6-16…19 chỉ áp dụng cho bản thiết kế tại §3.3.

## 9. Sign-off

- [x] Owner review bằng chứng S6.3.1.
- [x] Owner xác nhận thử Light/Dark ban đầu và năm vòng Stitch.
- [x] Owner duyệt bộ frame cuối S6.3.3 ngày 2026-12-21. Đã lưu PNG, UI Spec §10–11 và bảng đo tại §3.2.
- [ ] Xác minh phần còn lại về styles và component mẫu tại §3.1.
- [x] S6.3.3b đã đối chiếu token và ghi số đo hai theme ở §4.
- [x] Owner chấp nhận sai lệch của bản thiết kế theo phạm vi §3.3 ngày 2026-12-21.
- [ ] Owner duyệt phương án token S6.3.3b, gồm màu mặc định, hover, active và viền Auth trước khi code S6.3.4.
- [ ] S6.3.6 lưu số đo và ảnh giao diện thực tế cho các mục tại §3.3.
- [ ] CI xanh tại SHA triển khai cuối và các kết quả kiểm tra thủ công được ghi.
- [ ] Owner duyệt thị giác và nghiệm thu milestone.
