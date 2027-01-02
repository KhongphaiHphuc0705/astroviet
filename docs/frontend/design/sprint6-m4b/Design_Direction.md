# AstroViet · Hướng thiết kế các trang còn lại

Sprint 6 · M4b · S6.4b.1a và 1c · Bản đã duyệt G1 ngày 2026-12-28 (UTC+7)

> **Nghiệm thu 2027-01-02.** Owner xác nhận G-E và đóng M4b với trạng thái **PASS WITH KNOWN GAPS**. Các mốc chờ duyệt và quyết định trong biên bản dưới đây phản ánh thời điểm G1. Xem [Matrix §17–18](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#17-ec-s6-09b) cho kết luận và [§7](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#storage-m4b) cho giới hạn lưu trữ thay thế mốc 30 MB.

Owner đã xác nhận baseline S6.4b.0. Owner đã duyệt G1 cho tài liệu này, [Wireframes](Wireframes.md) và các quyết định đến hạn tại §6. Đây là đặc tả cho bước triển khai sau G1. Mốc mã ứng dụng `aadd751`, commit lưu baseline `dc6577c`. Xem [Evidence Matrix](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md).

## 1. Một hệ thống, năm ngữ cảnh

Tiếp nối Ephemeris Instrument của M3/M4. Midnight Navy phân cấp bề mặt, Brass đánh dấu hành động chính. Newsreader cho tiêu đề, Inter cho nội dung và điều khiển, IBM Plex Mono cho số liệu, tất cả tự host. Khi chuyển Light/Dark, giữ bố cục, thứ tự đọc, nội dung và trạng thái. Nguồn chuẩn là [tokens.css](../../../../frontend/src/app/styles/tokens.css) và [Design System §17](../../Design_System_Specification.md#17-design-tokens-governance). Ảnh M3/M4 chỉ để so sánh.

| Nhóm | Trọng tâm | Quy tắc |
|---|---|---|
| Marketing | Landing M4 | Giữ hero, minh hoạ, CTA, prerender và motion hiện có. Chụp hồi quy. |
| Auth | Login, Register M3 | Giữ thẻ đặc, orbit, copy, consent preview và hành vi mặc định. |
| App | Hồ sơ, lá số, cài đặt | Một hành động nổi bật mỗi tác vụ. Đặt metadata kế bên đối tượng, phân cách bằng viền nhẹ. Dành diện tích cho bảng và Wheel. Tách hành động xoá. |
| Reading | Kiến thức, Legal | Lọc trên trang danh sách. Trang đọc dùng cột hẹp, liên kết có gạch chân, nhịp đoạn đều, banner nháp trong luồng. |
| System | 404, lỗi router, chờ tải | Tiêu đề dễ nhận biết và thông báo an toàn. Giữ điều hướng sẵn có. Chưa thêm reload hoặc CTA. |

### Hai độ rộng trong vùng nội dung

- **Data** dùng hết bề rộng khả dụng đến `container-wide` (1440px), trừ sidebar và padding của shell. Áp dụng cho Dashboard, hai danh sách, Viewer. Thư viện dùng lưới trong MarketingLayout hiện có. Khoảng cách giữa khối 24px, giữa mục liên quan 16px, nhãn với trợ giúp 8px. Dùng thang spacing sẵn có. Gấp cột khi thiếu chỗ.
- **Form/reading** tối đa 45rem (720px ở gốc 16px), rộng 100% nếu hẹp hơn. Căn trái form và Settings trong vùng App. Căn giữa trang đọc, giới hạn phần văn bản khoảng 65ch, mục tiêu 60–75 ký tự/dòng desktop. Riêng W09 dùng độ rộng Data cho cả panel Diễn giải và giới hạn 65ch cho từng đoạn. Chừa lề ngang tối thiểu 16px ở 375, tránh lồng nhiều lớp padding tại 320.
- **W09 · Đối chiếu rồi đọc.** Từ 1010px chiều rộng Viewer, dùng hai cột 5fr/7fr, trái tối thiểu 448px, cách 24px. Ghim trọn cột trái ở 88px nếu còn ít nhất 24px phía dưới. Đo lại khi kích thước hoặc nội dung thay đổi. Nếu thiếu chiều cao, giữ lưới và cuộn tự nhiên. Dưới 1010px, xếp dọc với jump links. Dùng một luồng cuộn trang. Đặt chú giải tự xuống dòng ngay sau Wheel, trước chi tiết. Kết thúc ghim trước Diễn giải.
- **W09 · Mục mở.** Ghép Theo cung và Theo nhà của cùng một mục thành hai cột đều nhau, cách 24px. Thử từ 984px bên trong mục ở 6e. Khi hẹp thì xếp dọc. Khi chỉ có một phần thì dùng một cột đọc. Giữ tiêu đề, disclaimer và hành động chung, không chia đoạn liên tục hoặc thêm thẻ lồng.
- Mỗi trang ổn định có một h1, một main có `id=main-content` và `tabIndex=-1`, SkipLink đầu luồng trong các layout. Riêng System độc lập chưa có link, giữ giới hạn O-M4B-14 và ghi nhận chênh lệch SkipLink trước 9b. Kiểm landmark sẵn có trước khi thêm, tránh nhân đôi ở fallback. Header đã đăng nhập M3 giữ nguyên. Tên có dấu, nhãn dài được xuống dòng, chữ không mất khi zoom 200%. Chỉ cho cuộn ngang trong vùng bảng hoặc zoom cần thiết.

<a id="lists-w03-w08"></a>

### Danh sách thẻ ngang · W03 và W08

Dùng một danh sách rộng bằng vùng Data, một bản ghi mỗi hàng. Tính chiều rộng bên trong vùng nội dung sau sidebar và padding. Thử bố cục ngang từ 1024px, hai tầng tại 640–1023px và thẻ dọc dưới 640px. Ở cả ba mức, giữ thứ tự tên → dữ liệu → hành động. Khoảng cách và căn cột giúp dò theo chiều dọc, không cần đường kẻ dọc.

- **Thẻ.** Surface đặc, viền nhẹ, bo 12px, cách nhau 12px. Hàng ngang cao tối thiểu 80px, thường 80–88px, padding ngang 20–24px. Giảm padding khi hẹp. Cho tên, nơi sinh, nhãn dự phòng và nút xuống dòng. Không cắt chữ hoặc đặt chiều cao cố định. Sáu skeleton lúc tải khớp hướng thẻ.
- **Chữ.** Tên nổi bật bằng Newsreader 18px semibold. Ngày giờ dùng IBM Plex Mono 15px với chữ số thẳng cột. Địa danh dùng Inter 14px. Dùng token sẵn có trong cả hai theme.
- **Hành động.** Căn phải khi rộng, vùng chạm ≥44×44px, giữ vòng focus. W03 dùng Tính lá số màu Brass, Sửa phụ và Xóa viền danger cách nhóm chính 24px khi đủ chỗ. W08 chỉ có Xem lá số dạng liên kết với kiểu nút phụ. Chỉ nút và liên kết nhận hover. Không nâng thẻ hoặc biến toàn hàng thành link.

<a id="w11-grid"></a>

### W11 · Lưới bài viết

Giữ MarketingLayout và thứ tự manifest. Dùng cùng một lưới sau khi lọc. Thử 3 cột từ 1008px, 2 cột từ 656px đến dưới 1008px, 1 cột dưới 656px theo bề rộng vùng lưới. Mục tiêu khi chia cột là thẻ rộng từ khoảng 316–320px. Đo trước khi thay breakpoint đang dùng.

| Vùng | Thông số W11 |
|---|---|
| Đầu trang · P1 | Header → h1 32–40px tính cả padding layout, h1 → giới thiệu 8px, giới thiệu → nhóm lọc 24px |
| Bộ lọc · P1 | Nhãn → nút 12px, nút → số bài 16px, số bài → lưới 16–20px. Nút ≥44×44px, tự xuống dòng, dấu chọn kèm màu |
| Khung thẻ · P0 | Gap và padding 20–24px, bo 12px, surface đặc, viền nhẹ. Chiều cao tự nhiên, bằng nhau trong từng hàng |
| Nội dung · P0 | Badge → tiêu đề 12px, tiêu đề → mô tả 8px, mô tả → đường kẻ ≥16px, đường kẻ → ngày 12px. Chỉ đẩy chân thẻ xuống đáy |
| Chữ · P0 | Tiêu đề Newsreader 18px semibold. Mô tả Inter 14–15px / 1,6. Ngày 13px. Hiển thị trọn tiêu đề và mô tả |

**Nhãn chủ đề · P1.** Dùng icon nét nhỏ từ Lucide trong badge, cùng màu semantic với nhãn. Khái niệm cơ bản dùng `BookOpen`, Hành tinh dùng `Orbit`, Cung dùng `Sparkles`, Nhà dùng `House`, Góc chiếu dùng `Waypoints`. Giữ chữ, ẩn icon trang trí khỏi cây trợ năng. Badge không phải nút lọc.

**Tương tác · P0.** Chỉ W11 dùng liên kết tiêu đề phủ toàn thẻ trong nhóm ba danh sách W03/W08/W11. Với thiết bị có hover, đổi viền Brass và nâng 2px trong 200ms theo ease-standard. Khi nhấn trở về vị trí gốc, giữ tín hiệu viền. Touch chỉ phản hồi nhấn. Focus bàn phím bao thẻ với ring 2px, offset 2px. Khi giảm chuyển động chỉ đổi màu và viền tức thì, giữ ring, bỏ nâng và reveal. Giữ nền đặc và không thay hành vi Card dùng chung.

<a id="viewport-corners"></a>

### Cung ở hai góc viewport · W12, W14, W15 và W16

Theo [phụ lục G1](G1_Amendment_W12_W14_W15_W16.md), dùng một lớp trang trí cố định sau nội dung ở cả Light và Dark. W12/W14/W15 giữ cột giữa ≤45rem, văn bản căn trái ≤65ch, header và footer Marketing. W16 căn giữa thông báo theo cả hai trục trên nền toàn trang. Giữ các góc trống ở W13 và W17.

| Vùng | Quy tắc |
|---|---|
| Trên phải | Hai cung đồng tâm, dưới header nếu có. Nét ngoài dùng `--color-border-subtle`, nét trong dùng `--color-accent-primary` (Brass) với opacity 30–40% |
| Dưới trái | Một cung lớn màu `--color-border-subtle`, nhìn thấy từ đầu trang kể cả khi bài dài |
| Hai góc | Nét liền 1px, không tô, cắt ở mép viewport. Ở 1440×1000, phần hiện ra tối đa 160×160px mỗi góc. Cách vùng chữ ≥32px. Khi thiếu lề thì thu nhỏ hoặc ẩn cả hai. Ẩn ở 375/320px |
| Trợ năng | `aria-hidden`, không nhận focus hay sự kiện con trỏ. Chỉ cắt lớp trang trí. Giữ nguyên vùng cuộn, cột chữ, banner, liên kết và vòng focus, kể cả khi footer vào viewport |

## 2. Thang chữ và kế hoạch 2a

| Vai trò | Utility đích | Cỡ / line-height |
|---|---|---|
| h1 trang (W16 có quy tắc riêng ở 9b) | `text-heading-lg` | 1.75rem / 1.25 |
| h2 khối | `text-heading-md` | 1.375rem / 1.3 |
| h3, legend | `text-heading-sm` | 1.125rem / 1.35 |
| Nhãn trường, th, dt | `text-label` | 13px / 1.4 |
| Nội dung, trợ giúp phụ, bài đọc | `text-body-md`, `text-body-sm`, `text-body-lg` | 14, 13, 16px / 1.5. Bài đọc ≥16px cả mobile. |
| Thân bài Diễn giải W09 (6e) | `text-body-lg` với nhịp dòng riêng tại mục | Inter 16px / 1,6, tối đa 65ch mỗi đoạn ở cả hai theme. Không đổi token global ở 2a. |
| Dữ liệu số | `text-data-md` và `tabular-nums` | 15px / 1.5. Giá trị dạng chữ ≥14px. |

[Audit F-01](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_before/logs/typography.txt) · 36 lần tại 17 file, đường dẫn từ `frontend/src/`. Số dòng tại baseline. Giữ phần tử ngữ nghĩa, copy, props và tên truy cập.

| File | Dòng | Utility cũ → đích |
|---|---|---|
| `app/router.tsx` | 57,60 | `text-display-sm` → `text-heading-lg`, `text-body-base` → `text-body-md` |
| `pages/app/page.tsx` | 4,5 | `text-display-sm` → `text-heading-lg`, `text-body-base` → `text-body-md` |
| `pages/app/profiles/page.tsx` | 195,208 | `text-display-sm` → `text-heading-lg`, `text-body-base` → `text-body-md` |
| `pages/app/profiles/new/page.tsx` | 29 | `text-display-sm` → `text-heading-lg` |
| `pages/app/profiles/edit/page.tsx` | 59 | `text-display-sm` → `text-heading-lg` |
| `pages/app/charts/page.tsx` | 212 | `text-display-sm` → `text-heading-lg` |
| `pages/app/charts/detail/page.tsx` | 261 | `text-display-sm` → `text-heading-lg` |
| `pages/legal/LegalDraft.tsx` | 15 | `text-body-base` → `text-body-md` |
| `shared/ui/EmptyState/EmptyState.tsx` | 57 | `text-body-base` → `text-body-md` |
| `features/birth-profile/ui/BirthProfileForm/BirthProfileForm.tsx` | 71,89 | `text-h3` ×2 → `text-heading-sm` (legend) |
| `features/chart/ui/ChartViewerShell/ChartViewerShell.tsx` | 267,273 | `text-body-base` ×2 → `text-body-md` |
| `features/chart/ui/SelectionDetail/SelectionDetail.tsx` | 100,217 | `text-body-base` ×2 → `text-body-md` |
| `features/chart/ui/AspectTable/AspectFilterChip.tsx` | 45 | `text-body-xs` → `text-body-sm` (dấu ×) |
| `features/chart/ui/AspectTable/AspectTable.tsx` | 110,275,291 | `text-body-xs` ×3 → `text-label` |
| `features/chart/ui/PlanetTable/PlanetTable.tsx` | 76,267,273,290,306 | `text-body-xs` ×5 → `text-label` |
| `features/chart/ui/HouseTable/HouseTable.tsx` | 65,129,145,171,239,245 và 161 | `text-body-xs` ×6 → `text-label`, `text-body-base` → `text-body-md` |
| `features/chart/ui/ChartWheel/ChartZoomControls.tsx` | 48,74 | Giữ `text-heading-xs` ×2, alias cấu hình tới `text-heading-sm` cho dấu −/+ (18px ở gốc 16px). |

[tailwind.config.ts](../../../../frontend/tailwind.config.ts) có hai tham chiếu cần sửa trong 2a. Dòng 51 `--text-body-md` → `--font-size-body-md` (14px), dòng 50 `--text-body-lg` → `--font-size-body-lg` (16px). Giữ line-height tương ứng. Alias `heading-xs` dùng cùng cặp size/line-height với `heading-sm`, chỉ để tương thích. Diff `ChartWheel/*` phải rỗng.

**Kiểm chứng khi triển khai 2a.** Quét đối chiếu khóa fontSize cho display/heading/body/data và riêng `text-h3`, có ca âm. Bốn tên cũ ngoài Wheel phải về 0. Kiểm CSS build và computed size/line-height cả hai theme, cả khi font-size mặc định tình cờ trùng. So ảnh trước/sau App, Landing, Auth, header, EmptyState, Legal và nút zoom tại 320px. Dừng cho Owner xem 2a trước 2b.

<a id="w16-type"></a>

### W16 · Thang chữ cục bộ ở 9b

Giữ bước thay utility tại `app/router.tsx` ở 2a. Tại 9b, áp dụng cỡ riêng cho hai trạng thái W16, không sửa token toàn cục. Các cặp dưới đây là cỡ chữ/chiều cao dòng tính bằng px ở cỡ gốc 16px. Dùng đơn vị tương đối để hỗ trợ phóng to.

| Vai trò | Phông chữ | Desktop 1440 | Mobile 375/320 |
|---|---|---:|---:|
| h1 “404” | Newsreader Bold | 72/80 | 48/56 |
| h1 “Đã có lỗi xảy ra” | Newsreader Semibold | 48/56 | 36/44 |
| Mô tả của cả hai | Inter Regular | 20/30 | 18/27 |

404 dùng chữ chính trên nền canvas. Lỗi router dùng màu danger trên nền surface. Mô tả dùng chữ thứ cấp, cách h1 16px, rộng tối đa 48ch. Chừa lề ngang ≥24px trên desktop và ≥16px trên mobile. Cho phép xuống dòng và cuộn dọc ở viewport thấp hoặc khi zoom. Đo tương phản h1 ≥3:1 và mô tả ≥4,5:1 ở cả hai theme.

## 3. Tương phản và phạm vi 2b

Đề xuất thêm selector `[data-app-layout]` trên AppLayout và variant Tailwind `app:`. Dùng alias theo vai trò như Marketing, không thêm màu gốc.

| Trong App | Nguồn dùng lại |
|---|---|
| `--color-accent-action`, action hover/pressed của Button và link | `--color-marketing-action`, `--color-marketing-action-hover`, `--color-marketing-action-pressed` tương ứng |
| `--color-input-boundary`, `--color-input-hint` | `--color-auth-input-boundary`, `--color-text-secondary` |
| Chữ CTA, vòng focus, nguy hiểm | `--color-text-on-accent`, `--color-focus-ring`, `--color-danger` |

Giữ nguyên API Button, mặc định ngoài scope, Auth, Marketing, `accent-primary` và `text-muted`. Dùng secondary trở lên cho chữ cần đọc, cả nhãn bảng, tên, placeholder và icon phụ. Nút chính đặc ở cả ba trạng thái, tắt giảm opacity kể cả hover/active. Nút danger giữ nền danger đặc, dùng viền hoặc dấu nhấn khi tương tác. Disabled dùng secondary trên surface-hover, pending chặn gửi lặp. Viền subtle chỉ phân nhóm. Focus ring 2px với offset 2px trên nền đặc khớp bề mặt. Vùng chạm chính, trigger, chip, hàng chọn, menu và dialog ≥44×44px, dùng `h-hit-area`/`w-hit-area` hoặc min-size tương ứng, kể cả khi biến thể sm chỉ 36px.

Portal `#modal-root` là sibling của root. Truyền phạm vi bằng context từ nơi gọi sang wrapper bên trong portal, chỉ đặt data-app-layout khi mở từ App. Không áp scope cho toàn bộ modal-root. Kiểm computed styles ở cả hai theme, cả dialog ngoài App. Nếu xuất hiện nhu cầu đổi giá trị toàn cục, tách quyết định và review thị giác toàn hệ thống theo DS §17. Đổi tên cần alias ít nhất một chu kỳ MINOR, xoá cần audit về 0, MAJOR cần Migration Note.

### Bảng đo màu đặc

[72 phép tính từ token](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_design/contrast.csv) tại dc6577c. Resolve biến theo theme, tuyến tính hoá từng kênh sRGB chuẩn hoá (≤0,04045 chia 12,92, còn lại ((c+0,055)/1,055)^2,4). L = 0,2126R + 0,7152G + 0,0722B. Tỷ lệ (L sáng + 0,05)/(L tối + 0,05), so trước khi làm tròn. Ngưỡng chữ thường 4,5, UI và chữ lớn ≥24px là 3. Cần đo lại DOM thực tế khi có code.

| Cặp (tỷ lệ so với 1) | Light | Dark |
|---|---:|---:|
| Primary / surface | 16,074 | 14,960 |
| Secondary / surface | 7,557 | 6,723 |
| Link mặc định / hover / pressed trên surface | 5,072 / 6,012 / 7,571 | 7,306 / 8,489 / 6,023 |
| On-accent trên action / hover / pressed | 5,072 / 6,012 / 7,571 | 7,847 / 9,117 / 6,469 |
| On-accent trên danger | 5,319 | 5,894 |
| Viền nhập liệu / surface | 4,834 | 6,723 |
| Focus / surface | 8,082 | 8,552 |

**Loại ba cặp chữ trên surface-hover** gồm action mặc định Light 4,445, pressed Dark 4,481 và danger Dark 4,083. Giữ nền surface dưới link và lỗi, tránh đổi nền cả thẻ chứa nhiều hành động. Dùng primary hoặc secondary cho dòng có nền hover. KG-M6-08 vẫn OPEN, nét tense Light lịch sử 2,56:1 cần đo lại cả hai theme tại 6c và xin duyệt riêng nếu thiếu. Giữ màu và hình học Wheel.

## 4. Phản hồi và chuyển động

- Tải lần đầu dùng Skeleton khớp chiều cao khối, thông báo status, tránh nhảy bố cục. Tải lại giữ phần dữ liệu còn hợp lệ. Lỗi chỉ ảnh hưởng vùng tương ứng, thông báo có chữ và alert. Giữ hành vi retry từng trang. Dashboard có retry riêng.
- Chỉ kết luận rỗng sau phản hồi thành công. Đưa hành động kế tiếp sẵn có vào EmptyState. Form liên kết lỗi qua `aria-describedby`. Phân biệt chọn, lỗi, nguy hiểm bằng nhãn, biểu tượng hoặc viền ngoài màu.
- Modal và drawer khoá cuộn nền, giữ Tab/Shift+Tab bên trong, đóng theo chính sách pending hiện có, trả focus về trigger hoặc đích dự phòng khi trigger mất. Không cắt vòng focus.

| Nhóm | Mục đích | Duration / easing | Trigger | Mobile | Reduced motion / no-JS |
|---|---|---|---|---|---|
| Button | Xác nhận tương tác | fast / standard | hover, active | chỉ press khi touch | màu đặc tức thì |
| Focus-visible | Định vị | fast / standard | bàn phím | giữ | viền hiện ngay |
| Card có đích duy nhất | Báo có thể mở | base / standard | hover, focus | bỏ hover | link tĩnh có nhãn |
| Modal, drawer | Định vị lớp | base cho modal, slow cho drawer / decelerate | mở, đóng | fade, slide | mở đóng tức thì khi có JS, không che tài liệu tĩnh |
| Tiêu đề, khối đầu Dashboard | Định hướng | slow / decelerate | mount một lần | giữ | hiện ngay |
| Cung W12/W14/W15 | Hiện dần, scale 96% → 100% từ góc. Nội dung hiện ngay | slow (320ms) / decelerate | Một lần khi vào trang hoặc mở slug mới | Ẩn khi thiếu lề, luôn ẩn ở 375/320 | Cung tĩnh khi có HTML hiển thị |
| Khối phụ Dashboard, KB dưới nếp gấp | Nhịp đọc | base / decelerate | vào viewport lần đầu | giữ | mặc định hiện đầy đủ kể cả prerender |

Dùng `--duration-fast` 120ms, `--duration-base` 200ms, `--duration-slow` 320ms và `--ease-standard`/`--ease-decelerate` hiện có. Không cần thư viện mới. Khi reduce, tắt animation, transition và cuộn mượt. Không thêm hiệu ứng cho bảng, form, lỗi, Wheel hay Diễn giải. Không chạy lại khi query, filter, selection đổi. Không loop trang trí, parallax, particle. Không ẩn nội dung để đợi JS.

Riêng ba trang đọc W12/W14/W15, chỉ các cung có hiệu ứng xuất hiện. Không chạy ở trạng thái tải hoặc lỗi. Cuộn, đổi theme, resize, render lại và hydration không kích hoạt lại hiệu ứng. W16 giữ tĩnh cả chữ lẫn cung.

## 5. Điều kiện so với baseline

Đo lại cùng fixture và viewport tại các task FE. Giữ đỉnh vùng cuộn Wheel ở y ≤596px tại 375×812, tới heading Diễn giải trong một thao tác, hoàn thành luồng tạo hồ sơ → tính → mở diễn giải trong ≤12 thao tác. SkipLink đến main bằng một Tab + Enter. Thử 320, 375, 768, 1024, 1440 và zoom 200%, không tràn ngang tài liệu. Đo riêng từng hàng, vùng chạm, focus, bàn phím, axe và reduced motion. NVDA/VoiceOver và nghiệm thu thị giác cần biên bản Owner.

**W09 tại G-C.** Đo đỉnh vùng cuộn Wheel tại 1440×1000, baseline y=587px, mục tiêu y=250–350px khi ready mặc định. Kiểm cột trái lúc vừa và thiếu chỗ qua cả ba bảng, khi mở Diễn giải và khi đổi sidebar. So ảnh 1366×768, 1440×900 và 1440×1000 với số đo thực. Kiểm cặp nội dung ở 983/984px, trường hợp chỉ có Theo cung và zoom 200%. Xem [phụ lục W09](G1_Amendment_W09.md).

**W03 và W08 tại G-B.** Kiểm chiều rộng danh sách 639/640 và 1023/1024px khi mở hoặc thu sidebar. Đo hàng, vùng chạm và thứ tự focus. So tên dài, thiếu giờ, thiếu tên, trạng thái tải và phân trang với [phụ lục W03/W08](G1_Amendment_W03_W08.md).

**W11 tại G-D.** Đo lưới ở 655/656 và 1007/1008px, kiểm 320px và zoom 200%. Đối chiếu chiều rộng thẻ, khoảng cách tiêu đề–mô tả, ngày cập nhật, vị trí hàng đầu, focus và motion cả hai theme. Xem [phụ lục W11](G1_Amendment_W11.md).

**W12/W14/W15 và W16 tại G-D.** So vị trí cung từ đầu tới cuối trang ở hai theme, đo khoảng cách với nội dung và kiểm khi mất lề. Ghi số lần chạy, kiểm giảm chuyển động và bản prerender tắt JS. Đo chữ W16 theo §2, kiểm cả hai thông báo ở 320px và zoom 200%.

## 6. Biên bản G1 · S6.4b.1c

**PASS · Owner AstroViet xác nhận qua chat ngày 2026-12-28 (UTC+7).** Phạm vi duyệt theo phương án B gồm toàn bộ Design Direction và Wireframes W01–17 bản ngày 2026-12-28, cùng 11 quyết định PROPOSED đến hạn G1. Không có phê duyệt ngoại lệ tương phản hay đóng Known Gap trong lượt này.

| Khối trình duyệt | Nội dung | Trạng thái |
|---|---|---|
| Nền tảng | §1–5, alias heading-xs 18px, app scope và portal, loại ba cặp, motion | Đã duyệt |
| Viewer | Wireframes W09, jump và thứ tự đọc, Wheel giữ nguyên | Đã duyệt |
| Shell và Dashboard | W01–02, drawer, CTA và giới hạn dữ liệu | Đã duyệt |
| Profiles và Charts | W03–08, form, dialog và phân trang | Đã duyệt |
| Settings, Reading, System | W10–17, giữ hành vi và Legal | Đã duyệt |

G1 chốt thêm O-M4B-04/07/08/10/12/13/14/15/16/22/24. Tổng cộng 21 quyết định RESOLVED về phạm vi, còn O-M4B-19/21/23 ở mốc sau. Điều kiện G1 và O-M4B-17 cho 2a đã đạt. Owner sẽ duyệt kết quả 2a trước 2b.

| Quyết định | Trạng thái | Phạm vi hoặc đề xuất | Mốc |
|---|---|---|---|
| O-M4B-01 | RESOLVED | B, 27 đầu việc, 61h cơ sở, khoảng 80h gồm dự phòng và review | 0 |
| O-M4B-02 | RESOLVED | Dashboard B, ba mục gần nhất mỗi loại | G1 |
| O-M4B-03 | RESOLVED | Hai hook sẵn có, không đổi cache global | trước 3 |
| O-M4B-04 | RESOLVED | Giữ cấu trúc sidebar, chỉnh nav, drawer và spacing | G1 |
| O-M4B-05 | RESOLVED | Dashboard dùng NavLink end tới /app | trước 2c |
| O-M4B-06 | RESOLVED | Drawer trap, Escape, restore, scroll lock | trước 2d |
| O-M4B-07 | RESOLVED | Form ≤45rem, date native, danh sách theo phụ lục W03 | G1 |
| O-M4B-08 | RESOLVED | Giữ ChartListItem, đổi sang thẻ ngang theo phụ lục W08 | G1 |
| O-M4B-09 | RESOLVED | Jump + spacing, giữ DOM, không tabs | G1 |
| O-M4B-10 | RESOLVED | Giữ điều hướng diễn giải và phiên bản engine ở cấp phụ | G1 |
| O-M4B-11 | RESOLVED về phạm vi | Wrapper only, ngoại lệ contrast chưa duyệt | trước 6c |
| O-M4B-12 | RESOLVED | Giữ lọc và lưới W11. W12 giữ cột đọc và thêm cung ở hai góc | G1 + W11/W12 |
| O-M4B-13 | RESOLVED | Bỏ mục lục, 8c ngoài B | G1 |
| O-M4B-14 | RESOLVED | W14/W15 giữ nguyên bản nháp. W16 tăng cỡ chữ, giữ console.error và hành vi hiện có | G1 + W14–16 |
| O-M4B-15 | RESOLVED | §4 cho phép cung hiện một lần ở W12/W14/W15. W16 luôn tĩnh | G1 + W12/W14–16 |
| O-M4B-16 | RESOLVED | Wireframes nội bộ là chuẩn. Stitch/Figma chỉ hỗ trợ tham khảo, không bắt buộc theo B | G1 |
| O-M4B-17 | RESOLVED | Migration, alias, scope app, bảo vệ mặc định. Cỡ alias 18px đã duyệt | G1 |
| O-M4B-18 | RESOLVED | Ngưỡng a11y và hiệu quả §5 | G1 |
| O-M4B-19 | PROPOSED | Ngân sách hiệu năng sơ bộ, chờ đo | trước 11 |
| O-M4B-20 | RESOLVED | Manifest, chạy cô lập, bằng chứng trong repo ≤30 MB | 0, 10 |
| O-M4B-21 | PROPOSED | Owner quyết định đóng từng KG | trước 12 |
| O-M4B-22 | RESOLVED | G1 → 2a → G-C → G-A → G-B → G-D → 10 → G-E | G1 |
| O-M4B-23 | PROPOSED | Tích hợp EC-S6-09B vào Parent Plan | trước 12 |
| O-M4B-24 | RESOLVED | Rà giờ 46, dừng việc mới muộn nhất giờ 48, giữ 13h cho 10–12. Chỉ cắt sau Owner duyệt | G1 |

### G1 Amendment · W09 · 2026-12-28 (UTC+7)

Sau biên bản gốc tại `8db8c78`, Owner duyệt riêng [phụ lục W09](G1_Amendment_W09.md) qua chat. O-M4B-09/10 vẫn RESOLVED. [W09 hiện hành](Wireframes.md#w09-viewer) thay quy tắc ghim theo chiều cao cố định, điều chỉnh vị trí chú giải tĩnh và ghép cặp phần đọc trong từng mục. O-M4B-11 vẫn giới hạn thay đổi ở lớp bao. G1 PASS cho thiết kế, chờ nghiệm thu triển khai tại G-C.

### G1 Amendment · W03 và W08 · 2026-12-28 (UTC+7)

Owner đã duyệt [Horizontal Card List](G1_Amendment_W03_W08.md) qua chat sau mốc `03f7e6c`. O-M4B-07/08 vẫn RESOLVED. Chỉ cập nhật hai danh sách. Giữ form, dialog, W09 và các quyết định khác. G1 PASS cho thiết kế, chờ Owner duyệt triển khai ở G-B.

### G1 Amendment · W11 · 2026-12-28 (UTC+7)

Owner duyệt [lưới bài viết và các tinh chỉnh P0/P1](G1_Amendment_W11.md) qua chat. Giữ O-M4B-12 RESOLVED. Phần duyệt này áp dụng cho W11. Chờ kết quả 8a và nghiệm thu G-D.

### G1 Amendment · W12, W14, W15 và W16 · 2026-12-28 (UTC+7)

Owner duyệt [cung trang trí và thang chữ W16](G1_Amendment_W12_W14_W15_W16.md) qua chat. O-M4B-12/14/15 vẫn RESOLVED. G1 PASS cho thiết kế, chờ đo ở 8b, 9a, 9b và nghiệm thu G-D.
