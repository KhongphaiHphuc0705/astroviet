# Sprint 6 M4b · Exit Criteria Evidence Matrix

<a id="current"></a>

## Trạng thái hiện tại · 2027-01-02

| Hạng mục | Kết quả và bằng chứng |
|---|---|
| G-E và EC-S6-09B | **PASS WITH KNOWN GAPS** · Owner xác nhận G-E và đóng M4b ngày 2027-01-02. [Ngoại lệ §17](#17-ec-s6-09b) · [Biên bản §18](#18-owner-sign-off). |
| Mã nguồn cuối | [`7fa0962`](https://github.com/KhongphaiHphuc0705/astroviet/commit/7fa0962da9f7afb872199ae6521192a456b95598) · [Frontend #593](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53120333382) và [Backend #620](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53120333389) đạt. FE 1 684, BE 809, Default 98 đạt và 1 skip, Preview 1 đạt. [Trích log](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/ci.txt). |
| Bằng chứng S6.4b.11–12 | `87cb9a4` · 107 tệp tài liệu và bằng chứng (docs-only), [Backend #621](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53122736379) đạt. SHA đầy đủ tại [§16](#16-ci-url-và-sha). |
| Commit đóng M4b | [`a8c5d8d`](https://github.com/KhongphaiHphuc0705/astroviet/commit/a8c5d8d5b75219f07768e3e5283cc977d5daed9b) trên `dev` · [Backend CI #622](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53271848682) **PASS**, 809/809 test. Frontend CI không được kích hoạt do bộ lọc đường dẫn. Cảnh báo KG-S6-20 còn mở. [Chi tiết §16](#16-ci-url-và-sha). |
| Thiết kế và kiểm thủ công | G1 và các phụ lục, G-A, G-B, G-C, G-D v2 đã duyệt. [P0.1–5](#19-rủi-ro-và-bàn-giao) đạt trong phạm vi ghi nhận, gồm 04B Light/Dark ở 200%. |
| Ngân sách | Entry 77 635 / 82 785 byte gzip, CSS tăng 3 316 / 4 000 byte. KB tăng 17,19%, Owner duyệt riêng cho M4b. [§14](#14-hiệu-năng-preliminary) · [lưu trữ §7](#storage-m4b). |
| Known Gaps | **Đã đóng** KG-S6-12–15 và KG-S6-23. **Đã chấp nhận** KG-M6-08, KG-S6-24 và KG-S6-25. **Chưa xác minh** trình đọc màn hình và Safari iOS. Xem [Registry](Sprint_6_Known_Gaps_Registry.md) và [§15](#15-known-gaps). |
| Bàn giao | [M6/M7](../../../frontend/design/sprint6-m4b/M4b_Handoff.md) kiểm Safari iOS, NVDA/VoiceOver, CI hydration và hiệu năng mạng chậm. EC-S6-05 vẫn NOT VERIFIED. KG-S6-11 vẫn chặn go-live. |

Các số đo ở §1–16 gắn với từng lượt chạy. Tra cứu [nhật ký](#history-m4b), [phê duyệt từng phần](#owner-history) và [checklist cũ](#previous-checks) ở cuối tài liệu.

## 1. Baseline, SHA và môi trường

**W10/W17 · `7fa0962da9f7afb872199ae6521192a456b95598`.** [Đối chiếu 5/5 blob Git](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/source-check.txt) với SHA-256 cột sha256LF của [bản thử](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/source.csv) sau lint-staged. Commit chỉ thay đổi Settings, router và test. Giữ nguyên ChartWheel, backend, workflow và dependency. Báo cáo local giữ SHA cha cùng trạng thái workspace khi đo.

**KG-S6-23 · mã nguồn tại mốc `6e2b915`.** [Commit](https://github.com/KhongphaiHphuc0705/astroviet/commit/6e2b915e843658e82dce98da3cc20b859a85dee3) trên `dev` có đúng [3 tệp](evidence/sprint6_m4b_regression/11/kg23/source.csv) đã thử trên bản sao `b80f7f1`. [Kiểm tra sau hook](evidence/sprint6_m4b_regression/11/kg23/source-check.txt) xác nhận SHA-256 workspace khớp bản thử, nội dung Git khớp sau chuẩn hóa LF (`router.tsx` dùng CRLF tại máy). §16 ghi CI đúng commit. Đây là mốc trước commit bằng chứng 11–12.

**11–12 trước tối ưu.** Baseline `aadd75108aaaf9d040bb372d75561ab1067fc5c6`. S6.4b.9 `9dbd6a5618c82387a0f9fcea1a83aa830e3867cc`. S6.4b.10 và SHA đã push `b80f7f1586754ed4c8a5750f5353fd5a2d7d333f` trên dev. Tại thời điểm đó S6.4b.11–12 chưa có SHA evidence. Xem §16 cho bản đã commit. Bản sao cô lập Windows 11, Node 22.18.0, npm 10.9.3, Chromium 161.0.8219.4. CI Ubuntu 24.04, Node 22.23.5, PostgreSQL 16, thời gian UTC. [Điều kiện tái tạo](evidence/sprint6_m4b_regression/11/README.md).

**6a · 2026-12-31 (UTC+7).** G1 + phụ lục W09, 2b và G-B đã hoàn tất. Bản sao cô lập từ `git archive` của `dev` tại `656fa8d44c18280eed8fdc9219954d253f966468` cùng [5 file frontend thay đổi](evidence/sprint6_m4b_regression/6a/source.csv) đã đối chiếu SHA-256. Windows, Node 22.18.0, npm 10.9.3, Chromium 161.0.8219.4, CI=true cục bộ, consent preview tắt. API localhost:3000, site localhost:5173, đo giao diện trên localhost:5182.

**Task 5.** Trên dev sau 71dddef, tiếp tục dùng bản sao cô lập của frontend và backend §2, đối chiếu SHA-256 cả 9 file frontend thay đổi. Các truy vấn thực hiện trong Chromium 161, CI=true và preview consent tắt. API test cổng 3000, Vite 5173. [PostgreSQL 16 thử nghiệm cổng 55975](evidence/sprint6_m4b_regression/5/logs/5-deploy.txt), [seed 252](evidence/sprint6_m4b_regression/5/logs/5-seed.txt). Phép đo với fixture tách riêng ở cổng 5182. Lượt E2E thứ hai dùng [55976](evidence/sprint6_m4b_regression/5/logs/5-final-deploy.txt) và [seed](evidence/sprint6_m4b_regression/5/logs/5-final-seed.txt), lượt độc lập dùng [55977](evidence/sprint6_m4b_regression/5/logs/5-solo-deploy.txt) và [seed](evidence/sprint6_m4b_regression/5/logs/5-solo-seed.txt). Mỗi lượt một DB tạm mới. API thử nghiệm báo thiếu openapi.json, không ảnh hưởng các endpoint đã kiểm. Đã dừng server và container tạm.

**4a–4c.** Bản thử cô lập từ task 3 trên dev cộng các thay đổi frontend ở source.csv. Đã so SHA-256 giữa workspace và bản thử. Cùng Node, npm, dependencies và backend với §2 task 3. Chromium 161.0.8219.4, CI=true, preview consent tắt. PostgreSQL 16 cục bộ cổng 55974, [7 migration](evidence/sprint6_m4b_regression/4a-4c/logs/4-deploy.txt), [seed 252](evidence/sprint6_m4b_regression/4a-4c/logs/4-seed.txt). API 3000, Vite 5173 cho E2E. Đo UI riêng cổng 5182 với dữ liệu giả. Đã dừng môi trường thử.

Task 3 dùng [source.csv](evidence/sprint6_m4b_regression/3/source.csv) trên commit nhóm 2b–2d ghi ở Phụ lục A. Các số liệu sau thuộc baseline.

- `dev` và ref local `origin/dev` cùng `aadd75108aaaf9d040bb372d75561ab1067fc5c6`. Trước khi chạy, `git status -sb` chỉ báo plan M4b untracked. Không fetch, commit, push hay PR. [Provenance của bản sao](evidence/sprint6_m4b_before/logs/provenance.txt).
- Dùng `git archive HEAD` rồi giải nén ngoài working tree. Đối chiếu PAX comment với SHA trên. Trong log, `<sandbox>` là thư mục tạm, cwd là frontend/ hoặc backend/ tương ứng. Các spec có thể đọc/ghi artifact cũ nên mọi lần E2E chạy tại bản sao. Kiểm tra diff repo gốc sau chạy ở §19.
- Windows 10.0.26300, PowerShell 7.7, Node 22.18.0, npm 10.9.3, Playwright 1.66.1, Chromium Headless Shell 161.0.8219.4 (1260). Cài từ lockfile, HUSKY=0. npm cảnh báo engine của jsdom, undici và w3c-xmlserializer. Lần sau ưu tiên Node 22.22.2+ trong dòng 22.
- Cổng 5432 đang có container khác. PostgreSQL 16.14 tạm bind 127.0.0.1:55943, DB astroviet_e2e riêng, 7 migrations và seed 252 nội dung. NODE_ENV=test, giới hạn request tắt như CI. Vite/API 5173/3000 cho E2E, 5188/3036 và 5192/3037 cho ảnh và phép đo bổ sung. Dữ liệu sinh, tài khoản và thời gian đều là mẫu. Đã dừng server và container tạm.
- Các lệnh dưới dùng môi trường và SHA này trừ job BE ở §16. Log có mốc giờ, dòng lệnh, cwd và exit. Chuẩn hoá đường dẫn cá nhân, mã màu terminal và khoảng trắng cuối dòng. Script chụp/đo dùng một lần bên ngoài repo, xem quy trình §7–10.

## 2. Lệnh và kết quả thực chạy

**Sau sửa W10/W17 · 2027-01-01.** [Lệnh và kết quả](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/tests.txt) · [phương pháp đo](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/README.md) · [xác minh](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt). Chạy trên workspace có thay đổi, tách khỏi lượt đầu ngay dưới. Format lần đầu quét cả output tạm của hydration, kiểm lại sau khi script tự dọn đã đạt. Dùng PostgreSQL tạm, có 252 mục diễn giải, tài khoản thử riêng. Backend và DB thử đã dừng.

**P0.2–3 · 2027-01-01.** Chạy `node measure.mjs <frontend>` và `node verify-ui.mjs <frontend>` trên [build KG-S6-23](evidence/sprint6_m4b_regression/11/kg23/README.md). [Điều kiện, lượt thử và cách đo](evidence/sprint6_m4b_accessibility/pre-ge/README.md) · [đối chiếu nguồn, số lượng và SHA-256](evidence/sprint6_m4b_accessibility/pre-ge/verification.txt). Windows, Chromium 161, Node 22.18.0, PostgreSQL 16 tạm, 7 migration và 252 mục diễn giải. Hai lệnh hoàn tất. Kết quả theo từng ngưỡng ở §8–10. Không chạy lại toàn suite, CI hoặc hydration trong lượt đo này.

### KG-S6-23 · Kết quả sau sửa local

[Nhật ký và cách tái tạo](evidence/sprint6_m4b_regression/11/kg23/README.md) · [đối chiếu hash](evidence/sprint6_m4b_regression/11/kg23/verification.txt). PASS format, lint, typecheck, build, prerender, hydration và ngân sách gzip. [Vitest lượt đầu](evidence/sprint6_m4b_regression/11/kg23/coverage-initial.txt) 1 682 đạt, KB-U-route-4 không tìm thấy heading trong 5 giây khi chạy đồng thời với E2E. Giữ timeout. [Router chạy riêng](evidence/sprint6_m4b_regression/11/kg23/router-final.txt) 30/30 đạt. [Coverage chạy lại toàn bộ](evidence/sprint6_m4b_regression/11/kg23/coverage-final.txt) **191/191 tệp, 1 683/1 683 test đạt**. Statements 93,56%, branches 88,43%, functions 93,76%, lines 94,36%. E2E Default và Preview xem §11, bao gồm lượt timeout và chạy lại riêng.

### 11 · Hồi quy trước tối ưu trên b80f7f1

| Phạm vi | Lệnh và log | Kết quả |
|---|---|---|
| FE local | [npm ci](evidence/sprint6_m4b_regression/11/install.txt) · [format:check](evidence/sprint6_m4b_regression/11/format-check.txt) · [lint](evidence/sprint6_m4b_regression/11/lint.txt) · [typecheck](evidence/sprint6_m4b_regression/11/typecheck.txt) | PASS, exit 0. Cảnh báo engine local. |
| Full regression | [npm run test](evidence/sprint6_m4b_regression/11/test.txt) · [test:coverage](evidence/sprint6_m4b_regression/11/test-coverage.txt) | PASS, exit 0, 191/191 file và 1 683/1 683 test mỗi lượt. jsdom vẫn cảnh báo canvas và scrollTo. |
| Bản sạch | [build](evidence/sprint6_m4b_regression/11/clean-build.txt) · [verify:hydration](evidence/sprint6_m4b_regression/11/clean-hydration.txt) | PASS, exit 0. Dùng lượt tuần tự sau khi loại hai lượt chạy chồng lỗi khóa Vite và ENOENT. Giữ cả log lỗi trong [nhật ký](evidence/sprint6_m4b_regression/11/README.md). |
| CI cần backend | [Default, Preview, BE coverage](evidence/sprint6_m4b_regression/11/ci.txt) | PASS §11 và §16. Dùng backend và DB thật trong CI. |
| npm audit --omit=dev --audit-level=high | [FE](evidence/sprint6_m4b_regression/11/audit-frontend.txt) · [BE](evidence/sprint6_m4b_regression/11/audit-backend.txt) | FE PASS 0. BE FAIL exit 1, KG-S6-20 có 4 high và 1 moderate. Workflow chỉ cảnh báo. |
| 12 · docs | [grep, diff và kiểm liên kết](evidence/sprint6_m4b_regression/11/docs-check.txt) | Xem §3, không thay ứng dụng hoặc CI. |

**S6.4b.10.** [Quy trình và giới hạn](evidence/sprint6_m4b_accessibility/summary.md) · [48/48 Vitest](evidence/sprint6_m4b_accessibility/unit.txt) · [16/16 Playwright KB](evidence/sprint6_m4b_accessibility/e2e.txt) · [56 phép đo không JS](evidence/sprint6_m4b_accessibility/measure.txt). Bản thử frontend trên 2e896bd + 9–10, trước hook định dạng. W11/W12 nền phủ toàn bộ main, nội dung giữ giới hạn riêng. Tăng tương phản chú thích chọn góc chiếu W09.

**S6.4b.9 · 2026-12-31.** Bản thử cô lập trên 2e896bd cùng phần sửa 9–10. [32/32 test trên 2 file](evidence/sprint6_m4b_accessibility/legal-router.txt) qua, gồm W14–17. Đối chiếu nội dung JSX chuẩn hóa ba file Legal trước và sau, không có chênh lệch. Kiểm tra liên kết, banner, phiên bản và robots riêng bằng test. Các kết quả tổng hợp ở mốc 10–11.

### S6.4b.6a · W09 · 2026-12-31 (UTC+7)

- [Cài đặt](evidence/sprint6_m4b_regression/6a/logs/install.txt) bằng `npm ci` trong bản sao frontend và backend. Cảnh báo EBADENGINE của jsdom, undici và w3c-xmlserializer trên Node hiện tại. Không sửa lockfile. [Format](evidence/sprint6_m4b_regression/6a/logs/format.txt), [lint](evidence/sprint6_m4b_regression/6a/logs/lint.txt), [typecheck](evidence/sprint6_m4b_regression/6a/logs/typecheck.txt) và [build + prerender](evidence/sprint6_m4b_regression/6a/logs/build.txt) đều exit 0.
- [Vitest theo phạm vi](evidence/sprint6_m4b_regression/6a/logs/target.txt) qua 137/137 trên 10 file. [Lượt đầu](evidence/sprint6_m4b_regression/6a/logs/initial-target.txt) 136/137 do PG-05 vẫn kiểm h3. Đã sửa assertion sang h2 ngay sau h1 và chạy lại toàn bộ nhóm.
- [E2E chart.spec.ts](evidence/sprint6_m4b_regression/6a/logs/chart-e2e.txt) qua 17/17, retries=0. Backend thật, [migrate](evidence/sprint6_m4b_regression/6a/logs/deploy.txt) và [seed 252/252](evidence/sprint6_m4b_regression/6a/logs/seed.txt) trên PostgreSQL 16 riêng cổng 55978, GeoNames theo mock trong spec. API báo thiếu openapi.json, không cản trở kiểm thử. Lượt đầu chạy chồng thời gian với build.
- [npm run test -- --maxWorkers=4](evidence/sprint6_m4b_regression/6a/logs/test.txt) qua 1 666/1 666 test trên 190 file trong 352,20 giây, thêm hai test so với task 5. Log gom 102 cảnh báo canvas và 5 cảnh báo scrollTo của jsdom.
- [Lượt chart.spec.ts sau build và Vitest](evidence/sprint6_m4b_regression/6a/logs/chart-e2e-final.txt) qua 17/17 (`26,0s`), retries=0, [migrate](evidence/sprint6_m4b_regression/6a/logs/deploy-final.txt) và [seed lại 252/252](evidence/sprint6_m4b_regression/6a/logs/seed-final.txt) trên PostgreSQL 16 tạm cổng 55979 (`NODE_ENV=test`). Đã dừng API và container thử nghiệm.
- [Chụp trước](evidence/sprint6_m4b_regression/6a/logs/before.txt) 12 ảnh và [sau](evidence/sprint6_m4b_regression/6a/logs/final.txt) đủ 42 ảnh trong một lượt mặc định sau khi refactor hàng tiêu đề ngang (nút primary “Hồ sơ sinh” bên phải `h1`) và căn phải phiên bản engine theo Figma (giữ [extra.txt](evidence/sprint6_m4b_regression/6a/logs/extra.txt) là log lượt chụp trung gian trước refactor tiêu đề). Trên Chromium với API mô phỏng, khác với E2E ở trên; fixture 500 dùng INTERNAL_SERVER_ERROR như S6, ghi reportError do mã chưa ánh xạ và hiển thị thông báo dự phòng hiện có. Xem số đo §8–10.

### S6.4b.5 · W08 · 2026-12-30 (UTC+7)

- [format:check](evidence/sprint6_m4b_regression/5/logs/5-format.txt), [lint](evidence/sprint6_m4b_regression/5/logs/5-lint.txt), [typecheck](evidence/sprint6_m4b_regression/5/logs/5-typecheck.txt) và [build](evidence/sprint6_m4b_regression/5/logs/5-build.txt) đều exit 0.
- [Vitest theo phạm vi](evidence/sprint6_m4b_regression/5/logs/5-target.txt) qua 41/41 trên 3 file gồm trang W08, ChartList và hàm tra nhãn. [Chromium với dữ liệu tổng hợp](evidence/sprint6_m4b_regression/5/logs/5-probe.txt) qua 96/96 phép đo sau khi sửa fixture thu hẹp tổng từ 13 xuống 4 cho cả hai trang.
- [Lượt E2E đầu](evidence/sprint6_m4b_regression/5/logs/5-e2e-first-excerpt.txt) có 90 PASS, 1 skip, 1 lỗi. Tám bước chart-list số 9–16 qua. Ca Kiến thức số 68 kiểm 15 bài vượt 30 giây. Giữ nguyên timeout, spec và mã Kiến thức.
- [Lượt thứ hai](evidence/sprint6_m4b_regression/5/logs/5-e2e-second-excerpt.txt) cũng 90 PASS, 1 skip và 1 timeout ở cùng ca khi Vitest đang chạy. [npm run test](evidence/sprint6_m4b_regression/5/logs/5-test.txt) hoàn tất 1 664/1 664 trên 190 file trong 1 031,22 giây. Log gom cảnh báo jsdom getContext và scrollTo theo số lần.
- [npm run test:e2e -- --reporter=list --retries=0](evidence/sprint6_m4b_regression/5/logs/5-solo-e2e.txt) chạy riêng sau Vitest, cùng build và cùng timeout. 91 PASS, 0 lỗi, 1 skip trong 3,6 phút. Kiểm tra 15 bài qua trong 12,3 giây. Test 88 (consent preview) được bỏ qua đúng cấu hình mặc định. Log trích đủ kết quả 92 ca. Tải đồng thời có thể ảnh hưởng thời gian, chưa xác định nguyên nhân duy nhất.

### S6.4b.4a–4c · 2026-12-30 (UTC+7)

| Phạm vi | Lệnh, log | Kết quả |
|---|---|---|
| 4a | [Profiles](evidence/sprint6_m4b_regression/4a-4c/logs/4a-target.txt) · [format](evidence/sprint6_m4b_regression/4a-4c/logs/4a-format.txt) · [lint](evidence/sprint6_m4b_regression/4a-4c/logs/4a-lint.txt) · [types](evidence/sprint6_m4b_regression/4a-4c/logs/4a-typecheck.txt) | 19/19, kiểm tra tĩnh đạt |
| 4b | [Form, địa danh, tạo/sửa](evidence/sprint6_m4b_regression/4a-4c/logs/4b-target.txt) · [format](evidence/sprint6_m4b_regression/4a-4c/logs/4b-format.txt) · [lint](evidence/sprint6_m4b_regression/4a-4c/logs/4b-lint.txt) · [types](evidence/sprint6_m4b_regression/4a-4c/logs/4b-typecheck.txt) | 31/31, kiểm tra tĩnh đạt. Cảnh báo act ở lượt này không còn trong lượt nhóm. |
| 4c và hồi quy nhóm | [Profiles, form, dialog, Modal, AppLayout](evidence/sprint6_m4b_regression/4a-4c/logs/4c-target.txt) · [format](evidence/sprint6_m4b_regression/4a-4c/logs/4c-format.txt) · [lint](evidence/sprint6_m4b_regression/4a-4c/logs/4c-lint.txt) · [types](evidence/sprint6_m4b_regression/4a-4c/logs/4c-typecheck.txt) | 105/105 trên 10 file. Các tập test có phần trùng. Có log lỗi mạng và phản hồi lỗi giả lập. |
| Frontend | [npm run build](evidence/sprint6_m4b_regression/4a-4c/logs/4-build.txt) · [npm run test](evidence/sprint6_m4b_regression/4a-4c/logs/4-test.txt) | Build và prerender đạt. Vitest 1 662/1 662, 190 file, 852,11 giây. jsdom cảnh báo getContext và scrollTo. |
| UI | [Probe](evidence/sprint6_m4b_regression/4a-4c/logs/4-probe.txt) · [Tab và zoom](evidence/sprint6_m4b_regression/4a-4c/logs/4-tab.txt) | Xem §7–10. Script tạm ở bản sao thử nghiệm. |
| Chromium + API thật | [CRUD 4/4](evidence/sprint6_m4b_regression/4a-4c/logs/4-journey.txt) · [lượt đầu toàn bộ](evidence/sprint6_m4b_regression/4a-4c/logs/4-e2e-first-excerpt.txt) · [npm run test:e2e -- --reporter=list --retries=0](evidence/sprint6_m4b_regression/4a-4c/logs/4-e2e-final.txt) | Lượt đầu 2 lỗi selector. Lượt cuối 91 PASS, 0 lỗi, 1 skip trong 4,8 phút. Test 88 chỉ dùng khi bật đồng bộ consent preview. |
| Sau khi sửa hai spec | [npm run format:check](evidence/sprint6_m4b_regression/4a-4c/logs/4-final-format.txt) · [npm run lint](evidence/sprint6_m4b_regression/4a-4c/logs/4-final-lint.txt) · [npm run typecheck](evidence/sprint6_m4b_regression/4a-4c/logs/4-final-typecheck.txt) | Cả ba exit 0. |

Lượt đầu của chart S2.2 và interpretation B2 tìm “Giờ sinh *” sau khi bỏ chọn biết giờ. Hai spec nay kiểm textbox “Giờ sinh” disabled và accessible description, vẫn kiểm payload. Lượt cuối qua số 28 và 54. Chỉ đổi hai spec Playwright sau build, không đổi mã mà Vitest và probe đã kiểm.

### S6.4b.3 · Dashboard · 2026-12-30 (UTC+7)

**Bổ sung sau review.** Dùng gradient Auth theo theme, chỉ trên main của trang đã redesign có data-app-backdrop. Duy trì quy tắc này cho các trang App tiếp theo. Đã đọc metadata [W02](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=115-7723), Figma Starter giới hạn lượt lấy render. [51 test](evidence/sprint6_m4b_regression/3/logs/gradtest.txt), [build](evidence/sprint6_m4b_regression/3/logs/gradbuild.txt) và [60 phép đo](evidence/sprint6_m4b_regression/3/logs/gradient.txt) qua sau thay đổi, xác nhận header, aside và footer không có background-image. Chụp lại 24 ảnh. Log gốc bên dưới và bảng màu nền phẳng §9 thuộc lượt trước gradient.

Đã duyệt G1, D-M4B-02/03 và 2c. Dùng bản sao cô lập của `2db1663` với 7 file ở §1 đối chiếu SHA-256. Node 22.18.0, npm 10.9.3, [npm ci](evidence/sprint6_m4b_regression/3/logs/ci.txt), HUSKY=0 trong bản sao. Cảnh báo engine của jsdom, undici và w3c-xmlserializer vẫn còn. Backend từ bản sao nhóm 2, không đổi giữa hai SHA. PostgreSQL 16 thử nghiệm cổng 55965, [7 migrations](evidence/sprint6_m4b_regression/3/logs/db.txt), [seed 252](evidence/sprint6_m4b_regression/3/logs/seed.txt), API cổng 3000 và Vite 5173 trên máy cục bộ. CI=true, preview consent tắt.

| Phạm vi | Bằng chứng | Kết quả |
|---|---|---|
| Frontend | [format:check](evidence/sprint6_m4b_regression/3/logs/format.txt) · [lint](evidence/sprint6_m4b_regression/3/logs/lint.txt) · [typecheck](evidence/sprint6_m4b_regression/3/logs/typecheck.txt) · [build](evidence/sprint6_m4b_regression/3/logs/build.txt) | PASS, exit 0 |
| Component W02 | [npm run test -- src/pages/app/page.test.tsx --reporter=verbose](evidence/sprint6_m4b_regression/3/logs/target.txt) | 11/11 PASS, gồm axe ở trạng thái trống và mutation thực với MSW |
| E2E W02, backend thật | [Playwright Chromium, retries=0](evidence/sprint6_m4b_regression/3/logs/network.txt) | PASS, đăng ký → đăng nhập → trống → tạo → thấy hồ sơ → xoá → trống. Chỉ giả lập gợi ý địa danh. Đã sửa selector Xóa theo tên truy cập đầy đủ sau timeout lượt đầu và chạy lại sau build. |
| Đo trên Chromium | [Lượt chụp và phép đo](evidence/sprint6_m4b_regression/3/logs/capture.txt) · [60 mẫu](evidence/sprint6_m4b_regression/3/responsive.csv) | PASS, API giả lập để kiểm soát tải, lỗi, 401 và đổi tài khoản |
| Nhóm G-A, backend thật | [npm run test:e2e -- --reporter=list](evidence/sprint6_m4b_regression/3/logs/e2e.txt) | 91 PASS trong 5 phút, gồm W02 số 34. Một skip đúng điều kiện, registration-consent số 88 cần bật preview đồng bộ. |
| Điều hướng trong main | [Tab, Shift+Tab, Enter](evidence/sprint6_m4b_regression/3/logs/focus.txt) | PASS Chromium với API giả lập, 6 trường hợp |
| Toàn bộ Vitest frontend | [npm run test](evidence/sprint6_m4b_regression/3/logs/test.txt), VITEST_MAX_WORKERS=4 | 190/190 file, 1 655/1 655 test PASS, 697,64 giây, exit 0. Còn cảnh báo jsdom về canvas và scrollTo. |

### S6.4b.2b–2d · Lượt chạy 2026-12-29, đối chiếu lại 2026-12-30 (UTC+7)

G1, D-M4B-05/06/17 và phê duyệt 2a đã có. Từ commit 2a, dùng ba bản sao tích luỹ với fixture content cùng SHA. Trong log, `<work>/clean` chứa FE 2b và BE dùng chung, `<work>/2c` và `<work>/2d` chứa FE tương ứng. [Hash 11 file](evidence/sprint6_m4b_regression/2b-2d/source.csv) khớp từng byte giữa workspace và bản 2d đã test. Node 22.18.0, npm 10.9.3, CI=true cục bộ, HUSKY=0. Cài từ lockfile bằng npm ci, giữ nguyên cảnh báo engine của jsdom và undici.

| Bước | Cài đặt | Kiểm tra tĩnh, cả ba exit 0 | Targeted | npm test, 189 file mỗi lượt |
|---|---|---|---|---|
| 2b | [ci](evidence/sprint6_m4b_regression/2b-2d/logs/frontend-ci.txt) | [format:check](evidence/sprint6_m4b_regression/2b-2d/logs/2b-format.txt) · [lint](evidence/sprint6_m4b_regression/2b-2d/logs/2b-lint.txt) · [typecheck](evidence/sprint6_m4b_regression/2b-2d/logs/2b-typecheck.txt) | [57/57](evidence/sprint6_m4b_regression/2b-2d/logs/2b-target.txt) | [1 636/1 636](evidence/sprint6_m4b_regression/2b-2d/logs/2b-test.txt) |
| 2c | [ci](evidence/sprint6_m4b_regression/2b-2d/logs/2c-ci.txt) | [format:check](evidence/sprint6_m4b_regression/2b-2d/logs/2c-format.txt) · [lint](evidence/sprint6_m4b_regression/2b-2d/logs/2c-lint.txt) · [typecheck](evidence/sprint6_m4b_regression/2b-2d/logs/2c-typecheck.txt) | [24/24](evidence/sprint6_m4b_regression/2b-2d/logs/2c-target.txt) | [1 642/1 642](evidence/sprint6_m4b_regression/2b-2d/logs/2c-test.txt) |
| 2d | [ci](evidence/sprint6_m4b_regression/2b-2d/logs/2d-ci.txt) | [format:check](evidence/sprint6_m4b_regression/2b-2d/logs/2d-format.txt) · [lint](evidence/sprint6_m4b_regression/2b-2d/logs/2d-lint.txt) · [typecheck](evidence/sprint6_m4b_regression/2b-2d/logs/2d-typecheck.txt) | [65/65](evidence/sprint6_m4b_regression/2b-2d/logs/2d-target.txt) | [1 644/1 644](evidence/sprint6_m4b_regression/2b-2d/logs/2d-test.txt) |

Tất cả lượt cuối exit 0. 2b và 2d giới hạn 4 worker, 2c chạy 3 worker với pool threads. Có cảnh báo jsdom canvas/scrollTo và một cảnh báo khi dừng worker ChartViewerShell ở 2c. Không tăng timeout hay loại test. 2d đã sửa [cảnh báo ESLint về ref](evidence/sprint6_m4b_regression/2b-2d/logs/2d-lint-initial.txt) bằng cách lưu phần tử gọi khi kích hoạt bẫy focus. [File chẩn đoán tạm](evidence/sprint6_m4b_regression/2b-2d/logs/2d-lint-debug.txt) chỉ tồn tại trong bản sao và đã đưa ra ngoài trước lượt cuối.

- Default Contract dùng [backend thật](evidence/sprint6_m4b_regression/2b-2d/logs/backend-ci.txt), [Prisma generate](evidence/sprint6_m4b_regression/2b-2d/logs/be-prisma-generate.txt), [7 migration](evidence/sprint6_m4b_regression/2b-2d/logs/be-prisma-deploy.txt), [seed 252/252](evidence/sprint6_m4b_regression/2b-2d/logs/be-prisma-seed-content.txt) và [BE build](evidence/sprint6_m4b_regression/2b-2d/logs/be-build.txt). PostgreSQL 16 riêng, API localhost:3000, CORS localhost:5173, rate limit và consent preview tắt ở môi trường test. Dữ liệu tài khoản tổng hợp.
- [FE build](evidence/sprint6_m4b_regression/2b-2d/logs/2d-build.txt) kết thúc 21:18:41, PRERENDER OK, non-strict, sitemap 17 URL. [npm run test:e2e -- --reporter=list](evidence/sprint6_m4b_regression/2b-2d/logs/2d-e2e.txt) sau build, Chromium 161, 1 worker, 90 đạt, 0 lỗi, 1 bỏ qua đúng điều kiện `registration-consent.spec.ts`. Không tính lượt Preview riêng. Các lượt layout trước build chỉ dùng để chẩn đoán.

### S6.4b.0 · Số liệu baseline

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
- Hai ảnh được render từ bảng Markdown bằng Playwright/Chromium. Sơ đồ dùng cho duyệt thiết kế. Xem số đo sau triển khai ở §8–10.

### S6.4b.2a · Kiểm tra local ngày 2026-12-29

G1 đã duyệt, O-M4B-17 đã chốt. Base `075ab2d7da1cece19e3bdf5bfff6ae2b7365e48a` trên dev. Bản sao từ git archive, thêm fixture `backend/prisma/content` cùng SHA cho test hợp đồng. Bản sau gồm 19 file frontend chưa commit. [Hash và đối chiếu source](evidence/sprint6_m4b_regression/2a/source.txt) bao gồm cả test mới. Node 22.18.0, npm 10.9.3, HUSKY=0, CI=true tại máy, preview consent tắt. API loopback cổng 3036, VITE_SITE_URL=https://astroviet.vn chỉ dùng làm đầu vào build.

| Phạm vi | Lệnh và log | Kết quả |
|---|---|---|
| Cài đặt | [npm ci --prefer-offline --no-audit --no-fund](evidence/sprint6_m4b_regression/2a/logs/ci-online.txt) | 667 package. Cảnh báo engine như §1 |
| Guard | [Ca âm](evidence/sprint6_m4b_regression/2a/logs/verified-negative.txt) · [npm test -- src/app/styles/typography-utilities.test.ts](evidence/sprint6_m4b_regression/2a/logs/verified-guard.txt) | Exit 1 đúng dự kiến khi thêm `md:text-heading-missing text-h3` trong file tạm ở src. Xoá probe, 5/5 đạt, exit 0 |
| Nhóm FE | [format:check](evidence/sprint6_m4b_regression/2a/logs/verified-format.txt) · [lint](evidence/sprint6_m4b_regression/2a/logs/verified-lint.txt) · [typecheck](evidence/sprint6_m4b_regression/2a/logs/verified-typecheck.txt) | Exit 0 cả ba |
| FE | [npm test -- --maxWorkers=4](evidence/sprint6_m4b_regression/2a/logs/verified-test.txt) | Exit 0, 189/189 file, 1 631/1 631 test (+5 so với G1). Cảnh báo jsdom canvas và scrollTo |
| Build | [npm run build trước](evidence/sprint6_m4b_regression/2a/logs/refresh-buildbaseline.txt) · [sau](evidence/sprint6_m4b_regression/2a/logs/verified-build.txt) | Exit 0 cả hai, PRERENDER OK, non-strict |
| Chromium | [Capture trước](evidence/sprint6_m4b_regression/2a/logs/refresh-before.txt) · [sau](evidence/sprint6_m4b_regression/2a/logs/verified-after.txt) | Exit 0 cả hai. Dữ liệu mô phỏng riêng trong trình duyệt, xem §7 |

Các lần thử trước trong [thư mục log](evidence/sprint6_m4b_regression/2a/logs/) được giữ để truy vết. Hai domain mẫu bị KB-P06/08 từ chối. Typecheck phát hiện kiểu đường dẫn có thể là Buffer, đã chỉ định UTF-8. Prettier đòi sắp xếp lại class trong Wheel nếu thêm heading-xs vào thang utility. Cách xử lý ở §9 giữ nguyên Wheel và cấu hình Prettier. [Lượt test đầu](evidence/sprint6_m4b_regression/2a/logs/after-test.txt) thiếu fixture và không tìm được heading KB-U-route-4 trong hạn chờ. Đã phục hồi fixture trong bản sao, giới hạn bốn worker, giữ nguyên timeout và assertion.

## 3. AC theo task

| Task và tiêu chí | Kết quả và phạm vi xác minh |
|---|---|
| 11 · test không giảm, kiểm cả hai hợp đồng, CI đúng mã | PASS §11 và §16 trên `7fa0962`. FE 1 684, BE 809, E2E Default và Preview đều đạt. |
| 11 · SEO, prerender, hydration | PASS §13. Owner xác nhận báo cáo sau sửa W10/W17 ngày 2027-01-01. |
| 11 · bảng bundle, Landing độc lập | PASS §14. Owner duyệt bản sửa KG-S6-23 ngày 2027-01-01. |
| 12 · đặc tả khớp hiện thực, kiểm phạm vi | PASS [đối chiếu](evidence/sprint6_m4b_regression/11/docs-check.txt) cho các hàng liên quan. UI §11/13, Design System §17, Architecture §4/5/6/10, Sprint 6 v1.6 D-S6-21 và EC-S6-09B. |
| 12 · Matrix, lịch sử, Registry và bàn giao | 19 mục và [bàn giao](../../../frontend/design/sprint6-m4b/M4b_Handoff.md). Giữ lịch sử, bổ sung kết quả ở trên. PASS ghi disposition §15. Owner đóng 5 gap. Owner xác nhận G-E tại §18. |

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
| 1c · W03/W08 | [G1 Amendment](../../../frontend/design/sprint6-m4b/G1_Amendment_W03_W08.md) · [W03](../../../frontend/design/sprint6-m4b/Wireframes.md#w03-profiles) và [W08](../../../frontend/design/sprint6-m4b/Wireframes.md#w08-charts) thay bố cục lưới cũ. | PASS · Owner duyệt thiết kế |
| 1c · W11 | [G1 Amendment](../../../frontend/design/sprint6-m4b/G1_Amendment_W11.md) và [wireframe W11](../../../frontend/design/sprint6-m4b/Wireframes.md#w11-library) · Lưới 3→2→1 và P0/P1 | PASS · Owner duyệt thiết kế |
| 1c · W12/W14–16 | [G1 Amendment](../../../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md) · Cung ở hai góc, hiệu ứng trang đọc và [thang chữ W16](../../../frontend/design/sprint6-m4b/Design_Direction.md#w16-type) | PASS · Owner duyệt thiết kế |
| 4a · W03 | [Danh sách](evidence/sprint6_m4b_regression/4a-4c/logs/4a-target.txt) · [bố cục](evidence/sprint6_m4b_regression/4a-4c/responsive.csv) · [Tab](evidence/sprint6_m4b_regression/4a-4c/logs/4-tab.txt) · §8–11 | PASS local · Owner đã duyệt |
| 4b · W04/W05 | [Form hai bước](evidence/sprint6_m4b_regression/4a-4c/logs/4b-target.txt) · [hồi quy](evidence/sprint6_m4b_regression/4a-4c/logs/4c-target.txt) · §7–11 | PASS local · Owner đã duyệt |
| 4c · W06/W07 | [Dialog](evidence/sprint6_m4b_regression/4a-4c/logs/4c-target.txt) · [E2E](evidence/sprint6_m4b_regression/4a-4c/logs/4-e2e-final.txt) · §10–11 | PASS local · Owner đã duyệt |
| 5 · W08 | [41 test](evidence/sprint6_m4b_regression/5/logs/5-target.txt) · [số đo](evidence/sprint6_m4b_regression/5/responsive.csv) · §7–12. Đối chiếu W03 sau 4a. | PASS local · Owner đã duyệt task 5 · G-B hoàn tất |
| 6a · W09 | [Component](evidence/sprint6_m4b_regression/6a/logs/target.txt) · [số đo](evidence/sprint6_m4b_regression/6a/geometry.csv) · §7–10, §12 | PASS local · G-C đã duyệt |
| 6b–6f | a63ff60, 608b328, 8572633, 376d04c, fcc7fc3. [42 ảnh](evidence/sprint6_m4b_regression/G-C/manifest.csv), số đo §8 và kiểm thủ công §10 | PASS G-C, giới hạn §8 |
| 7 · W10 | 4a65347, vùng nguy hiểm và khôi phục focus §10. E2E xoá tài khoản kiểm riêng tại 11 | PASS thủ công |
| 8a · W11 | 2e896bd và sửa nền tại 10. Lọc, lưới 3/2/1, 320px, focus, no-JS §2 | PASS local, xác nhận hydration riêng |
| 10 | Kiểm thị giác §6–7, responsive §8, tương phản §9 và thủ công §10 | PASS trong phạm vi biên bản, NVDA/VoiceOver NOT VERIFIED |
| 8b · W12 | 2e896bd và sửa nền tại 10. [Kiểm cung, điều hướng](evidence/sprint6_m4b_accessibility/e2e.txt) | PASS local, kiểm hash và hydration tại 11 |
| 9a · W14/W15 | [Văn bản JSX và Vitest](evidence/sprint6_m4b_accessibility/legal-router.txt). Banner, phiên bản, placeholder, liên kết, noindex và một h1. Đổi trình bày, thêm cung W14/W15. | PASS local, E2E toàn suite tại 11 |
| 9b · W16/W17 | [Router và axe](evidence/sprint6_m4b_accessibility/legal-router.txt). D-M4B-14 giữ catch-all, console.error, một main/h1, cung tĩnh, không thêm CTA hay reload. W17 giữ Spinner và status. | PASS trong phạm vi 04A–D. Sáu ảnh boundary đã duyệt, W17 kiểm bằng log. KG-S6-25 |

### S6.4b.2a · F-01

| AC | Bằng chứng | Kết quả |
|---|---|---|
| Loại bốn tên cũ, xử lý đủ năm utility và hai biến | [Quét source](evidence/sprint6_m4b_regression/2a/source.txt), [CSS build](evidence/sprint6_m4b_regression/2a/css.txt), §9 | PASS · 34 thay thế, 2 chỗ dùng alias, 0 tên cũ ngoài test |
| Test bảo vệ xanh và bắt lỗi khi có tên lạ | §2, ca âm có file thật trong bản sao | PASS |
| Ảnh các route, App, Auth, Landing và header | §7–9, hai theme, ba viewport | PASS · Owner duyệt 2a |
| Copy, API EmptyState, Wheel và selector E2E | 16 TSX chỉ thay class và format, 126/126 cặp khớp chữ hiển thị sau chuẩn hoá khoảng trắng. Diff Wheel và e2e rỗng | PASS |
| Lệnh nhóm | §2, §13 | PASS local cho 2a. Default E2E đến hạn cuối nhóm 2. CI chưa xác minh |

### S6.4b.2b–2d · F-02 và F-03

| Task | AC và bằng chứng | Kết quả |
|---|---|---|
| 2b | [Button, link, viền Input và vòng focus](evidence/sprint6_m4b_regression/2b-2d/contrast.csv) · cả hai theme, trạng thái đặc, số đo §9 | PASS cho primitive và điều hướng đã đo. Các link riêng của Viewer được kiểm ở nhóm 6, xem §9 |
| 2b | [Test token, Button, portal](evidence/sprint6_m4b_regression/2b-2d/logs/2b-target.txt) và [computed style](evidence/sprint6_m4b_regression/2b-2d/logs/2d-audit2.txt). API Button giữ nguyên. Wrapper Modal nhận scope từ context, không sửa #modal-root. Button sm trong App cao 44px, ngoài ba scope vẫn cao 36px, cả trong portal | PASS |
| 2c | [Component](evidence/sprint6_m4b_regression/2b-2d/logs/2c-target.txt) kiểm một mục active mỗi nav, cả route con, tên truy cập và title khi thu gọn. [E2E 83](evidence/sprint6_m4b_regression/2b-2d/logs/2d-e2e.txt) đi từ /app/profiles về /app, kiểm cùng đối tượng document, reload vẫn active | PASS · Owner đã duyệt 2c (KG-S6-12) |
| 2d | [Component](evidence/sprint6_m4b_regression/2b-2d/logs/2d-target.txt), [E2E 84](evidence/sprint6_m4b_regression/2b-2d/logs/2d-e2e.txt) và [đo DOM](evidence/sprint6_m4b_regression/2b-2d/logs/2d-sizes.txt) kiểm focus hai chiều, Escape, khoá cuộn, đổi route, Back, resize và reduced motion. Header M3 giữ 64px, Menu 44×44px | PASS Chromium · Owner xác nhận Chrome §10, Safari iOS theo KG-S6-26 |
| 2b–2d | Lệnh §2, ảnh §7 và kiểm tra nhóm sau build | PASS local cho bản 2b–2d. CI mã cuối tại §16 |

### S6.4b.3 · F-08 · W02

| Tiêu chí | Kết quả local và đối chiếu |
|---|---|
| Thay stub, một h1, có displayName mới chào | PASS · §7–8 và [test trang](evidence/sprint6_m4b_regression/3/logs/target.txt). |
| Hành động theo dữ liệu | PASS · Cả hai rỗng → `/app/profiles/new`. Có hồ sơ, chưa có lá số → `/app/profiles`. Có lá số → `/app/charts/:chartId` mới nhất, kể cả khi hồ sơ rỗng hoặc lỗi. Từng lá số có liên kết riêng. Không đoán CTA khi thiếu dữ liệu. |
| Truy vấn sau xác thực | PASS · §11. Page 1, pageSize 3, createdAt hoặc calculatedAt giảm dần. 0 GET danh sách khi chưa xác thực, 2 GET khi lạnh, ghi riêng bootstrap, cache ấm và retry. |
| Riêng tư | PASS trong main · Chỉ nhãn, nơi, ngày tính và lời chào. Ghép nhãn theo id với hồ sơ đã tải hoặc nhãn do API trả về khi còn liên kết. Dùng ngày tính nếu thiếu nhãn, không gọi thêm API. UserMenu dùng chung ở header giữ hành vi M3, có thể dùng email khi displayName null. |
| Tải, trống, lỗi, dữ liệu | PASS · §2, §7. Ba skeleton mỗi danh sách. Hai lỗi độc lập, retry cục bộ, lỗi cả hai, 0/1/3+ mục, SetNull. |
| Cập nhật cache | PASS · §11. Tạo/sửa/xoá hồ sơ và tạo lá số với MSW, tạo/xoá hồ sơ trên backend thật. Đổi tài khoản và 401 có kiểm tra mô phỏng. |
| Responsive và chuyển động | PASS · §8–10. Không tràn ngang ở 320px, giữ nội dung khi tắt chuyển động, mỗi khối xuất hiện một lần. |

### S6.4b.4a–4c · F-06 · Hồ sơ sinh

- **4a**, sau 2a/2b. Danh sách một hồ sơ mỗi hàng, h2, sáu skeleton, tên theo `fullName ?? label`, ngày, nơi, giờ khi có và đã biết. Tách Xóa khỏi Tính lá số và Sửa. Giữ thứ tự, PAGE_SIZE=10, query và mutation.
- **4b**, sau 4a. W04 và W05 dùng chung form tối đa 45rem, nhãn thống nhất, Bước n/2, ngày native theo locale (O-M4B-07). Giữ Zod, logic giờ, địa danh, múi giờ, payload và thông báo. Giờ không biết có giải thích liên kết bằng aria-describedby.
- **4c**, sau 4a. Giữ API Modal và useFocusTrap. Hook ưu tiên phần tử có data-initial-focus khi có, còn lại dùng đích đầu. Modal hỗ trợ xuống dòng và reduced motion. Giữ quy tắc đóng riêng W06/W07 theo [wireframes](../../../frontend/design/sprint6-m4b/Wireframes.md).

### S6.4b.5 · W08 · Lá số của tôi

Sau 2a/2b và [G1 Amendment](../../../frontend/design/sprint6-m4b/G1_Amendment_W03_W08.md), một lá số mỗi hàng. Tên, badge hệ nhà, thời điểm tính và liên kết phụ Xem lá số. Cột dữ liệu giữ thứ tự ở ba bố cục. Sáu thẻ chờ cùng hướng khi tải lần đầu. Khi chỉ chờ tên, giữ badge, giờ và đích mở. Giữ `resolveChartProfileLabel`, `formatCalculatedAt`, API và cache. [Điều kiện chức năng](evidence/sprint6_m4b_regression/5/logs/5-target.txt) ở §11.

### S6.4b.6a · W09 · Tiêu đề, tổng quan và trạng thái

| AC | Kiểm tra và kết quả tại máy |
|---|---|
| 7 trạng thái | PASS. S1–S6, V1 và V4 cùng [ảnh 320 cả hai theme](evidence/sprint6_m4b_regression/6a/manifest.csv) bao phủ loading, not-found, forbidden, connection, server, invalid-data và ready. Giữ cùng thông báo trung tính cho 403/404, giữ skeleton, retry và đích quay lại. |
| Focus sau tải | PASS. L2–L4, ca `#missing` và thử giữ request rồi trả dữ liệu tại 320. Giữ headingRef và hành vi refetch. Xem §10. |
| Tương phản | PASS cho các nhãn đã sửa, tiêu đề, liên kết và nội dung lỗi đã đo ở §9. |
| Dữ liệu | PASS. Không thêm cảnh báo hoặc API. Theo FG-01 và test V8, ChartResponse và view model hiện không cung cấp tên hồ sơ, giữ đúng dữ liệu hiện có. Giữ cảnh báo dữ liệu thiếu, điều kiện ẩn nhà, định dạng thời gian và giá trị ISO. |
| Metadata và vị trí khung | PASS. Một hàng ở 1440/1280, tự xuống dòng khi hẹp. Bản engine dài hiển thị đầy đủ, cảnh báo cũ vẫn hiện khi fixture thiếu Pluto. Hai mốc y đạt §8, đo lại sau 6c. |

## 4. Route và UI coverage

**11.** [UI Spec §13](../../../frontend/Frontend_UI_Specification.md#13-page-specification) đối chiếu W01–W17. W13 là ArticleNotFound trong MarketingLayout. W16 phân biệt catch-all và lỗi gốc. W17 là fallback khi tải module. [Bộ G-D v2](evidence/sprint6_m4b_after/manifest.csv) gồm Landing, Login, Register và Settings có header đăng nhập ở 1440/375/320, Light/Dark. Dùng lại ảnh theo §10.1, không nhân đôi bộ PNG.

**5 · W08.** `/app/charts` dùng Container wide, gradient Auth chỉ trên main như W03. Hai query cũ, tra tối đa 100 hồ sơ ở trang đầu. Không thêm request theo từng hàng, dependency, token hay thay đổi router, backend, header, sidebar, footer, ChartWheel và Viewer.

**4a–4c.** W03 `/app/profiles`, W04 `/app/profiles/new`, W05 `/app/profiles/:id/edit` dùng gradient Auth trên main. W06/W07 dùng nền surface trong portal. Giữ header, footer, sidebar, router, API, backend, query keys, dependency và token. Các trang App redesign sau tiếp tục dùng data-app-backdrop trên phần tử con trực tiếp của main.

**Task 3 · W02.** `/app` tiếp tục nằm dưới ProtectedRoute. Page gọi hai hook danh sách, chuyển dữ liệu cho `features/dashboard` qua public index. Giữ router, backend, hook, QueryClient, staleTime, shell và token. Không thêm dependency. Bảng dưới đây là coverage của baseline.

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
- Chốt thêm O-M4B-04/07/08/10/12/13/14/15/16/22/24 theo B. Tổng 21 RESOLVED về phạm vi. Tại ngày duyệt G1, ba mục PROPOSED còn lại là O-M4B-19 trước 11, O-M4B-21/23 trước 12. Stitch dùng tham khảo theo yêu cầu sau duyệt, không phải điều kiện của 2a.
- O-M4B-14 giới hạn W16 ở phần trình bày. Hai trang System độc lập không có SkipLink hoặc hành động khôi phục. Xem [KG-S6-25](Sprint_6_Known_Gaps_Registry.md#kg-s6-25) và §15 cho phạm vi đã chấp nhận.

### G1 Amendment · W09

**PASS · thiết kế**. Ngày 2026-12-28 (UTC+7), sau G1 tại `8db8c78`, Owner xác nhận qua chat “Tôi duyệt các đề xuất trên cho W09.” [Phụ lục](../../../frontend/design/sprint6-m4b/G1_Amendment_W09.md) cập nhật D-M4B-09/10, giữ giới hạn D-M4B-11. Ghim theo chiều cao thực khi hai cột, chú giải ngay dưới Wheel, Diễn giải toàn vùng với cặp Theo cung và Theo nhà trong từng mục. Giữ nguyên ảnh W09–17 ở §4 làm bằng chứng lịch sử. Ba prompt Stitch A/B/C chỉ hỗ trợ dựng mẫu. Số quyết định và trạng thái các cổng khác giữ nguyên.

### G1 Amendment · W03 và W08

**PASS · thiết kế**. Ngày 2026-12-28 (UTC+7), sau mốc `03f7e6c`, Owner xác nhận qua chat “Đồng ý với đề xuất Horizontal Card List cho cả W03 và W08.” [Phụ lục](../../../frontend/design/sprint6-m4b/G1_Amendment_W03_W08.md) cập nhật D-M4B-07/08 cho riêng hai danh sách. Mỗi bản ghi một thẻ, dữ liệu và thao tác căn ngang khi rộng, tách tầng khi hẹp và xếp dọc trên mobile. Ảnh W01–08 tại §4 là bản G1 gốc. Dùng wireframe hiện hành để triển khai. Hai prompt Stitch tiếng Anh hỗ trợ dựng mẫu. Chưa duyệt giao diện thực tế hoặc thay đổi trạng thái Known Gap.

### G1 Amendment · W11

**PASS · thiết kế**. Ngày 2026-12-28 (UTC+7), Owner xác nhận qua chat “Đồng ý giữ Grid 3→2→1 cho W11 và áp dụng các đề xuất P0, P1.” [Phụ lục W11](../../../frontend/design/sprint6-m4b/G1_Amendment_W11.md) cụ thể hóa D-M4B-12. Giữ lọc cục bộ và toàn thẻ mở bài. Điều chỉnh nhịp đọc, trạng thái tương tác, khoảng cách đầu trang và icon chủ đề. Giữ ảnh sơ đồ W09–17 tại §4 làm mốc G1 gốc. Prompt Stitch hỗ trợ dựng mẫu. G-D v2 được duyệt sau đó tại §6. KG-S6-15 đã đóng tại §15.

<a id="reading-corners-review"></a>

### G1 Amendment · W12, W14, W15 và W16

**PASS · thiết kế**. Ngày 2026-12-28 (UTC+7), Owner xác nhận qua chat “Tôi duyệt các đề xuất trên cho W12, W14, W15 và W16.” [Phụ lục G1](../../../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md) cụ thể hóa D-M4B-12/14/15. [Wireframes hiện hành](../../../frontend/design/sprint6-m4b/Wireframes.md#w12-article) áp dụng cho 8b, 9a và 9b. Giữ ảnh W09–17 tại §4 làm mốc G1 gốc. Owner báo Stitch đã dựng đến W15. Tại mốc thiết kế này, G-D chưa diễn ra.

- **W12, W14, W15.** Giữ cột đọc căn giữa, chữ căn trái. Mượn nét cung của [FinalCta](../../../../frontend/src/features/landing/ui/FinalCta.tsx) cho hai góc viewport. Trên phải dưới header có hai cung đồng tâm, nét ngoài màu viền nhẹ và nét trong Brass ở độ mờ 30–40%. Dưới trái có một cung màu viền nhẹ. Dùng nét liền 1px, không tô nền. Cố định lớp trang trí phía sau nội dung, chỉ cắt phần nét thừa. Đặt `aria-hidden`, bỏ tương tác chuột và focus. Giữ nguyên Landing.
- **Chuyển động đã duyệt cho ba trang đọc.** Chỉ các cung hiện dần và phóng từ 96% lên 100% một lần khi mở trang hoặc vào bài mới. Dùng [token hiện có](../../../../frontend/src/app/styles/tokens.css) `--duration-slow` (320ms) và `--ease-decelerate`. Hiện chữ ngay. Không phát lại khi cuộn, đổi theme, resize, cập nhật dữ liệu hoặc hydration. Reduced motion và bản không JS hiển thị tĩnh. Không chạy ở trạng thái tải hay lỗi. Phạm vi đã duyệt tại [Plan §5.3](../../Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md) và [Design Direction §4](../../../frontend/design/sprint6-m4b/Design_Direction.md).
- **W16.** Dùng cùng họa tiết **tĩnh** theo O-M4B-15. Tăng cỡ chữ riêng cho 404 và lỗi router theo §8, giữ token toàn cục. Theo O-M4B-14, giữ nguyên nội dung, hành vi router và `console.error`. Mỗi màn hình độc lập có một main, một h1 và mô tả, không thêm header, footer, CTA hoặc reload. Giữ riêng W13 và W17.

## 6. Duyệt thị giác

**12 · Tổng hợp.** G1 và phụ lục đã duyệt. G-B hoàn tất. [Phụ lục B](#owner-history) ghi xác nhận G-C và G-D trong phạm vi đã xem. Owner đã xác nhận G-A và duyệt G-D v2 qua chat ngày 2026-12-31. Ngày 2027-01-01, Owner duyệt thêm 6 ảnh lỗi router, W10 và W17. Owner xác nhận G-E ngày 2027-01-02 tại §18.

**G-C và G-D · Owner duyệt 2026-12-31.** [Biên bản §5](evidence/sprint6_m4b_accessibility/S6.4b.10-Manual-Test-Report.md) ghi rõ W09, Settings, KB, Legal, 404 và hồi quy Landing/Auth ở cả hai theme. Xác nhận G-A bổ sung ở §18.

**G-B · Owner đã duyệt W03–W08 theo từng task và yêu cầu hoàn tất gate ngày 2026-12-31.** So [before 375 Dark](evidence/sprint6_m4b_before/images/m4b_before_charts_data_0_dark_375.png) với [after 375 Dark](evidence/sprint6_m4b_regression/5/images/m4b_after_charts_data_0_dark_375.png). Xem thêm data 1440, expanded/collapsed 1280, full, last, late và cache ở [manifest](evidence/sprint6_m4b_regression/5/manifest.csv). Đối chiếu wireframe, phụ lục G1 và mẫu mobile đã cung cấp. Chưa xác nhận khớp từng pixel với Figma.

**W03–W07 · Owner đã duyệt 2026-12-30.** [Danh sách 1440](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_data_0_dark_1440.png) · [hai tầng](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_expanded_0_light_1280.png) · [320](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_data_0_light_320.png) · [tạo bước 1](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_new_ready_1_light_375.png) · [sửa bước 2](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_edit_ready_2_dark_375.png) · [lỗi](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_new_invalid_2_light_375.png) · [tính](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_calculate_0_light_375.png) · [xóa](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_delete_0_dark_375.png). Đối chiếu G1 và phụ lục W03. Đã đọc metadata Figma, hạn mức Starter chặn lấy render mới. Chưa xác nhận khớp từng pixel.

**G-A · Owner xác nhận 2026-12-31.** Xem shell 2b–2d và đối chiếu [stub](evidence/sprint6_m4b_before/images/m4b_before_dashboard_stub_0_dark_1440.png) với [có dữ liệu 1440](evidence/sprint6_m4b_regression/3/images/m4b_after_dashboard_data_0_dark_1440.png), [320](evidence/sprint6_m4b_regression/3/images/m4b_after_dashboard_data_0_light_320.png), [đang tải](evidence/sprint6_m4b_regression/3/images/m4b_after_dashboard_loading_0_light_320.png), [trống](evidence/sprint6_m4b_regression/3/images/m4b_after_dashboard_empty_0_light_375.png) và [lỗi một khối](evidence/sprint6_m4b_regression/3/images/m4b_after_dashboard_error_0_dark_375.png). Phạm vi đối chiếu gồm thứ tự hành động, khả năng đọc tên dài và trạng thái lá số mất liên kết.

### Đối chiếu Figma sau Organize 58 · 2026-12-29 (UTC+7)

Kiểm tra trực tiếp [Proposed](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=46-61) trên Figma Desktop bằng plugin cục bộ AstroViet · Audit 58 và bản render thu nhỏ. Đối chiếu theo ID đã nhập, tên, thứ tự Layers và vị trí trên canvas. Đủ **58/58** frame có lớp chữ, đúng chiều rộng, không trùng tên hoặc chồng khung. W13 và W16 đúng khổ 1440×1024 hoặc 375×884. W09 nằm ngoài đợt nhập này.

| Nhóm | Số frame | Kết quả kiểm tra thiết kế tĩnh |
|---|---:|---|
| [W08](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=132-2) | 7 | Mỗi lá số một hàng, có hệ nhà, thời điểm tính và Xem lá số. Có bảng trạng thái và phân trang. |
| [W10](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=141-2) | 5 | Tài khoản, vùng nguy hiểm, xác nhận nội tuyến. Đã bỏ khoảng trống 72px dưới footer mobile. |
| [W11](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=142-2) | 5 | 15 thẻ mỗi bản mặc định, 3 cột ở 1440 và 1 cột ở 375. Khoảng tiêu đề–mô tả 8px. Đã căn ngày thẻ cuối hàng 4 ở cả hai theme. Đo lưới 2 cột tại 8a. |
| [W12](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=154-2) và W13 | 6 + 5 | Đưa thân bài vào vùng cuộn trong hai bản Scrolled để không tràn qua footer. W13 có liên kết Tất cả bài viết. |
| [W14](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=158-2) và [W15](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=161-2) | 4 + 4 | Tìm thấy đủ 17 và 8 đoạn, mục hoặc tiêu đề từ mã nguồn sau khi bỏ khoảng trắng ở từng frame. Vẫn cần diff toàn văn tại 9a. |
| [W16](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=179-2) và [W17](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=182-2) | 8 + 14 | Đúng cỡ chữ 404 và lỗi router theo §8. W17 có nhãn chờ tải trong các biến thể. W12/W14/W15/W16 có ba nét cung trên desktop, ẩn ở 375. |

Đã đồng bộ **30 footer** theo W03 cho App và Landing cho Marketing, cùng theme và khổ. Giữ bản gốc dưới dạng layer ẩn. Đo lại **39/39** footer hiển thị, so chiều cao, khoảng cách tới đáy frame và vị trí chữ với mẫu, sai số tối đa 1px. 19 frame còn lại là bảng trạng thái, phân trang hoặc màn độc lập không cần footer.

**Cập nhật tiếp theo trên Proposed, riêng 375px.** Theo mẫu W08 [Light](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=135-2) và [Dark](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=133-2), đã thay 12 footer 137px ở W11–W15 và W17 Public Marketing, giữ layer cũ ẩn. [Node tham chiếu và node đã sửa](evidence/sprint6_m4b_regression/2a/figma-375.csv). Plugin Audit 58 kiểm lại 36/36 footer M4b đang hiển thị trên frame rộng 375px, cao 91px, đúng nội dung, cỡ và vị trí chữ theo theme, sai số vị trí và đáy ≤1px. Ba link Chính sách riêng tư, Điều khoản sử dụng và Mã nguồn nằm cùng hàng, attribution GeoNames căn giữa. Mẫu mobile này bỏ link Kiến thức ở footer, giữ nguyên desktop và các màn độc lập. Chưa đổi SiteFooter trong code. Cần đối chiếu lựa chọn link Marketing khi triển khai nhóm public.

Lượt kiểm Figma này chỉ bao phủ mẫu thiết kế. Kết quả triển khai và phê duyệt nằm ở §6–13 và Phụ lục B.

## 7. Ảnh before và after

<a id="storage-m4b"></a>

### Giới hạn lưu trữ D-M4B-20

Tại `87cb9a4`, `git ls-tree -lr 87cb9a4` cho 147 522 072 byte toàn repo. Các đường dẫn dưới `evidence/` chiếm 132 167 481 byte (89,6%). Tổng 638 tệp `evidence/sprint6_m4b_*/` là **36 093 471 / 40 000 000 byte**, còn 3 906 529 byte. Trong đó 322 ảnh chiếm 33 722 990 byte. Ảnh lớn nhất là [W12 Light 1440](evidence/sprint6_m4b_after/samples/m4b_after_article_ready_0_light_1440.webp), 1 674 158 byte.

Giới hạn **6 WebP mẫu mỗi gate**, cộng các task và phiên bản trong `samples/`. G-A 0, G-B 2, G-C 6 (3 ở 6a và 3 ở G-C), G-D 5 (after), G-E 6 (11/W16). 303 ảnh cũ ngoài `samples/` tính vào trần byte. G-C và G-E đã hết suất mẫu. Không thay ảnh đã duyệt. Lưu bộ PNG mới trên Drive và bản sao độc lập.

Trước khi commit, cộng kích thước blob theo từng đường dẫn trong index bằng `git ls-files --stage` và `git cat-file --batch-check`. Đếm ảnh theo gate như trên. Nếu vượt giới hạn, điều chỉnh mẫu mới hoặc xin duyệt trước khi thêm. CSV trong `evidence/` dùng LF, đối chiếu hash manifest theo đúng byte của gói. Trần này chỉ áp dụng cho M4b.

**P0.1 · W03–W08 · 2027-01-01.** [ZIP riêng tư trên Drive](https://drive.google.com/file/d/17qCdY9UgGPsVlzbBiVZ8gbQ9gF4dBQz-/view?usp=drivesdk) · `AstroViet-S6-M4b-G-E-p01-w03-w08.zip` · thư mục `1FWgm_hkvHDzmnRNyab6GrGEc9w4xwrJz` · file `17qCdY9UgGPsVlzbBiVZ8gbQ9gF4dBQz-` · `shared=false`. Đối chiếu metadata Drive với [log khôi phục local và tải lại](evidence/sprint6_m4b_regression/G-E/verification.txt) khớp 9 654 626 byte và SHA-256 `4d88a6bf1cc9f2f904a452c72c015aa7dd6506748ae0953861bf2f5ec116a493`. [Manifest](evidence/sprint6_m4b_regression/G-E/manifest.csv) SHA-256 `9e7b9c98665312ad09c0cdcf6cec6d9bdd89719bc9a6e65d93c16622baa5a8b4` ghi đường dẫn trong ZIP `P0.1/`. [Kiểm lại](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/source-check.txt) theo tên trong `G-E/originals/` đủ **32/32** PNG khớp hash và kích thước, không tràn ngang. Bộ bổ sung độc lập với gói G-B. Bản sao ngoài Drive ở `D:/AstroViet-Backups/Sprint-6/M4b/G-E/` và bản tải lại trong `drive-20270101/` đã đối chiếu ngày 2027-01-01. [Kiểm tra trước G-E](evidence/sprint6_m4b_regression/11/pre-ge-check.txt) ghi kết quả kiểm lại các gói và mã nguồn.

[Script chụp](evidence/sprint6_m4b_regression/G-E/capture-p01-w03-w08.mjs) và manifest ghi `6e2b915`, 8 ca 01A–01H × 2 theme × 2 cấu hình (1440×1000 DPR 1 và 720×500 DPR 2). Cấu hình thứ hai mô phỏng 200%. Kết quả zoom trình duyệt do Owner xác nhận riêng tại [Phụ lục B](#owner-history).

**11 · Owner duyệt 6 ảnh W16 ngoài gói G-D v2 ngày 2027-01-01.** [Manifest lỗi router](evidence/sprint6_m4b_regression/11/router.csv) 6/6 mẫu WebP lossless ở [samples](evidence/sprint6_m4b_regression/11/samples/), mỗi mẫu đã so RGBA với PNG gốc local trong `11/originals/`. Chặn tải module terms trên bản sao cô lập để tái hiện W17 rồi W16. [Log](evidence/sprint6_m4b_regression/11/reading.txt) ghi hash PNG và trạng thái tải. Không đổi manifest Drive. W17 có kiểm bằng log, chưa có ảnh riêng.

**G-C · 42/42 PNG.** [Xác minh hai bản](evidence/sprint6_m4b_regression/G-C/verification.txt) · [mẫu](evidence/sprint6_m4b_regression/G-C/samples.csv). Drive riêng tư 1r-cU7w-5Maz7bu1VbH29phxbfhBcwUdQ, file 1HUmHDfbQUHLOiHaNNMXGEECNaIyhKP9c, AstroViet-S6-M4b-G-C-fcc7fc3.zip SHA-256 `5B066689485260040F3F4D0A3B00CE8FD0742B0733EC4079E9BBEA6CEAC6C138`. Sao lưu D:/AstroViet-Backups/Sprint-6/M4b/G-C/ ngày 2026-12-31.

**G-D v2 · 70/70 PNG · Owner duyệt 2026-12-31.** Đã đối chiếu SHA-256 manifest `F4B31B3B9467708F7AC782525DCB6622B4C631E189EABF8BC21D2E5A728B1752`. [Manifest v2](evidence/sprint6_m4b_after/manifest.csv) · [5 mẫu lossless](evidence/sprint6_m4b_after/samples.csv) · [script kiểm](evidence/sprint6_m4b_after/verify.py) · [kiểm tra hai phiên bản](evidence/sprint6_m4b_after/verification.txt). [Drive riêng tư](https://drive.google.com/drive/folders/1NM27zHFiuH1cF1CfCYqr1ic3vRTta8UV), chỉ Owner. Bản gốc AstroViet-S6-M4b-G-D-after.zip, file 1pF4Ck-JLDVHSuCF4-kyzaEsJtfK2koB4 SHA-256 `9AA665B8913CA054A0152926D396559A1726AB4B63466B86F5C08EA250A8D4B3` giữ nguyên. [AstroViet-S6-M4b-G-D-after-v2.zip](https://drive.google.com/file/d/1iY1m32ZZmw5quOZRFPRdzjNzFssrkajz/view) SHA-256 `65088506E7E795DBF5BF6DB7524B5043633FA75B03764A8419EE5800B8205E79`. Tải lại và kiểm độc lập D:/AstroViet-Backups/Sprint-6/M4b/G-D/drive-v2-20261231/ ngày 2026-12-31. Thay 20 ảnh W11/W12, 6 ảnh 1440 đổi hash. 50 ảnh khác giữ nguyên. Mỗi gate dùng một manifest chung. W16 Router Error có sáu ảnh riêng đã duyệt ngoài G-D v2. W17 có log kiểm trạng thái và chuyển động tại §10.

**6a · W09, ảnh trung gian trước G-C.** [Manifest 54 PNG](evidence/sprint6_m4b_regression/6a/manifest.csv) SHA-256 `03EFDC5CFC6A06E5E24A14CED2B6D160D9EAED7DBF6D11F907A0BAE4A329C3DC` (UTF-8 LF). Bản gốc ở `%USERPROFILE%/.codex/visualizations/2026/10/30/01a18bfe-bec4-7792-95e2-c822dc1ab471/s643/s64b6a/` theo cột path (`before-w09/` và `after-w09-v2/`). Xem mẫu WebP lossless [1440 Dark](evidence/sprint6_m4b_regression/6a/samples/after_ready_dark_1440.webp), [375 Light](evidence/sprint6_m4b_regression/6a/samples/after_ready_light_375.webp), [320 lỗi dữ liệu](evidence/sprint6_m4b_regression/6a/samples/after_invalid-data_light_320.webp). Đã so kích thước và từng pixel RGBA. Bộ G-C đã duyệt có manifest riêng theo D-M4B-20.

Tái tạo từ thư mục frontend của từng bản sao trước và sau §1. Chạy `node --experimental-strip-types <6a>/measure.cjs before <work>/before-w09` rồi dùng `after <work>/after-w09-v2` cho bản sau (với `VITE_API_BASE_URL=http://localhost:3000/api/v1`), thư mục đích phải mới. [Script Chromium](evidence/sprint6_m4b_regression/6a/measure.cjs) dùng chartFull và biến thể, chartNoHouses, vi-VN, Asia/Ho_Chi_Minh, DPR 1 và reduced motion, chụp đủ 42 ảnh sau trong một lượt mặc định. Chạy `python <6a>/audit.py <work>/before-w09 <work>/after-w09-v2` với Pillow trong bản sao evidence để [tạo bảng và mẫu](evidence/sprint6_m4b_regression/6a/audit.py) như [log kiểm tra](evidence/sprint6_m4b_regression/6a/logs/audit.txt) mà không ghi đè bằng chứng gốc.

<a id="gb-archive"></a>

### G-B · Bảo toàn ảnh gốc · 2026-12-31

Theo [plan §10.1 và §11](../../Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md), D-M4B-20 thay mặc định lưu tập chính trong Git với trần 30 MB. Git giữ hồ sơ kiểm chứng và mẫu WebP lossless. Chỉ bỏ qua thư mục `originals/` dưới `sprint6_m4b_*/`. Không gỡ ảnh đã tracked, không sửa M3, M4, M5–M7 hay lịch sử. Bộ gốc tiếp tục lưu tại máy chụp.

| Hạng mục | Giá trị kiểm tra |
|---|---|
| Phạm vi | 4a–4c tại `71dddef` 70/70, task 5 tại `656fa8d` 48/48. Tổng 118/118 PNG, 19 731 290 byte gồm 23 ảnh trong Git và 95 ảnh ngoài Git. Không tính ảnh before hoặc WebP. |
| Gói | `AstroViet-S6-M4b-G-B-656fa8d.zip` · 19 300 665 byte · SHA-256 `46B777AB6DC9FDA455884E9DCB82195AFD1F7ECEE4D6A8EFCB5A120D06EF7912` |
| [manifest.csv](evidence/sprint6_m4b_regression/G-B/manifest.csv) | SHA-256 `A9BF25FFB316AF32AEF3F552B54540942EBED8021B7F23372B5EA56DD08E4917` · UTF-8 LF, trùng bản trong ZIP. Hai manifest task lấy từ blob Git LF, xem §18. |
| Drive | [AstroViet/Evidence/Sprint-6/M4b/G-B](https://drive.google.com/drive/folders/156tHPrUMDY3kQj81oCJbzsg0NOpLykHE) · ID `156tHPrUMDY3kQj81oCJbzsg0NOpLykHE` thuộc M4b `1KYqHfIqstD2H6QDrpzm2Zw4rPVgm4ZR8`. Metadata xác nhận shared=false, chỉ có một quyền user/owner. |
| Upload và tải lại | **PASS**. Owner xác nhận đúng ID thư mục trên. [ZIP trên Drive](https://drive.google.com/file/d/1AYNVkPvOffVmh0cHNtLbyjyC5moQdqwt/view?usp=drivesdk) ID `1AYNVkPvOffVmh0cHNtLbyjyC5moQdqwt`, shared=false, duy nhất owner. SHA-256 và byte metadata trùng gói. Đã tải lại vào thư mục sạch, kiểm gói, manifest, 118/118 PNG lúc 08:58:48 UTC+7. |
| Bản dự phòng | `D:/AstroViet-Backups/Sprint-6/M4b/G-B/` ngày 2026-12-31. Giữ bản trước upload. Lúc 08:59 UTC+7 chép bản tải lại vào thư mục con `drive-20261231/` độc lập với Drive, kèm manifest, script và log. Kiểm lại gói, giải nén mới và xác minh 118/118. C và D cùng Disk 0 nên hai bản local không dự phòng lỗi phần cứng cho nhau. |

**Kiểm toàn vẹn.** Tại thư mục G-B dùng PowerShell 7, chạy `./verify.ps1 -Archive $zip -Source local` và lặp lại với đường dẫn bản sao và `-Source backup`. [Script](evidence/sprint6_m4b_regression/G-B/verify.ps1) dùng Get-FileHash SHA256, buộc khớp gói và manifest rồi giải nén vào thư mục mới, kiểm số lượng, byte và hash từng ảnh. [verification.txt](evidence/sprint6_m4b_regression/G-B/verification.txt) ghi đủ 4 lượt local, backup, drive, backup sau tải lại. Mỗi lượt exit 0, dùng thư mục giải nén mới.

**WebP PRELIMINARY.** [samples.py](evidence/sprint6_m4b_regression/G-B/samples.py) chạy với thư mục đã giải nén, Python/Pillow 13.0.0, libwebp 1.6.0, method 6, exit 0. [24 cặp và hash](evidence/sprint6_m4b_regression/G-B/samples.csv) gồm W03, W04 bước 1, W05 bước 2, W08 × 1440/375/320 × hai theme. PNG 4 126 060 byte, lossless 2 899 806 byte (70,28%), q80 718 896 byte (17,42%). Lossless khớp kích thước và pixel RGBA 24/24. Mẫu sơ bộ của Owner là 37% và 55%, chưa biết có cùng đầu vào và bộ mã hóa. Chỉ giữ hai mẫu mới [1440 Light](evidence/sprint6_m4b_regression/G-B/samples/m4b_after_charts_data_0_light_1440.webp) và [320 Dark](evidence/sprint6_m4b_regression/G-B/samples/m4b_after_charts_data_0_dark_320.webp). Không dùng q80 thay bản gốc.

**Tái tạo độc lập với kiểm ZIP.** Từ `frontend/` trong bản sao cô lập có source khớp 17+9 hash task, chạy `node <G-B>/capture-4.cjs` và `node <G-B>/capture-5.cjs` tuần tự. Windows, Node 22.18.0, npm 10.9.3, Chromium 161.0.8219.4, API giả localhost:3000, Vite localhost:5182. Script dùng thư mục tạm mới. [Capture 4](evidence/sprint6_m4b_regression/G-B/capture-4.cjs) [110 phép đo](evidence/sprint6_m4b_regression/G-B/replay-4.txt) và [Capture 5](evidence/sprint6_m4b_regression/G-B/capture-5.cjs) [96 phép đo](evidence/sprint6_m4b_regression/G-B/replay-5.txt) đều exit 0. [Đối chiếu lần chụp lại](evidence/sprint6_m4b_regression/G-B/replay.csv) đủ 118 ảnh cùng kích thước, 111 trùng SHA-256, 7 khác từ 5 đến 108 pixel mỗi ảnh. Chưa xác định nguyên nhân. Không thay ảnh đã duyệt.

**5 · [48 ảnh W08](evidence/sprint6_m4b_regression/5/manifest.csv), 8 868 081 byte.** Dữ liệu giả, Chromium 161, DPR 1, vi-VN, Asia/Ho_Chi_Minh, reduced motion. Đợi font trước khi chụp toàn trang. 6 ảnh mức 1 (data, 1440/375/320, hai theme), 8 ảnh mức 2 (empty và full có phân trang, 1440/375, hai theme), 34 ảnh khác gồm trang cuối, lỗi, cache, chờ tải, chờ tên, lỗi lookup, placeholder và mở/thu sidebar. Cột height là viewport, pngHeight là chiều cao thật. Giữ nguyên ảnh before.

Trong manifest, `images/` thuộc thư mục 5 (một ảnh 131 578 byte), `external/` là `%USERPROFILE%/.codex/visualizations/2026/10/30/01a18bfe-bec4-7792-95e2-c822dc1ab471/s643/5shots/` (47 ảnh 8 736 503 byte). Thư mục ngoài chứa bản đầy đủ 48 ảnh. Cần xác nhận lưu trữ bền vững trước đóng M4b.

**4a–4c · [Manifest](evidence/sprint6_m4b_regression/4a-4c/manifest.csv).** 70 PNG after, 10 863 209 byte, Chromium 161, DPR 1, vi-VN, Asia/Ho_Chi_Minh, reduced motion, chờ font. 30 ảnh mức 1 gồm W03 và từng bước tạo/sửa × 1440/375/320 × hai theme. 16 ảnh mức 2 gồm rỗng, lỗi, tính và xóa × 1440/375 × hai theme. 24 ảnh bổ sung gồm hai trạng thái sidebar, dialog 320, loading, trang đầy và cuối, chưa biết giờ, lỗi nhập. Chụp toàn trang, riêng dialog chụp viewport. Không đổi ảnh before.

22 ảnh trong repo (2 518 744 byte), 48 ảnh lưu ngoài (8 344 465 byte). Trong manifest, `images/` tính từ thư mục 4a-4c và `external/` trỏ đến `%USERPROFILE%/.codex/visualizations/2026/10/30/01a18bfe-bec4-7792-95e2-c822dc1ab471/s643/4shots/` trên máy chạy. Thư mục này chứa cả 70 ảnh. Cần xác nhận nơi lưu bền vững trước đóng M4b.

**Task 3.** Sáu ảnh Dashboard stub trong [manifest before](evidence/sprint6_m4b_before/manifest.csv). [Manifest after](evidence/sprint6_m4b_regression/3/manifest.csv) có 24 PNG, 3 729 225 byte. Loading, empty, error (chỉ charts trả 500), data (3 hồ sơ, 3 lá số, 1 lá số mất liên kết) × Light/Dark × 1440×1000, 375×812, 320×700. Dữ liệu tổng hợp, Chromium 161, vi-VN, Asia/Ho_Chi_Minh, DPR 1, giảm chuyển động, đợi font rồi chụp toàn trang. Cột height là viewport, pngHeight là chiều cao thật. Sáu ảnh data tính một lần ở mức 1.

**2b–2d · [Manifest](evidence/sprint6_m4b_regression/2b-2d/manifest.csv) · [Lượt chụp](evidence/sprint6_m4b_regression/2b-2d/logs/2d-audit2.txt).** 8 PNG, 204 133 byte, Chromium, DPR 1, reduced motion, tài khoản “Người dùng mẫu”. Đối chiếu [Profiles ở 2a](evidence/sprint6_m4b_regression/2a/images/m4b_after_profiles_empty_0_light_1440.png) với [sidebar mở Light](evidence/sprint6_m4b_regression/2b-2d/images/m4b_after_profiles_expanded_0_light_1440.png), [Dark](evidence/sprint6_m4b_regression/2b-2d/images/m4b_after_profiles_expanded_0_dark_1440.png), [Dashboard thu gọn](evidence/sprint6_m4b_regression/2b-2d/images/m4b_after_dashboard_collapsed_0_dark_1440.png), [drawer 375](evidence/sprint6_m4b_regression/2b-2d/images/m4b_after_dashboard_drawer_0_light_375.png) và [drawer 320](evidence/sprint6_m4b_regression/2b-2d/images/m4b_after_dashboard_drawer_0_dark_320.png). Ảnh shell giữa kỳ, chưa phải bộ nghiệm thu Dashboard và W03.

**2a · [Manifest](evidence/sprint6_m4b_regression/2a/manifest.csv) · [Ảnh trong repo](evidence/sprint6_m4b_regression/2a/images/) · [Kiểm tra](evidence/sprint6_m4b_regression/2a/verification.txt).** 21 view/trạng thái × 3 khổ × 2 theme × 2 phase = 252 PNG, 30 083 843 byte. Gồm 14 view mức 1, thêm Landing, Login, Register, Profiles trống và dialog xoá, Viewer chọn Mặt Trời và lỗi router. Xem header đăng nhập trong ảnh Dashboard. Chromium vi-VN, Asia/Ho_Chi_Minh, DPR 1, reduced motion, viewport 1440×1000, 375×812, 320×700. Chụp toàn trang trừ dialog. Chờ font và liên kết đăng nhập trên header public sau khi ba cặp ảnh bài viết ban đầu lệch thời điểm bootstrap. Chụp lại cả hai phase. API giả lập qua Playwright với hồ sơ tổng hợp và chartFull.json, chặn chunk 404 để kích hoạt lỗi router. Đây là kiểm tra trình bày, chưa chạy Default E2E với backend thật cho nhóm 2.

Giữ 37 cặp trong repo (5 479 120 byte). Bản đầy đủ và review.html nằm tại `%USERPROFILE%/.codex/visualizations/2026/10/30/01a18bfe-bec4-7792-95e2-c822dc1ab471/s642a/`, tương ứng tiền tố `local/` của manifest. Xác nhận nơi lưu bền vững trước khi đóng M4b. Bộ before gốc sau đây thuộc task 0.

[Manifest](evidence/sprint6_m4b_before/manifest.csv) · [Thư mục ảnh](evidence/sprint6_m4b_before/images/) · [Dashboard](evidence/sprint6_m4b_before/images/m4b_before_dashboard_stub_0_dark_375.png) · [Form](evidence/sprint6_m4b_before/images/m4b_before_new_default_2_light_1440.png) · [Viewer](evidence/sprint6_m4b_before/images/m4b_before_viewer_ready_0_light_375.png) · [KB rỗng](evidence/sprint6_m4b_before/images/m4b_before_kb_empty_0_dark_375.png).

- 172 PNG, 16 391 189 byte. Đủ 172 tổ hợp tên dự kiến. 132 ảnh dùng app và dữ liệu mẫu, 40 ảnh có mô phỏng rõ trong cột fixture. Đã kiểm chữ ký PNG, width, byte count và hash từng file sau copy. Kiểm tra trực quan theo mẫu. Chưa có after.
- Chromium vi-VN, Asia/Ho_Chi_Minh, DPR 1, reduced motion, chờ font và trạng thái đích. Full page trừ drawer và dialog chụp viewport, header crop riêng. Viewport 1440×1000, 375×812, 320×700, 768×1024, 1024×768. Tài khoản thử, hồ sơ Đà Nẵng 12/05/1995 14:30, Placidus. KB dùng how-to-read-a-natal-chart.
- Fixture gồm danh sách rỗng, lỗi HTTP, delay cho skeleton, phân trang 12/13 mục, lỗi xác nhận xoá 403, từ chối tải lazy module 404 cho error boundary. KB rỗng dùng manifest loại nhóm aspects trong response ở browser theo KB-U14, chọn Góc chiếu. Không sửa file nguồn. Lỗi 500 dùng mã tổng hợp nên không dùng ảnh này xác nhận mapping backend.

## 8. Responsive

**Sau sửa.** [226/226 lượt](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/coverage.csv) không tràn ngang tài liệu. [Đối chiếu W16](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/system.csv) vẫn trùng 6/6 hash PNG trong router.csv. Owner xác nhận thủ công W03–08 đạt ở zoom 100% và 200% theo §18. 6 ảnh W16 đã duyệt. Owner xác nhận 04B đạt khi zoom thật 200% ở cửa sổ thấp trên Light và Dark (§18).

**P0.2–3 · 2027-01-01.** [226/226 mẫu](evidence/sprint6_m4b_accessibility/pre-ge/coverage.csv) không tràn ngang tài liệu, Light và Dark tại 320, 375, 768, 1024 và 1440, drawer ở ba bề rộng đầu. [W16](evidence/sprint6_m4b_accessibility/pre-ge/system.csv) đúng thang chữ hai biến thể. 6/6 PNG lỗi router từ mã cuối có cùng SHA-256 với [manifest của lượt 11](evidence/sprint6_m4b_regression/11/router.csv) trên `b80f7f1`. Đã kiểm cả hash WebP và pixel RGBA với PNG gốc. Các ảnh ngoài G-D v2 khi đó còn chờ duyệt. Xem quyết định tại §18. Xem §10 cho chuỗi 12 thao tác và vùng chạm. Tại lượt đầu W03–08 và lỗi router còn chờ biên bản.

**KG-S6-23.** [Đối chiếu](evidence/sprint6_m4b_regression/11/kg23/layouts-final.txt) trên 1440 Light và 375 Dark. 16/16 tình huống trùng hình học tất cả phần tử, đúng theme và không tràn. [So hash ban đầu](evidence/sprint6_m4b_regression/11/kg23/layouts.txt) và đo lại có 11/16 ảnh trùng hash. Năm ảnh Auth lệch 4–22 pixel mỗi ảnh, tối đa 1/255 mỗi kênh. Dung sai chẩn đoán riêng ở nhật ký §2, không thay tiêu chí nghiệm thu.

### 11 · Kết quả đo trên W09–W17

Hai theme với [probe](evidence/sprint6_m4b_regression/11/probe.txt), [so trước/sau](evidence/sprint6_m4b_regression/11/reading.txt), [geometry G-C](evidence/sprint6_m4b_regression/G-C/geometry.csv) và E2E §16. Đơn vị CSS px. Fixture W09 chartFull, W11 Tất cả, W12 how-to-read-a-natal-chart.

| Mục | Kết quả |
|---|---|
| W09 ready | 1440×1000 y=249, sớm 1px so với khoảng mục tiêu sau khi thu gọn phần trên. 375×812 y=439, tiêu đề Diễn giải y=6 454 thay 6 966. Jump một lần. 1280 sidebar mở 1 cột, thu 2 cột. E2E tại 639/640 từ thẻ sang ≥3 bảng, 767/768 từ hiện sang ẩn zoom. Vùng chứa 1009/1010 từ 1 sang 2 cột 448 và 538. |
| Ghim và bảng | Ở 1440, cột trái cao 808,83. Ghim top 88 khi cao 1000, 999, 921. Nhả tại 920 và 900. Nhả trước panel khi cuộn. Ô đầu 14px, hàng 56,5px. 1366×768 có hai cột, cao trái 793,5 vượt 656 khả dụng, nhả ghim và không tràn. |
| Diễn giải | Mẫu dd rộng 531, max 656,09 (65ch), cỡ 16/25,6. Bên trong 983 một cột, 984 hai cột 480 cách 24. Dòng đầu mẫu có 64 ký tự hiển thị. Đã đo lại toàn chuỗi tại §10 P0.2. |
| W11 lưới | 655/656/1007/1008 lần lượt 1×655, 2×316, 2×491,5 và 3×320. 1440 lưới 1136, thẻ ~362,66. 375/320 rộng 343/288. Không tràn. |
| W11 P0/P1 | Padding 24 desktop, 20 mobile, gap 24. Badge → tiêu đề 12, tới mô tả 8, vạch cách mô tả tối thiểu 16, ngày có padding 12 và thẳng hàng. Từ đầu main đến lưới theo dãy 32/8/24/12/16/20. Nút lọc nhỏ nhất 60×44. Hàng đầu tại 1440/375/320 từ 342,88/490,69/490,69 thành 352,88/422,69/474,69. |
| W12, W14–15 và 404 | Các góc đầu/giữa/cuối ở 1440 rộng 160, ở 1024 rộng 120, khoảng hở nhỏ nhất 32. Ẩn ở 768, 375, 320. W12 desktop rộng 560,625. Dòng đầu đoạn dài nhất có 75 ký tự hiển thị, 76 gồm dấu cách cuối. Chữ 16/27,2 cả mobile. Legal rộng tối đa 720. |
| W16/W17 | 404 72/80 → 48/56. Lỗi router 48/56 → 36/44, cách mô tả 16. Cả hai mô tả 20/30 → 18/27. Router hiện “Đang tải trang...” trước lỗi, không tràn ở 1440/375/320. Owner xác nhận thêm lỗi router ở zoom 200% tại 04B. |

[150/150 phép đo](evidence/sprint6_m4b_accessibility/responsive.csv) tại 320/375/768/1024/1440, hai theme, không tràn tài liệu, không animation đang chạy khi reduce. [G-C](evidence/sprint6_m4b_regression/G-C/geometry.csv) Wheel y=249 thay 587 tại 1440, sớm hơn mục tiêu 1px sau thu gọn tiêu đề. Tại 375, y=439 thay 596, tới Diễn giải 1 thay 2 thao tác. Form bước 2 tại 1440 từ 1072 về 720. Bài đọc 560,625px tại 1920. Bổ sung phép đo tại bảng trên và §10 P0.2–3.

**4a–4c · [110/110 mẫu](evidence/sprint6_m4b_regression/4a-4c/responsive.csv) · [log](evidence/sprint6_m4b_regression/4a-4c/logs/4-probe.txt).** Hai theme. Không tràn ngang trang hoặc khối chữ đã kiểm, main có gradient và header/aside/footer không có background-image. Nút, link, trường nhập và nhãn radio được đo đạt tối thiểu 44×44px. W04/W05 cả hai bước có bề rộng form 720px ở 1440 và 1024, 704 ở 768, 343 ở 375 và 288 ở 320. Dialog rộng 560px ở 1440 và toàn chiều ngang ở 375/320. Không có animation đang chạy khi đo reduced motion.

**Task 3.** [60/60 mẫu](evidence/sprint6_m4b_regression/3/responsive.csv) có scrollWidth = innerWidth tại 320, 375, 768, 1024 và 1440, hai theme, bốn trạng thái và thêm trường hợp một hồ sơ, tên/địa danh 120 ký tự liền. Header 64px, vùng bấm trong main ≥44×44px. Đã kiểm lại skeleton CTA và vị trí liên kết Xem lá số bên phải khi tên xuống dòng ở 320px.

**2c–2d · [20 mẫu DOM](evidence/sprint6_m4b_regression/2b-2d/responsive.csv)** trên /app/profiles trống, cao 812px, Light và Dark. 1024/1440 mở và thu gọn sidebar, 320/375/768 đóng và mở drawer. 20/20 có scrollWidth = innerWidth, header 64px và một h1. getBoundingClientRect của các nút header/main, nút và link sidebar hoặc điều khiển bên trong drawer đều ≥44×44px. Khi điều hướng được hiển thị có đúng một aria-current, khi drawer đóng trên mobile là 0 mục nhìn thấy. Kiểm cả Space mở Menu, Tab rồi Enter về /app.

**2a.** Cả 252 ảnh có scrollWidth = innerWidth, SHA-256 và khổ PNG đã kiểm tra. Kiểm trực quan theo mẫu ở 320/375, gồm tiêu đề hồ sơ, nút tạo hồ sơ xuống dòng, form bước hai và dialog. Chưa đổi layout W03. Nút và tiêu đề dài có thể xuống hai dòng, cần xem lại ở 4a. Độ tương phản chữ phụ thuộc các bước sau.

Không thấy overflow ngang cấp document ở 172 phép đo. Ảnh header dùng số đo document Dashboard. Trạng thái có scroll riêng vẫn cần kiểm tại 10.

| Viewer ready, cả hai theme | Đỉnh khung Wheel (px) | Đỉnh heading Diễn giải (px) | Cao trang (px) |
|---|---:|---:|---:|
| 320 | 615,5 | 7 014,39 | 10 293 |
| 375 | 596 | 6 965,89 | 9 880 |
| 768 | 527,5 | 3 679,39 | 5 876 |
| 1024 | 527,5 | 3 679,39 | 5 876 |
| 1440 | 587 | 2 673,39 | 4 870 |

Form tạo bước 2 rộng 1 072px tại 1440, 311px tại 375 và 256px tại 320. Bài KB rộng 560,625px tại 1440 (max 65ch). Ô bảng đầu tiên 13px, hàng đầu 48,5px tại 1440. Khi so sau redesign dùng đúng selector và fixture. Cần đo ngưỡng 639/640 viewport, 1009/1010 container và cao 999/1000 ở 6b–6f.

### W03 và W08 · Số đo G-B

**W03 · PASS tự động** theo [số đo](evidence/sprint6_m4b_regression/4a-4c/responsive.csv) và [bàn phím](evidence/sprint6_m4b_regression/4a-4c/logs/4-tab.txt). Fixture 6 hồ sơ có tên và địa danh dài, nhãn thay thế, thiếu giờ. Fixture 11 để kiểm phân trang.

**W08 · [96 mẫu](evidence/sprint6_m4b_regression/5/responsive.csv) · [log](evidence/sprint6_m4b_regression/5/logs/5-probe.txt).** Cả hai theme không tràn ngang ở các khổ đã đo. Các dòng log sau tên theme và trạng thái lần lượt là viewport, vùng đo, số li, bố cục, kích thước nhỏ nhất của control, phần tử tràn, gradient đúng phạm vi, số animation, chiều cao hàng đầu, cỡ tên và giờ, chiều rộng sidebar, CSS zoom. Không có animation đang chạy khi giảm chuyển động. Dấu gạch ngang dùng khi không có control hoặc hàng. Vùng đo ngoài danh sách và skeleton là main.

| Trường hợp | Kết quả cần kiểm | Thực tế |
|---|---|---|
| 1440/375/320 và zoom 200% | Một bản ghi mỗi hàng, không tràn ngang, tên và dữ liệu dài đọc đủ, nút ≥44×44px, focus rõ | W03 và W08 rộng 1136/343/288px, 6 hàng. W03 tối thiểu 57,67×44px. W08 Xem lá số 95,58×44px, nút phân trang nhỏ nhất 57,11×44px. Reflow 640×500 rộng 608px. CSS zoom 2 ở 1280 không tràn. Zoom trình duyệt đã xác nhận tại P0.1. |
| Container 639/640 và 1023/1024px | Thử chuyển từ dọc sang hai tầng rồi sang ngang, kiểm chiều cao tự nhiên, khoảng cách, cột dữ liệu và CTA | W03 và W08 đo đúng 639 dọc, 640 và 1023 hai tầng, 1024 ngang. 768 và 1024 viewport cho 704 và 720px hai tầng. |
| 1280px mở/thu sidebar | Hướng thẻ theo không gian thực, giữ trang hiện tại và thứ tự focus. Đối chiếu trang đầy và cuối | W03 và W08 mở 976px hai tầng, thu 1152px ngang. CSS zoom 2 được 336/512px. [10 hàng](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_full_0_light_375.png) và [1 hàng](evidence/sprint6_m4b_regression/4a-4c/images/m4b_after_profiles_last_0_light_320.png) giữ trang và thứ tự Tab. W08 kiểm riêng trang cuối khi thu/mở, Tab qua trang đầy 12 lá số và trang cuối 1 lá số. |

## 9. Contrast và typography

**Sau sửa.** [1 158 nhóm đo đạt](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt), ngưỡng và cực tiểu giữ như lượt đầu. [Trích số đo](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/contrast.csv) nút mắt W10 7,557 Light và 6,723 Dark. Nét focus bàn phím ở nút này rộng 2 px, màu #3b4c8c và #a8b6e8 trên surface, theo các cặp §9 W03–07 lần lượt 8,082 và 8,552. Không mở rộng KG-M6-08.

**P0.3 · 2027-01-01 · PASS trong mẫu.** [1 158/1 158 nhóm đo](evidence/sprint6_m4b_accessibility/pre-ge/contrast.csv) ở 375/1440, thêm 320/768/1024 cho W16–17. Chữ thường thấp nhất 5,072 Light và 5,161 Dark (ngưỡng 4,5). Chữ ≥24 px và icon thấp nhất 4,773 và 5,488 (ngưỡng 3). Đo màu CSS trên [các điểm nền thực](evidence/sprint6_m4b_accessibility/pre-ge/README.md). Không suy rộng sang mọi trạng thái, từng pixel gradient, nét ChartWheel hay vòng focus thủ công. Vòng focus W03–07 đã đo token ở dưới, cần ảnh P0.1 để xác nhận hiển thị.

| Màn hình và thành phần | Light | Dark | Ngưỡng |
|---|---|---|---|
| W16 router · h1 | #b14a4a trên #ffffff · 5,319 | #d97575 trên #161b2e · 5,488 | 3 |
| W16 router · mô tả | #4b5563 trên #ffffff · 7,557 | #9ca3af trên #161b2e · 6,723 | 4,5 |
| W16 404 · h1 / mô tả | 15,126 / 7,112 | 16,217 / 7,288 | 3 / 4,5 |
| W17 · nét spinner | 15,126 | 16,217 | 3 |

Các cặp router được đo trực tiếp bằng cách chặn chunk Terms, riêng với 404. Xem [log hệ thống](evidence/sprint6_m4b_accessibility/pre-ge/system.csv).

**11.** Thang chữ đo được ở §8. Đối chiếu [Design System §17.5](../../../frontend/Design_System_Specification.md#175-quy-ước-m4b-trên-b80f7f1). Không suy ra tỷ lệ tương phản riêng cho lỗi router từ ảnh 404.

[34 cặp RGB đạt ngưỡng](evidence/sprint6_m4b_accessibility/contrast.csv), tính lại từ màu CSS hai theme sau sửa hệ số xanh lam, chưa đo từng pixel gradient. KG-M6-08 tách riêng, Owner ACCEPTED GAP theo §18.

**6a · [228/228 đạt](evidence/sprint6_m4b_regression/6a/contrast.csv)** trên mẫu hai theme. Đối chiếu màu CSS với điểm nền có tỷ lệ thấp nhất trong vùng chữ khi ẩn nét chữ (với nút bo góc “Hồ sơ sinh”, lấy vùng bên trong với `inset=10`). Tỷ lệ tối thiểu của nút liên kết về Hồ sơ sinh là 5,072:1 (khớp bảng `Button primary` 2b), nhãn hệ nhà, engine và mô tả lỗi 6,723:1, thời gian và giá trị hệ nhà 14,96:1, tiêu đề lỗi 5,319:1, h1 13,33:1, gạch dưới focus 6,702:1. H1 Newsreader 28px, thời gian và phiên bản dùng IBM Plex Mono 15/13px. Chỉ main có gradient mới. Chưa xác minh toàn bộ Viewer, còn chữ phụ ở switch, bảng và Diễn giải cần kiểm tại 6c–6e.

**W08 · [20 cặp](evidence/sprint6_m4b_regression/5/contrast.csv) đạt.** Dùng độ chói sRGB và biên gradient của §9 W03. Nền đặc và opacity theo computed style, viền, hover và focus từ token. Chữ đạt ít nhất 5,072 Light và 5,488 Dark, UI đạt ít nhất 4,834 và 6,440. Tên 18px Newsreader semibold, giờ 15px IBM Plex Mono. Hàng đầu ở 1440 cao 80px, gap 12px. Tên dài xuống dòng và thẻ cao tự nhiên.

**W03–W07 · [41 cặp màu](evidence/sprint6_m4b_regression/4a-4c/contrast.csv).** Độ chói sRGB, 4,5 cho chữ và 3 cho UI. Chữ thấp nhất Light 5,072 và Dark 5,002. Focus tối thiểu 4,917. Dùng computed style trên nền đặc, tính riêng token viền, radio, focus và Alert (nền tint 10%, mô tả opacity 90%). Với gradient dùng biên bảo thủ theo kênh #c8cacc ở Light và #382a56 ở Dark, không coi nền phẳng của layout là màu hiển thị. Hai thanh bước rỗng aria-hidden được kiểm theo màu UI. Bảng chỉ bao phủ các cặp đã liệt kê.

**Task 3.** [82 tổ hợp DOM](evidence/sprint6_m4b_regression/3/contrast.csv) theo trạng thái, theme, phần tử, cỡ và cặp màu tại 1440px, đo màu chữ và nền đặc gần nhất ở trạng thái nghỉ. Thấp nhất Light 5,072:1 (liên kết), Dark 5,488:1 (lỗi). H1 28px, H2 22px, nội dung 16/14px. Tái sử dụng [Button và màu focus 2b](evidence/sprint6_m4b_regression/2b-2d/contrast.csv).

**2b · [108/108 phép đo đạt](evidence/sprint6_m4b_regression/2b-2d/contrast.csv) · [Chromium](evidence/sprint6_m4b_regression/2b-2d/logs/2d-audit2.txt).** Fixture tạm trong bản sao Vite render Button, Input và Modal thật trong/ngoài App, so với portal. Đo getComputedStyle, dùng hover, mouse down và Tab. Tính tỷ lệ từ độ chói tương đối sRGB trước khi làm tròn. Bao gồm 4 phép đo nav active trên trang thật. Các cột có ba số theo thứ tự mặc định / hover / nhấn.

| Cặp màu | Light | Dark |
|---|---|---|
| Chữ trên primary | 5,072 / 6,012 / 7,571 | 7,847 / 9,117 / 6,469 |
| Link trên surface | 5,072 / 6,012 / 7,571 | 7,306 / 8,489 / 6,023 |
| Link trên canvas | 4,773 / 5,658 / 7,125 | 7,920 / 9,202 / 6,529 |
| Chữ trên danger đặc, cả ba trạng thái | 5,319 | 5,894 |
| Disabled trên surface-hover | 6,624 | 5,002 |
| Viền Input thấp nhất giữa canvas và surface | 4,550 | 6,723 |
| Vòng focus thấp nhất giữa canvas và surface | 7,605 | 8,552 |

Button App và portal có cùng kết quả, opacity 1. Nút primary mặc định ngoài scope giữ #c08a3e / #d4a05e. Giữ ba cặp loại trừ ở 1a. Số liệu áp dụng cho control đã đo. Chữ phụ dùng `text-subtle` của Dashboard stub và EmptyState vẫn mờ, kiểm lại ở 3 và 4a. Ở 2b link quay về Hồ sơ sinh dùng `text-subtle`, đã sửa và đo ở 6a. Link nhóm Interpretation dùng `text-accent-primary` trực tiếp, kiểm lại ở 6e trước G-C. Chưa xác nhận tương phản toàn trang hay thay token toàn cục.

**2a · [Computed style](evidence/sprint6_m4b_regression/2a/computed.csv) · [CSS trước và sau](evidence/sprint6_m4b_regression/2a/css.txt).** Chỉ số dưới đây là font-size / line-height, đơn vị px. Bảy probe trên 126 ảnh sau khớp cả hai theme. Cột selector trống khi màn hình không có phần tử hiển thị tương ứng.

| Ánh xạ hoặc selector | Trước | Sau |
|---|---|---|
| 7 h1 App và lỗi router, display-sm → heading-lg | 16 / 24 | 28 / 35 |
| Hai legend, h3 → heading-sm | 16 / 24 | 18 / 24,3 |
| body-base ×10 → body-md, sửa biến md | 16 / 24 ở probe md | 14 / 21, riêng LegalDraft giữ leading-relaxed thành 14 / 22,75 |
| body-lg | 16 / 24 do fallback | 16 / 24 qua biến khai báo đúng |
| body-xs → label ×14 và body-sm ×1 cho dấu × | Không có selector cũ | 13 / 18,2 và 13 / 19,5 |
| Nút zoom mobile, heading-xs ×2 | 13 / 19,5 | 18 / 24,3 |

Tailwind khai báo alias tĩnh bằng addBase dùng chung cặp biến heading-sm. Guard quét các key fontSize và danh sách alias tường minh. Bổ sung heading-xs vào nhóm font-size của cn để thay cỡ sm và giữ text-primary trên Button. Không thay token toàn cục, props, màu, scope App hoặc portal. 404 vẫn là 16 / 24 trong code hiện tại, tăng cỡ riêng ở 9b. Các ghi nhận dưới đây mô tả baseline và G1.

[Audit F-01](evidence/sprint6_m4b_before/logs/typography.txt) trên frontend/src ghi 17 file, text-display-sm ×7, text-body-base ×10, text-h3 ×2, text-body-xs ×15, text-heading-xs ×2. Không có selector tương ứng trong CSS build. Biến --text-body-md/lg được tham chiếu nhưng không khai báo. Token thực là --font-size-body-md/lg. Probe trực tiếp ở body cho md/lg 16px, sm 13px. Giá trị lg trùng 16px chưa chứng minh biến hợp lệ. Dashboard h1 16px ở baseline.

**S6.4b.1a** · [Đối chiếu màu đặc](evidence/sprint6_m4b_design/contrast.csv) từ tokens.css, chưa thêm màu gốc. Trong 72 tổ hợp có 69 đạt ngưỡng và 3 bị loại khỏi thiết kế. Trên surface-hover, chữ action Light 4,445, pressed Dark 4,481 và danger Dark 4,083 đều dưới 4,5. Giữ nền surface dưới link và lỗi. Đo lại computed styles, portal và focus ở 2b, Wheel ở 6c. Bảng ánh xạ §2 Design Direction chưa áp dụng vào code.

## 10. Bàn phím và accessibility

### Kết quả sau sửa W10 và W17 · 2027-01-01

| Mục | Kết quả thực tế |
|---|---|
| P0.1 W03–08 | **PASS theo xác nhận thủ công của Owner** ở 100% và 200%. [Biên bản](evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md) ghi theo màn hình. Bộ ảnh tự động theo ca và theme xem §7. |
| P0.4 W16 | **04A–B PASS**. Owner duyệt 6 ảnh và xác nhận kiểm thủ công lỗi router ở zoom 200% trên Light và Dark (§18). |
| P0.2 | [12/12 thao tác](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/journey.txt) ở 375×812 cả hai theme. Focus tới Sao Hỏa và mở diễn giải. |
| P0.3 W10 | **PASS** [10/10](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/settings.csv). Ô cao 44 trong khung 46, nút hiện và ẩn đều 44×44. Ở 320 ô rộng 200. Tab tới nút mắt, Hủy trả focus, E2E 403 và xóa tài khoản thử đạt. |
| P0.3 W09 | **ACCEPTED GAP · KG-S6-24** theo Owner. [100/100 nút HTML](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/targets.csv) tương ứng đạt ≥44×44. Giữ ChartWheel. Ngoại lệ giới hạn ở 100 lượt vùng chọn trực tiếp 10 hành tinh SVG dưới ngưỡng. |
| W17 | **PASS tự động** [20/20](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/fallback.csv) ở 5 kích thước × 2 theme × 2 chế độ. Với reduce, không còn animation và transform không đổi sau 250 ms. Khi tắt reduce vẫn quay 1 giây/vòng. Giữ một status polite, không chiếm focus trong mẫu và biến mất khi trang sẵn sàng. Owner duyệt bản sửa tại P0.4. |

[Đo DOM sau sửa](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt) còn 1 076/3 032 hộp có chiều dưới 44. Ngoài W10-confirm, kích thước và trạng thái trùng lượt đầu. Trong số này, 174 tiêu đề W11 có link phủ thẻ, 100 vùng SVG thuộc KG-S6-24, 790 link footer và 12 link văn bản theo dõi riêng. Không gán ngoại lệ cho cả trang.

[Kiểm thủ công 2026-12-31](evidence/sprint6_m4b_accessibility/S6.4b.10-Manual-Test-Report.md) · Chrome 159, Windows 11, scale 100%, Light/Dark. PASS SkipLink, drawer Escape/restore, Viewer và jump link, Settings hủy/403, lọc KB, vòng focus và liên kết pháp lý. Zoom thật 200% trên cửa sổ 1440 cho W09–W16 theo phạm vi biên bản. Reduced motion đạt W09, W11, W12, W14–16. Không suy rộng sang form hồ sơ, Safari iOS hoặc trình đọc màn hình. [30 lượt axe](evidence/sprint6_m4b_accessibility/axe-live.csv) không phát hiện vi phạm.

**6a.** Nút liên kết “Hồ sơ sinh” (kèm icon mũi tên trái `aria-hidden="true"`, đặt ngang hàng bên phải `h1`) giữ `/app/profiles`, cao 44px, có focus-visible; `titleGap ≥ 12px` và `|titleCenterDelta| < 1px` cả 42 mẫu từ 320px đến 1440px. H1 rộng theo nội dung, chỉ báo focus gạch dưới 2px. Một h1 ở cả 42 mẫu sau, focus đến h1 ở 36 mẫu đã hết tải và cả sáu ca tải chậm sau khi giải phóng request có hash không tồn tại. Giữ focus khi tải lại nền. Các ca axe trong [log](evidence/sprint6_m4b_regression/6a/logs/target.txt) đạt. Chưa kiểm thủ công bằng trình đọc màn hình. Điều hướng hash mới thuộc 6b.

**W08.** [A12–14, Tab và axe](evidence/sprint6_m4b_regression/5/logs/5-target.txt) kiểm list/listitem, h2, time, tên truy cập theo nhãn và giờ, không lộ metadata nội bộ, axe không phát hiện vi phạm trong ChartList. [Probe](evidence/sprint6_m4b_regression/5/logs/5-probe.txt) đặt focus tại control đầu, sau đó Tab qua liên kết theo thứ tự API và phân trang, Shift+Tab ngược một bước. Khi lỗi đồng bộ, Thử lại đứng trước các liên kết. Kiểm href theo ID cả khi trùng tên. Reflow 640×500 và CSS zoom 2 ở 1280 là mô phỏng. Xem P0.1 cho zoom thật. Safari iOS chờ S6.6.5a.

**4a–4c · [Kiểm bàn phím](evidence/sprint6_m4b_regression/4a-4c/logs/4-tab.txt) · [test component](evidence/sprint6_m4b_regression/4a-4c/logs/4c-target.txt) · [E2E](evidence/sprint6_m4b_regression/4a-4c/logs/4-e2e-final.txt).** 16 tổ hợp trang × sidebar × theme × CSS zoom. Tạo mới → Tính lá số → Sửa → Xóa từng hàng → nút phân trang khả dụng, 31 lần Tab cho 10 hàng và 4 lần cho 1 hàng. Shift+Tab về Xóa. Enter qua bước, Space bỏ chọn biết giờ, lỗi về ngày, Back giữ tên. vitest-axe không phát hiện vi phạm trong hai bước form và dialog tính. W06 mở tại Đóng, W07 tại Hủy. Escape/Hủy trả focus về nút gọi, xóa mất nút thì về h1. Đo tự động chưa thay biên bản bàn phím, zoom trình duyệt 200%, trình đọc màn hình hoặc Safari iOS. KG-S6-13 đã đóng theo Chrome. Safari iOS theo KG-S6-26.

**W02 · [Kiểm bàn phím tự động](evidence/sprint6_m4b_regression/3/logs/focus.txt).** Ở 1440/375/320, hai theme, bắt đầu từ CTA và dùng Tab đến Hồ sơ sinh rồi ba liên kết Xem lá số. Shift+Tab quay lại đúng thứ tự. Khi nhận focus qua bàn phím, các liên kết có focus-visible và vòng focus. Enter trên Thử lại chỉ gọi lại danh sách lỗi. Kết quả này tách riêng với kiểm tra thiết bị thật.

**Task 3.** Mỗi mẫu có một h1 “Bảng điều khiển”, ba h2, trạng thái tải có status và lỗi có alert ở đúng vùng. [Component](evidence/sprint6_m4b_regression/3/logs/target.txt) kiểm heading, tên vùng, retry và axe. [Chromium](evidence/sprint6_m4b_regression/3/logs/capture.txt) ghi nhận một lần vào trang và hai khối vào viewport sau cuộn rồi đổi kích thước ở mỗi theme. Khi bật giảm chuyển động, không có animation trong main ở 60 mẫu. Chưa có biên bản Owner về bàn phím thật, NVDA/VoiceOver hoặc Safari iOS.

**2d · [Lần đầu](evidence/sprint6_m4b_regression/2b-2d/logs/2d-layout.txt) · [Sau sửa](evidence/sprint6_m4b_regression/2b-2d/logs/2d-layout2.txt) · [Suite cuối](evidence/sprint6_m4b_regression/2b-2d/logs/2d-e2e.txt).** Back có thể huỷ chuyển trang trước khi router cập nhật key. Drawer xử lý thêm popstate, E2E chờ active Profiles trước Back. 375px giảm chuyển động, focus vào Đóng menu, Tab và Shift+Tab tuần hoàn, Escape trả về Menu. Khi resize lên 1024px, focus chuyển sang mục desktop hiện tại. 320px chế độ thường có transition 320ms. [Đo khoá cuộn](evidence/sprint6_m4b_regression/2b-2d/logs/2d-audit2.txt) ở 375×260, cuộn tới y=90, mở, cuộn nền rồi Escape, khôi phục y=90 cả hai theme. Hook dùng chung useFocusTrap chỉ chuyển Escape cho lớp trên cùng, [test Modal phía trên drawer](evidence/sprint6_m4b_regression/2b-2d/logs/2d-target.txt) kiểm cả việc trả focus và unmount.

[Probe 375×812 Light](evidence/sprint6_m4b_before/logs/probe.txt). Tại /app, một Tab tới skip link, Enter đưa focus tới main-content. Từ Profiles có dữ liệu, đếm từng click hoặc fill là một thao tác, bỏ qua thời gian đợi và scroll tự động của Playwright.

1. Tạo hồ sơ, điền tên, Tiếp tục, điền ngày, điền giờ, điền địa danh, chọn gợi ý, Hoàn tất (8).
2. Mở dialog và xác nhận tính Placidus (2). API hồ sơ và tính thật, gợi ý địa danh là fixture.
3. Chọn Mars và bấm Đọc diễn giải (2). Focus tới button trong panel. Tổng 12. Đây là đường đi theo hành tinh, chưa có jump link trực tiếp. Cần so cùng điểm xuất phát và phân biệt đường tới heading với mở mục cụ thể.

## 11. Hồi quy chức năng và cache

**2027-01-01 · [CI trên 7fa0962](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/ci.txt) PASS.** So với `6e2b915`, FE tăng từ 1 683 lên 1 684 test, BE giữ 809, Default 98 đạt và 1 skip, Preview 1 đạt. Chi tiết §16.

**W10/W17 · [Test local](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/tests.txt).** FE 51/51 ca tập trung. 8/8 E2E Chromium, một worker, không retry, gồm xóa tài khoản thử, API từ chối thông tin cũ, Legal, 404, prerender và ngân sách entry. Vitest đầy đủ **191/191 tệp, 1 684/1 684 test PASS**, thêm 1 test bàn phím W10 so với mã gốc. Còn cảnh báo jsdom về canvas và scrollTo. Không chạy lại suite backend hoặc Preview ở lượt này.

**2027-01-01 · [CI trên 6e2b915](evidence/sprint6_m4b_regression/11/kg23/ci.txt) PASS.** FE 191 tệp / 1 683 test, BE 114 tệp / 809 test. So với S6.4b.0, FE +57, BE giữ nguyên, Default +10 (98 đạt, bỏ qua ca consent khi tắt cờ), Preview giữ 1/1. Thêm một test ngân sách entry so với `b80f7f1`. Lượt CI không báo flaky. Các lỗi lần đầu tại local được giữ ở §2 và dưới đây.

**KG-S6-23 · E2E local, Chromium, backend thật và PostgreSQL 16 cô lập.** [Default](evidence/sprint6_m4b_regression/11/kg23/e2e-default.txt) 97 đạt, 1 skip Preview, 1 timeout 30s ở KB-AC-37. [Chạy riêng](evidence/sprint6_m4b_regression/11/kg23/e2e-default-final.txt) cùng 15 bài đạt trong 22,4s. Tổng cộng 98 ca áp dụng đạt qua hai lượt, gồm kiểm ngân sách mới số 77. [Preview](evidence/sprint6_m4b_regression/11/kg23/e2e-preview-final.txt) 1/1 đạt với hai cờ bật. Không sửa timeout hoặc test cũ. [Probe production](evidence/sprint6_m4b_regression/11/kg23/verify-layouts.mjs) dùng API giả riêng kiểm redirect hai chiều và cô lập layout ở §8. Không chạy lại unit backend vì không thay mã backend.

**11 · Full regression trên b80f7f1.** [CI](evidence/sprint6_m4b_regression/11/ci.txt) sau build và seed. So với kết quả chính thức của task 0.

| Phạm vi | Trước → sau | Lý do |
|---|---|---|
| FE Vitest | 188/1 626 → 191/1 683 | Thêm file cho typography utilities, AppPage, ChartSectionNav và mở rộng các suite hiện có. Coverage statements/branches/functions/lines 93,55/88,43/93,73/94,35%, giảm 1,01/0,40/0,38/0,85 điểm phần trăm so với baseline. |
| BE | 114/809 → 114/809 | Không sửa backend. Coverage 95,09/90/97,18/95,65%. |
| Default | 88 → 97 đạt, cùng 1 skip consent | Dashboard +1, layout +2, Viewer +2, KB +3 và Legal +1. Giữ account-delete.spec.ts. |
| Preview | 1/1 → 1/1 | Bật hai cờ trong lượt riêng, giữ mặc định tắt. |

**4b.** [Tạo, sửa và autocomplete](evidence/sprint6_m4b_regression/4a-4c/logs/4b-target.txt) kiểm chọn địa danh bằng bàn phím, thử lại khi lỗi, xóa lựa chọn khi đổi ngày, quay lại giữ dữ liệu và so payload. [E2E](evidence/sprint6_m4b_regression/4a-4c/logs/4-e2e-final.txt) số 5–8 kiểm CRUD với backend thật. Địa danh dùng phản hồi giả, không xác minh dịch vụ GeoNames ngoài. Số 28 và 54 kiểm không biết giờ gửi `isBirthTimeKnown=false`, `birthTime=null`. Giữ xử lý vĩ độ cao của backend.

**4c.** [Test nhóm](evidence/sprint6_m4b_regression/4a-4c/logs/4c-target.txt) kiểm mặc định Placidus, chọn Whole Sign, chặn gửi trùng, giữ hệ khi lỗi 429/mất mạng, báo lỗi trong dialog và thử lại. W06 chặn Escape, overlay và đóng khi đang tính. W07 khóa nút khi đang xóa, giữ hành vi Escape/overlay theo wireframe, đóng dialog không hủy request. Kiểm xóa lỗi và lùi trang khi xóa bản ghi cuối. Luồng tính và mở Viewer có/không biết giờ qua E2E.

**W02 · giới hạn nhãn.** Mapper `backend/src/modules/chart/presentation/mappers/chart-summary-response.mapper.ts` hiện luôn trả birthProfileLabel null. Nếu id không khớp một trong ba hồ sơ đã tải, Dashboard chỉ hiển thị ngày tính và liên kết. Hai lá số không có nhãn được tính cùng ngày có thể trông giống nhau. Giữ giới hạn dữ liệu theo W02.

**2b–2d.** So với 1 631 test sau 2a, tăng lần lượt 5, 6, 2. [Default E2E](evidence/sprint6_m4b_regression/2b-2d/logs/2d-e2e.txt) có 90 ca đạt gồm 2 ca layout mới, 1 skip Preview. Chưa chạy coverage mới. Bảng dưới thuộc baseline.

| Suite | Files / tests đạt | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|---:|
| FE local | 188 / 1 626 | 94,56% | 88,83% | 94,11% | 95,20% |
| BE CI | 114 / 809 | 95,09% | 90% | 97,18% | 95,65% |

**Task 3 · [Network thực](evidence/sprint6_m4b_regression/3/logs/network.txt).** Chỉ đếm GET hồ sơ và lá số trên Dashboard. Chưa xác thực có 0 GET, 1 refresh bootstrap. Tải lạnh sau đăng ký và đăng nhập có 2 GET, 2 refresh cộng dồn qua hai lần điều hướng toàn trang. Khi quay lại sau tạo và sau xoá đều có 2 GET do danh sách được làm mới khi mount. Không có request riêng để tìm nhãn.

**[Cache và lỗi](evidence/sprint6_m4b_regression/3/logs/target.txt).** MSW đếm 4 lần đọc hồ sơ (đầu, tạo, sửa, xoá), 2 lần đọc lá số (đầu và tạo). Xoá hồ sơ cuối làm mất nhãn ghép theo id nhưng vẫn mở được lá số. Kiểm riêng birthProfileId null. Prefix hiện có phủ pageSize 3. [Mô phỏng Chromium](evidence/sprint6_m4b_regression/3/logs/capture.txt) trên mỗi theme cho thấy retry sau 500 chỉ gọi lại charts, 401 giữa chừng thêm một refresh và phát lại đúng một GET charts. Đăng xuất, đăng nhập tài khoản khác trong cùng tab tạo hai GET mới. Theo dõi DOM không thấy tên hồ sơ mẫu cũ xuất hiện.

Đối chiếu tĩnh tại baseline trước khi thêm Dashboard.

- birth-profile/hooks/query-keys.ts dùng prefix profiles cho danh sách. useCreateBirthProfileMutation và useDeleteBirthProfileMutation invalidate lists. useUpdateBirthProfileMutation invalidate cả lists và detail. Prefix phủ pageSize 3.
- chart/hooks/query-keys.ts dùng prefix charts/list. useCreateNatalChartMutation kiểm user, seed detail và invalidate lists. useChartsQuery giữ dữ liệu trước. QueryClient tắt retry mặc định.
- Xoá profile chỉ invalidate danh sách hồ sơ. backend/prisma/schema.prisma dòng 124 dùng SetNull. Task 3 phải kiểm cache lá số cũ và trường hợp 0 hồ sơ còn lá số, lỗi một khối, cache lạnh/ấm, chuyển tài khoản. Auth logout và xoá tài khoản clear cache. Refresh lỗi loại private queries, giữ knowledge.

### W03 và W08 · Hồi quy G-B

Lưu lệnh và log theo SHA tại §2, cập nhật AC tại §3, ảnh và số đo tại §7–8, kiểm focus/contrast tại §9–10. Owner duyệt riêng ở §6.

| Task | Ca kiểm cần có | Kết quả |
|---|---|---|
| 4a · W03 | Sáu skeleton, rỗng, lỗi/retry và có dữ liệu. Tên dài, nhãn thay thế, có/thiếu giờ. Tạo mới, Tính lá số, Sửa và Xóa đúng hồ sơ, đóng dialog trả focus, xóa mục cuối | PASS · [component](evidence/sprint6_m4b_regression/4a-4c/logs/4a-target.txt), [CRUD](evidence/sprint6_m4b_regression/4a-4c/logs/4-e2e-final.txt) |
| 4a · Phân trang | Tổng 6 hoặc 10 ẩn phân trang. Tổng 11 chia 10 + 1, Trang trước · Trang n · Trang sau, khóa nút biên | PASS · [0/1/6/10/11](evidence/sprint6_m4b_regression/4a-4c/logs/4a-target.txt), [Tab](evidence/sprint6_m4b_regression/4a-4c/logs/4-tab.txt) |
| 5 · W08 | Sáu skeleton tải đầu. Lookup tên chờ/lỗi/đã xóa/chưa xác định. Giữ hệ nhà, thời điểm tính, liên kết đúng ID kể cả trùng tên. Rỗng, retry, lỗi có cache và không cache, trang vượt phạm vi | PASS · [A1–15, B1–18](evidence/sprint6_m4b_regression/5/logs/5-target.txt) và [kiểm trình duyệt](evidence/sprint6_m4b_regression/5/logs/5-probe.txt) |
| 5 · Phân trang | Theo server, mặc định 12. Kiểm tổng 12/13, kích thước server khác 12, Trước · Trang n / N · Sau, biên, aria-current và khóa khi chờ placeholder | PASS · 0/1/12 ẩn, 13 chia 12+1. Server trả 2 cho tổng 3 chia 2+1. Khóa cả hai khi chờ, cho về đầu hoặc cuối khi phục hồi. |

## 12. Hồi quy Chart và App shell

**11 · G-C đã duyệt.** [E2E responsive](../../../../frontend/e2e/interpretation-responsive.spec.ts) trong suite Default §16 bảo vệ zoom 150%, chọn Sun, mở Mars, jump, hash, Back/Forward, các breakpoint và 320px. §8 đo ghim, bảng và panel. [Ảnh G-C](evidence/sprint6_m4b_regression/G-C/manifest.csv) gồm ba bảng, cuộn qua Diễn giải, trường hợp một phần và thiếu nhà. [Diff](evidence/sprint6_m4b_regression/11/docs-check.txt) không đổi ChartWheel hoặc archive F5. Kiểm drawer, skip link và ngoại lệ màu theo §10 và §18.

**6a.** [chart.spec.ts](evidence/sprint6_m4b_regression/6a/logs/chart-e2e.txt) đã kiểm hai luồng biết và không biết giờ sinh, lưu và mở lại lá số, Table/Wheel, chọn đối tượng, Escape, công tắc góc chiếu và tình huống thiếu nhà. Diff frontend chỉ gồm trang detail, khối tổng quan ChartViewerShell và ba file test. Giữ ChartWheel, bảng, Diễn giải, zoom, userChoice, panelRef và các callback. E2E toàn nhóm và đo các ngưỡng W09 còn lại tại 6f.

**W08.** Kiểm đăng nhập → tạo hồ sơ → tính → W08 → W09 trên API thật, rồi đăng nhập bằng tài khoản khác, xác nhận danh sách rỗng và không mở được lá số của tài khoản trước. Chỉ Xem lá số điều hướng, bấm tiêu đề vẫn ở danh sách. [Trích log](evidence/sprint6_m4b_regression/5/logs/5-e2e-first-excerpt.txt). Fixture tổng hợp riêng §8 kiểm 13 lá số và 101 hồ sơ với kết quả tra giới hạn, nhãn đã xóa và chưa xác định, ngày và giờ theo hàm hiện hành. Không thay guard hoặc nghiệp vụ W09.

- [Shell](../../../../frontend/src/features/chart/ui/ChartViewerShell/ChartViewerShell.tsx) render switch → legend khi có → zoom → wheel. [Legend](../../../../frontend/src/features/chart/ui/ChartWheel/AspectLegend.tsx) và [zoom](../../../../frontend/src/features/chart/ui/ChartWheel/ChartZoomControls.tsx) cùng ở ChartWheel. 6c chỉ wrapper. 6a bảo vệ loading, not-found, forbidden, connection, server, invalid-data, ready.
- [uiStore](../../../../frontend/src/shared/stores/uiStore.ts) giữ sidebarCollapsed và mobileDrawerOpen. Từ 2c, [AppLayout](../../../../frontend/src/widgets/app-layout/index.tsx) dùng chung NavLink tới /app với end cho sidebar và drawer, thay hai href về /. Từ 2d, phần nền inert khi mở, dùng useMountAnimation và useFocusTrap, khôi phục style và vị trí cuộn khi đóng. Không sửa UserMenu, route, Wheel hoặc logic dữ liệu.
- [Default sau build](evidence/sprint6_m4b_before/logs/e2e-default-built.txt) có cả ca thật và fixture. Spec responsive đo panel tại 375×667 là 6 490px với fixture riêng, không thay số đo heading thật tại §8. Unknown birth time và no-house được kiểm trong suite. Chưa xác nhận riêng fixture vĩ độ cao. Không suy luận từ isHouseDataAvailable.

## 13. SEO, prerender và hydration

**P0.5 sau sửa · [JSON mới](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/hydration-report.json) PASS local**, `gitDirty=true` trên `6e2b915` + [source.csv](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/source.csv), SHA-256 JSON `001a239b2214c8b160c1f2752975286e80885c87d8eb37fbc80b27481745e7d4`. KB_H01–05, 15 bài, 34 pre-JS, 38 runtime, 2 đối chứng. Max CLS runtime 0,0244 < 0,1. Owner xác nhận báo cáo mới ngày 2027-01-01. [Hash nguồn và JSON](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/source-check.txt) khớp bản thử sau khi commit `7fa0962`. Báo cáo bên dưới giữ theo lịch sử.

**P0.5 · Trước sửa W10/W17.** [Đối chiếu báo cáo](evidence/sprint6_m4b_accessibility/pre-ge/verification.txt) với [nguồn](evidence/sprint6_m4b_regression/11/kg23/source-check.txt) `6e2b915`. SHA-256 JSON `1610c91e91f0186fb6369429d6ba056012f0ee2210090a47573175e8683579fb`. Max CLS 0,0244 áp dụng 38 runtime. Hai đối chứng CSR khi thiếu quy tắc Landing ghi 0,12 và 0,2144, nằm ngoài ngưỡng theo `frontend/scripts/verify-hydration.mjs`. Không chuyển xác nhận cũ sang SHA mới.

**KG-S6-23.** [Build](evidence/sprint6_m4b_regression/11/kg23/build.txt) và [so sánh](evidence/sprint6_m4b_performance/kg23/check.txt) đạt các kiểm tra SEO, sitemap và nội dung. [verify:hydration](evidence/sprint6_m4b_regression/11/kg23/hydration.txt) và [JSON](evidence/sprint6_m4b_regression/11/kg23/hydration-report.json) PASS KB_H01…05, 34 pre-JS, 38 runtime, 2 control, CLS tối đa 0,0244. Thực thi trên bản sao không có .git, nhận diện mã bằng §1. Đây là lượt chạy local mới, tách khỏi xác nhận của Owner cho lượt trước.

**11 · W11–13 và Landing, kết quả sau 8a/8b.** [Build](evidence/sprint6_m4b_regression/11/clean-build.txt) PASS KB-P01…11 và LP-P01…06 với strict=false. [Kiểm độc lập](evidence/sprint6_m4b_performance/check.txt) 17 HTML KB có canonical, đúng một h1, không og:image, sitemap 17 URL, [15/15 Markdown cùng SHA-256](evidence/sprint6_m4b_performance/kb-content.csv). landing.html có OG 1200×630, 279 076 byte, index.html trung tính. Còn cảnh báo vòng import KB.

[Hydration](evidence/sprint6_m4b_regression/11/clean-hydration.txt) PASS local KB_H01…05. [JSON](evidence/sprint6_m4b_regression/11/hydration-report.json) 34 pre-JS, 38 runtime, 2 control. CLS runtime lớn nhất 0,0244 dưới 0,1. SHA trong JSON null do chạy git archive, log ghi đầy đủ SHA. Owner đã xác nhận kết quả trên b80f7f1. Tích hợp vào CI vẫn NOT VERIFIED. Không dùng phép đo CLS để kết luận số lần phát animation.

**5.** [Build và prerender](evidence/sprint6_m4b_regression/5/logs/5-build.txt) PASS. Còn cảnh báo vòng import Knowledge Base. Không thay trang public, không chạy lại verify:hydration ở task này.

**4a–4c.** [Build trước E2E](evidence/sprint6_m4b_regression/4a-4c/logs/4-build.txt) PASS, gồm prerender Landing và Knowledge Base. Hai thay đổi sau build chỉ ở spec Playwright. Không thay trang public hoặc chạy lại verify:hydration trong nhóm này.

**Task 3.** [Build và prerender](evidence/sprint6_m4b_regression/3/logs/build.txt) qua KB-P01–11 và LP-P01–06. Landing và 16 route KB. Vite vẫn cảnh báo vòng import ở knowledge-base. Không đổi các trang public, không chạy lại verify:hydration ở bước này.

**2a · Kiểm tra bổ sung tại local.** [Build](evidence/sprint6_m4b_regression/2a/logs/verified-build.txt) đạt KB-P01…11, LP-P01…06, sitemap 17 URL, OG Landing 1200×630, index trung tính. [npm run verify:hydration](evidence/sprint6_m4b_regression/2a/logs/verified-hydration.txt) exit 0, KB_H01…05 PASS. [Báo cáo](evidence/sprint6_m4b_regression/2a/logs/hydration-report.json) gồm 34 pre-JS, 38 runtime, 2 control. Trường Git null vì bản sao archive không có HEAD, dùng SHA và hash §2 để đối chiếu. Vẫn cần xác nhận của Owner ở các mốc sau.

[Build](evidence/sprint6_m4b_before/logs/build.txt) đạt KB-P01…11 và LP-P01…06. Sitemap 17 URL, 17 file KB không og:image, neutral index, Landing OG 1200×630, 279 076 B. [Hash 15 Markdown](evidence/sprint6_m4b_before/kb-content.csv) để so 8b. [Báo cáo hydration gốc](evidence/sprint6_m4b_before/logs/hydration-report.json) đạt KB_H01…05, 34 pre-JS, 38 runtime và 2 controls. Bản sao git archive không có metadata Git nên script cảnh báo HEAD và để các trường git null. Đối chiếu SHA bằng PAX và hash báo cáo ở §1. Không tự đóng KG-F6-21.

## 14. Hiệu năng PRELIMINARY

**KB · 2027-01-02.** Build lại frontend của `7fa0962` trên Windows, Node 22.18.0, `VITE_SITE_URL=http://localhost:5173`, `VITE_API_BASE_URL=http://localhost:3000`. Lệnh `vite build --manifest --outDir <thư-mục-tạm> --logLevel warn` trả 0. Dùng `node:zlib.gzipSync` mặc định như [B-05](evidence/sprint6_m4b_before/bundles.csv). Chunk `knowledge-base-48ysyOA9.js` khớp từng byte với dist trước đó, 22 888 byte thô, SHA-256 `2ca313148e115120589343bf5ee8c72aa5df2dcb5939ce7e48af2c5f040f7137`.

Mức gzip từ 6 847 lên **8 024 byte** (+1 177 byte, **+17,19%**). Mốc 8 022 trong bảng dưới thuộc `6e2b915`. Lưới responsive, icon chủ đề, focus và hiệu ứng xuất hiện đã được mô tả ở lượt trước. Build còn cảnh báo vòng import. Owner duyệt riêng mức tăng KB tại §18. [S6.7.2a](../../Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#s672a) đo lại KB, Login, Register và Dashboard trên mạng chậm.

**Sau sửa W10/W17.** [Entry JS](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt) 77 635 byte gzip (+26 so với 77 609), dưới trần 82 785 đúng 5 150 byte. E2E ngân sách PASS. [Kiểm lại bản build](evidence/sprint6_m4b_regression/11/pre-ge-check.txt) bằng Node 22.18.0 và gzip mặc định cho tổng CSS 17 868 byte, tăng 3 316 so với B-05 (14 552), trong trần tăng 4 000 byte. Chưa đo lại tổng JS hoặc Lighthouse.

**Mốc `6e2b915` sau sửa KG-S6-23, trước W10/W17 · PASS local và CI §16.** Số byte trong bảng là kết quả B-05 local. Vite trên Ubuntu báo 78,41 kB gzip làm tròn. Test Default đọc entry từ `dist/index.html` và kiểm trần 82 785 byte. [Đối chứng trước và sau](evidence/sprint6_m4b_regression/11/kg23/entry-control.txt). [Bảng theo module](evidence/sprint6_m4b_performance/kg23/bundles.csv) · [log](evidence/sprint6_m4b_performance/kg23/check.txt) · [kiểm tải thực tế bằng Chromium](evidence/sprint6_m4b_regression/11/kg23/layouts-final.txt). Cùng `gzipSync` mặc định, khớp 66 tệp B-05 và 84 tệp giữa build thường và manifest. Dùng hợp của entry và cây import tĩnh của Home, mỗi tệp tính một lần.

| Byte gzip | B-05 | b80f7f1 | 6e2b915 | Đánh giá |
|---|---:|---:|---:|---|
| Entry JS | 80 785 | 83 402 | **77 609** | −5 793 so với trước sửa, còn dư 5 176 dưới trần 82 785 (+2 000) |
| JS Landing gồm entry | 191 271 | 194 597 | **188 342** | 17 → 18 → 25 tệp. Không kéo Chart, Interpretation, Auth hay App layout vào Landing |
| CSS | 14 552 | 17 633 | 17 633 | +3 081, trong 4 KB |
| Chart | 26 202 | 28 380 | 28 443 | +8,55% |
| KB | 6 847 | 7 985 | 8 022 | +17,16% từ B-05, thêm 37 byte sau phân tách. Giải thích theo nhóm trang bên dưới |

`GuestRoute` và `ProtectedRoute` kiểm tra quyền trước khi tải layout. `MarketingLayout` vẫn có sẵn. Boundary bên trong giữ layout khi đổi trang con. Kiểm tra mới trong `landing-build-output.spec.ts` đọc entry thực của `dist/index.html`. Không thay dependency, cấu hình chia chunk, API hoặc đường dẫn.

React Router (30 098), client chứa Axios (23 688) và tiện ích ghép lớp CSS (12 789) là mã dùng chung đã có. Vite phân bổ lại, schemas giảm từ 55 983 còn 23 630. Dashboard, Profiles, Settings, detail, Legal và 404 có lý do như bảng trước sửa. Riêng edit profile +116 byte (+10,31%) so với B-05, mã trang giữ nguyên so với b80f7f1, các tham chiếu chunk thay đổi. Vòng import KB vẫn có cảnh báo.

Lần tải đầu trên bản production local so với b80f7f1 giảm 2 929 byte cho Login và 2 915 cho Register. Dashboard tăng 681 byte, Settings tăng 589, mỗi trang App thêm 11 tệp JS. Tách layout có thể tạo lượt chờ trước trang con. Tổng gzip theo tệp chưa phản ánh độ trễ mạng hay cache. Cần đo trên staging/M7.

**Lịch sử đo trước tối ưu · b80f7f1 · [Bảng đầy đủ](evidence/sprint6_m4b_performance/bundles.csv) · [phép đo](evidence/sprint6_m4b_performance/compare.mjs) · [log](evidence/sprint6_m4b_performance/check.txt).** Trên Windows cùng Node 22.18.0, gzipSync mặc định từng file. Khớp 66/66 tài sản B-05 theo byte, gzip và SHA-256. 72/72 tài sản sau khớp build thường với build có manifest. Đánh giá ngưỡng đề xuất O-M4B-19, không thay phép đo staging.

| Tệp hoặc nhóm | Trước → sau (byte gzip) | Kết quả |
|---|---|---|
| Entry JS (khóa index.html trong manifest) | 80 785 → 83 402 | Lượt này vượt 2 KB (+2 617). KG-S6-23 đã đóng sau khi sửa. |
| CSS tổng | 14 552 → 17 633 | PASS +3 081 dưới 4 KB. index.css 16 311 và 4 phần tách riêng. |
| Chart, schemas | 26 202 → 28 380 và 55 983 → 53 349 | Chart +8,31%, schemas giảm. |
| Landing | 6 911 → 6 650 | PASS không có chart hoặc Interpretation trong cây import tĩnh, không có import động trực tiếp từ Home. Router lazy tách riêng. Tổng JS tĩnh gồm entry 191 271 → 194 597 (+3 326). |
| KB | 6 847 → 7 985 | +16,62%. Lưới responsive, icon chủ đề, focus và reveal. |
| Dashboard, Profiles, Settings, detail | +2 339, +355, +261, +298 | Thay placeholder bằng hai khối dữ liệu, danh sách và dialog, vùng xóa có quản lý focus, điều hướng phân đoạn. |
| LegalDraft, Terms, 404 | +172, +93, +170 | Cung trang trí, kiểu chữ, trạng thái focus và bố cục lỗi. |
| Chunk dùng chung | SkipLink +1 961, cn mới 12 789, Button −7 964 | SkipLink chứa cả logic persist theme. cn gồm mã React và ghép lớp CSS. Không có dependency mới. Chi phí phân bổ lại cần xem cùng tổng tải, chưa xác nhận tối ưu cho chunk mới >10 KB. |

Các giải thích dựa trên diff và nội dung chunk, không gán chính xác số byte cho từng tính năng. Đối chiếu quyết định về KB ở §18 và chi phí tách layout ở §19.

[bundles.csv](evidence/sprint6_m4b_before/bundles.csv) đo file dist/assets sau npm run build, Node zlib.gzipSync mặc định và level 9. So cùng hệ điều hành, phiên bản Node và cột gzipDefault ở 11. Đơn vị byte. Entry 80 785, schemas 55 983, chart 26 202, KB 6 847, Landing 6 911, CSS 14 552 (raw 87 765). Không trộn số đo v1.0 hoặc số kB làm tròn của Vite. Lighthouse thuộc M7.

## 15. Known Gaps

- [KG-S6-25](Sprint_6_Known_Gaps_Registry.md#kg-s6-25) · **ACCEPTED GAP** trong M4b theo [G1 W16](../../../frontend/design/sprint6-m4b/G1_Amendment_W12_W14_W15_W16.md), D-M4B-14, O-M4B-14 và AC 9b. 404 và lỗi router chỉ hiện thông báo. Người dùng phải tự dùng trình duyệt để quay về hoặc tải lại. Rà lại khi thay đổi UX khôi phục.
- [KG-S6-26](Sprint_6_Known_Gaps_Registry.md#kg-s6-26) · **OPEN · NOT VERIFIED**. Phạm vi Safari iOS tách khỏi KG-S6-13. [S6.6.5a](../../Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#s665a) kiểm trên thiết bị thật và ghi bằng chứng ở Matrix M6.

**KG-S6-24 · ACCEPTED GAP ngày 2027-01-01** theo [Registry §5](Sprint_6_Known_Gaps_Registry.md) và §18. Giữ nguyên ChartWheel và lối chọn qua HTML. Ngoại lệ này tách riêng với KG-M6-08 về màu nét góc chiếu.

**[Registry](Sprint_6_Known_Gaps_Registry.md) · 2027-01-01 · Owner xác nhận đóng theo O-M4B-21.**

| Gap | Trạng thái | Bằng chứng |
|---|---|---|
| KG-S6-12 | **CLOSED** | Dashboard về `/app` từ hai điểm vào, active đúng. AppLayout, layout.spec và G-A (§6, §11–12). |
| KG-S6-13 | **CLOSED** | Drawer giữ focus, Escape trả về Menu trên Chrome 375 px (§10). Safari iOS bàn giao M6. |
| KG-S6-14 | **CLOSED** | UI-04/05, form tối đa 720 px và một thao tác tới Diễn giải. G-B, G-C, §7–8 và §12. |
| KG-S6-15 | **CLOSED** | UI-06, lưới KB, bộ lọc và cột đọc. G-D v2 được duyệt và hydration mới được xác nhận (§13, §18). |
| KG-S6-23 | **CLOSED** | Entry JS 77 635 byte gzip ≤ 82 785 (§14). E2E ngân sách đạt. CI §16 khớp nguồn. M7 đo tải thực. |

KG-M6-08 và KG-S6-24 giữ phạm vi đã chấp nhận. KG-S6-06, KG-F6-14, KG-F6-21 còn mở. KG-F6-07 PARTIALLY RESOLVED. KG-S6-20 vẫn có 5 phát hiện. KG-S6-11 tiếp tục chặn go-live.

## 16. CI URL và SHA

**2027-01-02 · Push đóng G-E trên `dev` · `a8c5d8d5b75219f07768e3e5283cc977d5daed9b`.** SHA trên `origin/dev` khớp checkout trong [job build-and-test (Node 22.x)](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53271848682/job/164974079296). [CI #622](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53271848682) **PASS** · 08:24:04–08:26:06 UTC theo log. Đây là workflow duy nhất được kích hoạt cho 9 tệp tài liệu và `.gitattributes`. Frontend CI lọc đường dẫn, kết quả frontend áp dụng cho mã nguồn `7fa0962` bên dưới.

- Lint, format, OpenAPI, typecheck và build đạt. 114/114 tệp, 809/809 test đạt. Coverage statements 95,09%, branches 90%, functions 97,18%, lines 95,65%.
- `npm audit --omit=dev` báo 4 high và 1 moderate, khớp KG-S6-20. Bước này chỉ cảnh báo theo D-S6-M1-05. Giữ nguyên trạng thái của gap.

**S6.4b.11–12 · SHA evidence `87cb9a40d44874d4fda9147f8a5d25fe77858402`**. Commit chỉ có 107 tệp trong `docs/`. GitHub Actions ghi nhận [Backend CI #621](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53122736379) **PASS**. [Frontend CI](../../../../.github/workflows/frontend-ci.yml) lọc theo đường dẫn nên không chạy trên commit này. SHA cha `7fa0962da9f7afb872199ae6521192a456b95598` là mã nguồn cuối. Đối chiếu `git diff --name-only 7fa0962 87cb9a4` và [log trước G-E](evidence/sprint6_m4b_regression/11/pre-ge-check.txt). Các kết quả CI sau áp dụng cho mã nguồn.

**2027-01-01 · PASS 2/2 · push dev · `7fa0962da9f7afb872199ae6521192a456b95598`.** `git ls-remote origin refs/heads/dev` sau push và SHA checkout của cả hai job khớp. [Các bước và trích log UTC](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/ci.txt) · [đối chiếu mã](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/source-check.txt). Coverage theo thứ tự statements, branches, functions, lines.

| Workflow | Kết quả trên `7fa0962` |
|---|---|
| [Frontend CI #593](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53120333382/job/164493900543) | **PASS** format, lint, typecheck, 191 tệp, 1 684/1 684 test, build. Default 98 đạt, 1 skip. Registration Consent Preview 1/1. Coverage 93,60/88,51/93,95/94,36%. |
| [Backend CI #620](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53120333389/job/164493899904) | **PASS** lint, format, OpenAPI, typecheck, 114 tệp, 809/809 test và build. Coverage 95,09/90/97,18/95,65%. |

Entry JS do Vite trên CI báo 78,44 kB gzip làm tròn. Số đo 77 635 byte ở §14 là local. Audit production dạng cảnh báo, FE 0 và BE 4 high, 1 moderate (KG-S6-20). Hydration §13 chạy local. SHA này chỉ gồm mã và test, chưa gồm tài liệu và bằng chứng 11–12.

## 17. EC-S6-09B

**EC-S6-09B · PASS WITH KNOWN GAPS**. Owner xác nhận G-E và đóng M4b ngày 2027-01-02 với các ngoại lệ và phần việc chuyển tiếp dưới đây.

- Ngoại lệ đã duyệt của W09 và W16 gồm KG-M6-08 (màu nét góc chiếu), KG-S6-24 (vùng chọn SVG) và KG-S6-25 (thiếu thao tác khôi phục trong trang).
- Chưa xác minh NVDA/VoiceOver (KG-S6-06, KG-F6-14) và drawer trên Safari iOS (KG-S6-26). KG-F6-21 còn thiếu hydration trong CI dù báo cáo local đã được xác nhận.
- Ngân sách KB có ngoại lệ riêng tại §18. Chi phí tải lần đầu Auth/App và KB trên mạng chậm chờ S6.7.2a. KG-S6-23 đã đóng cho entry JS.
- Bàn giao riêng KG-S6-20 (audit), KG-F6-07 (OG của KB) và KG-S6-11 (go-live). EC-S6-05 tiếp tục NOT VERIFIED.

| Tiêu chí | Bằng chứng và trạng thái |
|---|---|
| Route trong phạm vi | PASS triển khai §3–4. G-A đã duyệt §6. |
| Dashboard và dữ liệu thật | PASS §11, hai query hiện có. |
| Utility chữ và test bảo vệ | PASS §3, typography-utilities.test.ts. |
| Nav và focus drawer | PASS Chrome §10–12. Safari iOS NOT VERIFIED. |
| ChartViewer, state và ChartWheel | PASS trong mẫu §8 và §12, sai lệch y 1px đã ghi. |
| Contrast, overflow, zoom, focus, vùng chạm | W03–08 PASS theo Owner 100%/200%, W10 và W17 đã duyệt, KG-S6-24 và KG-M6-08 ACCEPTED GAP riêng. W16 đã duyệt ảnh, 04B PASS cả hai theme. NVDA/VoiceOver NOT VERIFIED (§19). |
| KB, SEO, hydration | PASS local sau sửa §13. Owner xác nhận P0.5. |
| W16 | PASS theo AC 9b về trình bày. KG-S6-25 ghi giới hạn khôi phục cho cả 404 và lỗi router. |
| Legal | PASS văn bản chuẩn hóa, banner, noindex và E2E §2–3. |
| M2 | PASS Default/Preview và xóa tài khoản. EC-S6-05 NOT VERIFIED. |
| M3/M4 | PASS §4, §6–7 và §11 cho Auth, header và Landing trong phạm vi đo. |
| Số test và CI | Xem §11 cho bản sửa. CI §16 PASS trên `7fa0962`. |
| Route, API, dependency, backend, workflow | PASS [kiểm diff](evidence/sprint6_m4b_regression/11/docs-check.txt). |
| Matrix, Registry và sign-off | Có đủ 19 mục và disposition §15. G-E đã ký §18. Ngưỡng entry PASS local và CI §14–16. |

## 18. Owner sign-off

**2027-01-02 · KB.** Owner xác nhận qua chat “Duyệt mức tăng KB cho riêng M4b, đo lại ở M7”. Quyết định áp dụng cho 6 847 → 8 024 byte gzip (+1 177 byte, +17,19%) trên mã `7fa0962`. Giữ ngưỡng chung của plan M4b §12.2. Đo lại tại S6.7.2a.

**2027-01-02 (UTC+7) · G-E và EC-S6-09B · PASS WITH KNOWN GAPS.** Owner xác nhận qua chat “Tôi xác nhận G-E và duyệt đóng M4b với trạng thái PASS WITH KNOWN GAPS.” Phạm vi S6.4b.0–12 gồm mã nguồn `7fa0962` và bộ bằng chứng S6.4b.11–12 `87cb9a4`. [§16](#16-ci-url-và-sha) ghi SHA đầy đủ và CI từng mốc.

Giữ các ngoại lệ và nghĩa vụ bàn giao tại [§17](#17-ec-s6-09b). Quyết định này chỉ đóng M4b. EC-S6-05 vẫn NOT VERIFIED và KG-S6-11 vẫn chặn go-live. Các phê duyệt từng phần được lưu tại [Phụ lục B](#owner-history).

## 19. Rủi ro và bàn giao

**2027-01-01 · Trước khi ký G-E** (plan §10.2–10.3, §12.1 và §17). Đánh số theo checklist P0 của Owner. [Mẫu biên bản P0.1, 4, 5](evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md) bổ sung cho [biên bản 10](evidence/sprint6_m4b_accessibility/S6.4b.10-Manual-Test-Report.md).

1. **PASS theo Owner.** W03–W08 đạt ở zoom 100% và 200%. Ảnh bổ sung 32/32 đã xác minh §7, phạm vi xác nhận tại [Phụ lục B](#owner-history).
2. **PASS §10.** Tạo hồ sơ → Placidus → Mars → Đọc diễn giải, 12/12 thao tác ở mỗi theme.
3. **PASS trong mẫu + KG-S6-24 ACCEPTED GAP.** Đã sửa W10 và W17, giữ nguyên ChartWheel. Xem §9–10 và [kiểm tra sau sửa](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/verification.txt). Owner đã duyệt W10 và W17.
4. **PASS 04A–04D.** Owner duyệt [6 ảnh W16](evidence/sprint6_m4b_regression/11/router.csv) và bản sửa [W17](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/fallback.csv). Owner xác nhận riêng 04B đạt ở zoom trình duyệt 200% trên Light và Dark.
5. **PASS theo Owner.** [Hydration sau sửa](evidence/sprint6_m4b_accessibility/pre-ge/follow-up/hydration-report.json) đã được xác nhận §13. Đã đóng 5 gap §15, giữ phê duyệt G-A đến G-D v2. Danh sách ngoại lệ tại §17.

**2027-01-02 · Sau G-E.** Đối chiếu SHA tại §16 và quyết định tại §18. Tiếp tục theo dõi [bàn giao](../../../frontend/design/sprint6-m4b/M4b_Handoff.md) và các mục còn mở tại §17. Giữ plan tạm cho đến quyết định riêng.

**Bàn giao M6/M7.** S6.6.5a bắt buộc kiểm drawer Safari iOS, S6.6.10 theo dõi hydration và kiểm trình đọc màn hình trên staging. S6.7.2a đo chuỗi tải layout rồi tới trang của Login, Register, Dashboard và đo lại KB. Ghi số request, byte truyền, khoảng chờ và thời điểm dùng được trên mạng chậm với cache lạnh và ấm. Xem [checklist M7](../../Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md#s672a).

**12 · [Bàn giao M5/M6/M7](../../../frontend/design/sprint6-m4b/M4b_Handoff.md).** Ưu tiên quyết định §18, phần chưa kiểm §8–10 và ngân sách §14. M5 có thể bắt đầu theo D-S6-21. M6 kiểm staging, Nginx và hydration. M7 kiểm hiệu năng thực, Known Gaps và điều kiện go-live.

---

<a id="history-m4b"></a>

## Phụ lục A · Nhật ký triển khai

<details>
<summary>Xem nhật ký theo mốc triển khai</summary>

Nhật ký giữ nguyên các kết luận tại thời điểm ghi. Trạng thái có hiệu lực nằm ở [đầu Matrix](#current). Các dòng chờ kiểm trong phụ lục có thể đã được thay thế.

S6.4b.0 · PASS WITH KNOWN GAPS · Owner đã xác nhận ngày 2026-12-28.
Ngày 2026-12-27 (UTC+7). [Plan v1.5](../../Sprint_6_M4b_Remaining_Pages_UI_Redesign_Plan.md) · [Manifest 172 ảnh](evidence/sprint6_m4b_before/manifest.csv) · [Logs](evidence/sprint6_m4b_before/logs/) · [Bundle](evidence/sprint6_m4b_before/bundles.csv).

Cập nhật 2026-12-28 (UTC+7) sau khi Owner duyệt thiết kế. Số liệu §1–2 và §7–16 thuộc baseline trừ các đoạn ghi riêng S6.4b.1 và yêu cầu đo của các phụ lục W09, W03/W08, W11 và W12/W14–16. Frontend CI chưa có run cho SHA baseline. Backend audit trả exit 1. Đã duyệt G1, chưa nghiệm thu EC-S6-09B. Các mục của task tương lai mặc định **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED**.

**S6.4b.1 · PASS · Owner đã duyệt G1 ngày 2026-12-28**

**S6.4b.2a · PASS · Owner đã duyệt · 2026-12-29 (UTC+7)**

[Kết quả kiểm tra](evidence/sprint6_m4b_regression/2a/verification.txt) · [Manifest 126 cặp ảnh](evidence/sprint6_m4b_regression/2a/manifest.csv) · [Số đo](evidence/sprint6_m4b_regression/2a/computed.csv) · [Log](evidence/sprint6_m4b_regression/2a/logs/). Đã đủ điều kiện bắt đầu 2b. Các kết quả 2a dưới đây bổ sung cho số liệu lịch sử, không thay bộ before của S6.4b.0.

**S6.4b.2b–2d · PASS · Owner đã duyệt · 2026-12-30 (UTC+7)**

Base 2a đã duyệt và commit `e1182373bb4ad7832b58427274db2d2ce72d360a`. Owner duyệt nhóm 2b–2d ngày 2026-12-30. [Source theo từng bước](evidence/sprint6_m4b_regression/2b-2d/source.csv) · [Log](evidence/sprint6_m4b_regression/2b-2d/logs/) · [Tương phản](evidence/sprint6_m4b_regression/2b-2d/contrast.csv) · [Responsive](evidence/sprint6_m4b_regression/2b-2d/responsive.csv) · [8 ảnh](evidence/sprint6_m4b_regression/2b-2d/manifest.csv). KG-S6-12 đủ điều kiện đề xuất đóng, KG-S6-13 chờ biên bản thủ công. Chưa nghiệm thu G-A.

**S6.4b.3 · W02 Dashboard · chờ Owner review G-A · 2026-12-30 (UTC+7)**

Base nhóm 2b–2d đã duyệt và commit `2db16635c570763667607d81796b2088d360d108`. Đã commit task 3 tại `b3c1d5150243d487b9f15e713e5ea1a1d758f9a2`. [7 file đã kiểm](evidence/sprint6_m4b_regression/3/source.csv) · [24 ảnh](evidence/sprint6_m4b_regression/3/manifest.csv) · [Network](evidence/sprint6_m4b_regression/3/logs/network.txt) · [Responsive](evidence/sprint6_m4b_regression/3/responsive.csv) · [Tương phản](evidence/sprint6_m4b_regression/3/contrast.csv). Owner yêu cầu chỉnh gradient rồi commit Dashboard.

**S6.4b.4a–4c · W03–W07 · PASS local · Owner đã duyệt · 2026-12-30 (UTC+7)**

[17 file frontend](evidence/sprint6_m4b_regression/4a-4c/source.csv) · [Nhật ký](evidence/sprint6_m4b_regression/4a-4c/logs/) · [70 ảnh](evidence/sprint6_m4b_regression/4a-4c/manifest.csv) · [110 phép đo](evidence/sprint6_m4b_regression/4a-4c/responsive.csv) · [Tương phản](evidence/sprint6_m4b_regression/4a-4c/contrast.csv) · [Xác minh](evidence/sprint6_m4b_regression/4a-4c/verification.txt). Owner yêu cầu commit riêng 4a–4c và tiếp tục task 5. Chưa nghiệm thu G-B.

**S6.4b.5 · W08 · PASS local · Owner đã duyệt · G-B còn mở tại thời điểm đó · 2026-12-30 (UTC+7)**

[Source](evidence/sprint6_m4b_regression/5/source.csv) · [Logs](evidence/sprint6_m4b_regression/5/logs/) · [48 ảnh](evidence/sprint6_m4b_regression/5/manifest.csv) · [Responsive](evidence/sprint6_m4b_regression/5/responsive.csv) · [Tương phản](evidence/sprint6_m4b_regression/5/contrast.csv). Nhóm 4a–4c đã commit riêng tại `71dddef5eb3f8c08ce3d8e0c276e84227e3a89c2`. Owner yêu cầu commit riêng W08 và tạm dừng trước S6.4b.6a. [Kiểm tra artifact](evidence/sprint6_m4b_regression/5/verification.txt).

**2026-12-31 (UTC+7) · G-B hoàn tất theo yêu cầu Owner · D-M4B-20 đã sửa đổi.** Owner chọn Git + Google Drive cho M4b. Giữ lịch sử và mọi liên kết đã commit. Xem [hồ sơ lưu trữ](#gb-archive) và [kết quả kiểm tra](evidence/sprint6_m4b_regression/G-B/verification.txt). Đã push `dev` tới `656fa8d` và đối chiếu SHA từ xa. Chưa có PR. Đã kiểm xong G-B trước khi bắt đầu 6a.

**Lịch sử 2026-12-31 · S6.4b.6a · W09 · PASS local, khi đó chờ Owner review.** [Source](evidence/sprint6_m4b_regression/6a/source.csv) · [Vitest](evidence/sprint6_m4b_regression/6a/logs/test.txt) · [E2E sau build](evidence/sprint6_m4b_regression/6a/logs/chart-e2e-final.txt) · [Ảnh](evidence/sprint6_m4b_regression/6a/manifest.csv) · [Xác minh](evidence/sprint6_m4b_regression/6a/verification.txt). Chưa bắt đầu 6b, chưa đóng G-C.

**2026-12-31 · S6.4b.10.** Owner đã duyệt G-C, G-D và chuyển sang 11 theo [biên bản](evidence/sprint6_m4b_accessibility/S6.4b.10-Manual-Test-Report.md). Các trạng thái bên dưới theo thời điểm từng lượt. Bản ảnh mới ở §7, phạm vi phê duyệt ở §18.

**Mốc trước W10/W17 · 2027-01-01 · KG-S6-23 đã được Owner duyệt. CI PASS trên dev tại `6e2b915`.** Entry 77 609 byte gzip, dưới trần 82 785. [Kết quả CI](evidence/sprint6_m4b_regression/11/kg23/ci.txt) · [kiểm mã nguồn](evidence/sprint6_m4b_regression/11/kg23/source-check.txt) · [bàn giao](../../../frontend/design/sprint6-m4b/M4b_Handoff.md). **G-E và EC-S6-09B vẫn NOT VERIFIED**. Xem §16–19 cho trạng thái mới nhất và việc còn lại. Các lượt cũ giữ kết quả theo thời điểm ghi nhận.

**2027-01-01 · dev [7fa0962](https://github.com/KhongphaiHphuc0705/astroviet/commit/7fa0962da9f7afb872199ae6521192a456b95598) · CI 2/2 PASS.** Owner duyệt W10/W17, 6 ảnh W16 và xác nhận hydration mới. KG-S6-12 đến KG-S6-15 và KG-S6-23 **CLOSED**. [Ảnh W03–W08](evidence/sprint6_m4b_regression/G-E/manifest.csv) đã đối chiếu §7. **G-E và EC-S6-09B chưa ký**. Xem §16–19 và [biên bản bổ sung](evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md) cho xác nhận **04B PASS** ở zoom 200% trên cả hai theme.

</details>

<a id="owner-history"></a>

## Phụ lục B · Phê duyệt theo thời gian

<details>
<summary>Xem các xác nhận của Owner trước G-E</summary>

Ngày 2026-12-28 (UTC+7), Owner xác nhận S6.4b.0 trong chat và yêu cầu commit baseline rồi thực hiện S6.4b.1. Giữ nguyên các khoảng trống tại §1–17. Cùng ngày, Owner đã xác nhận riêng G1 cho S6.4b.1 và duyệt bổ sung thiết kế W09, W03/W08, W11 và W12/W14–16 (§5). G-B, G-C, G-D và G-E vẫn **NOT VERIFIED — HUMAN CONFIRMATION REQUIRED**.

Ngày 2026-12-29 (UTC+7), Owner duyệt S6.4b.2a trong chat, cho phép commit riêng 2a và triển khai 2b–2d. Chưa duyệt G-A.

Ngày 2026-12-30 (UTC+7), Owner duyệt 2b–2d trong chat và yêu cầu commit riêng nhóm này trước khi làm 3. Phê duyệt không kèm biên bản bàn phím hay Safari iOS. G-A còn cần Dashboard task 3 và phê duyệt riêng. EC-S6-05 vẫn **NOT VERIFIED**.

Chưa có biên bản thủ công G-A. Owner cho phép tiếp tục 4a–4c ngày 2026-12-30. Đã commit riêng Dashboard theo yêu cầu. Owner xác nhận qua chat “Tôi duyệt S6.4b.4a–4c.” Cùng ngày Owner yêu cầu commit nhóm 4 và triển khai S6.4b.5. Tại thời điểm đó, W08 chưa được duyệt.

Ngày 2026-12-30 (UTC+7), Owner xác nhận qua chat “Tôi duyệt S6.4b.5.” và yêu cầu cập nhật Matrix, commit riêng task 5, tạm dừng trước S6.4b.6a. Cả 4a–4c và 5 đã được duyệt. Tại thời điểm đó G-B còn mở, chưa có xác nhận đóng gate hay quyết định thay đổi chính sách lưu ảnh. Các kiểm tra thủ công tại §10 vẫn chờ xác nhận.

2026-12-31 · Owner duyệt chính sách D-M4B-20. Hai quyết định duyệt task ngày 2026-12-30 được đối chiếu lại với [manifest 4a–4c](evidence/sprint6_m4b_regression/4a-4c/manifest.csv) SHA-256 `9525684BDF7ED2FBA8ED93CFA9F84C6682C980535EA765AE411546A1055200BC` và [manifest 5](evidence/sprint6_m4b_regression/5/manifest.csv) SHA-256 `3D5711E630186B633C67157E02033383484D7FAAC535C638E7511266DD3943FE` theo byte Git LF. Theo yêu cầu hoàn tất G-B và chuyển 6a sau khi xác minh, đóng G-B với [manifest tổng hợp](#gb-archive) SHA-256 `A9BF25FFB316AF32AEF3F552B54540942EBED8021B7F23372B5EA56DD08E4917`. Đây là hash đối chiếu khi đóng gate, không ghi nhận chữ ký số hay việc Owner đã tự kiểm hash. Các giới hạn kiểm thủ công §10 vẫn được bảo lưu.

**2026-12-31 · [Owner](evidence/sprint6_m4b_accessibility/S6.4b.10-Manual-Test-Report.md)** duyệt G-C, G-D, KG-M6-08 ACCEPTED GAP và vào 11 trên dev@2e896bd + 9–10. Hash manifest đối chiếu G-C `3AED0BC5C1C1F63BEF78E495139EE0EBB7FE68363A1D94203946A968A543D106`, G-D gốc `11500CB5C6ACACFCE058CFAD732A9A9BDEC0ED0AEAD9804791EC37F74BFB57BF`. Biên bản không ký hash. G-D v2 `F4B31B3B9467708F7AC782525DCB6622B4C631E189EABF8BC21D2E5A728B1752` được phép lưu tại thời điểm đó. Xác nhận bổ sung nêu trên.

**12 · Lịch sử trước xác nhận bổ sung.** Owner cho phép push dev đến commit 10 để chạy CI, lưu và xác minh G-D v2, đồng bộ đặc tả, Sprint 6 và Registry theo biên bản. O-M4B-21 giữ quyền đóng cho Owner, O-M4B-23 dùng EC-S6-09B. Chưa xác nhận riêng G-A, manifest mới, hydration, KG-S6-23 hay G-E. Không có commit 11–12 hoặc PR.

**2026-12-31 · Owner xác nhận bổ sung qua chat.** G-A (App shell và Dashboard) **APPROVED**, G-D v2 **APPROVED** gắn với [manifest](evidence/sprint6_m4b_after/manifest.csv) SHA-256 `F4B31B3B9467708F7AC782525DCB6622B4C631E189EABF8BC21D2E5A728B1752` và xác nhận [kết quả hydration](evidence/sprint6_m4b_regression/11/hydration-report.json) **PASS** trên `b80f7f1`. Đây là phê duyệt kết quả đã báo cáo. Tại mốc đó, lượt chạy sau sửa, KG-S6-23 và G-E còn chờ review. Chưa quyết định đóng KG-S6-12…15.

**2027-01-01 · Owner duyệt bản sửa KG-S6-23 qua chat**, yêu cầu commit, push lên dev và theo dõi CI. Đã thực hiện §16. Khi đó chưa có xác nhận đóng Registry, G-E hay EC-S6-09B. Chưa tạo PR.

**2027-01-01 · Owner xác nhận qua chat.** [Kiểm thủ công W03–W08](evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md) đều đạt ở zoom 100% và 200%. Xác nhận tổng hợp, không có thông tin riêng theo theme, phiên bản trình duyệt, SHA chạy tay hay ảnh bổ sung. Owner đồng ý giữ nguyên ChartWheel và chấp nhận riêng vùng chọn hành tinh SVG W09 dưới 44×44 px, ghi KG-S6-24. Owner yêu cầu sửa W10 và W17 rồi dừng review. Khi đó chưa có phê duyệt bản sửa, P0.4–5 hay G-E.

**2027-01-01 · Phê duyệt W10, W16, W17 và hydration qua chat.** Owner duyệt W10, W17 và 6/6 ảnh W16 Router Error Light/Dark 1440, 375 và 320 px ngoài G-D v2. [Manifest W16](evidence/sprint6_m4b_regression/11/router.csv) SHA-256 `da9739f4c2953c5d17d05e8a9f2b8831b159d09c03460c8c35d35f788d2b371e`. Owner xác nhận báo cáo hydration mới §13, thông báo đã lưu ảnh W03–W08 trên Drive (§7) và yêu cầu đóng KG-S6-12, 13, 14, 15 và 23. Các hash dùng để đối chiếu bằng chứng. G-E và EC-S6-09B chưa được xác nhận. [Biên bản cập nhật](evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md).

**2027-01-01 · 04B PASS theo Owner.** Owner xác nhận qua chat “Tôi xác nhận 04B đạt ở zoom 200% trên cả hai theme.” Đây là kết quả kiểm thủ công W16 Router Error ở cửa sổ thấp, độc lập với việc duyệt sáu ảnh 04A. [Biên bản](evidence/sprint6_m4b_accessibility/pre-ge/Owner-Manual-Test-Report.md) đã ghi riêng Light và Dark. G-E và EC-S6-09B chờ quyết định riêng.

</details>

<a id="previous-checks"></a>

## Phụ lục C · Checklist và trạng thái đã được thay thế

<details>
<summary>Xem checklist và kết quả lịch sử</summary>

### Phạm vi và quyết định trước các gate

Chờ G-C (Viewer), G-A (shell và Dashboard), G-D (Settings, KB, Legal và System). Không dùng ảnh before để nghiệm thu after.

Các task **6b–6f, 7, 8a–8b, 9a–9b, 10–12** chưa bắt đầu. 8c ngoài B.

Chưa đo lại contrast toàn bộ. KG-M6-08 Light 2,56:1 là số lịch sử. Giữ OPEN, chờ đo và Owner quyết định nếu cần ngoại lệ. Đã kiểm portal của Modal trong 2b ở đầu §9.

**Lịch sử trước 6b**

KG-S6-12 đã có kiểm thử và Owner duyệt 2c, đề xuất đóng khi cập nhật Registry. KG-S6-13 đã có regression local và Owner duyệt 2d, vẫn OPEN chờ biên bản thủ công §10. KG-S6-14/15 chờ triển khai. KG-M6-08 và KG-F6-21 còn mở. Chưa cập nhật registry hay ghi ACCEPTED GAP. npm audit BE được chuyển cho Owner xem xét riêng ngoài phạm vi UI, chưa đánh giá khả năng ảnh hưởng runtime.

**Lịch sử tại task 0.** Mới là đề xuất. Đã có mốc so trước thay đổi. Các tiêu chí §12.1 về redesign, tính năng, a11y, hồi quy, CI cuối, tài liệu và Owner chưa nghiệm thu. EC-S6-05 vẫn **NOT VERIFIED**. Preview chỉ bật ở lượt test riêng.

### Các phép đo và ca kiểm dự kiến trước nghiệm thu

### Lịch sử tại 6a · Số đo dự kiến cho W09–W16

**6a · [Số đo hai theme](evidence/sprint6_m4b_regression/6a/geometry.csv).** frameY lấy đỉnh thẻ “Biểu đồ lá số”, wheelY là đỉnh biểu đồ bên trong. Sidebar mặc định mở từ 1024px, ẩn khi hẹp. Ở 1440/1280/1024/768/375/320, vùng nội dung lần lượt rộng 1136/976/720/704/343/288px, metadata sau sửa có 1/1/2/2/3/3 hàng; phiên bản engine căn phải ở 1440/1280 (`engineRightGap = 0px`). Hàng tiêu đề đặt `h1` trái và nút “Hồ sơ sinh” phải ngang hàng cả 42/42 mẫu (`titleGap` từ `41,25px` tại 320 đến `889,25px` tại 1440; `titleCenterDelta = 0px`). 42/42 mẫu sau không có cuộn ngang hoặc tràn nhãn. Các mục 6b–6f chưa đo.

| Phép đo | Điều kiện đối chiếu | Sau triển khai |
|---|---|---|
| Đỉnh khung Wheel | 1440×1000 ready mặc định nhắm y=250–350px, 375×812 y≤596px | PASS hai theme. 1440 và 1280 từ 349,5 → 252,5. 1024 và 768 từ 367,5 → 284,69. 375 từ 445 → 311,19. 320 từ 445 → 329,38. Đo lại ở 6c. |
| Layout | 639/640px bảng, 767/768px zoom, 1009/1010px container. 1280px mở/thu sidebar | Chưa đo |
| Ghim | 1366×768, 1440×900, 1440×1000, cao 999/1000. Ghi H trái và H viewport. Chỉ ghim khi hai cột và H trái ≤ H viewport − 112px, top 88px, đáy chừa 24px. Thử vừa khít và thiếu 1px | Chưa đo |
| Diễn giải | Panel toàn vùng. Thử 983/984px bên trong mục, đo chiều rộng từng phần, gap 24px, số ký tự mẫu, Inter 16px/1,6 và ≤65ch mỗi đoạn, kiểm zoom 200% | Chưa đo |

### Checklist lịch sử W11 trước G-D · Xem số đo mới ở đầu §8

**NOT VERIFIED**. Lưu SHA, trạng thái lọc, viewport, chiều rộng lưới và ảnh §7 cho cả hai theme. Ghi kết quả thực tế bên cạnh các mục tiêu sau.

| Phép đo | Mục tiêu | Kết quả |
|---|---|---|
| Lưới | Thử 655/656 và 1007/1008px vùng lưới, ghi số cột và bề rộng thẻ thực. Kiểm 1440/375/320 và zoom 200%, không tràn ngang | Chưa đo |
| P0 · Thẻ | Padding và gap 20–24px. Badge → tiêu đề 12px, tiêu đề → mô tả 8px. Đường kẻ cách mô tả ≥16px và ngày 12px. Ngày thẳng hàng, chữ không cắt | Chưa đo |
| P1 · Đầu trang | So vị trí hàng đầu với baseline. Header → h1 → giới thiệu → nhãn lọc → nút → số bài → lưới theo dãy 32–40 / 8 / 24 / 12 / 16 / 16–20px. Vùng chạm ≥44×44px | Chưa đo |

### Checklist lịch sử W12, W14, W15 và W16 trước G-D · Xem số đo mới ở đầu §8

**NOT VERIFIED**. Khi triển khai, lưu SHA, ảnh Light/Dark (§7), log kiểm thử (§2) và kết quả thực đo (§8–10). Các con số dưới đây là thông số thiết kế đã duyệt.

| Task | Cần đối chiếu | Kết quả |
|---|---|---|
| 8b, 9a, 9b · Góc viewport | 1440×1000 mỗi góc chiếm tối đa 160×160px, cách cột chữ ≥32px. Thử 1024/768 và zoom 200%, thu nhỏ hoặc ẩn khi thiếu chỗ. Ẩn ở 375/320. So đầu, giữa và cuối trang, không che header, footer, link, focus hoặc gây tràn ngang, dịch bố cục | Chưa đo |
| 8b · W12 | Cột đọc tối đa 720px, đoạn ≤65ch. Kiểm hiệu ứng một lần theo §5 khi mở trực tiếp và chuyển slug. Giữ nội dung, link, metadata và prerender. Lưu kết quả build KB-P01–11, bản tắt JS và hydration ở §13 | Chưa đo |
| 9a · W14/W15 | Kiểm hiệu ứng và chế độ tĩnh như §5. Diff văn bản bằng 0, giữ LegalDraft, phiên bản theo flag, placeholder, noindex và link qua lại. Không đổi consent. EC-S6-05 vẫn NOT VERIFIED | Chưa đo |
| 9b · W16 | Desktop / mobile, cỡ chữ và chiều cao dòng (px). Newsreader đậm “404” 72/80 và 48/56, bán đậm “Đã có lỗi xảy ra” 48/56 và 36/44. Inter mô tả 20/30 và 18/27, rộng ≤48ch, cách h1 16px. Kiểm tương phản h1 ≥3:1, mô tả ≥4,5:1, không cắt dấu hoặc tràn khi zoom. Kiểm cả URL lạ và lỗi router, cung tĩnh trong cả hai | Chưa đo |

**Owner · NOT VERIFIED — HUMAN CONFIRMATION REQUIRED.** Kiểm bằng bàn phím thật và ghi thiết bị, trình duyệt, ngày và kết quả. Từ Profiles, thu gọn sidebar và mở Dashboard. Ở 375px dùng Space mở Menu, Tab/Shift+Tab, Enter đổi trang, Back, Escape và kiểm focus. Thử vuốt nền và trả vị trí cuộn trên Safari iOS, kiểm lại với giảm chuyển động.

Zoom 200%, axe toàn bộ trang, NVDA/VoiceOver và biên bản bàn phím Owner còn chờ task 10. Accessibility tree tự động không thay biên bản screen reader.

**W11 · Chờ kiểm tại 8a.** Ghi số đo contrast và cỡ chữ ở §9. Kiểm sáu nút → một link mỗi thẻ, vòng focus bao thẻ, Enter và click vùng trống mở đúng slug. Kiểm hover viền Brass nâng 2px, nhấn trả vị trí, touch không hover và reduced motion không nâng/reveal. Ghi log và ảnh theo thiết bị. **NOT VERIFIED**.

**W12/W14/W15 và W16 · NOT VERIFIED.** Ghi log số lần chạy và thời lượng khi vào trang, đổi slug, cuộn, đổi theme, resize, render lại và hydration. Kiểm reduced motion, thứ tự Tab, focus và khả năng click xuyên lớp trang trí. Xác nhận W16 luôn tĩnh, một main và một h1, không thêm điểm Tab. Ở §9 ghi cỡ chữ, chiều cao dòng và tương phản trên nền thực tế của từng màn lỗi.

**W11 · Chờ log 8a.** Đối chiếu manifest, đủ 15 bài theo thứ tự, năm icon trang trí và nhãn đúng nhóm. Lọc từng nhóm còn 3 bài với dữ liệu hiện tại, cập nhật status, giữ URL và không phát lại reveal. Fixture rỗng trả focus về Tất cả sau reset. Ghi test component và E2E tại §2. **NOT VERIFIED**.

**Lịch sử tại 6a · G-C chờ 6b–6f, NOT VERIFIED.** Thứ tự switch → legend → zoom → Wheel nêu trên là baseline. Lưu log theo lệnh và SHA tại §2, AC tại §3, ảnh cuộn trong viewport tại §7, số đo tại §8 và xác nhận Owner tại §6.

| Task | Kiểm chứng sau triển khai | Trạng thái |
|---|---|---|
| 6a | Bảy trạng thái trang, focus h1 hoặc hash hợp lệ, metadata và engine không cắt | PASS local cho 6a, đích hash mới kiểm tại 6b |
| 6b | Ghim/nhả khi đổi kích thước, sidebar, font và nội dung. Jump một chạm, lazy/hash, refresh, Back/Forward, focus không bị che, giữ zoom, lựa chọn và mục mở | NOT VERIFIED |
| 6c | Switch → zoom → Wheel → chú giải → chi tiết khi có. Kiểm nhãn, nét, thứ tự Tab, zoom, diff `ChartWheel/*` rỗng và đo lại KG-M6-08 | NOT VERIFIED |
| 6d | Ảnh đối chiếu qua hành tinh, cusp/góc và góc chiếu. Kiểm dữ liệu, hàng chọn ≥44px, chữ ≥14px, lọc và thiếu nhà | NOT VERIFIED |
| 6e | Nhả ghim trước panel. Một/nhiều mục, hai phần/đơn/thiếu nội dung, disclaimer, focus hai chiều, bản hẹp và không tràn | NOT VERIFIED |
| 6f | Log unit và E2E cô lập, bao phủ thay đổi guard sticky và cỡ chữ, kiểm diff archive F5 rỗng. G-C cần Owner duyệt riêng | NOT VERIFIED |

**Checklist lịch sử trước 8a · W11 NOT VERIFIED.** Lưu log build cùng SHA, `KB-P01..P11`, số file KB dự kiến 17, kiểm không có `og:image` trong KB, giữ sitemap và nội dung. Xác nhận đủ 15 bài và link khi tắt JS, log `verify:hydration` và xác nhận Owner. Kết quả baseline phía trên không thay kết quả 8a.

**Checklist lịch sử trước 8b · W12 NOT VERIFIED.** So hash 15 bài với mốc §13. Đính kèm log build `KB-P01..P11`, kiểm slug hợp lệ và W13, link, canonical, metadata và nội dung khi tắt JS. Lưu log `verify:hydration` cùng SHA và xác nhận Owner. Kiểm không phát lại hiệu ứng trong quá trình hydration.

### W10/W17 trước khi sửa

### Lịch sử đo trước sửa tại 6e2b915

**P0.2 · [Hành trình 375×812](evidence/sprint6_m4b_accessibility/pre-ge/journey.txt) PASS Light và Dark.** Từ Profiles có một hồ sơ, tạo mới 8 thao tác, mở và xác nhận Placidus 2, chọn Mars và Đọc diễn giải 2. Tổng 12 bằng baseline, không tính setup, chờ hay cuộn tự động. Chỉ autocomplete địa danh là fixture. Hồ sơ và tính lá số trả 201. Mars được chọn, nút Sao Hỏa mở và nhận focus ở y=477,52, cao 44 px. Đỉnh figure trong lượt này y=580,19. Phép đo có fixture và phần tử riêng, giữ số đo khung G-C và jump một lần tới tiêu đề tại §8.

**P0.3 · Vùng chạm ≥44×44 CSS px.** [3 032 lượt đo DOM](evidence/sprint6_m4b_accessibility/pre-ge/targets.csv) gồm cả điều khiển disabled và phần tử lặp. 1 936 đạt trực tiếp. 174 tiêu đề W11 dưới ngưỡng nhưng [180/180 thẻ](evidence/sprint6_m4b_accessibility/pre-ge/cards.csv) kể cả sau lọc đều có vùng liên kết phủ thẻ đạt kích thước và hit-test 5 điểm. Không trừ lặp 6 tiêu đề đã đạt. [Phân loại và phạm vi](evidence/sprint6_m4b_accessibility/pre-ge/README.md) còn 922 hộp dưới ngưỡng.

| Phạm vi | Kết quả |
|---|---|
| Shell, drawer, W02–08, điều khiển HTML Viewer, W11 lọc, W12/13 quay lại | PASS trong mẫu. Radio tính theo nhãn chọn từng hệ nhà. |
| W10 mở xác nhận xóa | **FAIL** cả 10 tổ hợp. [Ô mật khẩu](evidence/sprint6_m4b_accessibility/pre-ge/settings.csv) cao 35 trong khung 37, nút hiện mật khẩu 30×18, tổng 20 lượt. Checkbox, Hủy, nút gửi đạt kích thước. Không gửi lệnh xóa. |
| W09 SVG | 100/100 vùng chọn hành tinh dưới 44. Ở 375, Sao Hỏa 26,67×27, nút HTML thay thế 69,61×44. Quyết định sau đo ở KG-S6-24. KG-M6-08 chỉ áp dụng tương phản nét góc chiếu. |
| Liên kết văn bản | 790 lượt footer và 12 lượt trong bài W12/điều khoản W15 dưới 44. Theo dõi riêng, không gán PASS hoặc ngoại lệ chung. |

**W17 · [10 lượt chờ tải](evidence/sprint6_m4b_accessibility/pre-ge/fallback.csv).** PASS status polite có nhãn, một main, không lấy focus lúc đo, biến mất khi tải xong. **FAIL giảm chuyển động** so với [W17](../../../frontend/design/sprint6-m4b/Wireframes.md). Khi reduce, spin vẫn chạy vô hạn 3 giây/vòng, transform đổi sau 250 ms ở 10/10 lượt. Phạm vi này bổ sung cho các lượt giảm chuyển động trước. Đã kiểm lại sau sửa ở đầu §10.

**Giới hạn của biên bản 10 trước xác nhận bổ sung tại §18.** Biên bản không xác nhận zoom 200% và toàn bộ thao tác bàn phím trên form hồ sơ, dialog, Safari iOS hoặc NVDA/VoiceOver. Phạm vi chưa kiểm giữ NOT VERIFIED. Không dùng axe thay cho các lượt thủ công này.

### CI theo các SHA trước đây

GitHub Actions, truy vấn push với SHA đầy đủ ở §1. Một kết quả, [CI #609](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51974029239), [job Backend](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/51974029239/job/160695192459) success. [Trích log có SHA](evidence/sprint6_m4b_before/logs/backend-ci-609.txt). Frontend CI **NOT VERIFIED**. Commit chỉ xoá tài liệu, ngoài paths của frontend-ci.yml. Không lấy run M4 làm run của M4b. SHA mã cuối, CI cuối và SHA evidence chưa có.

S6.4b.1 dùng commit lưu baseline dc6577c9e5726c15bb69790b0adb1546c238d966. CI cho commit này **NOT VERIFIED**. Các lệnh ở §2 là kết quả local.

**Push 2026-12-31.** Đã kiểm tra `git ls-remote origin refs/heads/dev` và truy vấn GitHub Actions theo event push, SHA `656fa8d44c18280eed8fdc9219954d253f966468`. [Frontend CI #588](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/52878980335) và [CI #615](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/52878980344) đều success. Kết quả áp dụng cho HEAD đã push gồm 3, 4a–4c và 5. Chưa xác minh CI riêng từng SHA trung gian hay các thay đổi sau đó.

**11 · PASS push dev `b80f7f1586754ed4c8a5750f5353fd5a2d7d333f` ngày 2026-12-31.** [Frontend CI #591](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/52928501853/job/163865299919) và [Backend CI #618](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/52928501892/job/163865300085) success. [Trích log có SHA checkout và số test](evidence/sprint6_m4b_regression/11/ci.txt). Không gán kết quả cho SHA trung gian hoặc bản tài liệu chưa commit.

### CI tại 6e2b915

**2027-01-01 · PASS · push `dev` · `6e2b915e843658e82dce98da3cc20b859a85dee3`.** Đã kiểm `git ls-remote origin refs/heads/dev` và SHA checkout trong cả hai [trích log UTC](evidence/sprint6_m4b_regression/11/kg23/ci.txt). Hai workflow cùng chạy trên Ubuntu 24.04, Node 22.23.5 và PostgreSQL 16.

| Workflow | Kết quả trên cùng SHA |
|---|---|
| [Frontend CI #592](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53081891513/job/164373345982) | PASS format, lint, typecheck, 1 683/1 683, build và prerender. Default 98 đạt, 1 skip Preview. Preview 1/1. Coverage statements/branches/functions/lines 93,56/88,43/93,76/94,36%. |
| [Backend CI #619](https://github.com/KhongphaiHphuc0705/astroviet/actions/runs/53081891505/job/164373346135) | PASS lint, format, OpenAPI, typecheck, 809/809 và build. Coverage 95,09/90/97,18/95,65%. |

Audit production ở chế độ cảnh báo. FE 0, BE 4 high và 1 moderate (KG-S6-20). `verify:hydration` chạy local §13. CI chưa tích hợp lệnh này. Kết quả CI chỉ áp dụng cho SHA nguồn đã push.

### Bàn giao tại từng mốc cũ

- [Kiểm tra artifact](evidence/sprint6_m4b_before/logs/verification.txt). Giữ archive F5 và M1–M4 nguyên vẹn, chỉ có plan, Matrix và thư mục before mới tại thời điểm đo.
- Trần chung 30 MB (30 000 000 byte). Đến 2d đã dùng khoảng 23,30 MB gồm before, design và regression. [Kiểm tra file, ảnh, tỷ lệ và ngân sách](evidence/sprint6_m4b_regression/2b-2d/verification.txt). Trước 10 chọn tập after trong phần còn lại, lưu bản đầy đủ ngoài repo có manifest và xác nhận nơi lưu. Không tự loại ảnh bắt buộc.
- Owner đã duyệt 2a và 2b–2d. G-A chờ biên bản Owner. CI cho thay đổi này, các gate sau G1 và EC-S6-05 vẫn **NOT VERIFIED**.

**Task 3 · PASS local, chờ Owner duyệt G-A.** Đã dùng khoảng 27,12 MB trong trần 30 MB của M4b. Còn khoảng 2,88 MB trước khi cần phân bổ lại nơi lưu bằng chứng theo §10.1 của plan.

- Owner yêu cầu commit task 3 rồi tiếp tục 4a–4c. Không tạo PR. API thử nghiệm và container PostgreSQL tạm đã dừng. [Kiểm tra artifact task 3](evidence/sprint6_m4b_regression/3/verification.txt). Cần biên bản Owner ở §6 và §10, KG-S6-13 còn mở.

**4a–4c · Owner đã duyệt.** Xem [kiểm tra SHA và ảnh](evidence/sprint6_m4b_regression/4a-4c/verification.txt), §6 và §7. Đã dùng khoảng 29,78 MB trong 30 MB. Chưa có nơi lưu ngoài được xác nhận lâu dài. Chưa tạo PR.

**Lịch sử ngày 2026-12-30 · Task 5 · PASS local, Owner đã duyệt.** Dừng tại G-B. Chưa tạo PR, chưa làm 6a. [Xác minh](evidence/sprint6_m4b_regression/5/verification.txt) đối chiếu file đã chạy, manifest, ảnh, log và liên kết. Evidence M4b dùng khoảng 29,99 MB trong ngân sách 30 MB. Đã đối chiếu SHA-256 và dung lượng 118 ảnh after G-B theo hai manifest ở §7. Trong đó 23 ảnh ở Git, 95 ảnh (17 080 968 byte) chỉ có ở thư mục ngoài trên máy chạy. Trước khi thêm bộ ảnh tiếp theo cần chốt nơi lưu ngoài lâu dài theo §10.1 và kiểm lại dung lượng. Giữ KG-S6-13 mở, EC-S6-05 và CI task 5 **NOT VERIFIED**.

**Lịch sử tại 6a · khi đó chờ Owner review.** [Đối chiếu artifact](evidence/sprint6_m4b_regression/6a/verification.txt). Chưa commit, chưa tạo PR. CI cho 6a và G-C **NOT VERIFIED**. Không dùng CI của 656fa8d để xác nhận 6a. Dừng trước 6b.

**2026-12-31.** Trạng thái tại thời điểm đó theo [§7](#gb-archive), §16 và §18. G-B đã hoàn tất kiểm Drive và bản sao ngày 2026-12-31. Giữ nguyên giới hạn kiểm thủ công §10 và EC-S6-05 **NOT VERIFIED**. Các số liệu ngân sách và trạng thái CI bên dưới là lịch sử tại từng task.

</details>
