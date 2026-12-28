# Sprint 6 M4b · Exit Criteria Evidence Matrix

**S6.4b.1 · PASS · Owner đã duyệt G1 ngày 2026-12-28**

S6.4b.0 · PASS WITH KNOWN GAPS · Owner đã xác nhận ngày 2026-12-28.
Ngày 2026-12-27 (UTC+7). [Plan v1.2](../../Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md) · [Manifest 172 ảnh](evidence/sprint6_m4b_before/manifest.csv) · [Logs](evidence/sprint6_m4b_before/logs/) · [Bundle](evidence/sprint6_m4b_before/bundles.csv).

Cập nhật 2026-12-28 (UTC+7) sau khi Owner duyệt thiết kế. Số liệu §1–2 và §7–16 thuộc baseline trừ các đoạn ghi riêng S6.4b.1 và yêu cầu đo của phụ lục W09. Frontend CI chưa có run cho SHA baseline. Backend audit trả exit 1. Đã duyệt G1, chưa nghiệm thu EC-S6-09B. Các mục của task tương lai mặc định **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED**.

## 1. Baseline, SHA và môi trường

- `dev` và ref local `origin/dev` cùng `aadd75108aaaf9d040bb372d75561ab1067fc5c6`. Trước khi chạy, `git status -sb` chỉ báo plan M4b untracked. Không fetch, commit, push hay PR. [Provenance của bản sao](evidence/sprint6_m4b_before/logs/provenance.txt).
- Dùng `git archive HEAD` rồi giải nén ngoài working tree. Đối chiếu PAX comment với SHA trên. Trong log, `<sandbox>` là thư mục tạm, cwd là frontend/ hoặc backend/ tương ứng. Các spec có thể đọc/ghi artifact cũ nên mọi lần E2E chạy tại bản sao. Kiểm tra diff repo gốc sau chạy ở §19.
- Windows 10.0.26300, PowerShell 7.7, Node 22.18.0, npm 10.9.3, Playwright 1.66.1, Chromium Headless Shell 161.0.8219.4 (1260). Cài từ lockfile, HUSKY=0. npm cảnh báo engine của jsdom, undici và w3c-xmlserializer. Lần sau ưu tiên Node 22.22.2+ trong dòng 22.
- Cổng 5432 đang có container khác. PostgreSQL 16.14 tạm bind 127.0.0.1:55943, DB astroviet_e2e riêng, 7 migrations và seed 252 nội dung. NODE_ENV=test, giới hạn request tắt như CI. Vite/API 5173/3000 cho E2E, 5188/3036 và 5192/3037 cho ảnh và phép đo bổ sung. Dữ liệu sinh, tài khoản và thời gian đều là mẫu. Đã dừng server và container tạm.
- Các lệnh dưới dùng môi trường và SHA này trừ job BE ở §16. Log có mốc giờ, dòng lệnh, cwd và exit. Chuẩn hoá đường dẫn cá nhân, mã màu terminal và khoảng trắng cuối dòng. Script chụp/đo dùng một lần bên ngoài repo, xem quy trình §7–10.

## 2. Lệnh và kết quả thực chạy

| Nhóm | Lệnh và log | Exit | Kết quả |
|---|---|---:|---|
| Setup | [FE npm ci](evidence/sprint6_m4b_before/logs/frontend-install.txt) · [BE npm ci](evidence/sprint6_m4b_before/logs/backend-install.txt) | 0/0 | Cài 667 và 603 packages sau khi thử offline thiếu cache |
| BE E2E | [prisma:generate](evidence/sprint6_m4b_before/logs/be-prisma-generate.txt) · [prisma:deploy](evidence/sprint6_m4b_before/logs/be-prisma-deploy.txt) · [prisma:seed:content](evidence/sprint6_m4b_before/logs/be-prisma-seed-content.txt) · [build](evidence/sprint6_m4b_before/logs/be-build.txt) | 0 cả 4 | Backend thật, health /live trả 200 |
| FE | [format:check](evidence/sprint6_m4b_before/logs/format-check.txt) · [lint](evidence/sprint6_m4b_before/logs/lint.txt) · [typecheck](evidence/sprint6_m4b_before/logs/typecheck.txt) | 0 cả 3 | PASS |
| FE | [npm test](evidence/sprint6_m4b_before/logs/test.txt) · [npm run test:coverage](evidence/sprint6_m4b_before/logs/test-coverage.txt) | 0/0 | Mỗi lượt 188/188 files, 1 626/1 626 tests. Cảnh báo jsdom về canvas và scrollTo |
| FE | [npm run build](evidence/sprint6_m4b_before/logs/build.txt) | 0 | PRERENDER OK, non-strict |
| FE Default lần đầu | [npm run test:e2e -- --reporter=list](evidence/sprint6_m4b_before/logs/e2e-default.txt) | 1 | 85 đạt, 1 bỏ qua, 3 lỗi landing-build-output. Lần này chạy song song build, thiếu dist/landing.html. Loại khỏi số baseline |
| FE Default chính thức tại local | [Chạy lại toàn suite sau build](evidence/sprint6_m4b_before/logs/e2e-default-built.txt) | 0 | 88 đạt, 0 lỗi, 1 bỏ qua có chủ đích là registration-consent |
| FE Preview | [npx playwright test e2e/registration-consent.spec.ts --reporter=list](evidence/sprint6_m4b_before/logs/e2e-preview.txt) | 0 | 1/1 đạt. Khởi động lại BE và FE với REGISTRATION_CONSENT_PREVIEW và VITE_REGISTRATION_CONSENT_PREVIEW cùng true, Default dùng false |
| FE | [npm run verify:hydration](evidence/sprint6_m4b_before/logs/verify-hydration.txt) | 0 | HYDRATION GATE PASS tại local, xem §13 |
| BE CI | [npm run test:coverage, job #609](evidence/sprint6_m4b_before/logs/backend-ci-609.txt) | success | 114/114 files, 809/809 tests. Dùng job đúng SHA, không chạy test BE local với cấu hình trỏ cổng 5432 |
| Production audit | [FE](evidence/sprint6_m4b_before/logs/frontend-audit.txt) · [BE](evidence/sprint6_m4b_before/logs/backend-audit.txt) | 0/1 | npm audit --omit=dev --audit-level=high. FE 0. BE báo 5 (4 high, 1 moderate). Chỉ ghi nhận theo §7.0, không thay dependency |
| Playwright ngoài repo | [capture](evidence/sprint6_m4b_before/logs/capture.txt) · [probe](evidence/sprint6_m4b_before/logs/probe.txt) | 0/0 | 168 + 4 PNG. Lỗi mạng được kích hoạt có chủ đích ở các fixture lỗi. Xem §7 |

E2E dùng CI=true, một worker, Chromium, backend thật và các fixture sẵn có trong suite. Khi lặp lại phải chờ build xong trước khi chạy Default. Các lần kiểm tra thử môi trường (npm offline thiếu cache, cổng Docker 5432 đang dùng) không phải lượt test sản phẩm.

### S6.4b.1 · kiểm tra tài liệu và hồi quy cục bộ

- [Kiểm tra cấu trúc](evidence/sprint6_m4b_design/verification.txt) · [Bảng màu](evidence/sprint6_m4b_design/contrast.csv) · [Trích log frontend](evidence/sprint6_m4b_design/frontend-checks.txt). Không có test ứng dụng mới cho 1a–1c. Chạy chung một lượt kiểm tra FE trong bản sao dc6577c, không có thay đổi source giữa các phần tài liệu.
- npm ci, npm run format:check, npm run lint và npm run typecheck đều exit 0. npm test lượt đầu exit 1, 187/188 file vì bản sao chỉ có frontend, thiếu fixture interpretation. Bổ sung backend/prisma/content từ cùng SHA, chạy lại toàn bộ npm test exit 0, 188/188 file, 1 626/1 626 test. Cảnh báo engine Node và jsdom canvas/scrollTo vẫn còn. Không chạy lại E2E, build, hydration hoặc CI cho tài liệu.
- Hai ảnh được render từ bảng Markdown bằng Playwright/Chromium. Đây là sơ đồ để duyệt thiết kế. Chưa có số đo UI sau triển khai.

## 3. AC theo task

| S6.4b.0 | Bằng chứng | Trạng thái |
|---|---|---|
| HEAD/SHA, working tree và môi trường | §1, archive SHA và diff | PASS |
| FE, BE và E2E có số đếm, lệnh, môi trường | §2, §11, §16 | PASS |
| URL + SHA hoặc ghi rõ chưa xác minh | BE #609 đúng SHA. FE không có run push | BE PASS · FE NOT VERIFIED |
| Đủ ảnh before | §4, §7, §8. Đã kiểm tên, kích thước, mode, SHA-256 | PASS |
| Danh sách F-01 có đối chiếu CSS | [36 vị trí và kiểm selector](evidence/sprint6_m4b_before/logs/typography.txt) · [computed style](evidence/sprint6_m4b_before/logs/probe.txt) | PASS cho audit, sửa ở 2a |
| Xác nhận component, store, query | §11–12 | PASS cho audit |
| Bảo toàn source và evidence cũ | §19 | PASS |

| Task | Đối chiếu AC | Kết quả |
|---|---|---|
| 1a | [Design Direction](../../../frontend/design/sprint6-m4b/Design_Direction.md) §1–4. Năm nhóm, hai độ rộng, 17 file/36 lần, 2 biến, alias, scope App và portal, motion 6 cột, DS §17, 44px, trạng thái và hai theme. §9 có bảng đo. | PASS · Owner đã duyệt |
| 1b | [Wireframes](../../../frontend/design/sprint6-m4b/Wireframes.md) W01–17. Đủ route trong phạm vi, hai viewport, focus và trạng thái, tách hành vi mới, giới hạn dữ liệu W02, giữ DOM W09 tại G1 gốc (`8db8c78`). Xem thay đổi §5. | PASS · Owner đã duyệt |
| 1c | [Biên bản §6](../../../frontend/design/sprint6-m4b/Design_Direction.md#6-biên-bản-g1--s64b1c) gồm 5 khối và trạng thái 24 quyết định. Owner duyệt cả 5 khối ngày 2026-12-28, xem §5. | PASS |
| 1c · W09 | [G1 Amendment](../../../frontend/design/sprint6-m4b/G1_Amendment_W09.md) và [wireframe hiện hành](../../../frontend/design/sprint6-m4b/Wireframes.md#w09-viewer). Duyệt bổ sung riêng cho thiết kế. | PASS · Owner đã duyệt |

Các task **2a–2d, 3, 4a–4c, 5, 6a–6f, 7, 8a–8b, 9a–9b, 10–12** chưa bắt đầu. Bổ sung từng AC, lệnh, kết quả và liên kết khi triển khai. 8c ngoài B.

## 4. Route và UI coverage

| Mức | Phạm vi đã chụp | Ảnh |
|---|---|---:|
| 1 | Dashboard stub, Profiles list, New 1/2, Edit 1/2, Charts list, Viewer, Settings, KB list/detail, Privacy, Terms, 404. Hai theme × 1440/375/320 | 84 |
| 2 | Profiles empty/error/delete/calculate, Charts empty/pagination, Viewer missing/error/skeleton, Settings confirm/error, KB empty/ArticleNotFound, RootErrorBoundary. Mỗi trạng thái ở 1440 và 375. Drawer ở 375 và 320 | 60 |
| 3 | Viewer ready ở 768 và 1024, Light/Dark | 4 |
| 4 | Landing, Login, Register và header đã đăng nhập, Light/Dark × 1440/375/320 | 24 |

Dashboard tại HEAD chỉ có stub. Bốn trạng thái của Dashboard B sẽ được chụp sau task 3. Các ảnh không xác nhận hành vi cho UI tương lai.

**S6.4b.1b** · [W01–08](evidence/sprint6_m4b_design/w01-08.png) shell và drawer, Dashboard, hồ sơ tạo/sửa và hai dialog, danh sách lá số. [W09–17](evidence/sprint6_m4b_design/w09-17.png) Viewer, Settings, KB list/detail/not-found, Privacy, Terms, 404 và lỗi router (hai trường hợp W16), Suspense. Mỗi nhóm có cột 1440 và 375. Landing/Auth/header/DEV chỉ hồi quy.

## 5. Phê duyệt thiết kế G1

Owner yêu cầu áp dụng B và giải quyết các blocking decision khả thi. Xem [§16.1](../../Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md#161-quyết-định-theo-phương-án-b--2026-12-27). D-M4B-01/02/03/05/06/09/11/17/18/20 đã chốt hướng triển khai. Ngày 2026-12-28 (UTC+7), Owner AstroViet xác nhận qua chat theo [biên bản và lựa chọn](../../../frontend/design/sprint6-m4b/Design_Direction.md#6-biên-bản-g1--s64b1c). G1 **PASS**.

- Đã duyệt toàn bộ Design Direction và W01–17 bản ngày 2026-12-28, gồm nền tảng (alias heading-xs 18px), Viewer (jump W09), shell và Dashboard, Profiles và Charts, Settings/Reading/System.
- Chốt thêm O-M4B-04/07/08/10/12/13/14/15/16/22/24 theo B. Tổng 21 RESOLVED về phạm vi. Ba mục PROPOSED còn lại là O-M4B-19 trước 11, O-M4B-21/23 trước 12. Stitch dùng tham khảo theo yêu cầu sau duyệt, không phải điều kiện của 2a.
- O-M4B-14 chỉ trình bày. Hai trang System độc lập hiện chưa có SkipLink. Rà yêu cầu DS §17 với Owner trước 9b nếu cần thêm điều hướng. KG-M6-08 chưa được duyệt ngoại lệ.

### G1 Amendment · W09

**PASS · thiết kế**. Ngày 2026-12-28 (UTC+7), sau G1 tại `8db8c78`, Owner xác nhận qua chat “Tôi duyệt các đề xuất trên cho W09.” [Phụ lục](../../../frontend/design/sprint6-m4b/G1_Amendment_W09.md) cập nhật D-M4B-09/10, giữ giới hạn D-M4B-11. Ghim theo chiều cao thực khi hai cột, chú giải ngay dưới Wheel, Diễn giải toàn vùng với cặp Theo cung và Theo nhà trong từng mục. Giữ nguyên ảnh W09–17 ở §4 làm bằng chứng lịch sử. Ba prompt Stitch A/B/C chỉ hỗ trợ dựng mẫu. Số quyết định và trạng thái các cổng khác giữ nguyên.

## 6. Duyệt thị giác

Chờ G-C (Viewer), G-A (shell và Dashboard), G-B (Profiles và Charts list), G-D (Settings, KB, Legal và System). Không dùng ảnh before để nghiệm thu after.

## 7. Ảnh before và after

[Manifest](evidence/sprint6_m4b_before/manifest.csv) · [Thư mục ảnh](evidence/sprint6_m4b_before/images/) · [Dashboard](evidence/sprint6_m4b_before/images/m4b_before_dashboard_stub_0_dark_375.png) · [Form](evidence/sprint6_m4b_before/images/m4b_before_new_default_2_light_1440.png) · [Viewer](evidence/sprint6_m4b_before/images/m4b_before_viewer_ready_0_light_375.png) · [KB rỗng](evidence/sprint6_m4b_before/images/m4b_before_kb_empty_0_dark_375.png).

- 172 PNG, 16 391 189 byte. Đủ 172 tổ hợp tên dự kiến. 132 ảnh dùng app và dữ liệu mẫu, 40 ảnh có mô phỏng rõ trong cột fixture. Đã kiểm chữ ký PNG, width, byte count và hash từng file sau copy. Kiểm tra trực quan theo mẫu. Chưa có after.
- Chromium vi-VN, Asia/Ho_Chi_Minh, DPR 1, reduced motion, chờ font và trạng thái đích. Full page trừ drawer và dialog chụp viewport, header crop riêng. Viewport 1440×1000, 375×812, 320×700, 768×1024, 1024×768. Tài khoản thử, hồ sơ Đà Nẵng 12/05/1995 14:30, Placidus. KB dùng how-to-read-a-natal-chart.
- Fixture gồm danh sách rỗng, lỗi HTTP, delay cho skeleton, phân trang 12/13 mục, lỗi xác nhận xoá 403, từ chối tải lazy module 404 cho error boundary. KB rỗng dùng manifest loại nhóm aspects trong response ở browser theo KB-U14, chọn Góc chiếu. Không sửa file nguồn. Lỗi 500 dùng mã tổng hợp nên không dùng ảnh này xác nhận mapping backend.

## 8. Responsive

Không thấy overflow ngang cấp document ở 172 phép đo. Ảnh header dùng số đo document Dashboard. Trạng thái có scroll riêng vẫn cần kiểm tại 10.

| Viewer ready, cả hai theme | Đỉnh khung Wheel (px) | Đỉnh heading Diễn giải (px) | Cao trang (px) |
|---|---:|---:|---:|
| 320 | 615,5 | 7 014,39 | 10 293 |
| 375 | 596 | 6 965,89 | 9 880 |
| 768 | 527,5 | 3 679,39 | 5 876 |
| 1024 | 527,5 | 3 679,39 | 5 876 |
| 1440 | 587 | 2 673,39 | 4 870 |

Form tạo bước 2 rộng 1 072px tại 1440, 311px tại 375 và 256px tại 320. Bài KB rộng 560,625px tại 1440 (max 65ch). Ô bảng đầu tiên 13px, hàng đầu 48,5px tại 1440. Khi so sau redesign dùng đúng selector và fixture. Cần đo ngưỡng 639/640 viewport, 1009/1010 container và cao 999/1000 ở 6b–6f.

### W09 · Số đo cần bổ sung tại 6a–6f

**NOT VERIFIED**. Dùng fixture và selector §7–8 cho cả Light và Dark. Ghi SHA, viewport, trạng thái sidebar, chiều rộng container, kích thước thực, expected/actual và đường dẫn ảnh hoặc log. Các giá trị dưới đây là mục tiêu.

| Phép đo | Điều kiện đối chiếu | Sau triển khai |
|---|---|---|
| Đỉnh khung Wheel | 1440×1000 ready mặc định nhắm y=250–350px, 375×812 y≤596px | Chưa đo |
| Layout | 639/640px bảng, 767/768px zoom, 1009/1010px container. 1280px mở/thu sidebar | Chưa đo |
| Ghim | 1366×768, 1440×900, 1440×1000, cao 999/1000. Ghi H trái và H viewport. Chỉ ghim khi hai cột và H trái ≤ H viewport − 112px, top 88px, đáy chừa 24px. Thử vừa khít và thiếu 1px | Chưa đo |
| Diễn giải | Panel toàn vùng. Thử 983/984px bên trong mục, đo chiều rộng từng phần, gap 24px, số ký tự mẫu, Inter 16px/1,6 và ≤65ch mỗi đoạn, kiểm zoom 200% | Chưa đo |

## 9. Contrast và typography

[Audit F-01](evidence/sprint6_m4b_before/logs/typography.txt) trên frontend/src ghi 17 file, text-display-sm ×7, text-body-base ×10, text-h3 ×2, text-body-xs ×15, text-heading-xs ×2. Không có selector tương ứng trong CSS build. Biến --text-body-md/lg được tham chiếu nhưng không khai báo. Token thực là --font-size-body-md/lg. Probe trực tiếp ở body cho md/lg 16px, sm 13px. Giá trị lg trùng 16px chưa chứng minh biến hợp lệ. Dashboard h1 16px ở baseline.

Chưa đo lại contrast toàn bộ. KG-M6-08 Light 2,56:1 là số lịch sử. Giữ OPEN, chờ đo và Owner quyết định nếu cần ngoại lệ. Kiểm thêm portal vì Modal dùng #modal-root bên ngoài AppLayout.

**S6.4b.1a** · [Đối chiếu màu đặc](evidence/sprint6_m4b_design/contrast.csv) từ tokens.css, chưa thêm màu gốc. Trong 72 tổ hợp có 69 đạt ngưỡng và 3 bị loại khỏi thiết kế. Trên surface-hover, chữ action Light 4,445, pressed Dark 4,481 và danger Dark 4,083 đều dưới 4,5. Giữ nền surface dưới link và lỗi. Đo lại computed styles, portal và focus ở 2b, Wheel ở 6c. Bảng ánh xạ §2 Design Direction chưa áp dụng vào code.

## 10. Bàn phím và accessibility

[Probe 375×812 Light](evidence/sprint6_m4b_before/logs/probe.txt). Tại /app, một Tab tới skip link, Enter đưa focus tới main-content. Từ Profiles có dữ liệu, đếm từng click hoặc fill là một thao tác, bỏ qua thời gian đợi và scroll tự động của Playwright.

1. Tạo hồ sơ, điền tên, Tiếp tục, điền ngày, điền giờ, điền địa danh, chọn gợi ý, Hoàn tất (8).
2. Mở dialog và xác nhận tính Placidus (2). API hồ sơ và tính thật, gợi ý địa danh là fixture.
3. Chọn Mars và bấm Đọc diễn giải (2). Focus tới button trong panel. Tổng 12. Đây là đường đi theo hành tinh, chưa có jump link trực tiếp. Cần so cùng điểm xuất phát và phân biệt đường tới heading với mở mục cụ thể.

Zoom 200%, axe toàn bộ trang, NVDA/VoiceOver và biên bản bàn phím Owner còn chờ task 10. Accessibility tree tự động không thay biên bản screen reader.

## 11. Hồi quy chức năng và cache

| Suite | Files / tests đạt | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|---:|
| FE local | 188 / 1 626 | 94,56% | 88,83% | 94,11% | 95,20% |
| BE CI | 114 / 809 | 95,09% | 90% | 97,18% | 95,65% |

Đối chiếu tĩnh tại frontend/src/features. Chưa có query Dashboard để đo Network tại HEAD.

- birth-profile/hooks/query-keys.ts dùng prefix profiles cho danh sách. useCreateBirthProfileMutation và useDeleteBirthProfileMutation invalidate lists. useUpdateBirthProfileMutation invalidate cả lists và detail. Prefix phủ pageSize 3.
- chart/hooks/query-keys.ts dùng prefix charts/list. useCreateNatalChartMutation kiểm user, seed detail và invalidate lists. useChartsQuery giữ dữ liệu trước. QueryClient tắt retry mặc định.
- Xoá profile chỉ invalidate danh sách hồ sơ. backend/prisma/schema.prisma dòng 124 dùng SetNull. Task 3 phải kiểm cache lá số cũ và trường hợp 0 hồ sơ còn lá số, lỗi một khối, cache lạnh/ấm, chuyển tài khoản. Auth logout và xoá tài khoản clear cache. Refresh lỗi loại private queries, giữ knowledge.

## 12. Hồi quy Chart và App shell

- [Shell](../../../../frontend/src/features/chart/ui/ChartViewerShell/ChartViewerShell.tsx) render switch → legend khi có → zoom → wheel. [Legend](../../../../frontend/src/features/chart/ui/ChartWheel/AspectLegend.tsx) và [zoom](../../../../frontend/src/features/chart/ui/ChartWheel/ChartZoomControls.tsx) cùng ở ChartWheel. 6c chỉ wrapper. 6a bảo vệ loading, not-found, forbidden, connection, server, invalid-data, ready.
- [uiStore](../../../../frontend/src/shared/stores/uiStore.ts) giữ sidebarCollapsed và mobileDrawerOpen. [AppLayout](../../../../frontend/src/widgets/app-layout/index.tsx) dùng toggleSidebar/setMobileDrawerOpen. Cả hai link Dashboard đang trỏ /. Chưa sửa menu, focus trap hoặc scroll lock.
- [Default sau build](evidence/sprint6_m4b_before/logs/e2e-default-built.txt) có cả ca thật và fixture. Spec responsive đo panel tại 375×667 là 6 490px với fixture riêng, không thay số đo heading thật tại §8. Unknown birth time và no-house được kiểm trong suite. Chưa xác nhận riêng fixture vĩ độ cao. Không suy luận từ isHouseDataAvailable.

**W09 · Bằng chứng G-C cần thu, NOT VERIFIED.** Thứ tự switch → legend → zoom → Wheel nêu trên là baseline. Lưu log theo lệnh và SHA tại §2, AC tại §3, ảnh cuộn trong viewport tại §7, số đo tại §8 và xác nhận Owner tại §6.

| Task | Kiểm chứng sau triển khai | Trạng thái |
|---|---|---|
| 6a | Bảy trạng thái trang, focus h1 hoặc hash hợp lệ, metadata và engine không cắt | NOT VERIFIED |
| 6b | Ghim/nhả khi đổi kích thước, sidebar, font và nội dung. Jump một chạm, lazy/hash, refresh, Back/Forward, focus không bị che, giữ zoom, lựa chọn và mục mở | NOT VERIFIED |
| 6c | Switch → zoom → Wheel → chú giải → chi tiết khi có. Kiểm nhãn, nét, thứ tự Tab, zoom, diff `ChartWheel/*` rỗng và đo lại KG-M6-08 | NOT VERIFIED |
| 6d | Ảnh đối chiếu qua hành tinh, cusp/góc và góc chiếu. Kiểm dữ liệu, hàng chọn ≥44px, chữ ≥14px, lọc và thiếu nhà | NOT VERIFIED |
| 6e | Nhả ghim trước panel. Một/nhiều mục, hai phần/đơn/thiếu nội dung, disclaimer, focus hai chiều, bản hẹp và không tràn | NOT VERIFIED |
| 6f | Log unit và E2E cô lập, bao phủ thay đổi guard sticky và cỡ chữ, kiểm diff archive F5 rỗng. G-C cần Owner duyệt riêng | NOT VERIFIED |

## 13. SEO, prerender và hydration

[Build](evidence/sprint6_m4b_before/logs/build.txt) đạt KB-P01…11 và LP-P01…06. Sitemap 17 URL, 17 file KB không og:image, neutral index, Landing OG 1200×630, 279 076 B. [Hash 15 Markdown](evidence/sprint6_m4b_before/kb-content.csv) để so 8b. [Báo cáo hydration gốc](evidence/sprint6_m4b_before/logs/hydration-report.json) đạt KB_H01…05, 34 pre-JS, 38 runtime và 2 controls. Bản sao git archive không có metadata Git nên script cảnh báo HEAD và để các trường git null. Đối chiếu SHA bằng PAX và hash báo cáo ở §1. Không tự đóng KG-F6-21.

## 14. Hiệu năng PRELIMINARY

[bundles.csv](evidence/sprint6_m4b_before/bundles.csv) đo file dist/assets sau npm run build, Node zlib.gzipSync mặc định và level 9. So cùng hệ điều hành, phiên bản Node và cột gzipDefault ở 11. Đơn vị byte. Entry 80 785, schemas 55 983, chart 26 202, KB 6 847, Landing 6 911, CSS 14 552 (raw 87 765). Không trộn số đo v1.0 hoặc số kB làm tròn của Vite. Lighthouse thuộc M7.

## 15. Known Gaps

KG-S6-12/13/14/15 chờ implementation, regression và Owner. KG-M6-08 và KG-F6-21 còn mở. Chưa cập nhật registry hay ghi ACCEPTED GAP. npm audit BE được chuyển cho Owner xem xét riêng ngoài phạm vi UI, chưa đánh giá khả năng ảnh hưởng runtime.

## 16. CI URL và SHA

GitHub Actions, truy vấn push với SHA đầy đủ ở §1. Một kết quả, [CI #609](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51974029239), [job Backend](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51974029239/job/160695192459) success. [Trích log có SHA](evidence/sprint6_m4b_before/logs/backend-ci-609.txt). Frontend CI **NOT VERIFIED**. Commit chỉ xoá tài liệu, ngoài paths của frontend-ci.yml. Không lấy run M4 làm run của M4b. SHA mã cuối, CI cuối và SHA evidence chưa có.

S6.4b.1 dùng commit lưu baseline dc6577c9e5726c15bb69790b0adb1546c238d966. CI cho commit này **NOT VERIFIED**. Các lệnh ở §2 là kết quả local.

## 17. EC-S6-09B

Mới là đề xuất. Đã có mốc so trước thay đổi. Các tiêu chí §12.1 về redesign, tính năng, a11y, hồi quy, CI cuối, tài liệu và Owner chưa nghiệm thu. EC-S6-05 vẫn **NOT VERIFIED**. Preview chỉ bật ở lượt test riêng.

## 18. Owner sign-off

Ngày 2026-12-28 (UTC+7), Owner xác nhận S6.4b.0 trong chat và yêu cầu commit baseline rồi thực hiện S6.4b.1. Giữ nguyên các khoảng trống tại §1–17. Cùng ngày, Owner đã xác nhận riêng G1 cho S6.4b.1 và duyệt bổ sung thiết kế W09 (§5). G-C và G-E vẫn **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED**.

## 19. Rủi ro và bàn giao

- [Kiểm tra artifact](evidence/sprint6_m4b_before/logs/verification.txt). Giữ archive F5 và M1–M4 nguyên vẹn, chỉ có plan, Matrix và thư mục before mới tại thời điểm đo.
- Trần chung 30 MB (30 000 000 byte). Bộ before và log đã dùng khoảng 16,7 MB. Trước 10 chọn tập after trong phần còn lại, lưu bản đầy đủ ngoài repo có manifest và xác nhận nơi lưu. Không tự loại ảnh bắt buộc.
- Đã đủ G1 và O-M4B-17 cho 2a. Chưa sửa source. Dừng sau 2a để Owner duyệt trước 2b. Chưa triển khai M5.
