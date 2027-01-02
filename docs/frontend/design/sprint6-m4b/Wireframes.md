# AstroViet · Wireframes M4b

S6.4b.1b · Owner đã duyệt G1 ngày 2026-12-28 · [Hướng thiết kế và phiếu duyệt](Design_Direction.md). Đối chiếu [router](../../../../frontend/src/app/router.tsx) và [ảnh trước thay đổi](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_before/manifest.csv).

**Cách đọc.** Mỗi hàng là một vùng từ trên xuống. Dấu ∥ chia cột, → chỉ thứ tự, ngoặc vuông là điều khiển, dấu ? là khối có điều kiện. Hai cột mô tả 1440×1000 và 375×812 ở cả hai theme, cho phép cuộn dọc. Đây là sơ đồ cấu trúc. Những nhãn rút gọn chỉ để đọc sơ đồ, không thay copy sản phẩm. [Bảng W01–08](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_design/w01-08.png) · [Bảng W09–17](../../../implementation/archive/sprint-6/evidence/sprint6_m4b_design/w09-17.png).

**Khung dùng chung.** W02–10 dùng W01, riêng W06–07 mở trong portal. W11–15 giữ MarketingLayout, header và footer M4. Thứ tự Tab chung từ SkipLink → điều khiển header → nav đang hiển thị → main theo từng mục → footer. Enter trên SkipLink tới main. Tránh tabIndex dương. Các mục tĩnh không tạo điểm Tab. Hàng dài xuống dòng, không giấu nghĩa khi đọc tên như “Nguyễn Thị Ánh Nguyệt — Thành phố Hồ Chí Minh” hoặc từ dài không khoảng trắng. Kiểm thêm 320px, zoom 200%, 0/1/nhiều mục. Giữ API, auth guard, Zod, query key và đường dẫn hiện hữu. Landing, Login, Register, header đã đăng nhập và `/dev/style-guide` chỉ kiểm hồi quy.

## W01 · AppLayout và drawer · `/app/*`

| 1440px | 375px |
|---|---|
| AstroViet · Header 64 ∥ UserMenu | [Menu] AstroViet ∥ UserMenu |
| [Bảng điều khiển] ∥ main | Đóng → main toàn chiều rộng |
| [Hồ sơ sinh] ∥ nội dung trang | Mở → Drawer [Đóng menu] |
| [Lá số của tôi] ∥ nội dung trang | [Bảng điều khiển] → [Hồ sơ sinh] |
| [Cài đặt] → [Thu gọn] ∥ footer | [Lá số của tôi] → [Cài đặt] |

**Thay đổi hành vi đã chọn.** Cả hai menu dùng NavLink, Bảng điều khiển khớp chính xác `/app` với end, còn lại khớp nhánh profiles, charts, settings. Chỉ một aria-current=page ngay cả trên edit/detail. Không reload. Giữ sidebarCollapsed, tên truy cập của icon, UserMenu và mobileDrawerOpen.

**Focus và trạng thái.** Desktop theo thứ tự bốn link rồi nút thu gọn. Menu mở dialog có tên, focus Đóng menu → bốn link, trap hai chiều bằng useFocusTrap, khoá cuộn nền. Escape trên lớp trên cùng, chọn link, Back hoặc đổi route đều đóng. Trả focus về Menu khi còn hiện, khi resize ≥lg dùng mục hiện hành thay nút đã ẩn. Dùng useMountAnimation, tắt hiệu ứng khi reduce. Shell giữ nguyên lúc outlet tải/rỗng/lỗi cục bộ. W16 thay cả shell nếu lỗi rơi ra root.

## W02 · Bảng điều khiển · `/app`

| 1440px | 375px |
|---|---|
| Bảng điều khiển ∥ lời chào nếu có tên | Bảng điều khiển → lời chào? |
| Bắt đầu · [Hành động kế tiếp] | Bắt đầu → [Hành động kế tiếp] |
| Hồ sơ gần đây ∥ Lá số gần đây | Hồ sơ gần đây · 0–3 mục |
| Nhãn · nơi ∥ nhãn? · ngày tính | Nhãn · nơi → [Hồ sơ sinh] |
| [Hồ sơ sinh] ∥ [Xem lá số] theo mục | Lá số gần đây · 0–3 → [Xem lá số] |

**Mới, phương án B.** Đọc sau xác thực bằng hai hook danh sách pageSize 3, order desc, sortBy createdAt cho hồ sơ và calculatedAt cho lá số. Không đổi QueryClient hoặc staleTime. Tối đa hai request lạnh cho danh sách, đo riêng bootstrap/retry/cache ấm. Không truy vấn thêm để tìm nhãn. Dùng displayName khi có. Chỉ hiện nhãn, nơi và ngày tính phù hợp, không hiển thị ngày giờ sinh, tọa độ, múi giờ, email, tổng số hay biểu đồ. Không lấy nhãn của hồ sơ khác khi mất liên kết.

| Dữ liệu đã biết | CTA đầu trang và trạng thái |
|---|---|
| Có lá số, kể cả khi hồ sơ rỗng, null do SetNull hoặc tải lỗi | [Xem lá số gần nhất] → `/app/charts/:chartId` của mục đầu. Dùng ngày tính nếu thiếu nhãn. |
| Lá số rỗng, có hồ sơ | [Chọn hồ sơ để tính lá số] → `/app/profiles` |
| Cả hai rỗng | [Tạo hồ sơ sinh] → `/app/profiles/new`. Hai khối rỗng giải thích bước đầu. |
| Chưa đủ dữ liệu quyết định | Skeleton giữ chỗ khi tải. Nếu lỗi, [Thử lại] trong đúng khối, không đoán trạng thái rỗng. Khối thành công tiếp tục dùng được. |

**Focus.** CTA khi xác định được → liên kết danh sách hồ sơ → từng lá số theo ngày giảm dần. Retry nằm tại khối lỗi. Không tự giành focus khi query trả về. Kiểm cache sau tạo/sửa/xoá, đặc biệt xoá hồ sơ cuối khi còn lá số, 401 và đổi tài khoản.

<a id="w03-profiles"></a>

## W03 · Hồ sơ sinh của tôi · `/app/profiles`

**[G1 Amendment W03/W08](G1_Amendment_W03_W08.md)** thay hai lưới trong ảnh W01–08. Mỗi hàng là một hồ sơ, các dấu ∥ dưới đây phân cách dữ liệu trong cùng thẻ. Xem [thông số chung](Design_Direction.md#lists-w03-w08).

| Vùng | 1440px · thẻ ngang | 375px · thẻ dọc |
|---|---|---|
| Đầu trang | Hồ sơ sinh của tôi ∥ [Tạo hồ sơ mới] | Hồ sơ sinh của tôi → [Tạo hồ sơ mới] |
| Hồ sơ 1 | Nguyễn Thị Ánh Nguyệt ∥ 12/05/1995 lúc 14:30 ∥ Đà Nẵng ∥ [Tính lá số] [Sửa]　[Xóa] | Nguyễn Thị Ánh Nguyệt → 12/05/1995 lúc 14:30 → Đà Nẵng → [Tính lá số] [Sửa]　[Xóa] |
| Hồ sơ 2 | Trần Minh Hoàng ∥ 08/11/1988 ∥ Hà Nội ∥ [Tính lá số] [Sửa]　[Xóa] | Trần Minh Hoàng → 08/11/1988 → Hà Nội → nhóm nút như trên |
| Cuối danh sách | [Trang trước] Trang n [Trang sau] nếu tổng >10 | Cùng thứ tự, cho xuống dòng |

**Co giãn.** Thử từ 1024px bề rộng danh sách cho một hàng ngang, 640–1023px đưa cả nhóm nút xuống tầng dưới, dưới 640px xếp dọc. Tên theo `fullName ?? label`. Không cắt tên hay địa danh. Chỉ thêm “lúc HH:mm” khi biết và có giờ. Giữ cột nơi sinh thẳng hàng dù thiếu giờ.

**Thao tác và trạng thái.** Focus từ Tạo hồ sơ mới (W04) → từng hồ sơ theo thứ tự Tính lá số (W06) → Sửa (W05) → Xóa (W07) → phân trang. Tách Xóa về thị giác. Không click cả hàng. Giữ sáu skeleton, rỗng [Tạo hồ sơ mới], lỗi [Thử lại]. Với 6 hồ sơ tổng cộng, ẩn phân trang. Với 11 hồ sơ, trang đầu có 10 và trang cuối có 1. Khóa Trang trước ở đầu, Trang sau ở cuối.

## W04 · Tạo hồ sơ sinh mới · `/app/profiles/new`

| 1440px | 375px |
|---|---|
| Tạo hồ sơ sinh mới · cột trái ≤45rem | Tạo hồ sơ sinh mới |
| Hướng dẫn → Bước 1/2 · Thông tin cơ bản | Hướng dẫn → Bước 1/2 |
| [Họ và tên *] → [Tiếp tục] | [Họ và tên *] → [Tiếp tục] |
| Bước 2/2 · Ngày sinh và Địa điểm | Bước 2/2 → [Ngày sinh *] |
| [Ngày sinh *] → [Giờ sinh *] | [Giờ sinh *] → [Biết rõ giờ sinh] |
| [Biết rõ giờ sinh] → [Nơi sinh] | [Nơi sinh] → gợi ý hoặc lựa chọn |
| [Quay lại] [Hoàn tất] | [Quay lại] → [Hoàn tất] |

**Trình bày và trợ giúp cho W04–05.** Một bước hiện tại, giữ câu chỉ tạo hồ sơ của chính mình. Focus theo các ô trên, kể cả thứ tự giờ rồi checkbox “Tôi biết rõ giờ sinh của mình”. Bỏ chọn vô hiệu ô giờ và giải thích bằng chữ. Date native, giữ locale, nhãn, bắt buộc và quy tắc xác thực. Chưa có ngày hợp lệ thì chưa tìm nơi. Giữ LocationSearchField, cảnh báo riêng tư, gợi ý, timezone và [Đổi địa điểm]. Hiển thị đang tìm, không có kết quả hoặc lỗi tra cứu [Thử lại].

**Trạng thái.** Bước đầu trống cho tạo mới. Tiếp tục kiểm tên, Quay lại giữ dữ liệu. Lỗi liên kết aria-describedby, ưu tiên focus lỗi đầu theo cơ chế form. Giữ payload, chặn gửi lặp khi pending. Alert lỗi máy chủ trong form, thành công giữ thông báo rồi chuyển về danh sách.

## W05 · Sửa hồ sơ sinh · `/app/profiles/:id/edit`

| 1440px | 375px |
|---|---|
| Sửa hồ sơ sinh · cột trái ≤45rem | Sửa hồ sơ sinh → thông báo? |
| Bước 1/2 · [Họ và tên đã lưu] | Bước 1/2 → [Họ và tên đã lưu] |
| [Tiếp tục] | [Tiếp tục] |
| Bước 2/2 · [Ngày sinh] → [Giờ sinh?] | Bước 2/2 → [Ngày] → [Giờ?] |
| [Biết rõ giờ sinh] → nơi đã chọn | [Biết rõ giờ sinh] → nơi đã chọn |
| [Đổi địa điểm] → [Quay lại] [Hoàn tất] | [Đổi địa điểm] → [Quay lại] → [Hoàn tất] |

**Trình bày.** Tải hồ sơ trước khi điền bằng toFormValues. Thiếu/quyền lỗi giữ “Không thể tải hồ sơ”, không mở form rỗng thay thế. Giữ trạng thái chưa biết giờ. Sau Đổi địa điểm dùng luồng tìm như W04. Focus và lỗi như W04, cập nhật thành công → danh sách.

## W06 · Tính lá số · dialog từ W03

| 1440px | 375px |
|---|---|
| Modal giữa trang · Tính lá số ∥ [Đóng] | Tính lá số ∥ [Đóng] |
| Nhãn hồ sơ → cảnh báo nếu chưa biết giờ | Nhãn nhiều dòng → cảnh báo? |
| Hệ nhà · (Placidus) (Whole Sign) | Hệ nhà → (Placidus) → (Whole Sign) |
| Trợ giúp → lỗi? → [Hủy] [Tính lá số] | Lỗi? → [Hủy] → [Tính lá số] |

**Giữ nghiệp vụ.** Focus trong dialog, Đóng → radio đang chọn (mũi tên đổi hệ) → Hủy → Tính lá số. Giữ mặc định và mô tả từ RadioGroup. Chỉ cảnh báo khi target.isBirthTimeKnown là false. Không có trạng thái rỗng riêng. Pending khoá lựa chọn và huỷ, chặn Escape/overlay/gửi trùng, hiện trạng thái tính. Lỗi 429 hoặc mạng trong alert, CTA đổi thành Thử lại. Đóng trả focus về trigger, thành công tới W09.

## W07 · Xóa hồ sơ · dialog từ W03

| 1440px | 375px |
|---|---|
| Modal giữa trang · Xóa hồ sơ ∥ [Đóng] | Xóa hồ sơ ∥ [Đóng] |
| Tên → cảnh báo không thể hoàn tác | Tên xuống dòng → cảnh báo |
| Lỗi xóa hồ sơ? | Lỗi xóa hồ sơ? |
| [Hủy] · [Xóa] | [Hủy] → [Xóa] |

**Trình bày và focus.** Chỉ mở khi có hồ sơ. Ưu tiên Hủy khi mở, thứ tự DOM Đóng → Hủy → Xóa. Trap hai chiều. Khi pending khoá nút và chặn gửi lại. Kiểm riêng Escape/overlay vì onClose xoá hiện chưa có guard pending như W06. Không tự đổi hành vi đóng khi chưa duyệt. Lỗi hiển thị alert trong dialog. Huỷ trả focus về nút gọi. Xoá thành công mất trigger thì về tiêu đề danh sách hoặc nút tạo, giữ lùi trang khi xoá mục cuối ở trang >1. Không đổi copy xác nhận.

<a id="w08-charts"></a>

## W08 · Lá số của tôi · `/app/charts`

**[G1 Amendment W03/W08](G1_Amendment_W03_W08.md)** · Mỗi lá số một hàng, theo [thông số chung](Design_Direction.md#lists-w03-w08). Phân biệt các lần tính của cùng hồ sơ bằng hệ nhà và thời điểm tính.

| Vùng | 1440px · thẻ ngang | 375px · thẻ dọc |
|---|---|---|
| Đầu trang | Lá số của tôi → cảnh báo cache? | Lá số của tôi → cảnh báo cache? |
| Lá số 1 | Tên hồ sơ ∥ badge hệ nhà ∥ thời điểm tính ∥ [Xem lá số] | Tên hồ sơ → hệ nhà → thời điểm tính → [Xem lá số] |
| Lá số 2 | Nhãn dự phòng ∥ badge hệ nhà ∥ thời điểm tính ∥ [Xem lá số] | Nhãn dự phòng → hệ nhà → thời điểm tính → [Xem lá số] |
| Cuối danh sách | [Trước] Trang n / N [Sau] nếu tổng vượt kích thước trang hiệu dụng | Cùng thứ tự, cho xuống dòng |

**Co giãn và focus.** Thử cùng ngưỡng bề rộng danh sách với W03. Tại 640–1023px, đưa Xem lá số xuống tầng dưới. Cho tên dài xuống dòng. Giữ danh sách, tiêu đề và liên kết riêng. Focus từ hành động phục hồi nếu có → Xem lá số của từng hàng (W09) → phân trang. Chỉ liên kết mở chi tiết.

**Trạng thái.** Giữ `resolveChartProfileLabel`, sáu skeleton khi tải đầu và skeleton riêng cho tên khi đang tra. Giữ nhãn tương ứng khi đã xóa, lookup lỗi hoặc chưa xác định. Rỗng → [Đến hồ sơ sinh]. Lỗi lần đầu → [Thử lại], thêm [Về trang đầu] khi trang >1. Lỗi đồng bộ giữ dữ liệu đệm và [Thử lại]. Trang vượt phạm vi → [Về trang cuối]. Yêu cầu 12 lá số, ưu tiên `effectivePageSize` theo server. Vô hiệu cả hai nút khi chờ placeholder, từng nút ở biên, đánh dấu trang hiện tại bằng `aria-current`.

<a id="w09-viewer"></a>

## W09 · Lá số sinh · `/app/charts/:chartId`

**[G1 Amendment · 2026-12-28](G1_Amendment_W09.md)** thay riêng W09 trong ảnh W09–17 tại `8db8c78`. A, B và C là ba phần của cùng một trang. Các vùng trong hai cột có chiều cao độc lập.

| Vùng | 1440×1000 · Viewer ≥1010px | 375×812 · Viewer <1010px |
|---|---|---|
| A · Đầu trang | [← Hồ sơ sinh] → Lá số sinh → status → [Chuyển tới bảng dữ liệu] | Cùng thứ tự |
| A · Điều hướng | Không có thanh jump | [Tổng quan] [Bánh xe] [Diễn giải?] → [Hành tinh] [Nhà?] [Góc chiếu] |
| A · Tổng quan | Hệ nhà · Tính lúc · Phiên bản engine trên một hàng nếu vừa → cảnh báo? | Metadata xuống dòng → cảnh báo? |
| B · Đối chiếu | Trái 5fr · [Hiện đường góc chiếu]? → Wheel → chú giải? → Chi tiết đang chọn ∥ Phải 7fr · Vị trí hành tinh → Nhà và các góc → Góc chiếu | [Hiện đường góc chiếu]? → [−] mức [+] [Đặt lại] → Wheel → chú giải? → Chi tiết đang chọn → thẻ Hành tinh → Nhà và các góc → Góc chiếu |
| C · Sau lưới | Diễn giải? toàn chiều rộng → tổng quan → liên kết nhóm → nhóm → mục | Diễn giải? sau tất cả thẻ, cùng thứ tự |
| C · Một mục mở | Tiêu đề và trạng thái → disclaimer? → Theo cung ∥ Theo nhà · Nhà n? → [Xem trên biểu đồ]? | Tiêu đề và trạng thái → disclaimer? → Theo cung → Theo nhà · Nhà n? → [Xem trên biểu đồ]? |

**Đối chiếu trên desktop.** Tính chiều rộng sau sidebar và padding. Giữ `minmax(448px,5fr) minmax(0,7fr)` và gap 24px. Tại 1440×1000 ready mặc định, nhắm y=250–350px cho đỉnh khung Wheel. Cuộn trang qua từng bảng, ghim cả cột trái tại 88px khi chiều cao tự nhiên ≤ chiều cao viewport trừ 112px (88 + 24). Tính lại sau resize, đổi sidebar, font, zoom, bật đường hoặc chọn hành tinh. Nếu chưa đo hoặc không vừa thì giữ hai cột cuộn tự nhiên. Không tạo cuộn dọc riêng. Nhả ghim ở cuối lưới trước Diễn giải.

**Mới.** Chỉ khi container <1010px, thêm nav có tên sau skip nội bộ, trước tổng quan. Hiện đích Diễn giải ngay ở hàng đầu, không cần vuốt ngang hay mở menu. Thứ tự link khớp thứ tự hiển thị trong sơ đồ. Cho phép xuống dòng ở 320px. Dùng sticky bên dưới header 64px, bù chiều cao thực của cả hai bằng scroll-margin-top. Rút khoảng trắng tổng quan, đo lại y của Wheel ≤596 tại 375×812. Không ép chiều cao bằng cách cắt nội dung. Tiêu chí một thao tác tới heading Diễn giải khi có panel.

**Đích và focus.** Dùng prefix `#chart-section-` với `overview`, `wheel`, `planets`, `houses`, `aspects`, `interpretation`. Liên kết chỉ xuất hiện khi đích render. Giữ skip cũ `#chart-data-tables`. Chuyển focus tới heading tương ứng có tabIndex=-1, hiển thị vòng focus và tên đích kể cả heading vốn ẩn thị giác. Sau lazy load, refresh và Back/Forward ưu tiên hash hợp lệ. Nếu không có đích, trả focus h1 theo cơ chế sẵn có. Không thêm route/search param, không cuộn mượt khi reduce.

**Thứ tự đọc sau sửa đổi.** [ChartViewerShell](../../../../frontend/src/features/chart/ui/ChartViewerShell/ChartViewerShell.tsx) giữ live region polite → skip nội bộ → nav nếu hẹp → tổng quan → cảnh báo partial nếu có → switch nếu có đường → zoom dưới 768px → ChartWheel → chú giải khi bật → SelectionDetail → PlanetTable → HouseTable → AspectTable → InterpretationPanel nếu có. Chỉ chuyển chú giải tĩnh xuống sau Wheel trong DOM của lớp bao. Cho các mẫu nét kèm nhãn, tính chất và mô tả xuống dòng, giữ đủ loại đang vẽ. Không thêm thao tác thu gọn.

- **Bàn phím.** Link Hồ sơ sinh về `/app/profiles` → skip → jump nếu có → switch → zoom nếu có → điều khiển Wheel → Bỏ chọn/Đọc diễn giải khi khả dụng → các hàng tương tác và chip lọc → accordion hiện hữu. Legend và ô chỉ đọc không tạo tab stop. Giữ panelRef, onViewOnChart, selectedPlanetKey, expandedIds, zoom và lựa chọn khi nhảy. Không tabs, không unmount, không đổi thao tác SVG. Giữ focus hai chiều Đọc diễn giải và Xem trên biểu đồ.
- **Trình bày.** Engine vẫn đọc được ở cấp phụ, chỉ hiện tên hồ sơ nếu có sẵn. Dưới 640px viewport chuyển bảng thành thẻ đủ giá trị. Từ 640px giữ caption, scope, cột số thẳng, giá trị ≥14px, hàng chọn được ≥44px. Giữ nghịch hành, cusp, góc chính, orb, trạng thái, chip và trạng thái không chọn. Khi thiếu nhà giữ HouseDataNotice và link Nhà nếu section vẫn render. Không suy luận giờ sinh. Không đổi disclaimer, nội dung, nút hoặc điều kiện hiện panel. Trạng thái chọn có dấu hiệu ngoài màu.
- **Diễn giải.** Trong mỗi mục mở có hai phần, thử hai cột bằng nhau từ 984px bên trong mục, cách 24px. Khi hẹp xếp dọc. Nếu thiếu phần nhà do `null` hoặc `HOUSE_DATA_UNAVAILABLE`, chỉ hiện Theo cung. Giữ “Chưa có nội dung cho mục này” theo logic hiện có. Inter 16px, line-height 1,6, tối đa 65ch mỗi đoạn. Không chia dòng liên tục qua hai cột, không cắt chữ.
- **Bảy trạng thái.** loading → skeleton. not-found và forbidden → cùng thông báo “Không tìm thấy lá số” và [Về danh sách hồ sơ]. connection và server → thông báo tương ứng và [Thử lại]. invalid-data → [Thử lại] rồi [Về danh sách hồ sơ]. ready → sơ đồ trên, kể cả partial và bảng rỗng. Không thêm nguyên nhân lỗi.

## W10 · Cài đặt · `/app/settings`

| 1440px | 375px |
|---|---|
| Cài đặt · cột trái ≤45rem | Cài đặt → Tài khoản |
| Tài khoản → Vùng nguy hiểm | Vùng nguy hiểm |
| Xoá tài khoản · hậu quả → [Xoá tài khoản] | Hậu quả → [Xoá tài khoản] |
| Mở inline → cảnh báo? → [Mật khẩu hiện tại] | Inline → lỗi? → [Mật khẩu hiện tại] |
| [Tôi hiểu việc này không thể hoàn tác] | [Xác nhận không thể hoàn tác] |
| [Huỷ] · [Xoá tài khoản vĩnh viễn] | [Huỷ] → [Xoá tài khoản vĩnh viễn] |

**Trình bày.** Tài khoản là nhóm bao vùng nguy hiểm, chỉ có thao tác xoá hiện hữu. Không thêm email, chỉnh hồ sơ hay modal. Giữ noindex và cảnh báo mất tài khoản, hồ sơ, lá số, hết phiên. Không có danh sách rỗng hoặc tải riêng.

**Focus.** Trigger → mật khẩu → tick → Huỷ → xác nhận. Huỷ xoá dữ liệu form và trả focus trigger. 403 sai mật khẩu đưa focus về mật khẩu, 429/mạng giữ alert và form. Thiếu một điều kiện hoặc pending không được gửi lại. Thành công giữ xoá cache và điều hướng thay thế tới `/login` với accountDeleted.

<a id="w11-library"></a>

## W11 · Thư viện · `/knowledge`

[Phụ lục G1 W11](G1_Amendment_W11.md) · [Khoảng cách, chữ và icon](Design_Direction.md#w11-grid). Dùng header và footer công khai M4. Giữ cả trạng thái khách và đã đăng nhập.

| Vùng | 1440px | 375px |
|---|---|---|
| Đầu trang | Kiến thức chiêm tinh → giới thiệu | Cùng nội dung, tự xuống dòng |
| Lọc theo chủ đề | [Tất cả] [Khái niệm cơ bản] [Hành tinh] [Cung] [Nhà] [Góc chiếu] | Sáu nút cùng thứ tự, xuống dòng khi thiếu chỗ |
| Số bài | Hiển thị 15 bài viết | Hiển thị 15 bài viết |
| Tất cả | Bài 1 ∥ Bài 2 ∥ Bài 3 → hàng kế theo manifest | Bài 1 → Bài 2 → Bài 3 → … |
| Khi chọn Hành tinh | Hiển thị 3 bài viết → ba thẻ cùng hàng | Hiển thị 3 bài viết → ba thẻ xếp dọc |
| Trong từng thẻ | Icon và tên nhóm → [Tiêu đề] → mô tả → đường kẻ → ngày cập nhật | Cùng thứ tự, không cắt chữ |

**Lưới.** Thử 3 cột từ 1008px, 2 cột từ 656px đến dưới 1008px và 1 cột dưới 656px theo vùng nội dung. Khi có ba bài trong lưới hai cột, đặt bài thứ ba đầu hàng tiếp theo. Không chèn ô rỗng hay chia hàng theo chủ đề. Chừa 8px giữa tiêu đề và mô tả. Chỉ đẩy ngày kèm đường kẻ về đáy thẻ.

**Điều hướng.** Tab qua sáu nút rồi qua một liên kết tiêu đề trên mỗi thẻ. Click toàn thẻ hoặc Enter mở W12 đúng slug. Icon chỉ trang trí. Hover nâng 2px và đổi viền Brass, nhấn trả vị trí, focus bao thẻ. Touch không hover. Reduced motion giữ viền và focus, không dịch chuyển.

**Trạng thái.** Giữ `role=group`, `aria-pressed`, `role=status` đếm theo kết quả và state cục bộ, không sửa URL. Rỗng mô phỏng → “Chưa có bài viết trong chủ đề này” → [Xem tất cả bài viết] trả focus về Tất cả. Không thêm request, skeleton hay lỗi mạng giả. Lazy dùng W17, lỗi route W16. Hiển thị đủ bài prerender khi JS tắt. Reveal dưới nếp gấp một lần, không chạy lại khi lọc.

<a id="w12-article"></a>

## W12 · Bài viết · `/knowledge/:slug`

**[Phụ lục G1](G1_Amendment_W12_W14_W15_W16.md) · W12/W14/W15.** Giữ cột giữa ≤720px, chữ căn trái ≤65ch. Đặt hai cung đồng tâm phía trên phải dưới header và một cung dưới trái, cố định theo viewport sau nội dung. Cung hiện dần từ 96% lên 100% trong 320ms một lần khi vào trang hoặc mở bài mới. Hiện chữ ngay, không phát lại khi cuộn, đổi theme, resize, cập nhật dữ liệu hoặc hydration. Giữ cung tĩnh khi giảm chuyển động hoặc đọc bản dựng sẵn không JS. Không chạy hiệu ứng khi tải hay lỗi. Xem [quy tắc khoảng trống và lớp nền](Design_Direction.md#viewport-corners).

| 1440px | 375px |
|---|---|
| Nền · Cung trên phải và dưới trái ngoài cột đọc | Ẩn cả hai cung ở 375/320px |
| Cột đọc giữa · [Tất cả bài viết] | [Tất cả bài viết] |
| Nhóm → Tiêu đề bài → cập nhật | Nhóm → Tiêu đề xuống dòng |
| Văn bản khoảng 65ch · h2 → h3 | Ngày cập nhật → thân bài ≥16px |
| Danh sách · ảnh · bảng · [link] | Ảnh co theo cột → bảng cuộn cục bộ |
| Cuối bài → footer | [Link trong bài] → footer |

**Trình bày.** Focus về danh sách → liên kết trong bài theo luồng, hoặc Thử lại khi tải lỗi. Giữ trình render Markdown, slug, metadata, canonical, nội dung, thứ tự và prerender. Giữ header khi tải thân bài, skeleton bốn dòng, lỗi “Không thể tải bài viết” kèm retry. Không tìm thấy dùng W13. Không thêm mục lục, bài trước/sau hay tìm kiếm. Ảnh max-width 100%, cao tự động. Đo độ dài dòng thực tế, không chỉ dựa trên max-width.

## W13 · ArticleNotFound · `/knowledge/:slug` không khớp

| 1440px | 375px |
|---|---|
| Marketing · cột đọc giữa | Header Marketing |
| Không tìm thấy bài viết | Không tìm thấy bài viết |
| Giải thích → [Tất cả bài viết] | Giải thích → [Tất cả bài viết] |

**Trình bày.** Trạng thái vắng bài có link thật trở về `/knowledge`, là điểm Tab chính. Giữ cơ chế SEO hiện hành. Lỗi tải của bài tồn tại dùng W12. Không thay bằng 404 toàn trang.

<a id="w14-privacy"></a>

## W14 · Chính sách riêng tư · `/privacy`

| 1440px | 375px |
|---|---|
| Nền · Cung trên phải và dưới trái ngoài cột đọc | Ẩn cả hai cung ở 375/320px |
| Chính sách riêng tư · cột đọc giữa | Chính sách riêng tư |
| Banner nháp · phiên bản · hiệu lực | Banner nháp xuống dòng |
| Đơn vị xử lý và liên hệ → dữ liệu và mục đích | Đơn vị → dữ liệu và mục đích |
| Cookie → tìm địa danh → lưu trữ | Cookie → tìm địa danh → lưu trữ |
| Quyền → [Điều khoản sử dụng] | Quyền → [Điều khoản sử dụng] |

**Chỉ trình bày.** Áp dụng [hiệu ứng góc của W12](#w12-article) khi mở trang. Focus qua link sang `/terms` rồi footer. Giữ mọi h2, đoạn, danh sách, placeholder, noindex và LegalDraft. Bản mặc định 2026-12-10, preview dùng registrationDraftVersion theo flag hiện tại. Không đổi hiệu lực hay ghi nhận duyệt pháp lý. Trang tĩnh, không trạng thái rỗng hoặc fetch, dùng W17/W16 khi cần.

<a id="w15-terms"></a>

## W15 · Điều khoản sử dụng · `/terms`

| 1440px | 375px |
|---|---|
| Nền · Cung trên phải và dưới trái ngoài cột đọc | Ẩn cả hai cung ở 375/320px |
| Điều khoản sử dụng · cột đọc giữa | Điều khoản sử dụng |
| Banner nháp · phiên bản · hiệu lực | Banner nháp xuống dòng |
| Dịch vụ AstroViet → Tài khoản và thông tin | Dịch vụ → Tài khoản và thông tin |
| Dữ liệu cá nhân → [Chính sách riêng tư] | Dữ liệu → [Chính sách riêng tư] |
| Liên hệ → footer | Liên hệ → footer |

**Chỉ trình bày.** Áp dụng [hiệu ứng góc của W12](#w12-article) khi mở trang. Focus link tới `/privacy` rồi footer. Cùng ràng buộc banner, phiên bản và trạng thái như W14. Đối chiếu chuỗi hai trang khi làm 9a, diff văn bản bằng 0. Không thêm checkbox hoặc quy trình consent. EC-S6-05 vẫn NOT VERIFIED.

<a id="w16-system"></a>

## W16 · System · `*` và RootErrorBoundary

| 1440px | 375px |
|---|---|
| Nền · Hai cung trên phải và một cung dưới trái, tĩnh | Ẩn cả hai góc ở 375/320px |
| A · h1 “404” · 72/80px | A · h1 “404” · 48/56px |
| Không tìm thấy trang bạn yêu cầu. · 20/30px | Không tìm thấy trang bạn yêu cầu. · 18/27px |
| B · h1 “Đã có lỗi xảy ra” · 48/56px | B · h1 “Đã có lỗi xảy ra” · 36/44px |
| Không thể hiển thị trang này do lỗi nội bộ. Vui lòng thử lại sau. · 20/30px | Cùng mô tả đầy đủ, xuống dòng tự nhiên · 18/27px |

**Hai màn độc lập.** A cho URL không khớp, B cho lỗi router. Mỗi màn có một main và một h1. Căn giữa khối và chữ theo [thang chữ W16](Design_Direction.md#w16-type). Mô tả cách h1 16px, rộng ≤48ch. Cho phép cuộn dọc khi cần. Giữ chữ và [cung](Design_Direction.md#viewport-corners) tĩnh ở cả hai theme, không thêm thẻ bao, header, footer hay sidebar.

**Hành vi.** Giữ `console.error` và thông báo an toàn, không lộ stack. Main là đích đọc đầu tiên. Không thêm điều khiển, SkipLink, reload hoặc liên kết khi chưa có quyết định riêng theo O-M4B-14. Trước khi lazy 404 tải xong dùng W17. Bài viết không tồn tại dùng W13.

## W17 · System · SuspenseFallback

| 1440px | 375px |
|---|---|
| Giữ layout khi có ∥ vùng chờ ổn định | Giữ header nếu có |
| Spinner · Đang tải trang... | Spinner → Đang tải trang... |
| Thay bằng nội dung khi sẵn sàng | Nội dung trong vùng cũ |

**Chỉ trình bày.** Một status polite có nhãn, giữ min-height, không tự focus hoặc tạo main/h1 trùng. Khi không có layout vẫn đọc được nhãn tải. Reduce giữ chỉ báo tĩnh. Không có empty riêng. Lỗi rơi vào W16. Tab tiếp tục theo shell, khi tải xong trang đích quản lý focus.

## Đối chiếu trước khi triển khai

Owner đã duyệt W01–W17 theo phương án B ngày 2026-12-28. Ảnh sơ đồ không dùng làm bằng chứng render, keyboard, contrast hay hiệu năng. G1 duyệt tài liệu. Các mốc thị giác sau đó là G-C (W09), G-A (W01–02), G-B (W03–08), G-D (W10–17). Chưa đóng Known Gap hoặc xác nhận QA thủ công qua wireframe.
