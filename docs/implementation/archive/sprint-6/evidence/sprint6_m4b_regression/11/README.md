# S6.4b.11 · Nhật ký hồi quy ngày 2026-12-31

Bản gốc `aadd75108aaaf9d040bb372d75561ab1067fc5c6` và bản sau `b80f7f1586754ed4c8a5750f5353fd5a2d7d333f` từ git archive. Môi trường Windows 11, PowerShell, Node 22.18.0, npm 10.9.3, CI=true, HUSKY=0, Chromium 161.0.8219.4, UTC+7. VITE_SITE_URL=http://localhost:5173 và VITE_API_BASE_URL=http://localhost:3000. Các log local giữ thời điểm, lệnh và mã thoát, bỏ mã màu và thay đường dẫn tạm bằng `<archive>`. Thư mục làm việc là frontend trừ khi ghi khác.

| Lượt | Chứng cứ | Kết quả |
|---|---|---|
| Bản sau | [npm ci](install.txt), [format:check](format-check.txt), [lint](lint.txt), [typecheck](typecheck.txt), [test](test.txt), [coverage](test-coverage.txt) | PASS. Mỗi lượt Vitest chạy 4 worker, 191 file và 1 683 test. Node local có EBADENGINE và jsdom cảnh báo canvas, scrollTo. Dùng CI cho số chính thức. |
| Bản sau giải nén mới | [ci](clean-ci.txt), [build](clean-build.txt), [manifest](clean-map.txt), [hydration](clean-hydration.txt), [JSON](hydration-report.json) | PASS tuần tự. Trường SHA trong JSON là null do git archive, đối chiếu dòng đầu log. Owner đã xác nhận kết quả này. Xem thêm [lượt KG-S6-23](kg23/README.md). |
| Baseline | [ci](before-ci.txt), [manifest](before-map.txt) | PASS. So khớp 66 tài sản B-05. |
| GitHub Actions | [Trích log](ci.txt) có SHA, job và thời gian UTC | PASS Frontend #591 và Backend #618. Default 97 qua, 1 bỏ qua có chủ đích. Preview 1 qua. BE 809 qua. |
| Audit production | [frontend](audit-frontend.txt), [backend](audit-backend.txt) | PASS FE, FAIL BE theo ngưỡng high. Ghi nhận KG-S6-20, không thay dependency. |
| Đo hình học | [probe](probe.txt), [reading](reading.txt), [6 ảnh lỗi router](router.csv) | PASS trong mẫu đã ghi. Hai theme, reduced motion. Ảnh bổ sung nằm riêng ngoài manifest G-D. |

Hai lượt đầu [build](initial-build.txt) và [hydration](initial-verify-hydration.txt) FAIL khi chạy chồng với chẩn đoán Vite, lần lượt gặp khóa và thiếu dist-hydration/index.html. Chỉ dùng lượt tuần tự trong thư mục sạch cho kết luận. Cảnh báo import cycle của KB vẫn còn.

## Tái tạo trong bản sao cô lập

- Giải nén hai SHA vào hai thư mục riêng. Chạy npm ci ở mỗi frontend. Dùng lệnh ở đầu các log. Ở baseline xuất manifest vào `dist-map`, ở bản sau chạy build thường và xuất thêm manifest vào `../dist-map`. Từ bản sao [thư mục performance](../../sprint6_m4b_performance/) có thư mục baseline kế bên, chạy `node compare.mjs <before-frontend> <after-frontend>`. Dùng Node zlib gzipSync mặc định trên từng tệp. [Kết quả](../../sprint6_m4b_performance/check.txt) đối chiếu SHA-256, biểu đồ import tĩnh, Markdown, HTML và sitemap. Exit 0 chứng minh phép đo thành công. Đánh giá ngưỡng độc lập ở Matrix §14.
- Chạy Vite loopback 127.0.0.1 ở cổng 4282 cho baseline, 4281 cho bản sau. Chép [probe.cjs](probe.cjs) và [reading.cjs](reading.cjs) vào frontend sau, đặt tên bản sao probe là `probe-final.cjs`, chạy `node probe-final.cjs` và `node reading.cjs` trong đó. Dùng fixture chartFull, chặn request xác thực bằng dữ liệu giả. W17 và W16 được tái hiện bằng cách giữ rồi hủy import trang terms. Lỗi console ở lượt này là dự kiến. Script ghi PNG vào originals của bản sao. Ảnh WebP lưu kèm dùng Pillow lossless, đối chiếu RGBA từng pixel. Log đo chiều rộng bằng CSS px. Giá trị line thô gồm dấu cách trước chỗ xuống dòng, visible đã trim và chuẩn hóa NFC.
