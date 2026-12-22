# Sprint 6 — M3 Exit Criteria Evidence Matrix

**Phạm vi bằng chứng hiện tại.** Owner đã review S6.3.1 và duyệt bộ frame cuối S6.3.3. Xem §3.1–3.2 về Figma, Stitch và số đo trước triển khai. S6.3.3b ghi nhận `ACCEPTED GAP` cho bản thiết kế ở §3.3. [Số đo §4](#4-contrast) vẫn có các cặp dưới ngưỡng. Owner đã duyệt token P0 và kết quả S6.3.4 ngày 2026-12-22. Xem §3.4, §4 và §5 về S6.3.4. `EC-S6-08` còn chờ S6.3.5a/b, hồi quy S6.3.6 và nghiệm thu.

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

| Task             | Tiêu chí                                                                                            | Bằng chứng                                                                                                                                                                                                                                                                                                                            | Trạng thái                                                                |
| ---------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| S6.3.1           | M2 đã bàn giao. Audit có ảnh và vấn đề. Baseline có số chạy thật và CI đúng nguồn. D-S6-13 đã chốt. | [Matrix M2 §8](Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md#8-bàn-giao-sang-m3), [audit UI](../../Sprint_6_M3_UI_Audit.md), §1–2 của matrix này, [quyết định Owner trong plan](../../Sprint_6_M3_UI_Improvement_Plan.md#9-quyết-định-owner-đã-chốt-2026-12-16-và-câu-hỏi-còn-mở). Phạm vi UI-01–03, 15–17,5 giờ, trần thiết kế 8 giờ. | **Hoàn tất, Owner đã review.**                                            |
| S6.3.2           | Định hướng, hai mode, text styles, component mẫu và thử chuyển thiết kế từ Stitch sang Figma.       | [Định hướng](../../../frontend/design/sprint6-m3/Design_Direction.md) và §3.1.                                                                                                                                                                                                                                                        | Đã có đầu ra thiết kế. Cần xác minh lại mode và binding ở §3.1.           |
| S6.3.3           | Login, Register, header hai theme, trạng thái, focus, số đo bề rộng và duyệt thiết kế.              | [UI Spec §10](../../../frontend/Frontend_UI_Specification.md#10-authentication-screens), [§11](../../../frontend/Frontend_UI_Specification.md#11-app-layout-phase-2) và [§3.2](#32-bằng-chứng-s633).                                                                                                                                  | **Owner đã duyệt bộ frame cuối.** Đã ghi spec và bằng chứng để đóng task. |
| S6.3.3b          | Truy từng màu về token, đối chiếu theo theme và đo contrast bằng công cụ.                           | [Bảng đối chiếu](../../../frontend/design/sprint6-m3/Token_Audit.md), [số đo](#4-contrast) và [log](evidence/sprint6_m3_design_audit.json).                                                                                                                                                                                           | **ACCEPTED GAP** cho frame (§3.3). Đã duyệt P0.                           |
| S6.3.4           | Token và primitive dùng chung, giữ API và màu ngoài Auth                                            | §3.4, §4, §5 và [kiểm tra phạm vi](evidence/sprint6_m3_s634/verification.json)                                                                                                                                                                                                                                                        | Owner đã duyệt ngày 2026-12-22                                            |
| S6.3.5a, S6.3.5b | Auth và header theo spec                                                                            | Bổ sung diff, test và ảnh ở task tương ứng.                                                                                                                                                                                                                                                                                           | Chờ triển khai                                                            |
| S6.3.6, S6.3.7   | EC-S6-08, hồi quy và as-built                                                                       | Bổ sung log CI cuối, ảnh, số đo và sign-off.                                                                                                                                                                                                                                                                                          | Chờ triển khai                                                            |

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

Giữ nguyên bộ ảnh S6.3.3. Owner đã duyệt màu hành động, hover, active, viền và placeholder tại §3.4 theo D-M3-01.

### 3.4 Bằng chứng S6.3.4

**Owner đã duyệt toàn bộ bảng P0.** Lượt kiểm tra dùng baseline `dev@0400a41` trên Windows với Node 22.18.0, npm 10.9.3, Vite 8.4.3 và Chromium 159.0.8154.6. Owner đã duyệt S6.3.4 ngày 2026-12-22 (UTC+7). Mã và test đã duyệt được lưu tại `2c5b8814a2311ab6ee968c2ab1b24e2f161609a0`. Kết quả dưới đây chưa bao gồm các thay đổi dependency trên `origin/dev` từ PR #102 và #105. Bảng dùng thứ tự Light / Dark.

| Vai trò               | Giá trị đã duyệt    | Phạm vi                                                                        |
| --------------------- | ------------------- | ------------------------------------------------------------------------------ |
| `auth/action`         | `#94651F / #D4A05E` | Nút primary, Button link, link chuyển trang và link pháp lý, footer trong Auth |
| `auth/action-hover`   | `#865A1C / #DFAE74` | Màu đặc khi hover                                                              |
| `auth/action-pressed` | `#754B15 / #C58F4D` | Màu đặc khi nhấn                                                               |
| `auth/input-boundary` | `#6B7280 / #9CA3AF` | Viền Input mặc định và checkbox chưa chọn                                      |
| `text/secondary`      | `#4B5563 / #9CA3AF` | Placeholder và biểu tượng mắt trong Auth                                       |

**Phạm vi thay đổi.** `[data-auth-layout]` giới hạn các giá trị theo vai trò và biến thể Tailwind `auth:`. Bên ngoài, các alias dùng lại `accent-primary`, `border-strong`, `text-muted` và hiệu ứng opacity cũ. Các trang Auth dùng chung `auth-link`. Đã áp dụng sớm phần màu nền thẻ và footer của D-M3-03 để đo trên nền đặc. Ảnh trước cho thấy chữ Light chìm trên nền tối, bản CSS build trước thiếu các tiện ích `bg-white/50` và `text-white/90`. Giữ bố cục, nền trang trí và luồng nghiệp vụ. Heading, landmark, skip link, kiểm tra bàn phím toàn luồng và header vẫn thuộc S6.3.5a/b và S6.3.6.

**Rà phạm vi.** [Log kiểm tra](evidence/sprint6_m3_s634/verification.json) lưu danh sách `git grep -l -F` trên `0400a41:frontend/src` sau khi loại file test. Có 26 file chứa `accent-primary` (15 file `text-accent-primary`, 5 file `bg-accent-primary`), 20 file chứa `<Button` và 17 file chứa `text-muted`. Trong Auth, chuyển placeholder và mắt sang màu phụ. Giữ nguyên token muted, các phần phụ của primitive khác và màn hình ngoài Auth. Tên người dùng và điều khiển header cần xem lại ở S6.3.5b. So với `0400a41`, các khai báo CSS cũ và phần định nghĩa `ButtonProps` giữ nguyên. Diff không chạm router, API, Chart Wheel, `aspectStyles.ts` hay `PlanetLayer.tsx`.

**Kiểm tra cục bộ từ frontend/.**

| Kiểm tra                                                                                                                                                                                                               | Kết quả                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `npm run typecheck`                                                                                                                                                                                                    | Exit 0                                                                                                                   |
| `npm run lint`                                                                                                                                                                                                         | Lần đầu exit 1 do thiếu dòng trống giữa hai nhóm import tại tokens.test.ts. Đã sửa và chạy lại, exit 0.                  |
| `npm run format:check`                                                                                                                                                                                                 | Exit 0                                                                                                                   |
| `npm run test -- --pool=threads --maxWorkers=1 --reporter=default src/app/styles/tokens.test.ts src/shared/ui/Button/ src/shared/ui/Input/ src/shared/ui/Checkbox/ src/shared/ui/SiteFooter/ src/widgets/auth-layout/` | Exit 0. 6/6 file, 44/44 test (138,60 s). Gồm 9 test token, 13 Button, 9 Input, 6 Checkbox, 6 SiteFooter và 1 AuthLayout. |
| `npm run test -- --pool=threads --maxWorkers=3 --reporter=dot`                                                                                                                                                         | Exit 0. 181/181 file, 1561/1561 test. Tăng 1 file và 12 test so với baseline §1.                                         |
| Vite build client                                                                                                                                                                                                      | Default và Preview exit 0, thư mục build tạm tách riêng.                                                                 |

**Hồi quy các màn hình dùng Button.** Đối chiếu kết quả Vitest sau lượt chạy toàn bộ, cả 7 file đều đạt (`failed=false`). Gồm Login, Register, `auth-flow.integration`, Settings, trang danh sách lá số, `ChartList` và `BirthProfileForm`. Log có cảnh báo jsdom về `getContext` và `scrollTo`, cảnh báo React `act(...)` và thông báo từ các ca giả lập lỗi API. Không có test thất bại. Đây là kết quả cục bộ, chưa có CI cho bản thay đổi này.

```text
 Test Files  181 passed (181)
      Tests  1561 passed (1561)
   Start at  09:59:24
   Duration  1610.83s (transform 38.42s, setup 900.97s, import 734.76s, tests 592.31s, environment 2314.63s)
```

### 3.5 Bằng chứng S6.3.5a

**Chuẩn bị P0 (2026-12-22).** Nhánh `dev@be22b22` đã đồng bộ hoàn toàn với `origin/dev` (`0 0`), gồm S6.3.4 (`2c5b881`, `4ff68a3`) và các PR dependency (#102, #105). Đã chạy `npm ci` trong `frontend/` để khớp `package-lock.json` trước khi triển khai. Mã triển khai S6.3.5a đã commit tại `1330d89`. Chuỗi `"Bản nháp 2026-12-14-draft"` đã được rà soát trên toàn bộ `frontend/src/` và chỉ nằm trong khối `Registration Consent Preview` khi bật cờ `VITE_REGISTRATION_CONSENT_PREVIEW=true` (tắt mặc định, không lọt vào `/login` hoặc `/register` mặc định).

**Phạm vi thay đổi.**
- [AuthLayout](../../../../frontend/src/widgets/auth-layout/index.tsx) và [AuthOrbit](../../../../frontend/src/widgets/auth-layout/AuthOrbit.tsx): bố cục 2 cột desktop (Orbit + thông số thiên văn bên trái, biểu mẫu + `SiteFooter` bên phải) và 1 cột mobile (`375`/`320` px, padding thẻ `20px`), nền gradient Light/Dark theo token (`--auth-backdrop-gradient`, `--color-auth-orbit-line`), đúng 1 `SkipLink`, 1 brand `<Link to="/">AstroViet</Link>` (không còn `h1`), 1 `<main id="main-content" tabIndex={-1}>`, nút chuyển theme `44×44px` có vòng focus `2px`.
- [LoginPage](../../../../frontend/src/pages/auth/login/page.tsx) và [RegisterPage](../../../../frontend/src/pages/auth/register/page.tsx): tiêu đề `<h1>` duy nhất căn trái khớp Figma, giữ nguyên luồng OTP-free, validation Zod, `getSafeRedirectDestination`, thông báo sau xoá tài khoản, liên kết `/privacy`/`/terms` và `Registration Consent Preview` (`2026-12-14-draft`) đầy đủ 9 trạng thái (gồm khung lỗi tint 10% + icon lỗi). Không thêm Quên mật khẩu, Ghi nhớ đăng nhập hay newsletter.
- Primitive giới hạn trong `[data-auth-layout]` (`Alert`, `Button`, `Input`, `Checkbox`, `tokens.css`): `h-hit-area` (`44px`) cho Input/CTA/nút hiện-ẩn mật khẩu, chữ `auth:text-primary` + tint `color-mix` 10% cho Alert và khung lỗi Consent, viền focus `2px`, viền Checkbox disabled đọc được (`auth:opacity-100`). Không đổi API props, không chạm `router.tsx`, API, `AppLayout`/`UserMenu`/`ThemeToggle`, hay `features/chart/*` (`git diff --stat -- frontend/src/features/chart` rỗng).

**Kiểm tra cục bộ từ `frontend/`.**

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run format:check` (`prettier --check .`) | Exit 0 (`All matched files use Prettier code style!`) |
| `npm run lint` (`eslint .`) | Exit 0 (0 errors, 0 warnings) |
| `npm run typecheck` | Exit 0 |
| `npm run build` (Vite 8.4.4 client + SSR + prerender `KB-P01..P11`) | Exit 0 (`PRERENDER OK`) |
| Vitest mục tiêu (12 file: `tokens`, `Alert`, `Button`, `Checkbox`, `Input`, `SiteFooter`, `AuthLayout`, `login/page`, `register/page`, `register/page.consent`, `auth-flow.integration`, `router`) | Exit 0 — **12/12 file, 107/107 test PASS** (gồm `vitest-axe`, thứ tự Tab, Enter submit, Consent Preview) |
| `npm run test -- --pool=threads --maxWorkers=3 --reporter=dot` | Exit 0 — **182/182 file, 1568/1568 test PASS** (+1 file / +7 test so với S6.3.4; +2 file / +19 test so với baseline CI #511) |
| Playwright visual/geometry/contrast/keyboard/zoom-200%/reduced-motion audit ([audit.json](evidence/sprint6_m3_s635a/audit.json)) | Exit 0 — **0 lỗi** trên Chromium 1255 (12 ảnh Default 1440/375/320 × Light/Dark + 2 ảnh Login error + 4 ảnh Consent Preview 320px Light/Dark) |
| Real-backend Playwright E2E (`auth.spec.ts`, `legal.spec.ts`, `registration-consent.spec.ts`) | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** (PostgreSQL `5432` và Backend `3000` không chạy cục bộ; cần Owner hoặc CI xác nhận sau khi commit) |

```text
 Test Files  182 passed (182)
      Tests  1568 passed (1568)
   Start at  12:01:43
   Duration  679.37s (transform 24.31s, setup 373.45s, import 295.43s, tests 333.53s, environment 889.70s)
```

### 3.6 Bằng chứng S6.3.5b

**Phạm vi thay đổi (`f659e72`, 2026-12-22 trên nền `26edc6e`).**
- [tokens.css](../../../../frontend/src/app/styles/tokens.css) và [tailwind.config.ts](../../../../frontend/tailwind.config.ts): thêm token additive `--color-header-brand` (`#94651f` Light / `#d4a05e` Dark, đạt 5,07:1 / 7,31:1 trên `bg-surface`) cho chữ brand và icon theme đang chọn ở header. Giữ nguyên `--color-accent-primary` và không chạm `features/chart/*`.
- [AppLayout](../../../../frontend/src/widgets/app-layout/index.tsx): header sticky cao `64px`, nền đặc `bg-surface`, padding `px-4 sm:px-6 lg:px-8`; nút `Menu` `44×44px` (`h-hit-area w-hit-area`, bỏ `-ml-2` để không cắt focus ring), giữ nhãn tĩnh `AstroViet` đầy đủ (`min-h-hit-area whitespace-nowrap`). Giữ nguyên **KG-S6-12** (`<a href="/">Bảng điều khiển</a>`) và **KG-S6-13** (drawer mobile) ở trạng thái `OPEN` theo D-M3-07.
- [ThemeToggle](../../../../frontend/src/shared/ui/ThemeToggle/ThemeToggle.tsx): một `<button role="switch" aria-label="Giao diện tối">` duy nhất trong DOM; dưới `sm` hiển thị dạng icon `44×44px`, từ `sm` hiển thị dạng pill `76×44px`, có vòng focus `2px` và `motion-reduce:transition-none`.
- [UserMenu](../../../../frontend/src/widgets/user-menu/index.tsx): cụm phải `gap-[2px] min-[375px]:gap-1 sm:gap-3` (136px ở 320px, 140px ở 375px — khớp UI Spec §11.1); tên người dùng chuyển từ `text-muted` sang `text-secondary` (7,56:1 / 6,72:1 theo D-M3-06); `Cài đặt` và `Đăng xuất` dùng icon `44×44px` dưới `sm` và giữ đầy đủ nhãn chữ từ `sm`, giữ tên truy cập nguyên bản; trạng thái `isLoading` hiện spinner căn giữa, giữ nguyên độ rộng nút và chặn bấm lặp.
- [interpretation-responsive.spec.ts](../../../../frontend/e2e/interpretation-responsive.spec.ts): bổ sung block E2E kiểm tra header không tràn ngang và vùng chạm ≥ `44×44px` trên cả 5 route `/app`, `/app/profiles`, `/app/charts`, `/app/charts/:id`, `/app/settings` tại `320`/`375px` (giữ nguyên toàn bộ test M6-R11/R12 hiện có).

**Ngân sách bề rộng đo thực tế trên Chromium ([audit.json](evidence/sprint6_m3_s635b/audit.json), Light & Dark giống nhau):**

| Viewport | `scrollWidth` | Menu | Brand (`AstroViet`) | Theme | Cài đặt | Đăng xuất | Khe `Menu→Brand / Brand→Theme / Theme→Set / Set→Out` | Cụm phải |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 320 px | 320 (0 tràn) | 44×44 | 94,88×44 | 44×44 | 44×44 | 44×44 | `4 / 9,12 / 2 / 2` px | 136 px |
| 360 px | 360 (0 tràn) | 44×44 | 94,88×44 | 44×44 | 44×44 | 44×44 | `4 / 49,12 / 2 / 2` px | 136 px |
| 375 px | 375 (0 tràn) | 44×44 | 94,88×44 | 44×44 | 44×44 | 44×44 | `4 / 60,12 / 4 / 4` px | 140 px |
| 414 px | 414 (0 tràn) | 44×44 | 94,88×44 | 44×44 | 44×44 | 44×44 | `4 / 99,12 / 4 / 4` px | 140 px |
| 1440 px | 1440 (0 tràn) | ẩn (`lg`) | 94,88×44 | 76×44 | 98,73×44 | 98,69×44 | `— / 921,14 / 74,56* / 12` px | 359,98 px |

\*Gồm tên người dùng `Hải Phúc` nằm giữa Theme và Cài đặt ở màn hình `>= sm`.

**Kiểm tra cục bộ từ `frontend/`.**

| Kiểm tra | Kết quả |
| --- | --- |
| `npm run format:check` (`prettier --check .`) | Exit 0 (`All matched files use Prettier code style!`) |
| `npm run lint` (`eslint .`) | Exit 0 (0 errors, 0 warnings) |
| `npm run typecheck` | Exit 0 |
| `npm run build` (client + SSR + prerender `KB-P01..P11`) | Exit 0 (`PRERENDER OK`) |
| Vitest mục tiêu (6 file: `tokens`, `AppLayout`, `UserMenu`, `ThemeToggle`, `auth-flow.integration`, `router`) | Exit 0 — **6/6 file PASS** (gồm test `44×44px`, chống bấm đăng xuất lặp, `KG-S6-12` còn mở và `vitest-axe`) |
| `npm run test -- --pool=threads --maxWorkers=3 --reporter=dot` | Exit 0 — **182/182 file, 1570/1570 test PASS** (+2 test so với S6.3.5a; +21 test so với baseline CI #511) |
| Playwright S6.3.5b audit ([audit.json](evidence/sprint6_m3_s635b/audit.json)) | Exit 0 — **0 lỗi**: 10 lượt ngân sách chiều rộng, **20/20 lượt** trên 5 route (`/app`, Profiles, Charts, Chart Viewer, Settings) × `320`/`375px` × Light/Dark, logout loading giữ nguyên độ rộng (`44px→44px` ở 375, `98,69px→98,69px` ở 1440), Tab `SkipLink → Menu → Giao diện tối → Cài đặt → Đăng xuất`, `prefers-reduced-motion: reduce` và zoom 200% (`720×512`) |
| Playwright E2E đầy đủ `e2e/interpretation-responsive.spec.ts` (M6-R11/R12 + S6.3.5b) trên CI / dev server | **`NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`** (chờ chạy trên CI sau khi commit) |

```text
 Test Files  182 passed (182)
      Tests  1570 passed (1570)
   Start at  14:41:06
   Duration  340.92s (transform 4.96s, setup 197.93s, import 148.99s, tests 137.31s, environment 464.08s)
```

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

### S6.3.4 · Contrast trên bản build

Playwright đọc `getComputedStyle` ở 375 × 884 px, chờ transition kết thúc và lấy cả `::placeholder`, viền, màu nền và opacity. Kiểm tra ba trạng thái bằng chuột, lấy tỷ lệ chói sRGB trước khi làm tròn. [Default](evidence/sprint6_m3_s634/contrast-after.json) đạt 84/84 phép đo ở Login và Register. [Preview](evidence/sprint6_m3_s634/contrast-preview.json) đạt 44/44 ở Register khi build riêng với `VITE_REGISTRATION_CONSENT_PREVIEW=true`. Hai lượt đều dùng API giả lập. Ngưỡng chữ 4,5:1 và biên 3:1.

| Vai trò                                           | Light              | Dark                                            |
| ------------------------------------------------- | ------------------ | ----------------------------------------------- |
| Chữ nút và link trên thẻ, mặc định / hover / nhấn | 5,07 / 6,01 / 7,57 | Nút 7,85 / 9,12 / 6,47. Link 7,31 / 8,49 / 6,02 |
| Link footer trên canvas, mặc định / hover / nhấn  | 4,77 / 5,66 / 7,13 | 7,92 / 9,20 / 6,53                              |
| Placeholder trên surface                          | 7,56               | 6,72                                            |
| Viền Input và checkbox chưa chọn trên surface     | 4,83               | 6,72                                            |

[Trạng thái Register Preview](evidence/sprint6_m3_s634/registration-states.json) ghi nhận cả hai theme. Checkbox ban đầu trống, sau khi chọn cả hai và gửi, ô nhập và checkbox bị khóa. Nút đang gửi giữ màu đặc và spinner. Sau phản hồi 201 giả lập, nút bị khóa dùng nền hover của surface và chữ phụ. Nút Đăng ký bên ngoài Auth tại `/terms` vẫn có màu `#C08A3E / #D4A05E` và opacity 0,9 khi hover. Các số đo chỉ áp dụng cho các trường hợp đã kiểm tra, chưa thay thế E2E hoặc kiểm tra a11y cuối M3.

### S6.3.5a · Contrast, hình học và bàn phím trên bản build

Playwright Chromium đo trên bản build Default và Consent Preview ([audit.json](evidence/sprint6_m3_s635a/audit.json)): **0 lỗi** trên toàn bộ 22 cặp contrast Default + 2 cặp lỗi Consent Preview, 12 tổ hợp hình học (`1440`/`375`/`320` × Light/Dark × Login/Register), thứ tự Tab/`Shift+Tab`, `prefers-reduced-motion: reduce` và zoom 200% (`720×512`, `320×442`).

| Cặp đo (Default & Preview) | Light | Dark | Ngưỡng |
| --- | --- | --- | --- |
| `h1` trên thẻ / Brand trên canvas | 16,07 / 15,13 | 14,96 / 16,22 | ≥ 4,5:1 |
| Icon nút đổi theme / viền nút đổi theme | 16,07 / 4,55 | 14,96 / 7,29 | ≥ 3,0:1 |
| Chữ Alert trên nền tint danger 10% / icon Alert | 14,00 / 4,63 | 13,13 / 4,82 | ≥ 4,5:1 / ≥ 3,0:1 |
| Chữ CTA / link chuyển trang / link footer | 5,07 / 5,07 / 4,77 | 7,85 / 7,31 / 7,92 | ≥ 4,5:1 |
| Viền Input / placeholder trên thẻ | 4,83 / 7,56 | 6,72 / 6,72 | ≥ 3,0:1 / ≥ 4,5:1 |
| Chữ lỗi Consent trên nền tint danger 10% (`320px`) | 4,63 | 4,82 | ≥ 4,5:1 |

- **Hình học khớp UI Spec §10.1:** rộng thẻ `448px` (`p=32px`, Orbit hiện) ở 1440px, `343px` (`p=20px`, Orbit ẩn) ở 375px, `288px` (`p=20px`, Orbit ẩn) ở 320px; bo góc `12px`; cao Input `44px`, cao CTA `44px`, nút hiện/ẩn mật khẩu `44×44px`, nút theme `44×44px`; `scrollWidth === innerWidth` ở mọi mốc kể cả zoom 200%.
- **Bàn phím & Reduced Motion:** Tab đi đúng thứ tự `SkipLink` → `AstroViet` (`/`) → `Giao diện tối` → `Email` → `Mật khẩu` → `Show password` → `Đăng nhập` → `Đăng ký`; `Shift+Tab` lùi về `Đăng nhập`; `prefers-reduced-motion: reduce` tắt transition (`none`).

### S6.3.5b · Contrast header trên bản build

| Thành phần trên nền `bg-surface` | Light | Dark | Ngưỡng |
| --- | --- | --- | --- |
| Brand `AstroViet` (`--color-header-brand`, kiểm trong `tokens.test.ts`) | 5,07 | 7,31 | ≥ 4,5:1 |
| Tên người dùng (`text-secondary`, đo Chromium) | 7,56 | 6,72 | ≥ 4,5:1 |
| Chữ & icon `Cài đặt`, `Đăng xuất` (`text-primary` desktop / `text-secondary` mobile) | 16,07 / 7,56 | 14,96 / 6,72 | ≥ 4,5:1 / ≥ 3,0:1 |

## 5. Ảnh trước/sau

**S6.3.4.** [Trước](evidence/sprint6_m3_s634/before.json) tại `0400a41` và [sau](evidence/sprint6_m3_s634/after.json) tại `2c5b881` có 78 lượt mỗi bên. Chụp toàn trang ở 1440 × 1000 và 375 × 884 cho 15 route §1.4, thêm 320 × 884 cho Login, Register và 7 route /app, hai theme. Chromium tải file build Vite từ đĩa qua Playwright route interception do kết nối Vite localhost timeout. Dùng phiên thử E2E Tester, một hồ sơ giả lập và `e2e/fixtures/chartFull.json`. Ảnh phản ánh trạng thái mặc định của từng route.

- 12 ảnh Auth thay đổi đúng phạm vi, không tràn ngang. Xem [Login Light 375 trước](evidence/sprint6_m3_s634/before/login-light-375.png), [sau](evidence/sprint6_m3_s634/after/login-light-375.png), [Register Dark 320 trước](evidence/sprint6_m3_s634/before/register-dark-320.png) và [sau](evidence/sprint6_m3_s634/after/register-dark-320.png).
- 66 ảnh ngoài Auth khớp SHA-256. Khi trùng, manifest sau có thể trỏ về cùng PNG để tránh lưu hai lần. Lượt đầu có 4 ảnh 375 px khác nhau. Bài viết Light còn skeleton, Profiles Dark và Viewer hai theme khác vài pixel tại nút đổi theme. Sau khi tải đủ nội dung, chờ font và chụp lại, cả bốn khớp. Giữ nguyên `m3-ui-audit`. Ảnh sau triển khai toàn M3 vẫn cần lưu riêng theo D-M3-08.

**S6.3.5a.** Lưu 18 ảnh chụp toàn trang tại [evidence/sprint6_m3_s635a/](evidence/sprint6_m3_s635a/) (gồm 12 ảnh Login/Register 1440/375/320 Light/Dark, 2 ảnh Login API error 375 Light/Dark và 4 ảnh Consent Preview 320 default/error Light/Dark). Ví dụ đối chiếu với Figma Proposed: [Login Light 1440](evidence/sprint6_m3_s635a/login-light-1440.png), [Login Dark 1440](evidence/sprint6_m3_s635a/login-dark-1440.png), [Login Light 375](evidence/sprint6_m3_s635a/login-light-375.png), [Login Dark 320](evidence/sprint6_m3_s635a/login-dark-320.png), [Register Preview Error Dark 320](evidence/sprint6_m3_s635a/register-preview-error-dark-320.png).

**S6.3.5b.** Lưu 8 ảnh chụp header tại [evidence/sprint6_m3_s635b/](evidence/sprint6_m3_s635b/) gồm [Header Light 1440](evidence/sprint6_m3_s635b/header-light-1440.png), [Header Dark 1440](evidence/sprint6_m3_s635b/header-dark-1440.png), [Header Light 375](evidence/sprint6_m3_s635b/header-light-375.png), [Header Dark 320](evidence/sprint6_m3_s635b/header-dark-320.png), [Logout Loading Light 375](evidence/sprint6_m3_s635b/header-logout-loading-light-375.png) và [Logout Loading Dark 1440](evidence/sprint6_m3_s635b/header-logout-loading-dark-1440.png).

## 6. Hồi quy trang hoãn

S6.3.4 đã so sánh ảnh hai theme tại §5 cho Profiles (danh sách, tạo, sửa), Charts (danh sách, Viewer), Knowledge (danh sách, bài viết), Privacy, Terms, Dashboard, Settings, landing và 404. S6.3.6 bổ sung kết quả hồi quy theo từng route sau khi hoàn tất Auth và header.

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
- [x] Owner duyệt toàn bộ bảng P0 của S6.3.3b trước khi code S6.3.4.
- [x] Owner duyệt S6.3.4 ngày 2026-12-22. Đã đủ điều kiện phụ thuộc cho S6.3.5a/b.
- [x] Owner review và yêu cầu commit S6.3.5a (`1330d89`) ngày 2026-12-22 trước khi chuyển sang S6.3.5b.
- [x] Owner review và yêu cầu commit S6.3.5b (`f659e72`) ngày 2026-12-22 trước khi chuyển sang S6.3.6.
- [ ] S6.3.6 lưu số đo và ảnh giao diện thực tế cho các mục tại §3.3.
- [ ] CI xanh tại SHA triển khai cuối và các kết quả kiểm tra thủ công được ghi.
- [ ] Owner duyệt thị giác và nghiệm thu milestone.
