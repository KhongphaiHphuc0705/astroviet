# Biên bản bổ sung trước G-E · Sprint 6 M4b

Cập nhật ngày 2027-01-01 · Owner xác nhận P0.1 và P0.5, duyệt W10/W17 và 6 ảnh W16 · 04B đạt cả hai theme · [Biên bản 10](../S6.4b.10-Manual-Test-Report.md) · [Matrix §19](../../../Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#19-rủi-ro-và-bàn-giao)

Người xác nhận P0.1 · Owner qua chat ngày 2027-01-01. Giờ chạy, trình duyệt, hệ điều hành, scale và mã nguồn cụ thể của lượt thủ công chưa được cung cấp.

Bản tự động đo trên `6e2b915` cùng [5 tệp W10/W17](follow-up/source.csv). [Đối chiếu sau commit](follow-up/source-check.txt) khớp `7fa0962da9f7afb872199ae6521192a456b95598`. [Log kiểm tra](follow-up/verification.txt).

Ngày 2027-01-01, Owner duyệt qua chat. Phân biệt kết quả chạy tay, kiểm tự động và quyết định duyệt. Các bước tùy chọn chưa đánh dấu không được tính là đã thực hiện.

## P0.1 · W03–W08 · PASS do Owner xác nhận

| Trang | Zoom 100% | Zoom 200% |
|---|---|---|
| W03 · Danh sách hồ sơ | PASS | PASS |
| W04 · Tạo hồ sơ | PASS | PASS |
| W05 · Sửa hồ sơ | PASS | PASS |
| W06 · Tính lá số | PASS | PASS |
| W07 · Xóa hồ sơ | PASS | PASS |
| W08 · Danh sách lá số | PASS | PASS |

Owner xác nhận các màn hình trên đều đạt ở cả hai mức zoom. Bảng chi tiết dưới đây dùng khi cần đính kèm thêm kết quả theo theme, trường hợp và ảnh. Không suy ra đã kiểm riêng từng phím, từng fixture hoặc thiết bị từ xác nhận tổng hợp.

### Hướng dẫn và bảng chi tiết tùy chọn

- [ ] Dùng tài khoản thử, một hồ sơ có giờ và một hồ sơ chưa rõ giờ, tên dài có dấu, ít nhất một lá số. Chỉ dùng dữ liệu giả. Không xóa tài khoản hoặc hồ sơ đang sử dụng.
- [ ] Bắt đầu với cửa sổ rộng 1440 CSS px ở 100%. Dùng Ctrl và phím + đến khi **trình duyệt** báo 200%, giữ nguyên kích thước cửa sổ. Ghi kích thước vùng hiển thị ở 100% ___ và 200% ___. Ctrl+0 để đặt lại. Lặp ở Light và Dark. Kiểm thêm 375×812 ở 100% nếu có thể.
- [ ] Ở mỗi lượt, dùng Tab và Shift+Tab, Enter cho liên kết và nút, Space cho nút/checkbox, phím mũi tên trong nhóm radio hoặc gợi ý, Escape cho lớp đang mở. Vòng focus rõ, không bị header che, không kẹt, không mất dấu tiếng Việt, không tràn trang theo chiều ngang hoặc mất nút khi cuộn. Lưu ảnh có focus và ảnh ở 200%. Đối chiếu ngưỡng ≥3:1 với [màu vòng focus](../../sprint6_m4b_regression/4a-4c/contrast.csv) hoặc đo và ghi màu nếu nền khác.
- [ ] Đặt tên minh chứng theo mã ca, theme và zoom, ví dụ `01F-dark-200-escape.png`. Ghi trước và sau khi đóng dialog, ẩn thông tin cá nhân hoặc tài khoản.

| Ca | Thao tác và kết quả cần quan sát | Light 100% | Light 200% | Dark 100% | Dark 200% | Ảnh hoặc log |
|---|---|---|---|---|---|---|
| 01A W03 | Vào Hồ sơ sinh. Tên dài xuống dòng, mỗi hồ sơ một hàng. Tab tới Tạo, Tính, Sửa, Xóa đúng đối tượng. Nếu có nhiều trang, kiểm hai nút biên và chuyển trang. | ___ | ___ | ___ | ___ | ___ |
| 01B W04 | Tạo mới, thử bỏ trống tên rồi tiếp tục. Đọc lỗi và kiểm focus. Điền tên, ngày, giờ, bỏ chọn rồi chọn lại biết giờ bằng Space. Ô giờ và giải thích đổi đúng. | ___ | ___ | ___ | ___ | ___ |
| 01C W04 | Sau khi có ngày hợp lệ, gõ nơi sinh, chọn gợi ý bằng mũi tên và Enter. Kiểm múi giờ, Quay lại, Tiếp tục giữ dữ liệu. Hoàn tất một lần, thấy đúng hồ sơ trong danh sách. | ___ | ___ | ___ | ___ | ___ |
| 01D W05 | Sửa hồ sơ thử. Tên, ngày, nơi và trạng thái biết giờ được điền trước. Đổi địa điểm, quay lại, sửa tên, lưu. Đúng hàng được cập nhật. | ___ | ___ | ___ | ___ | ___ |
| 01E W06 | Mở Tính lá số. Focus trong dialog, Tab hai chiều không ra nền. Placidus mặc định, mũi tên đổi hệ, hồ sơ thiếu giờ có cảnh báo. Thử Escape rồi Hủy ở hai lần mở, focus về nút gọi. Mở lại, xác nhận tính một lần, tới Viewer. | ___ | ___ | ___ | ___ | ___ |
| 01F W07 | Mở Xóa trên hồ sơ thử. Focus đầu ở Hủy, kiểm vòng Đóng → Hủy → Xóa và ngược lại. Thử Escape và Hủy, không mất dữ liệu, trả focus đúng hàng. | ___ | ___ | ___ | ___ | ___ |
| 01G W07 | Chỉ khi có hồ sơ dùng một lần, xác nhận xóa. Mất hàng, focus về tiêu đề hoặc Tạo. Nếu là mục cuối trang sau, lùi trang đúng. Nếu thiếu fixture ghi rõ phần chưa thử. | ___ | ___ | ___ | ___ | ___ |
| 01H W08 | Vào Lá số của tôi. Kiểm tên, hệ nhà, thời điểm, nút Xem lá số và phân trang nếu có. Dùng Enter mở đúng W09, kiểm Back. | ___ | ___ | ___ | ___ | ___ |

Kết luận P0.1 **PASS** theo Owner ở 100% và 200%. [Gói Drive riêng tư](https://drive.google.com/file/d/17qCdY9UgGPsVlzbBiVZ8gbQ9gF4dBQz-/view?usp=drivesdk) có 32 ảnh bổ sung 01A–01H × Light/Dark × 100/200. [Manifest](../../sprint6_m4b_regression/G-E/manifest.csv) ghi `6e2b915`. [Script](../../sprint6_m4b_regression/G-E/capture-p01-w03-w08.mjs) mô phỏng 1440×1000 DPR 1 và 720×500 DPR 2. [Log kiểm ZIP](../../sprint6_m4b_regression/G-E/verification.txt) và [kiểm ảnh local](follow-up/source-check.txt) đạt 32/32. Ảnh tự động không xác nhận riêng thao tác bàn phím và mức zoom trình duyệt của lượt chạy tay.

## P0.4 · W16 Router Error và W17

Đây là 6 ảnh bổ sung ngoài G-D v2. [Manifest ảnh](../../sprint6_m4b_regression/11/router.csv) trên `b80f7f1`, SHA-256 `da9739f4c2953c5d17d05e8a9f2b8831b159d09c03460c8c35d35f788d2b371e`. [PNG sau sửa W10/W17](follow-up/verification.txt) trùng từng hash gốc. Sáu WebP khớp hash mẫu và [pixel RGBA với PNG](verification.txt).

- [x] Owner duyệt cả sáu ảnh. Tiêu chí đối chiếu gồm các điểm sau. Tiêu đề “Đã có lỗi xảy ra”, nội dung an toàn, căn giữa, không cắt chữ/dấu. Không có thanh điều hướng, CTA, reload, stack hay mã lỗi nội bộ. Cung tĩnh ở desktop, ẩn ở mobile. Cỡ tiêu đề/mô tả desktop 48/20 px, mobile 36/18 px. Xem [số đo sau sửa](follow-up/system.csv).
- [x] Ghi quyết định duyệt theo từng ảnh. URL lạ trả 404 là ca khác.

| Kích thước | Light | Kết quả | Dark | Kết quả | Nhận xét |
|---|---|---|---|---|---|
| 1440×1000 | [Sáng](../../sprint6_m4b_regression/11/samples/W16-router-light-1440.webp) | PASS | [Tối](../../sprint6_m4b_regression/11/samples/W16-router-dark-1440.webp) | PASS | Owner duyệt 2027-01-01 |
| 375×812 | [Sáng](../../sprint6_m4b_regression/11/samples/W16-router-light-375.webp) | PASS | [Tối](../../sprint6_m4b_regression/11/samples/W16-router-dark-375.webp) | PASS | Owner duyệt 2027-01-01 |
| 320×812 | [Sáng](../../sprint6_m4b_regression/11/samples/W16-router-light-320.webp) | PASS | [Tối](../../sprint6_m4b_regression/11/samples/W16-router-dark-320.webp) | PASS | Owner duyệt 2027-01-01 |

- [x] Đối chiếu [lượt trước](fallback.csv) và [lượt sau sửa](follow-up/fallback.csv). Status polite “Đang tải trang...” xuất hiện một lần, không lấy focus trong mẫu, biến mất sau khi tải. Đã đo tự động 10/10 lượt đứng yên khi bật reduce, 10/10 lượt vẫn quay khi tắt. Owner duyệt bản sửa W17.
- [ ] Để kiểm trực tiếp, dùng bản build local trong phiên sạch. Trong DevTools bật Disable cache và làm chậm mạng, mở `/terms` để thấy W17. Bật mô phỏng `prefers-reduced-motion: reduce` trong Rendering rồi tải lại. Đối chiếu lúc chờ và khi trang hiển thị. Thử Tab, kiểm status trong Accessibility. Không dùng ảnh tĩnh để kết luận chuyển động.
- [x] Owner xác nhận W16 router đạt ở 200% trên Light và Dark. Để tái hiện, dùng Network request blocking chặn riêng chunk của Terms (bản vừa kiểm dùng `assets/page-DbnW4R9K.js`, kiểm lại tên khi build khác). Tải lại `/terms`, kiểm cả hai theme và cửa sổ thấp. Bỏ chặn, trả mạng về bình thường, tải lại để xác nhận hồi phục. Không chặn script entry.

| Ca | Light | Dark | Ảnh/log hoặc quyết định |
|---|---|---|---|
| 04A Duyệt 6 ảnh W16 | PASS | PASS | Owner duyệt 6/6, hash đối chiếu theo router.csv. |
| 04B W16 zoom thực 200% và viewport thấp | PASS | PASS | Owner xác nhận qua chat ngày 2027-01-01. |
| 04C W17 status, focus và kết thúc tải | PASS | PASS | Tự động 20/20, Owner duyệt bản sửa. |
| 04D W17 chuyển động khi bật reduce | PASS | PASS | Tự động 10/10 đứng yên. 10/10 đối chứng có chuyển động. |

P0.4 **PASS** · 04A, 04C và 04D đã duyệt. Riêng 04B, Owner xác nhận “Tôi xác nhận 04B đạt ở zoom 200% trên cả hai theme.” Không có thông số cửa sổ cụ thể kèm theo.

## P0.5 · Xác nhận hydration sau W10/W17

- [x] Đối chiếu [mã thay đổi](follow-up/source.csv), [lệnh và log](follow-up/tests.txt) cùng [JSON mới](follow-up/hydration-report.json). Trường gitDirty=true, SHA gốc 6e2b915. [Báo cáo KG-S6-23](../../sprint6_m4b_regression/11/kg23/hydration-report.json) là kết quả trước thay đổi. Owner đã xác nhận riêng b80f7f1.
- [x] Kiểm SHA-256 JSON `001a239b2214c8b160c1f2752975286e80885c87d8eb37fbc80b27481745e7d4`. Có thể chạy từ gốc repo bằng PowerShell.

```powershell
git rev-parse HEAD
Get-FileHash -Algorithm SHA256 -LiteralPath 'docs/implementation/archive/sprint-6/evidence/sprint6_m4b_accessibility/pre-ge/follow-up/hydration-report.json'
```

- [x] Kiểm KB_H01–05, 15 bài, 34 pre-JS, 38 runtime và 2 đối chứng, không có lỗi hydration. CLS runtime tối đa 0,0244 < 0,1. Hai đối chứng CSR thiếu quy tắc Landing ghi CLS 0,12 và 0,2144, được script tách khỏi ngưỡng hydration.
- [ ] Nếu muốn thử thêm bằng tay, mở trực tiếp `/`, `/knowledge` và một bài viết trên bản build có prerender. Kiểm h1 và nội dung khi tắt JS rồi bật lại và tải mới. Kiểm Console, lọc chủ đề, vào bài, quay lại. Ghi riêng nếu chỉ duyệt báo cáo.

P0.5 **PASS** · Owner xác nhận báo cáo mới ngày 2027-01-01 qua chat. Hash JSON và mã nguồn đã đối chiếu với `7fa0962`. Không ghi thêm lượt chạy tay hay CI hydration.

## Quyết định và các bước còn mở trước khi ký

- [x] W10 đã được Owner duyệt, [đo lại](follow-up/settings.csv) trên 5 bề rộng × 2 theme. Ô nhập cao 44 px, nút hiện/ẩn 44×44 px. Nếu thử lại thủ công, mở xác nhận, dùng Tab, Space hoặc Enter để bật/tắt hiển thị rồi chọn Hủy.
- [x] **KG-S6-24 · ACCEPTED GAP.** Ngày 2027-01-01 Owner chấp nhận riêng vùng chọn hành tinh SVG trên W09 nhỏ hơn 44×44 px, giữ nguyên ChartWheel. [Nút HTML tương ứng](follow-up/verification.txt) vẫn phải đạt ngưỡng. Tách khỏi KG-M6-08.
- [x] W17 đã sửa và đạt kiểm tra chuyển động tự động. Owner duyệt bản sửa, xem 04C–D.
- [x] [Registry](../../../Sprint_6_Known_Gaps_Registry.md) · Owner đóng KG-S6-12, 13, 14, 15 và 23 ngày 2027-01-01. Giữ riêng KG-M6-08 và KG-S6-24.

| Mã lỗi | SHA, theme, zoom | Bước tái hiện | Kỳ vọng và thực tế | Ảnh/log | Xử lý, người phụ trách, hạn, lần kiểm lại |
|---|---|---|---|---|---|
| ___ | ___ | ___ | ___ | ___ | ___ |

Kết luận ngày 2027-01-01 · P0.1, P0.4 và P0.5 đạt. Owner đã duyệt W10, W17 và 6 ảnh W16.

Biên bản này chỉ bổ sung bằng chứng trước G-E. Giữ G-E và EC-S6-09B mở cho tới khi có quyết định riêng, SHA bằng chứng và CI đúng mã nguồn.
