# G1 Amendment · W12, W14, W15 và W16 — Trang đọc và màn hình lỗi

**Đã duyệt thiết kế · 2026-12-28 (UTC+7).** Owner AstroViet xác nhận qua chat “Tôi duyệt các đề xuất trên cho W12, W14, W15 và W16.” Phụ lục cụ thể hóa D-M4B-12/14/15 theo phương án B. Giữ biên bản G1 gốc tại `8db8c78` và các phụ lục W03/W08, W09 và W11.

[Plan §5 và các task 8b, 9a, 9b](../../../implementation/Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md) · [Design Direction](Design_Direction.md#viewport-corners) · [Evidence Matrix §5](../../../implementation/archive/sprint-6/Sprint_6_M4b_Exit_Criteria_Evidence_Matrix.md#reading-corners-review)

## Quyết định

Giữ khoảng trống hai bên để người đọc dễ theo dõi từng dòng. Dùng nét cung lấy từ ảnh thẻ [CTA cuối Landing](../../../../frontend/src/features/landing/ui/FinalCta.tsx) làm điểm nhấn ở góc viewport. Giữ nguyên Landing và tránh đưa hiệu ứng cuộn của Landing vào trang đọc.

| Màn hình | Phần đã duyệt | Phần cần giữ |
|---|---|---|
| [W12](Wireframes.md#w12-article) · 8b | Cung hiện một lần khi mở bài hoặc chuyển sang slug bài khác | Cột đọc, Markdown, liên kết, metadata, prerender và hydration. Không chạy hiệu ứng khi tải hoặc lỗi. Bài không tồn tại vẫn dùng W13 |
| [W14](Wireframes.md#w14-privacy) và [W15](Wireframes.md#w15-terms) · 9a | Cung hiện một lần mỗi lượt mở trang | Toàn văn, banner nháp, phiên bản theo flag, placeholder, noindex, liên kết và cơ chế consent |
| [W16](Wireframes.md#w16-system) · 9b | Cung tĩnh và chữ lớn riêng cho 404 và lỗi router | Hai màn độc lập, giữ thông báo, định tuyến và `console.error`. Không thêm hành động khôi phục. W17 giữ chỉ báo tải hiện có |

## Quy tắc hiển thị

- Trên phải có hai cung đồng tâm, dưới trái có một cung. Cắt nét ở mép viewport, đặt trên phải dưới header khi có. Nét liền 1px, không tô nền. Dùng màu viền nhẹ, riêng cung trong trên phải dùng Brass với opacity 30–40%.
- Ở 1440×1000, phần nhìn thấy của mỗi góc tối đa 160×160px, cách cột đọc hoặc khối thông báo ít nhất 32px. Thu nhỏ rồi ẩn khi thiếu lề, luôn ẩn ở 375px và 320px. Giữ cột đọc căn giữa tối đa 720px, chữ căn trái, đoạn tối đa 65ch. Không thu hẹp cột để nhường chỗ cho cung.
- Cố định lớp trang trí phía sau nội dung, bỏ khỏi cây trợ năng và thứ tự Tab, không chặn chuột hoặc chạm. Không che header, footer, banner hoặc vòng focus. Cuộn dọc bình thường, không tạo tràn ngang hay dịch bố cục.
- W12/W14/W15 chỉ cho các cung hiện dần và phóng từ 96% lên 100% trong 320ms theo `--ease-decelerate`. Hiện nội dung ngay. Không phát lại khi cuộn, đổi theme, thay kích thước, cập nhật dữ liệu hoặc hydration. Hiển thị tĩnh khi giảm chuyển động hoặc tắt JS nếu có HTML dựng sẵn. W16 luôn tĩnh.
- W16 căn giữa cả khối và chữ. Theo [thang chữ W16](Design_Direction.md#w16-type), cỡ chữ/chiều cao dòng desktop → mobile (px) là 72/80 → 48/56 cho “404”, 48/56 → 36/44 cho “Đã có lỗi xảy ra” và 20/30 → 18/27 cho mô tả. Áp dụng cục bộ ở 9b, giữ kế hoạch 2a và token toàn cục.

## Nghiệm thu

**G1 PASS về thiết kế.** Tại G-D, đối chiếu ảnh Light/Dark, đo vùng trống, chữ và tương phản, kiểm cuộn, zoom 200%, bàn phím, reduced motion và số lần chạy. Đối chiếu hash bài viết ở 8b và diff văn bản pháp lý bằng 0 ở 9a. Ghi log, SHA và kết quả thực tế vào Matrix §2–3, §6–10 và §13. Giữ ảnh sơ đồ G1 làm mốc lịch sử. Stitch dùng tham khảo.

**8b, 9a, 9b và G-D vẫn NOT VERIFIED.** Chưa nghiệm thu triển khai, chưa duyệt pháp lý và chưa đóng Known Gap hoặc EC-S6-05.
