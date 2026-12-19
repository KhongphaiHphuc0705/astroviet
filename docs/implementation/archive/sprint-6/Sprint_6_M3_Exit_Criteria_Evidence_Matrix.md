# Sprint 6 — M3 Exit Criteria Evidence Matrix

**Phạm vi bằng chứng hiện tại:** S6.3.1 đã được Owner review. S6.3.2 có định hướng và bộ nhập token cục bộ, còn chờ xác minh trong Figma và Stitch. `EC-S6-08` chờ bằng chứng triển khai, S6.3.6 và xác nhận của Owner.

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

| Task                     | Tiêu chí                                                                                                       | Bằng chứng                                                                                                                                                                                                                                                                                                                            | Trạng thái                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| S6.3.1                   | M2 đã bàn giao. Audit có ảnh và vấn đề. Baseline có số chạy thật và CI đúng nguồn. D-S6-13 đã chốt.            | [Matrix M2 §8](Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md#8-bàn-giao-sang-m3), [audit UI](../../Sprint_6_M3_UI_Audit.md), §1–2 của matrix này, [quyết định Owner trong plan](../../Sprint_6_M3_UI_Improvement_Plan.md#9-quyết-định-owner-đã-chốt-2026-12-16-và-câu-hỏi-còn-mở). Phạm vi UI-01–03, 15–17,5 giờ, trần thiết kế 8 giờ. | **Hoàn tất, Owner đã review.**                                                     |
| S6.3.2                   | Định hướng, hai mode Figma, text styles và bốn component nền. Khám phá bố cục ở Stitch và xác minh xuất Figma. | [Định hướng thiết kế](../../../frontend/design/sprint6-m3/Design_Direction.md), [Light](../../../frontend/design/sprint6-m3/Light.tokens.json), [Dark](../../../frontend/design/sprint6-m3/Dark.tokens.json) và [prompt Stitch](../../../frontend/design/sprint6-m3/stitch-prompts.md). Xem §3.1.                                     | **Hoàn tất phần trong repo. Công cụ: NOT VERIFIED — HUMAN CONFIRMATION REQUIRED.** |
| S6.3.3, S6.3.3b          | Spec được duyệt và đối chiếu token                                                                             | Bổ sung ở task tương ứng.                                                                                                                                                                                                                                                                                                             | Chờ triển khai                                                                     |
| S6.3.4, S6.3.5a, S6.3.5b | Token/primitive, Auth và header theo spec                                                                      | Bổ sung diff, test và ảnh ở task tương ứng.                                                                                                                                                                                                                                                                                           | Chờ triển khai                                                                     |
| S6.3.6, S6.3.7           | EC-S6-08, hồi quy và as-built                                                                                  | Bổ sung log CI cuối, ảnh, số đo và sign-off.                                                                                                                                                                                                                                                                                          | Chờ triển khai                                                                     |

### 3.1 Bằng chứng định hướng thiết kế S6.3.2

| Hạng mục                                | Quan sát / đầu ra                                                                                                                                                                                                                                                                                                     | Trạng thái                                                           |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Figma và quyền tạo hai mode             | Phiên trình duyệt chuyển tới trang Sign in to Figma. Plugin Figma có trong danh mục nhưng chưa cài. [Tài liệu Figma](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/) mô tả nhập hai mode từ hai tệp DTCG và giới hạn theo gói. Gói và quyền chỉnh sửa của workspace đích chưa xác minh. | **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED**                       |
| Variables, text styles và component mẫu | Hai đầu vào DTCG có cùng schema Light/Dark, lấy semantic token hiện hành từ `tokens.css` và có nhóm ứng viên Auth riêng. Định hướng ghi thông số text/elevation và cách dựng Button, Input, Alert, Card. Chưa import tệp hoặc dựng component trong workspace Figma.                                                   | Đã chuẩn bị trong repo. Chưa có link hoặc bản xuất Figma.            |
| Google Stitch                           | Trang chính thức xác nhận hỗ trợ xuất thiết kế sang Figma. Nút Try now chuyển tới đăng nhập Google. UI công khai hiện hiển thị Stitch Agent, nên điều kiện “Standard” trong plan cần đối chiếu trong workspace đã đăng nhập. Ba vòng prompt đã chuẩn bị, **0 vòng thực chạy**, chưa thử xuất sang Figma.              | **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED**                       |
| Contrast tính từ token                  | Số thấp nhất của cặp chữ ứng viên là **4,77:1**. Cặp viền Input thấp nhất **4,55:1**, focus ring **7,61:1**, icon Alert **4,32:1**. Phép tính bằng sRGB, gồm nền tint của Alert. Xem bảng đầy đủ trong định hướng thiết kế.                                                                                           | Đạt ngưỡng tính cho các cặp đã liệt kê. Chờ đo frame và trình duyệt. |

Kiểm tra trong repo cho S6.3.2 đã đạt. **37 biến mỗi mode** có cùng tên và kiểu. Đối chiếu từng giá trị được gắn nguồn với CSS cho cả hai mode, kiểm kênh sRGB so với hex và kiểm các đường dẫn nội bộ. Prettier đạt với bộ tài liệu thiết kế và Evidence Matrix. Đây là kiểm tra tệp đầu vào, chưa có kết quả import từ Figma.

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
- [ ] Owner review phần repo S6.3.2 và xác minh đầu ra Figma/Stitch.
- [ ] Owner duyệt spec và token trước khi code.
- [ ] CI xanh tại SHA triển khai cuối và các kết quả kiểm tra thủ công được ghi.
- [ ] Owner duyệt thị giác và nghiệm thu milestone.
