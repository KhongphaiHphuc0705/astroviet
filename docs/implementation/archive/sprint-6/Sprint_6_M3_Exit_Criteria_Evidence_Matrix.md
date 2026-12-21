# Sprint 6 — M3 Exit Criteria Evidence Matrix

**Phạm vi bằng chứng hiện tại.** Owner đã review S6.3.1 và duyệt bộ frame cuối S6.3.3. Xem §3.1–3.2 về Figma, Stitch và số đo trước triển khai. S6.3.3b chờ đối chiếu token và contrast. `EC-S6-08` còn chờ triển khai, hồi quy S6.3.6 và nghiệm thu.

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
| S6.3.2                   | Định hướng, hai mode, text styles, component mẫu và thử chuyển thiết kế từ Stitch sang Figma.       | [Định hướng](../../../frontend/design/sprint6-m3/Design_Direction.md) và §3.1.                                                                                                                                                                                                                                                        | Có xác nhận hai mode và đầu ra thiết kế. Xem phần còn thiếu ở §3.1.       |
| S6.3.3                   | Login, Register, header hai theme, trạng thái, focus, số đo bề rộng và duyệt thiết kế.              | [UI Spec §10](../../../frontend/Frontend_UI_Specification.md#10-authentication-screens), [§11](../../../frontend/Frontend_UI_Specification.md#11-app-layout-phase-2) và [§3.2](#32-bằng-chứng-s633).                                                                                                                                  | **Owner đã duyệt bộ frame cuối.** Đã ghi spec và bằng chứng để đóng task. |
| S6.3.3b                  | Truy từng màu về token, đối chiếu theo theme và đo contrast bằng công cụ.                           | [Light](../../../frontend/design/sprint6-m3/Light.tokens.json), [Dark](../../../frontend/design/sprint6-m3/Dark.tokens.json) là đầu vào.                                                                                                                                                                                              | **Chờ đối chiếu và duyệt token trước khi code.**                          |
| S6.3.4, S6.3.5a, S6.3.5b | Token/primitive, Auth và header theo spec                                                           | Bổ sung diff, test và ảnh ở task tương ứng.                                                                                                                                                                                                                                                                                           | Chờ triển khai                                                            |
| S6.3.6, S6.3.7           | EC-S6-08, hồi quy và as-built                                                                       | Bổ sung log CI cuối, ảnh, số đo và sign-off.                                                                                                                                                                                                                                                                                          | Chờ triển khai                                                            |

### 3.1 Bằng chứng định hướng thiết kế S6.3.2

| Hạng mục                                | Quan sát / đầu ra                                                                                                                                                                                                                                           | Trạng thái                                                                                          |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Figma và quyền tạo hai mode             | Owner xác nhận đã tạo một collection Light/Dark từ hai tệp DTCG và đổi màu thành công trên một frame. Đã chỉnh layer và xuất PNG từ [AstroViet · Proposed](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=46-61) trên Figma Desktop. | Có bằng chứng thao tác cục bộ. Chưa xác nhận đồng bộ cloud sau lần chỉnh cuối.                      |
| Variables, text styles và component mẫu | [Thiết kế nguồn](../../../frontend/design/sprint6-m3/Design_Direction.md) ghi typography, elevation, Button, Input, Alert và Card. Có ảnh ở §3.2.                                                                                                           | PNG không xác minh được toàn bộ liên kết Variables, text styles hay cấu trúc component trong Figma. |
| Google Stitch                           | Owner xác nhận hoàn tất năm vòng P0. Đã đọc lịch sử trong dự án AstroViet UI Redesign, ghi [năm prompt và kết quả](../../../frontend/design/sprint6-m3/stitch-prompts.md), gồm hai lượt phụ trong vòng Consent.                                             | Xác nhận được nội dung và thứ tự. Chưa có thông tin chế độ/model từng lượt.                         |
| Contrast tính từ token                  | Số thấp nhất của cặp chữ ứng viên là **4,77:1**. Cặp viền Input thấp nhất **4,55:1**, focus ring **7,61:1**, icon Alert **4,32:1**. Phép tính bằng sRGB, gồm nền tint của Alert. Xem bảng đầy đủ trong định hướng thiết kế.                                 | Đạt ngưỡng tính cho các cặp đã liệt kê. Chờ đo frame và trình duyệt.                                |

Kiểm tra tệp đầu vào ở S6.3.2 ghi nhận **37 biến mỗi mode** cùng tên và kiểu, đã đối chiếu với CSS, kênh sRGB và hex. Prettier và liên kết nội bộ đã đạt ở lượt đó. Lúc lập bản ghi ban đầu, ba prompt mới ở dạng nháp và các phiên trình duyệt dừng ở trang đăng nhập. Bảng trên cập nhật theo bằng chứng ngày 2026-12-21.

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

## 4. Contrast

Các tỷ lệ từ token tại plan v1.2 là ước tính. Bổ sung đo thực tế theo theme, màn hình, thành phần, trạng thái, màu nền/chữ, tỷ lệ và ngưỡng ở S6.3.6. Theo dõi riêng nét `tense` (KG-M6-08) và kiểm tra trình đọc màn hình (KG-S6-06).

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

`EC-S6-08`: **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED** cho tới khi có CI và Owner duyệt thị giác. [Registry](Sprint_6_Known_Gaps_Registry.md) ghi KG-S6-06 và các mục ghi nhận từ audit KG-S6-12…15.

## 9. Sign-off

- [x] Owner review bằng chứng S6.3.1.
- [x] Owner xác nhận hai mode Light/Dark và năm vòng Stitch.
- [x] Owner duyệt bộ frame cuối S6.3.3 ngày 2026-12-21. Đã lưu PNG, UI Spec §10–11 và bảng đo tại §3.2.
- [ ] Xác minh phần còn lại về styles và component mẫu tại §3.1.
- [ ] Đối chiếu thiết kế với token và đo contrast ở S6.3.3b, Owner duyệt trước khi code.
- [ ] CI xanh tại SHA triển khai cuối và các kết quả kiểm tra thủ công được ghi.
- [ ] Owner duyệt thị giác và nghiệm thu milestone.
