# Sprint 6 · M2 — Privacy & Legal Minimum · Milestone Plan

| Trường | Giá trị |
|---|---|
| Phiên bản | v1.1. Owner đã duyệt hướng xử lý ngày 2026-12-10. Chờ review bản cập nhật trước khi triển khai. |
| Ngày | 2026-12-10 |
| Thuộc | `docs/implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md` §6 M2 |
| Baseline git | nhánh `dev`, HEAD `e29f79b` (khớp mốc giao việc), chỉ có plan M2 chưa được Git theo dõi tại thời điểm review, không tìm thấy `AGENTS.md` |
| Vòng đời file | **Tạm thời**: xoá khi M2 đóng; chỉ giữ `docs/implementation/archive/sprint-6/Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md` |
| Tiêu chí thoát | EC-S6-05, EC-S6-06, EC-S6-07 (Parent Plan §7) |
| Quyết định áp dụng | D-S6-01, D-S6-11, D-S6-14 (và D-S6-10, D-S6-12 khi liên quan) |

> Phần pháp lý trong plan này chỉ là rà soát kỹ thuật, không phải tư vấn pháp lý. Mọi thời hạn, phân loại dữ liệu và wording chính sách chưa có căn cứ từ nguồn chính thức được ghi `CHƯA CÓ CĂN CỨ` hoặc `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`; plan **không tự điền** tên đơn vị xử lý, host, địa chỉ email hay cam kết thời hạn.

**Ký hiệu bằng chứng trong audit:** `[Mã]` đọc từ mã/schema/tài liệu; `[Chạy]` kết quả chạy thật trong audit chỉ đọc của tôi (không sửa file, không commit); `[Chưa xác minh]` suy luận hoặc chưa chạy.

---

## 1. Baseline và kết quả audit

### 1.1 Trạng thái repo, CI và tài liệu M1

| # | Phát hiện | Bằng chứng | Hành động |
|---|---|---|---|
| B-01 | `dev` = `e29f79b` (`[chore] address m1 review findings and content licensing mitigations`), chỉ có plan M2 chưa được Git theo dõi tại thời điểm review, không tìm thấy `AGENTS.md` | `[Mã]` `git log`, `git status` | Không cần |
| B-02 | Lịch sử đã bị viết lại bởi `git filter-repo` (KG-S6-09). `f997809` (commit mà CI #488 và #401 gắn vào) **không còn tồn tại** trong lịch sử hiện tại; tương ứng sau purge là `64e7cfb` | `[Mã]` clone mới không có `f997809`; Matrix §7.9 ghi cặp `64e7cfb` (`f997809`) | Ghi bảng ánh xạ SHA cũ/mới; CI của HEAD `e29f79b` chưa có bằng chứng (`NOT VERIFIED`) |
| B-03 | Matrix M1 vẫn ghi `READY FOR OWNER SIGN-OFF` dù Owner xác nhận M1 xong | `[Mã]` Matrix §header, §9 | Đồng bộ tài liệu (task C0, mục 3) |
| B-04 | CI #488/#401 là bằng chứng trên SHA đã biến mất; HEAD `e29f79b` có thêm commit review-fix | `[Mã]` Matrix §7.10 | Xác minh CI của chính HEAD ở C0. Các run lịch sử không chứng minh trạng thái HEAD và không cản việc audit M2. |
| B-05 | `main` và các tag `v0.3.0`–`v0.5.0` cũng bị viết lại (Matrix §7.9) | `[Mã]` Matrix | Ghi chú cho M7 khi tạo tag `v0.6.0` |

### 1.2 Phát hiện kỹ thuật ảnh hưởng thiết kế M2

| ID | Phát hiện | Vị trí và ký hiệu | Bằng chứng | Ảnh hưởng |
|---|---|---|---|---|
| F-01 | Chưa có consent: `User` không có cột consent; `RegisterUserUseCase`, `RegisterCommand`, `registerSchema` chỉ có `email`, `password`, `displayName` | `backend/prisma/schema.prisma` model `User`; `identity/application/use-cases/register-user.usecase.ts`; `identity/presentation/schemas/register.schema.ts` | `[Mã]` | S6.2.3 |
| F-02 | Chưa có xoá tài khoản: `IUserRepository` chỉ có `create/findById/findByEmail/existsByEmail/update`; không có router `users` trong mã. REST spec đã mô tả `GET/PATCH /users/me` (dòng ~141–144, 243–272) nhưng **không có DELETE** và các endpoint đó chưa được cài đặt | `identity/domain/ports/user-repository.port.ts`; `docs/api/REST_API_Specification.md` | `[Mã]` | S6.2.4: tạo router `users` mới |
| F-03 | FK cascade đã xác minh ở **SQL migration**: `refresh_tokens`, `birth_profiles`, `charts` có `ON DELETE CASCADE` tới `identity.users`; `chart_planets/houses/angles/aspects/patterns` cascade theo `charts`; `chart_pattern_planets` cascade theo `chart_patterns` và `chart_planets`. `charts.birth_profile_id` là `SET NULL`. Cascade không quan tâm `deleted_at` nên bản ghi soft-deleted cũng bị xoá | `backend/prisma/migrations/*/migration.sql` | `[Mã]` | Ưu tiên cascade. Kiểm tra FK ghép từ `chart_planets` tới `chart_houses` dùng `ON DELETE SET NULL` với `chart_id NOT NULL` trên PostgreSQL trước khi kết luận. |
| F-04 | `refresh_tokens.created_by_ip` lưu IP người dùng. `deleteExpired(before)` có trong port/repo nhưng **không có nơi nào gọi** (grep) nên token hết hạn và IP tích luỹ đến khi xoá user | `schema.prisma` model `RefreshToken`; `prisma-refresh-token.repository.ts:99` | `[Mã]` (grep âm tính) | Ma trận dữ liệu S6.2.1; quyết định retention (D-M2-09) |
| F-05 | Access token là JWT không trạng thái, hạn mặc định 15 phút; `authMiddleware` chỉ verify chữ ký, không truy vấn DB. Sau khi xoá user, access token cũ còn hiệu lực ≤15 phút. `POST /charts/natal` cho phép guest (`save=false`) nên vẫn chạy được; thao tác ghi sẽ chạm FK (birth-profile repo ánh xạ `P2003` ở `prisma-birth-profile.repository.ts:20`; chart repo chưa xác minh) | `shared/middlewares/auth.middleware.ts`; `config/env.config.ts` (`JWT_ACCESS_EXPIRY_MINUTES` mặc định 15) | `[Mã]` | S6.2.4: test hành vi token cũ |
| F-06 | Refresh cookie `refreshToken`: `httpOnly`, `sameSite: 'strict'`, `path: '/api/v1/auth'`, `secure` ở production, hạn 30 ngày mặc định. Controller ưu tiên cookie, fallback `req.body.refreshToken`. Vì `Path=/api/v1/auth` nên request `DELETE /api/v1/users/me` **không gửi cookie**; vẫn có thể phát `Set-Cookie` xoá (cùng thuộc tính) ở response | `shared/cookies/refresh-cookie.util.ts`; `auth.controller.ts:78` | `[Mã]` | S6.2.4: dùng `clearRefreshCookie` |
| F-07 | Xác minh email chỉ là placeholder: `ConsoleEmailVerificationAdapter`; `emailVerifiedAt` luôn `null` khi đăng ký; không có luồng xác minh. Ai cũng đăng ký được bằng email của người khác | `register-user.usecase.ts`; `composition-root.ts:81` | `[Mã]` | S6.2.5/6.2.7/6.2.11: không thể dựa vào "email đã xác minh" |
| F-08 | **Log thật** (audit chạy `createApp` + `PinoLogger` với route giả, dữ liệu giả): header `authorization` và `cookie` của request **được redact**; mật khẩu trong body, ngày/nơi sinh trong body, access token trong body **không** xuất hiện; nhưng **`set-cookie` của response (chứa refresh token thô) bị ghi ở mức info**, và `remoteAddress` (IP client) được ghi | `app.ts` (`pinoHttp` + `redact`), `shared/logger/pino.logger.ts` `REDACT_PATHS` | `[Chạy]` (log mẫu: `"set-cookie":"refreshToken=RAW-…; Path=/api/v1/auth; HttpOnly"`) | S6.2.8: lỗi bảo mật thật, cần sửa và test |
| F-09 | `ConsoleEmailVerificationAdapter.sendVerification` ghi **email** và token giả bằng `logger.info` (message + metadata `email`), được nối cố định trong `composition-root.ts:81`, không phân biệt môi trường | `console-email-verification.adapter.ts` | `[Mã]` | S6.2.8: PII trong log mỗi lần đăng ký |
| F-10 | URL request (gồm query string) được pino-http ghi. Query có thể chứa chuỗi tìm địa danh (`/locations/search?q=`) | pino-http mặc định | `[Mã]` (hành vi mặc định) / mẫu log `[Chạy]` có `req.url` | S6.2.8: quyết định có redact query hay không |
| F-11 | Error handler ghi `err` (cả object) ở `warn/error`; chưa kiểm tra lỗi Prisma có chứa giá trị nhập (ví dụ vi phạm unique/FK) hay không | `shared/middlewares/error-handler.middleware.ts` | `[Chưa xác minh]` (mẫu `Error` thường: không lộ) | S6.2.8: test nhánh lỗi Prisma |
| F-12 | Frontend chưa có route Privacy/Terms/Settings. Router chỉ có `/`, `/knowledge`, `/knowledge/:slug` (MarketingLayout), `/login`, `/register` (GuestRoute + AuthLayout), `/app/*` (ProtectedRoute + AppLayout). `GuestRoute` chuyển hướng người đã đăng nhập ra khỏi `/login`/`/register` nên trang pháp lý **phải đặt dưới MarketingLayout** để mở được cả khi đã đăng nhập | `frontend/src/app/router.tsx`; `@app/routing/GuestRoute` | `[Mã]` | S6.2.2/6.2.6 |
| F-13 | `SiteFooter` (shared) đã nằm trong cả 3 layout; props `leadingNavLink` và `variant` (`default`/`overlay`); hiện chỉ có link "Mã nguồn" và dòng attribution GeoNames | `frontend/src/shared/ui/SiteFooter/index.tsx`; 3 layout trong `widgets/*` | `[Mã]` | Tái sử dụng để thêm link Privacy/Terms |
| F-14 | Form đăng ký: `pages/auth/register/page.tsx`, schema `features/auth/model/schema.ts` (`email`, `password`, `confirmPassword`, `displayName`; payload bỏ `confirmPassword`); thành công thì `navigate("/login")` sau 2 giây; mock msw ở `features/auth/api/mocks/handlers.ts`; type ở `features/auth/api/types.ts` | như trên | `[Mã]` | S6.2.3 phía FE, fixture, E2E (`e2e/auth.spec.ts`) |
| F-15 | Đăng xuất chỉ gọi `useAuthStore.getState().clearSession()` ở `useLogoutMutation` (`onSettled`). Tìm `queryClient.clear/removeQueries` trong `shared`, `app/providers`, `features/auth` **không thấy** (grep âm tính) nên cache React Query (hồ sơ, lá số) nhiều khả năng còn trong bộ nhớ tab sau đăng xuất/xoá tài khoản | `features/auth/hooks/useLogoutMutation.ts`; `shared/stores/authStore.ts` | `[Mã]` (grep âm tính), `[Chưa xác minh]` hành vi runtime | S6.2.6: phải dọn cache; có thể là lỗi sẵn có của logout |
| F-16 | Interceptor axios xử lý mọi `401` chưa retry bằng refresh + retry (`client.ts:98`). Nếu xoá tài khoản trả 401 khi sai mật khẩu, FE sẽ kích hoạt refresh thay vì báo lỗi | `frontend/src/shared/api/client.ts:98` | `[Mã]` | Hợp đồng lỗi của S6.2.4 (D-M2-05): dùng 403, không dùng 401 |
| F-17 | Access token chỉ nằm trong bộ nhớ (zustand `authStore`, không persist). `preferenceStore` có `persist(` (lưu tuỳ chọn giao diện) | `shared/stores/authStore.ts`, `preferenceStore.ts:32` | `[Mã]` | Mục cookie/lưu trữ cục bộ trong Privacy Policy |
| F-18 | Disclaimer hiện có ở `INTERPRETATION_COPY.disclaimer` (`interpretationCopy.ts`), chỉ render trong `InterpretationOverview.tsx:63`. Nội dung nói chiêm tinh là góc nhìn để suy ngẫm, "không phải kết luận tuyệt đối về con người hay tương lai"; **không** có cụm "chỉ mang tính tham khảo"; chưa xác minh có hiển thị khi xem chi tiết từng mục hay không | `features/chart/ui/InterpretationPanel/*` | `[Mã]` / `[Chưa xác minh]` | S6.2.10 |
| F-19 | Prerender: `scripts/prerender.mjs` + `src/prerender/entry-server.tsx` (`listPrerenderRoutes()`), `validate.ts` kiểm tra riêng trang Knowledge và sitemap; chưa có trang tĩnh khác ngoài `/` và Knowledge | `frontend/scripts/prerender.mjs` | `[Mã]` | S6.2.2: quyết định prerender Privacy/Terms (D-M2-12) |
| F-20 | PRD §4.1 (`docs/product/PRD.md` dòng 99–118) mô tả luồng guest làm luồng chính; KPI "Tỷ lệ chuyển đổi Guest → Đăng ký" ở dòng ~205. UI Spec §13: `/` ghi "✅ Đã triển khai" kèm "Coming soon" (dòng 961, thuộc M4), `/chart/new` và `/chart/:chartId` Backlog (964–965), `/app/settings` Backlog (972) | `docs/product/PRD.md`, `docs/frontend/Frontend_UI_Specification.md` | `[Mã]` | S6.2.9; route `/app/settings` đã có chỗ trong spec |
| F-21 | Rate limiter M1 tái sử dụng được: `createRateLimitMiddleware` và `AppRateLimiters` (`shared/middlewares/rate-limit.middleware.ts`), cách nối ở `composition-root.ts` và route factory (`rateLimiters?` tuỳ chọn). Auth đã có 3 nhóm; CI E2E tắt giới hạn bằng `RATE_LIMIT_ENABLED=false` | như trên; `.github/workflows/frontend-ci.yml` | `[Mã]` | Thêm limiter cho xoá tài khoản |
| F-22 | Tất cả chart mới `save=true` phụ thuộc user tồn tại; test hạ tầng có thư mục `tests/api/identity`, `tests/integration/{identity,modules,e2e}`, `tests/helpers` | `backend/tests/*` | `[Mã]` | Chỗ đặt test mới |

### 1.3 Tái sử dụng / còn thiếu / giả định cần xác minh

- **Tái sử dụng:** `SiteFooter`; `MarketingLayout`; `registerSchema`/form pattern (`useZodForm`); `getErrorMessage` và `error-messages.ts`; `clearRefreshCookie`; `createRateLimitMiddleware`; `IPasswordHasher.verify(plain, hash)`; `IRefreshTokenRepository.revokeAllByUser`; quy ước `ErrorCode`/`AppError`; registry OpenAPI (`*.openapi.ts` + `npm run generate:openapi`); khung Evidence Matrix M1.
- **Còn thiếu:** cột consent và migration; `DeleteAccountUseCase`, router/controller/schema/OpenAPI `users`; trang Privacy/Terms/Settings; ma trận dữ liệu; runbook xuất dữ liệu/quên mật khẩu/backup; sửa redaction log; dọn cache client; đồng bộ PRD/UI Spec.
- **Cần xác minh:** cách kiểm tra tài khoản còn hoạt động và request đồng thời với xoá theo D-M2-06, chuyển hướng khi dọn phiên ở FE và CI trên `e29f79b`.

---

## 2. Quyết định đã chốt và xác nhận còn lại

Owner duyệt hướng xử lý ngày 2026-12-10. Các điều kiện trong cột cuối phải được xác nhận trước bước tương ứng. D-S6-01, D-S6-10, D-S6-11, D-S6-12 và D-S6-14 tiếp tục áp dụng.

| ID | Quyết định đã chốt | Xác nhận còn lại và thời điểm |
|---|---|---|
| D-M2-01 | **Owner xác nhận 2026-12-10:** chỉ dev có tài khoản người dùng thật. Giữ dữ liệu hiện có, để bằng chứng chưa thu ở trạng thái thiếu và không backfill. Hiện màn hình yêu cầu xác nhận ở lần đăng nhập kế tiếp sau khi bật luồng. | **Owner và pháp lý, trước phát hành:** duyệt nội dung, phạm vi truy cập khi bỏ qua hoặc từ chối và cách xử lý hồ sơ đã lưu. |
| D-M2-02 | Backend xác thực phiên bản và ghi timestamp theo đồng hồ server. Giữ bản nội dung tương ứng với từng phiên bản đã chấp nhận và kiểm tra FE gửi đúng phiên bản đã hiển thị. | **Owner và pháp lý, trước khi bật bắt buộc:** xác nhận nội dung và phiên bản đầu tiên. |
| D-M2-03 | Tách chấp nhận Điều khoản khỏi sự đồng ý xử lý dữ liệu. Với mục đích cần consent, ghi nhận sự đồng ý theo từng mục đích. | **Pháp lý, trước khi bật với dữ liệu thật:** rà ma trận S6.2.1 và xác nhận mục đích, căn cứ, bằng chứng, schema và checkbox. Tham chiếu [Luật 91/2025/QH15, Điều 9](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91qh.signed.pdf). |
| D-M2-04 | Dùng `/privacy` và `/terms` công khai dưới `MarketingLayout`. Liên kết qua `SiteFooter` và form đăng ký. | — |
| D-M2-05 | `DELETE /api/v1/users/me` nhận JSON `{ "password": string }`. Trả `204` và xoá refresh cookie khi thành công, `403 PASSWORD_CONFIRMATION_FAILED` khi sai mật khẩu, `429` kèm `Retry-After` khi vượt ngưỡng. | M6 kiểm tra body DELETE đi qua proxy và cookie được xoá trên môi trường deploy. |
| D-M2-06 | Xác thực Bearer kiểm tra tài khoản còn hoạt động trong DB trước khi gắn ngữ cảnh xác thực. Tài khoản đã xoá trả `401 UNAUTHORIZED`, gồm request natal mang token cũ. Refresh token cũ trả `401`. Luồng guest vẫn dùng được request hợp lệ không mang token. | Đối chiếu CI đúng SHA sau review. |
| D-M2-07 | Dùng `/app/settings` tối thiểu, liên kết từ UserMenu và xác nhận mật khẩu inline. | — |
| D-M2-08 | Xoá cứng ngay sau xác nhận mật khẩu. PostgreSQL 16 test đã xác nhận một lệnh xoá user dọn đủ 10 bảng, gồm hồ sơ và lá số soft-deleted. Dùng một lệnh xoá có điều kiện theo ID, trạng thái hoạt động và hash vừa xác minh. | Đối chiếu CI đúng SHA sau review. |
| D-M2-09 | Sửa redaction cho response `Set-Cookie`, email và token trong adapter, query tìm địa danh và thông tin đầu vào trong nhánh lỗi. | **Owner và pháp lý:** xác nhận mục đích giữ IP, thời hạn lưu log và xử lý IP của token hết hạn. M6 cấu hình retention theo quyết định. C2 có thể tiến hành độc lập. |
| D-M2-10 | Ưu tiên xác thực lại trong phiên đang đăng nhập khi yêu cầu xuất. Rà phạm vi trước khi xuất dữ liệu hồ sơ sinh của người khác. Nếu thiếu bằng chứng sở hữu đủ mạnh, dừng và chuyển người phụ trách. Email chưa xác minh và thông tin hồ sơ dễ đoán không đủ để cấp dữ liệu hoặc đặt lại mật khẩu. | **Owner và pháp lý, trước khi công bố runbook:** duyệt cách xác minh, phạm vi xuất, tiêu chí chuyển xử lý và hình thức giao bản xuất. |
| D-M2-11 | Hoãn CLI và phương án mật khẩu tạm. Viết runbook tiếp nhận và chuyển xử lý khi chưa thể xác minh an toàn. | **Owner:** xác nhận khôi phục tài khoản có phải điều kiện go-live. Nếu có, duyệt bổ sung luồng xác minh, người dùng tự đặt mật khẩu mới và kết thúc phiên cũ trước khi đánh dấu quy trình vận hành đạt. |
| D-M2-12 | Privacy/Terms dùng SPA trong M2. Kiểm tra mở URL trực tiếp cả khi có và không có phiên. | M6 xác minh SPA fallback qua proxy thật. |
| D-M2-13 | Xác định thời hạn phản hồi và thực hiện theo từng loại yêu cầu trong S6.2.1/S6.2.11, tách khỏi thời hạn lưu backup. Nếu chọn nhật ký xoá để dùng khi restore, phải ghi nhận đáng tin cậy và áp lại việc xoá trước khi phục vụ lưu lượng. | **Pháp lý ở M2:** rà [Điều 5 Nghị định 356/2025/NĐ-CP](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf). **Owner ở M2:** chỉ định người phụ trách và chốt quy trình. **M5/M6:** chốt hạ tầng, retention và kiểm thử restore. Pháp lý rà việc giữ định danh nếu chọn nhật ký xoá. |
| D-M2-14 | **Owner xác nhận 2026-12-12:** đứng tên cung cấp và vận hành AstroViet với tư cách cá nhân, trực tiếp phụ trách yêu cầu dữ liệu và duyệt nguyên văn disclaimer tại S6.2.10. Privacy/Terms tiếp tục ở trạng thái bản nháp. | **Trước công bố:** bổ sung họ tên pháp lý do Owner cung cấp. Pháp lý xác nhận vai trò xử lý dữ liệu và duyệt Privacy/Terms, nội dung consent. **M5:** chốt email hỗ trợ và thông tin nhà cung cấp. **M6:** xác minh nhà cung cấp thực tế, dữ liệu được gửi và nơi lưu/xử lý, kiểm tra gửi/nhận email hỗ trợ. |
| D-M2-15 | 5 lần trong 15 phút, với hai bộ đếm độc lập theo IP và user. Đặt limiter sau xác thực và trước bcrypt. | — |
| D-M2-16 | Trường consent bắt buộc thiếu hoặc sai trả `400 MALFORMED_REQUEST` kèm `fieldErrors`. Phiên bản đã cũ trả `422 POLICY_VERSION_MISMATCH`. FE gắn lỗi theo trường và hướng dẫn tải bản mới. | Tên trường cuối theo hợp đồng D-M2-03. |

---

## 3. Thứ tự thực hiện và kế hoạch commit

Sau khi Owner review bản này, ưu tiên S6.2.1, S6.2.8 và phần PRD/backlog của S6.2.9. Các bước C dưới đây mô tả thứ tự theo phụ thuộc. Giữ CI xanh ở mỗi commit, gồm E2E chạy Backend thật cùng checkout.

| Bước | Công việc | Task | Điều kiện |
|---|---|---|---|
| C0 | Đồng bộ xác nhận M1 vào Matrix và xác minh CI của `e29f79b` riêng | Tiền đề | Ghi run lịch sử `f997809` và ánh xạ `64e7cfb` để truy vết. Nếu chưa có run đúng HEAD, ghi chưa xác minh. |
| C1 | Ma trận dữ liệu và căn cứ pháp lý | S6.2.1 | Đầu vào để khoá consent, chính sách và runbook. |
| C2 | Redaction và test log | S6.2.8 | Có thể làm cùng C1. |
| C3 | Migration cộng thêm cho consent | S6.2.3 | Sau khi xác nhận legacy và khoá schema theo D-M2-01/03. Áp migration trước code đọc hoặc ghi cột mới. |
| C4 | Trang Privacy/Terms, footer và rà disclaimer | S6.2.2, S6.2.10 | Privacy/Terms ở trạng thái bản nháp. Dùng nguyên văn disclaimer Owner đã duyệt tại S6.2.10. |
| C5 | Nhánh triển khai lệch thời điểm: FE gửi consent và cập nhật các E2E đăng ký qua UI | S6.2.3 | Chỉ dùng nếu có môi trường BE/FE cập nhật lệch nhau. Trong nhánh này C3 thêm xử lý BE chấp nhận payload mới, vẫn tương thích payload cũ. |
| C6 | Áp consent bắt buộc và cập nhật hợp đồng | S6.2.3 | Nếu BE/FE triển khai đồng bộ, gộp thay đổi FE, BE, OpenAPI, fixture và test vào C6 sau migration C3. Nếu cần C5, xác nhận FE mới đã sẵn sàng rồi bật bắt buộc. |
| C7 | Kiểm chứng cascade, chốt kiểm tra tài khoản hoạt động và triển khai `DELETE /users/me` | S6.2.4 | Dùng PostgreSQL với dữ liệu giả. Nếu cascade không đạt, sửa plan xoá nguyên tử trước khi tích hợp API. |
| C8 | UI xoá và dọn phiên/cache | S6.2.6 | Sau hợp đồng C7. |
| C9 | PRD, UI Spec, REST spec và runbook | S6.2.5/7/9/11 | PRD/backlog có thể cập nhật sớm. Owner và pháp lý duyệt các quyết định vận hành tương ứng. |
| C10 | Evidence Matrix và Known Gaps | Đóng M2 | Log lệnh thật và CI đúng SHA. Xoá plan tạm khi Owner nghiệm thu. |

Owner xác nhận có môi trường BE/FE phải cập nhật lệch thời điểm trước khi chọn nhánh C5. CI và DB dev/test chạy migration trước test. Ghi log migration và đối chiếu hợp đồng API theo nhánh đã chọn.

### Tiến độ hiện tại

- **S6.2.1** · Kiểm kê kỹ thuật đã commit ở `2fe223b`. Căn cứ và thời hạn theo từng mục đích chờ pháp lý xác nhận.
- **S6.2.2** · Bản nháp Privacy/Terms đã commit ở `9cf85e4`. Công bố theo D-M2-14.
- **S6.2.3** · C3 (`528d2d1`) thêm bảng sự kiện consent. C6 preview (`da01ed8`) đã kiểm thử luồng bắt buộc với dữ liệu giả. Production tiếp tục dùng hợp đồng hiện tại trong khi chờ duyệt. Bản nội dung chính thức, luồng xác nhận lại tài khoản cũ và phạm vi khi từ chối còn chờ Owner/pháp lý. [Ma trận cập nhật](../legal/personal-data-matrix.md#kết-quả-rà-soát-s623)
- **S6.2.8** · Redaction và kiểm thử đã commit ở `2fc9d49`. Retention chờ D-M2-09.
- **S6.2.9** · Phần PRD/backlog đã commit ở `f444967`. REST spec và trạng thái Settings đi cùng S6.2.4/S6.2.6.
- **S6.2.10** · Disclaimer đã được Owner review và commit ở `6ac1158`.
- **S6.2.4** · API xóa tài khoản và bằng chứng cascade đã được Owner review. Commit `472f651`.
- **S6.2.6** · Owner đã review Settings, xác nhận xóa và dọn phiên/cache. Commit `cd83b4e`.
- **S6.2.11** · Owner đã review bản tổng hợp. Commit `a6487cc`. Các quyết định vận hành còn mở theo D-M2-10/11/13/14.
- **S6.2.5** · Owner đã review runbook. Commit `7a1af14`. Truy vấn giả đã đạt trên PostgreSQL. Diễn tập của Owner, công bố và giao dữ liệu thật còn chờ xác nhận tương ứng.
- **S6.2.7** · Owner đã review runbook. Commit `d782451`. Diễn tập và điều kiện go-live theo D-M2-11 còn chờ Owner.
- **C0/C10** · Đã đối chiếu CI baseline đúng SHA và lập bản review Evidence Matrix. Chờ S6.2.3, xác nhận của Owner/pháp lý, migration và CI đúng SHA cuối trước khi đóng M2. [Evidence Matrix M2](archive/sprint-6/Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md)

---

## 4. Task chi tiết

Quy ước đường dẫn: `BE` = `backend/src`, `FE` = `frontend/src`. Đường dẫn ghi "(mới)" là file dự kiến tạo; còn lại đã xác minh tồn tại.

### S6.2.1 `[DOC]` Ma trận dữ liệu và đối chiếu pháp lý

- **Objective:** bảng dữ liệu cá nhân thực tế + phân loại theo Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 và Nghị định 356/2025/NĐ-CP.
- **Phụ thuộc:** không (có thể làm ngay); đầu vào cho S6.2.2, S6.2.5, S6.2.11, KG-S6-01/02.
- **File:** `docs/legal/personal-data-matrix.md` (mới).
- **Bước:**
  1. Lập bảng từ schema và mã (đã audit): `users.email`, `password_hash` (bcrypt), `display_name`, `role`, `email_verified_at`, timestamps/version; `birth_profiles` (`label`, `full_name`, `birth_date`, `birth_time`, `is_birth_time_known`, `place_name`, `latitude`, `longitude`, `historical_timezone_id`); `charts.snapshot_*` (bản chụp họ tên, ngày giờ, nơi sinh, toạ độ, múi giờ) và các bảng kết quả (`chart_planets/houses/angles/aspects/patterns`, dữ liệu suy ra từ dữ liệu sinh); `refresh_tokens` (`token_hash`, `issued_at`, `expires_at`, `revoked_at`, `created_by_ip`); consent mới (`consented_at`, `policy_version`); log (pino-http: `remoteAddress`, `req.url`, `requestId`; log ứng dụng; adapter xác minh email ghi email, F-09); cookie `refreshToken` (HttpOnly, 30 ngày); lưu trữ trình duyệt (`preferenceStore` persist, `authStore` chỉ trong bộ nhớ); dữ liệu GeoNames (truy vấn tìm địa danh gửi tới bên thứ ba, cache 10 phút trong RAM).
  2. Mỗi dòng: mục đích, nơi lưu, thời hạn lưu hiện tại, ai truy cập, chia sẻ bên thứ ba, cơ sở/loại dữ liệu theo văn bản pháp lý.
  3. Nguồn: xác định bản **chính thức** của Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP (Công báo, cơ sở dữ liệu văn bản quy phạm pháp luật của Chính phủ, Quốc hội), ghi URL và ngày truy cập. Không dùng bài tóm tắt tư vấn làm căn cứ cho thời hạn hoặc điều khoản.
  4. Đối chiếu Điều 9 cho các mục đích cần consent, quyền xử lý dữ liệu của người khác trong hồ sơ sinh và Điều 5 Nghị định 356 cho hạn phản hồi/thực hiện theo từng loại yêu cầu. Ghi nguồn, mốc tính, ngoại lệ và người duyệt. Cột "cần người có chuyên môn pháp lý duyệt" và cột "thời hạn: CHƯA CÓ CĂN CỨ" cho mọi ô chưa có điều khoản trích dẫn được.
- **Test:** không có (tài liệu). Kiểm tra chéo bảng với `schema.prisma` bằng script đọc-only liệt kê cột (tuỳ chọn, ghi lệnh vào matrix).
- **Acceptance criteria:** mọi bảng/cột có dữ liệu cá nhân trong schema đều có dòng; mọi ô phân loại có trích dẫn hoặc đánh dấu chưa có căn cứ; danh sách điểm cần duyệt pháp lý rõ ràng.
- **Bằng chứng:** file ma trận; log lệnh đối chiếu schema; trạng thái `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED` cho phần pháp lý cho tới khi người có chuyên môn duyệt.

### S6.2.2 `[FE]` Trang Privacy/Terms công khai

- **Objective:** mở trực tiếp `/privacy` và `/terms` có hoặc không có phiên, với liên kết từ footer và đăng ký.
- **Phụ thuộc:** D-M2-04/12/14 và S6.2.1. Dùng quy ước phiên bản D-M2-02 để thống nhất với form đăng ký.
- **File:** `FE/pages/legal/privacy/page.tsx`, `FE/pages/legal/terms/page.tsx` (mới), `FE/app/router.tsx`, `FE/shared/ui/SiteFooter/index.tsx`, `frontend/e2e/legal.spec.ts`.
- **Bước:** dựng trang SPA dưới `MarketingLayout`. Privacy ghi bên xử lý, mục đích, quyền, cookie/lưu trữ cục bộ, GeoNames, nơi lưu, thời hạn và kênh liên hệ. Gắn bản nội dung với phiên bản/hiệu lực. Bản nháp có thể dùng marker cho thông tin chưa xác nhận. Theo D-M2-14, chốt nhà cung cấp và email hỗ trợ ở M5, xác minh thông tin vận hành và SPA fallback qua proxy ở M6. Pháp lý duyệt nội dung trước khi công bố.
- **Test và acceptance:** component/axe, footer ở các layout kể cả overlay, router, E2E mở URL trực tiếp khi có và không có phiên. Build và kiểm tra prerender/sitemap hiện tại tiếp tục đạt.
- **Bằng chứng:** kết quả kiểm tra FE/CI và trạng thái duyệt nội dung. Kiểm tra proxy ghi ở M6.

### S6.2.3 `[BE][FE]` Consent bắt buộc khi đăng ký

- **Objective:** Backend chỉ tạo tài khoản khi đủ xác nhận theo hợp đồng đã duyệt. Server ghi thời điểm và phiên bản đã chấp nhận.
- **Phụ thuộc:** D-M2-01/02/03/16, ma trận S6.2.1, nội dung và link S6.2.2.
- **File BE:** Prisma schema và migration, entity/mapper/repository User, `RegisterUserUseCase`, register schema, mã lỗi và OpenAPI. Vị trí lưu chi tiết theo từng mục đích được chốt sau rà pháp lý.
- **File FE:** register form/schema/API types, MSW fixtures, thông điệp tiếng Việt và mọi E2E đăng ký qua UI.
- **Bước:** migration additive trước khi đọc hoặc ghi trường mới. Giữ lịch sử hiện có nullable và không backfill. Chọn triển khai đồng bộ hoặc `expand → contract` theo mục 3. Tách chấp nhận Điều khoản khỏi consent theo mục đích. FE gửi phiên bản nội dung đã trình bày, Backend xác thực phiên bản và tự ghi timestamp. Lưu bản văn bản tương ứng để truy vết bằng chứng.
- **Lỗi:** trường thiếu/sai trả `400 MALFORMED_REQUEST` và `fieldErrors` đúng trường. Phiên bản đã cũ trả `422 POLICY_VERSION_MISMATCH`. Form ánh xạ lỗi consent vào đúng trường và hướng dẫn tải lại khi bản đã đổi.
- **Test và acceptance:** BE schema/use case/API kiểm thiếu, sai, phiên bản cũ và thành công có bản ghi. FE kiểm chưa tick thì không gửi và lỗi hiển thị đúng. E2E real Backend có cả gọi API trực tiếp thiếu consent bị từ chối và đăng ký hợp lệ qua UI. Kiểm DB cũ sau migration, giữ toàn bộ fixture và test đăng ký liên quan đồng bộ.
- **Bằng chứng:** log migration dev/test do Owner cung cấp, OpenAPI diff, test BE/FE/E2E và CI đúng SHA.

#### Phạm vi review kỹ thuật S6.2.3

- **D-M2-01 · Đã chốt:** chỉ dev có tài khoản thật. Yêu cầu xác nhận ở lần đăng nhập kế tiếp sau khi bật luồng. Trước phát hành, Owner và pháp lý duyệt giới hạn truy cập khi thiếu xác nhận, cách xử lý hồ sơ đã lưu và đường dẫn thực hiện quyền dữ liệu. Đề xuất kiểm tra ở Backend cho các thao tác thuộc phạm vi yêu cầu xác nhận, kể cả phiên cũ còn hiệu lực.
- **D-M2-02/03 · Owner xác nhận 2026-12-12:** đồng ý với các mặc định đề xuất bên dưới về tách chấp nhận Điều khoản, xin consent theo mục đích khi cần, phiên bản nội dung và bằng chứng. C3/C6 đã kiểm thử với dữ liệu giả. Pháp lý xác nhận căn cứ, schema bằng chứng, nội dung, phiên bản đầu tiên, ngày hiệu lực và wording checkbox trước khi dùng với dữ liệu thật.
- **D-M2-14 · Đã chốt phần Owner:** Owner vận hành AstroViet với tư cách cá nhân, trực tiếp phụ trách yêu cầu dữ liệu và đã duyệt disclaimer. Họ tên pháp lý dùng trong bản công bố chờ Owner cung cấp, vai trò xử lý dữ liệu và nội dung chính sách chờ pháp lý duyệt. Nhà cung cấp và email hỗ trợ chờ M5/M6. Privacy/Terms tiếp tục ở trạng thái bản nháp.
- **D-M2-16 · Đã chuẩn bị phía Frontend:** gắn `400 MALFORMED_REQUEST` vào các trường đăng ký hiện có, giữ thông báo chung khi không ánh xạ được và xử lý thông báo tải lại cho `422 POLICY_VERSION_MISMATCH`. Thêm mock kiểm tra phản hồi 422. Backend sẽ phát sinh mã này khi có phiên bản hợp lệ để so sánh.
- **C5/C6 · Lựa chọn khi phát hành:** nếu Backend và Frontend có thể cập nhật cùng đợt sau C3, dùng C6 đồng bộ và kiểm tra cả client đang mở phiên bản cũ. Nếu các môi trường cập nhật lệch thời điểm, dùng `expand → contract` qua C5 và chỉ bật bắt buộc sau khi Frontend mới đã sẵn sàng.
- **Bằng chứng cục bộ:** 66 test Frontend và 16 test đơn vị Backend đạt. Lint và Prettier đạt ở cả hai package. Đợt C3/C6 preview đạt 60 unit test Backend, 8 test API/tích hợp PostgreSQL, 56 test Frontend và 1 ca Playwright với Backend thật. Kiểm tra tài khoản giả có trước migration cho kết quả không backfill. CI đúng SHA cuối còn chờ.

#### Mặc định Owner đã duyệt, chờ pháp lý xác nhận

- Tại đăng ký và màn hình xác nhận lại, thu chấp nhận Điều khoản riêng. Hiển thị Privacy để thông báo về xử lý dữ liệu và quyền. Với dữ liệu cần thiết cho tài khoản, phiên và xác thực, rà Điều 19 khoản 1 điểm d theo từng mục đích trước khi quyết định có thu consent hay không. Rà riêng IP và log vận hành theo D-M2-09.
- Với hồ sơ sinh của chính người dùng, phân biệt xử lý để tính và xử lý để lưu hồ sơ hoặc lá số. Nếu căn cứ là consent, hỏi ngay trước lần thu thập hoặc thao tác tương ứng, dùng lựa chọn riêng cho từng mục đích và để trống mặc định. Pháp lý duyệt cách xử lý khi từ chối hoặc rút lại. Đề xuất giới hạn MVP ở hồ sơ của chính người dùng cho đến khi có cơ chế xác minh sự đồng ý hoặc quyền đại diện đối với hồ sơ của người khác.
- Với GeoNames, xác minh trường gửi đi, bên nhận và nơi xử lý. Đề xuất chỉ gửi truy vấn địa danh, không gửi tên, ngày giờ sinh hoặc định danh tài khoản. Rà Điều 17 và Điều 20 nếu có chuyển dữ liệu cá nhân. Nếu cần consent, hỏi trước request đầu tiên và xác định cách nhập nơi sinh thay thế nếu có.
- Với mỗi lần chấp nhận Điều khoản hoặc cấp/rút consent, đề xuất lưu sự kiện riêng gồm mã chủ thể đã xác minh theo luồng được duyệt, mã mục đích hoặc loại văn bản, hành động, thời điểm UTC do Backend ghi, phiên bản chính xác và tham chiếu tới bản văn bản bất biến. Bản lưu phải tái hiện được cả nội dung checkbox và thông báo đi kèm. Đề xuất không thu thêm IP hay thông tin thiết bị chỉ để làm bằng chứng. Pháp lý duyệt nhận diện chủ thể, quyền truy cập, thời hạn giữ và cách xử lý bằng chứng khi xoá tài khoản.

Nguồn rà soát: [Luật 91/2025/QH15, Điều 9, 10, 17, 19 và 20](https://vanban.chinhphu.vn/?docid=214590&pageid=27160) và [Nghị định 356/2025/NĐ-CP, Điều 6](https://vanban.chinhphu.vn/?docid=216387&pageid=27160).

### S6.2.4 `[BE]` `DELETE /users/me`

- **Objective:** xoá cứng tài khoản và mọi dữ liệu liên quan sau khi xác nhận mật khẩu.
- **Phụ thuộc:** D-M2-05, 06, 08, 15; F-02, F-03, F-05, F-06.
- **File:** `identity/domain/ports/user-repository.port.ts` (`existsActiveById(id)` và `deleteById(id, passwordHash)`); `identity/infrastructure/repositories/prisma-user.repository.ts` (một lệnh `prisma.user.deleteMany` có điều kiện); `identity/application/use-cases/delete-account.usecase.ts` (lấy user → `passwordHasher.verify` → xoá); `identity/presentation/controllers/user.controller.ts`, `routes/user.routes.ts`, `schemas/delete-account.schema.ts`, `openapi/user.openapi.ts` (route `/api/v1/users/me`, dùng `authMiddleware` + `requireAuth`); `shared/errors` (`PASSWORD_CONFIRMATION_FAILED`, 403); `shared/middlewares/rate-limit.middleware.ts` (limiter `deleteAccount`); `composition-root.ts`; `docs/api/REST_API_Specification.md` (thêm `DELETE /users/me`).
- **Bước:** đầu C7, kiểm chứng cascade trên PostgreSQL với FK ghép `chart_planets(chart_id, house_number)` → `chart_houses`, vì `SET NULL` có thể đụng `chart_id NOT NULL`. Dùng một lệnh xoá user nếu test đạt. Nếu không, cập nhật phương án xoá nguyên tử và kiểm tra lại trước khi tích hợp. Chốt nơi kiểm tra tài khoản còn hoạt động trước các thao tác cần tài khoản, kể cả các đường dẫn có xác thực tuỳ chọn. Sau đó triển khai D-M2-05/15 và cập nhật OpenAPI cho JSON body, `204`, `400`, `401`, `403`, `429`.
- **Test (PostgreSQL thật):** tích hợp tạo hai user A và B với dữ liệu đầy đủ (nhiều profile, chart, bản ghi `deleted_at` khác `NULL` ở `birth_profiles` và `charts`, token); xoá A; kiểm tra **đếm 0** ở `users`, `refresh_tokens`, `birth_profiles`, `charts`, `chart_planets`, `chart_houses`, `chart_angles`, `chart_aspects`, `chart_patterns`, `chart_pattern_planets` cho A (gồm soft-deleted), dữ liệu B nguyên vẹn; dùng `information_schema` rà các bảng mới có `user_id` như kiểm tra bổ sung cho fixture và chuỗi FK; API test: sai mật khẩu → 403 và dữ liệu còn; không token → 401; token hợp lệ nhưng thiếu `password` → 4xx; `refresh` bằng token cũ → 401; access token cũ gọi `GET /birth-profiles`, `POST /charts/natal` (`save=false` và `save=true`) và tạo profile → mã từ chối phiên được ghi trong hợp đồng D-M2-06. Xác nhận request guest hợp lệ không mang token vẫn theo hợp đồng hiện hành; đăng ký lại cùng email sau khi xoá thành công; limiter trả 429 + `Retry-After`.
- **Acceptance criteria:** EC-S6-06; mọi bảng chứa dữ liệu người dùng trống cho user bị xoá kể cả soft-deleted; dữ liệu tài khoản khác không đổi; token cũ bị từ chối ngay theo D-M2-06, kể cả khi FE chưa dọn phiên.
- **Bằng chứng:** log test tích hợp (Owner chạy với Postgres), CI run đúng SHA, OpenAPI diff.
- **Kiểm chứng trước khi sửa API:** chạy PostgreSQL 16 với database test cô lập và áp đủ 5 migration. Một lệnh Prisma `user.delete` xoá toàn bộ bản ghi của A trên 10 bảng, gồm các dòng soft-deleted. So sánh toàn bộ dữ liệu xác nhận B nguyên vẹn. `information_schema` xác nhận 3 bảng có cột `user_id` trong các schema ứng dụng. Không cần migration bổ sung cho cascade.
- **Request đồng thời:** kiểm tra tài khoản hoạt động cho request mới theo D-M2-06. Câu lệnh xoá có điều kiện tránh xác nhận trùng hoặc xoá bằng thông tin xác thực đã đổi trong lúc kiểm tra. Quyền đã được xác thực cho request đang xử lý được xác định ở thời điểm middleware kiểm tra. Ràng buộc FK ngăn tạo dữ liệu con sau khi tài khoản đã bị xoá.
- **Kết quả cục bộ:** toàn bộ Backend đạt 805 test trong 114 file trên PostgreSQL 16. Test API bao phủ 204/400/401/403/429, hai yêu cầu xoá đồng thời, cookie, token cũ, guest và đăng ký lại cùng email. OpenAPI sinh thành công và đã xác minh body bắt buộc, response và header. CI đúng SHA, E2E thao tác xoá trong UI và kiểm tra qua proxy vẫn theo các mốc tiếp theo của plan.

### S6.2.5 `[DOC]` Runbook xuất dữ liệu qua hỗ trợ

- **Objective:** quy trình thủ công tiếp nhận, xác minh, tạo và gửi bản xuất (D-S6-11; endpoint tự phục vụ để v1.1).
- **Phụ thuộc:** D-M2-10, D-M2-13, S6.2.1, S6.2.11. Địa chỉ từ M5 là điều kiện kích hoạt kênh hỗ trợ.
- **File:** [Runbook xuất dữ liệu qua hỗ trợ](../operations/runbook-data-export.md).
- **Nội dung:** người phụ trách tiếp nhận, địa chỉ `[CHỜ M5]`, xác thực lại từ phiên đang đăng nhập và chuyển xử lý nếu thiếu bằng chứng. Duyệt phạm vi bản xuất JSON theo ma trận, gồm rà quyền với dữ liệu hồ sơ sinh của người khác và dữ liệu soft-deleted. Loại mật khẩu băm, token và token hash. Dùng dữ liệu giả để thử truy vấn chỉ đọc, giao bản xuất an toàn và ghi nhận yêu cầu. Xác định thời hạn tại M2 theo D-M2-13. M5/M6 chốt và kiểm tra kênh giao theo hạ tầng.
- **Acceptance criteria:** có đủ quy trình và thời hạn theo từng loại yêu cầu đã được rà ở M2, có nhánh dừng khi thiếu bằng chứng sở hữu và ghi rõ dữ liệu xác thực bị loại khỏi bản xuất.
- **Bằng chứng:** file runbook; Owner xác nhận bằng một lần chạy thử trên dữ liệu giả (ghi vào matrix).
- **Kết quả cục bộ:** chạy nguyên truy vấn trong runbook bằng vai trò chỉ đọc trên PostgreSQL 16 test cô lập sau khi áp đủ 5 migration. Dữ liệu giả xác nhận phạm vi theo tài khoản và danh sách ID, xuất được hồ sơ và snapshot soft-deleted đã duyệt, loại dữ liệu của tài khoản khác và dữ liệu xác thực. Danh sách rỗng cho mảng rỗng, tài khoản không tồn tại không trả bản ghi. Chờ Owner diễn tập nghiệp vụ, duyệt phạm vi JSON và ghi bằng chứng. Chờ M6 kiểm chứng kênh giao thật.

### S6.2.6 `[FE]` UI xoá tài khoản

- **Objective:** người dùng tự xoá tài khoản từ giao diện, an toàn và có thể huỷ.
- **Phụ thuộc:** S6.2.4; D-M2-05, 07, 08.
- **File:** `FE/pages/app/settings/page.tsx` (mới), `FE/app/router.tsx` (route `settings` dưới `/app`, nhóm `ProtectedRoute`/`AppLayout`), `FE/widgets/user-menu` (thêm link "Cài đặt"), `FE/features/auth/api/deleteAccount.ts`, `FE/features/auth/hooks/useDeleteAccountMutation.ts` (mới), `FE/shared/lib/error-messages.ts`, mock msw, `frontend/e2e/account-delete.spec.ts` (mới), `docs/frontend/Frontend_UI_Specification.md` (#12 chuyển trạng thái).
- **Bước:** hộp xác nhận inline: cảnh báo hậu quả (xoá vĩnh viễn hồ sơ, lá số, token), ô mật khẩu, tick "Tôi hiểu việc này không thể hoàn tác", nút Huỷ và nút Xoá (huỷ vai trò nguy hiểm); trạng thái `pending` vô hiệu hoá nút và chặn gửi trùng; lỗi: 403 (sai mật khẩu, hiển thị tại ô mật khẩu), 429 (dùng thông điệp rate limit có sẵn), lỗi mạng; thành công: gọi `queryClient.clear()` (hoặc huỷ và xoá các query cá nhân), `useAuthStore.getState().clearSession()`, điều hướng sang `/login` kèm thông báo "Tài khoản đã được xoá". **Dọn cache cũng áp dụng cho đăng xuất** vì F-15 cho thấy logout hiện không dọn cache (sửa trong cùng task, ghi rõ vào matrix).
- **Test:** component (hiện/ẩn, huỷ, lỗi 403, 429, pending, thành công, focus và `aria` đúng, axe 0 vi phạm); integration (sau xoá, cache và store trống, `ProtectedRoute` chuyển về `/login`); E2E real-backend (đăng ký → đăng nhập → xoá → đăng nhập lại thất bại → refresh thất bại).
- **Acceptance criteria:** mật khẩu sai không xoá và không đăng xuất; thành công thì không còn dữ liệu người dùng trong bộ nhớ ứng dụng và không còn phiên; thông điệp tiếng Việt rõ ràng.
- **Bằng chứng:** log test FE, E2E, ảnh chụp, CI run đúng SHA.
- **Kết quả cục bộ:** nhóm hồi quy Frontend đạt 165 test trong 26 file. Sau lượt cập nhật test cuối, Settings và hai nhóm phản hồi đến muộn đạt 17 test trong 3 file. Test xác nhận axe, focus, trạng thái gửi, mã lỗi, xoá query/mutation cache khi xoá tài khoản, xoá cache khi đăng xuất và chuyển hướng của `ProtectedRoute`. Phản hồi refresh hoặc lưu lá số đến muộn được kiểm tra để tránh khôi phục phiên hoặc đưa lá số cũ trở lại cache.
- **E2E:** Playwright trên Chrome đạt 1/1 với Backend thật và PostgreSQL 16 test đã áp đủ 5 migration. Mật khẩu sai giữ nguyên phiên. Xoá thành công hiển thị thông báo ở Login, hết refresh cookie và từ chối thông tin đăng nhập, refresh token cũ. Ảnh chụp ở `frontend/test-results/s626/`. CI đúng SHA và kiểm tra qua proxy vẫn chờ các mốc tương ứng.

### S6.2.7 `[DOC]` Runbook quên mật khẩu thủ công

- **Objective:** quy trình xử lý yêu cầu đặt lại mật khẩu khi chưa có luồng email.
- **Phụ thuộc:** D-M2-10, D-M2-11, S6.2.11; địa chỉ hỗ trợ từ M5.
- **File:** [Runbook hỗ trợ quên mật khẩu](../operations/runbook-manual-password-reset.md).
- **Nội dung:** người phụ trách tiếp nhận, tiêu chí xác minh, nhánh dừng và chuyển xử lý, cách ghi nhận và thời hạn. Luồng reset thật chỉ được kích hoạt khi có cách xác minh đủ mạnh, người dùng tự đặt mật khẩu mới và các phiên cũ bị kết thúc. Owner quyết định có đưa luồng tối thiểu này vào điều kiện go-live hay không theo D-M2-11.
- **Acceptance criteria (EC-S6-07):** runbook mô tả đầy đủ luồng tiếp nhận, chuyển xử lý và giới hạn hiện tại. Owner thử trên tài khoản giả và xác nhận kết quả. Ghi riêng trạng thái tài liệu và khả năng reset thật. Nếu Owner yêu cầu reset thật trước go-live, phần vận hành chỉ đạt sau khi luồng được duyệt và kiểm chứng.
- **Bằng chứng:** file runbook; nhật ký chạy thử.
- **Kết quả cục bộ:** đối chiếu nhánh email chưa xác minh, còn phiên, đã xác minh nhưng reset chưa bật, và yêu cầu kèm xuất dữ liệu. Kiểm tra liên kết và Prettier của runbook đạt. Diễn tập của Owner và kết luận EC-S6-07 còn chờ. Khả năng reset thật chờ quyết định D-M2-11, hộp thư chờ M5/M6.

### S6.2.8 `[BE]` Rà log và kiểm thử redaction

- **Objective:** chứng minh không ghi dữ liệu nhạy cảm, kể cả nhánh lỗi.
- **Phụ thuộc:** F-08–F-11 và phạm vi redaction đã chốt ở D-M2-09. Xác nhận retention IP độc lập với task này.
- **File:** `BE/shared/logger/pino.logger.ts` (`REDACT_PATHS`), `BE/app.ts` (cấu hình `pinoHttp`: thêm redact `res.headers["set-cookie"]`, bỏ giá trị query nhạy cảm khỏi URL log, rà các header IP theo quyết định retention), `identity/infrastructure/adapters/console-email-verification.adapter.ts` (không ghi email và token ở mọi môi trường, hoặc chỉ ghi `userId`), `composition-root.ts` (không nối adapter này ở production), test mới `backend/tests/unit/shared/logging-redaction.test.ts` và `backend/tests/api/logging-redaction.api.test.ts`.
- **Bước:** (1) sửa theo F-08/F-09, bỏ query tìm địa danh trong log và lọc lỗi chứa dữ liệu đầu vào; (2) viết test dùng app thật (`createApp` + `PinoLogger` ghi vào stream bộ nhớ) với dữ liệu giả: đăng ký, đăng nhập, refresh, tìm địa danh, tạo profile (ngày/giờ/nơi sinh), tạo chart, route ném lỗi và lỗi Prisma thật (vi phạm unique/FK); (3) khẳng định chuỗi giả của mật khẩu, access/refresh token (cả trong `set-cookie`), cookie, ngày giờ sinh, tên nơi sinh, họ tên, email **không xuất hiện** trong toàn bộ output log.
- **Acceptance criteria:** test thất bại trên mã hiện tại (tái hiện `set-cookie` và email) và pass sau sửa; không dữ liệu giả nào lọt vào log ở các nhánh trên.
- **Bằng chứng:** log test (trước và sau sửa), CI run; xác minh giá trị query không xuất hiện và ghi riêng quyết định retention IP.

### S6.2.9 `[DOC]` Đồng bộ PRD và Backlog

- **File:** `docs/product/PRD.md` (§4.1 dòng 99–118: viết lại luồng MVP "đăng ký trước": Trang chủ → Đăng ký/Đăng nhập → Tạo hồ sơ sinh → Tính và xem lá số → Diễn giải; chuyển luồng guest sang mục v1.1; KPI "Tỷ lệ chuyển đổi Guest → Đăng ký" dòng ~205 gỡ khỏi MVP và ghi "v1.1"); `docs/frontend/Frontend_UI_Specification.md` §13 (hàng `/chart/new`, `/chart/:chartId` giữ Backlog nhưng ghi "v1.1 (guest)"; hàng `/app/settings` cập nhật theo S6.2.6; hàng Landing do M4 sửa — chỉ ghi chú liên kết, không sửa trạng thái ở M2); `docs/api/REST_API_Specification.md` (DELETE `/users/me`).
- **Acceptance criteria (EC-S6-07):** PRD §4.1 mô tả MVP đăng ký trước; guest = v1.1; KPI gỡ khỏi MVP; Backlog và UI Spec khớp; không tài liệu nào còn nêu guest là luồng chính của MVP (grep có kết quả kèm theo trong matrix).
- **Bằng chứng:** diff tài liệu và lệnh grep.

### S6.2.10 `[FE]` Kiểm tra disclaimer panel Diễn giải

- **Hiện trạng (F-18):** copy ở `features/chart/ui/InterpretationPanel/interpretationCopy.ts`, render ở `InterpretationOverview.tsx:63`.
- **Nội dung Owner duyệt ngày 2026-12-12**

  > Nội dung diễn giải chiêm tinh chỉ mang tính tham khảo và giúp bạn suy ngẫm về bản thân. Nội dung này không dự đoán chắc chắn tương lai và không thay thế tư vấn y tế, tài chính hoặc pháp lý từ người có chuyên môn.

- **Bước:** (1) rà tổng quan, chi tiết từng hành tinh/nhà và trạng thái không có nội dung. (2) Hiển thị nguyên văn disclaimer đã duyệt ở tổng quan và chi tiết. (3) Kiểm tra vị trí, độ tương phản và khả năng đọc bằng trình đọc màn hình trên mobile và desktop. (4) Kiểm tra disclaimer tại các mục có nội dung liên quan đến tài chính, sức khỏe hoặc tử vong (KG-M3-14).
- **Test:** cập nhật test panel; E2E `interpretation.spec.ts` kiểm tra có disclaimer ở từng chế độ xem; axe.
- **Acceptance criteria:** nguyên văn disclaimer đã duyệt hiển thị nhất quán ở mọi màn hình có nội dung diễn giải. Kết quả hiển thị và khả năng truy cập chờ kiểm thử S6.2.10.
- **Bằng chứng:** ảnh chụp, log test, xác nhận của Owner.
- **Kết quả cục bộ:** Vitest đạt 166/166 trong 13 file, gồm các ca axe và hồi quy Chart Viewer. Playwright trên Chrome đạt ca responsive dùng phản hồi API mô phỏng và đoạn văn `Mars_in_House_2` từ seed. Đã kiểm tra thao tác bàn phím, vị trí trong viewport, cây trợ năng và tương phản axe ở 375 px giao diện sáng và 1280 px giao diện tối. Ảnh chụp nằm trong `frontend/test-results/s6210/`. Đã thêm assertion vào E2E Backend thật. Bộ này chờ môi trường PostgreSQL test và CI.

### S6.2.11 `[DOC]` Quyết định vận hành

- **Objective:** gom quyết định D-S6-11/D-S6-14: xác minh danh tính khi xoá, xuất, đặt lại mật khẩu; thời hạn xử lý; người phụ trách hộp thư hỗ trợ; vòng đời backup; xử lý bản ghi đã xoá khi restore.
- **File:** [Quyết định vận hành hỗ trợ và quyền dữ liệu](../operations/support-and-data-rights-decisions.md).
- **Nội dung:** ghi Owner trực tiếp phụ trách yêu cầu dữ liệu theo D-M2-14, địa chỉ `[CHỜ M5]`, kiểm tra gửi/nhận `[CHỜ M6]`, bảng thời hạn theo Điều 5 đã rà trong M2 và kết quả duyệt phạm vi xuất/xác minh. Ghi retention backup và kiểm thử restore ở M5/M6. Nếu chọn nhật ký xoá, mô tả cách ghi bền vững và áp lại việc xoá trước khi mở lưu lượng, cùng quyết định pháp lý về thời hạn giữ định danh.
- **Acceptance criteria:** mỗi quyết định có người quyết, trạng thái và task chịu ảnh hưởng; không có số liệu chưa có căn cứ.
- **Bằng chứng:** file quyết định; Owner ký các mục `ACCEPTED`.
- **Đối chiếu cục bộ:** trạng thái `ACCEPTED` trong tài liệu dẫn lại các xác nhận đã có trong plan hoặc review S6.2.4/S6.2.6. Bảng thời hạn đối chiếu ma trận S6.2.1 và Điều 5 Nghị định 356/2025/NĐ-CP. Owner review bản tổng hợp. M5/M6 ghi bằng chứng lựa chọn nhà cung cấp và email, gửi/nhận và diễn tập restore.

---

## 5. Exit Criteria → test và bằng chứng

### Bằng chứng cục bộ cho đợt review S6.2.1, S6.2.8 và PRD/backlog

| Task | Kiểm tra và kết quả |
|---|---|
| S6.2.1 | Đối chiếu bằng PowerShell các tên cột scalar của 10 model user, token, hồ sơ sinh và lá số với `docs/legal/personal-data-matrix.md`: 90/90 trường được nhắc tới. Đã ghi nguồn chính thức và mốc Điều 5 theo từng loại yêu cầu. Phân loại, căn cứ xử lý và retention chờ xác nhận theo D-M2-03/09/13. |
| S6.2.8 | Trước sửa, `npm test -- tests/api/logging-redaction.api.test.ts` phát hiện fixture refresh token trong log HTTP. Sau sửa, nhóm test unit shared/identity/adapter và API app/redaction đạt 29 file / 142 test, gồm ca PostgreSQL thật với lỗi Prisma `P2002`. Địa danh dùng provider giả để tránh gọi GeoNames trong test tích hợp. |
| S6.2.9 (PRD/backlog) | Đối chiếu PRD §3, §4.1, §7 và UI Spec §10.4, §13–14, §23: MVP đăng ký trước, hai route guest và KPI chuyển đổi guest thuộc v1.1. Phần REST spec và trạng thái Settings đi cùng các task tương ứng. |

Kết quả trên là bằng chứng cục bộ. CI của đợt thay đổi và các mục duyệt của Owner/pháp lý sẽ được ghi vào Evidence Matrix khi có kết quả.

### Bằng chứng cục bộ cho đợt review S6.2.2

- Vitest đạt 97/97 test trong 9 file, gồm component/axe, liên kết đăng ký và footer, router, các layout và prerender.
- Playwright chạy trên bản build với Chrome cài sẵn. Cả 2 ca mở trực tiếp `/privacy` và `/terms` đều đạt, bao gồm phiên đăng nhập mô phỏng và trạng thái chưa đăng nhập.
- Lint, Prettier, typecheck và build Frontend đều đạt. Bản build vượt qua 11 kiểm tra prerender Knowledge Base cùng kiểm tra sitemap và robots.
- Nội dung mang nhãn bản nháp ngày 2026-12-10 và chờ duyệt pháp lý. Email hỗ trợ chờ M5. Nơi lưu dữ liệu và SPA fallback qua proxy cần xác minh ở M6. EC-S6-05 còn phần consent ở S6.2.3.

| EC | Tiêu chí (Parent Plan §7) | Test / bằng chứng cụ thể | Người chạy | Trạng thái khởi điểm |
|---|---|---|---|---|
| EC-S6-05 | Privacy/Terms công khai; consent bắt buộc (BE+FE+E2E) | `register.api.test.ts` (thiếu/false/version lạ/hợp lệ); unit use case; schema test; FE page/schema test; `e2e/auth.spec.ts` (thất bại không consent, thành công có consent); `e2e/legal.spec.ts` (mở `/privacy`, `/terms` khi chưa và đã đăng nhập); build và hồi quy prerender hiện có; log migration | Agent + Owner (migration) + CI | `NOT VERIFIED` |
| EC-S6-06 | Xoá tài khoản xoá cứng toàn bộ, kể cả soft-deleted | Test tích hợp PostgreSQL với houses, planets và patterns; API test 403/401/429; E2E `account-delete.spec.ts`; access/refresh token cũ bị từ chối sau xoá | Owner (Postgres) + CI | `NOT VERIFIED` |
| EC-S6-07 | PRD ghi MVP = đăng ký trước; guest = v1.1; quên mật khẩu thủ công có tài liệu | Diff PRD/UI Spec/REST spec + grep; `runbook-manual-password-reset.md`; chạy thử của Owner | Claude + Owner | `NOT VERIFIED` |
| EC-S6-M2-R | Regression: lint, typecheck, format, build, test BE+FE không thấp hơn baseline M1 | Lệnh thật bên dưới | Agent + CI | `NOT VERIFIED` |
| EC-S6-M2-L | Redaction log (S6.2.8) | `logging-redaction` tests; log trước/sau | Agent + CI | `NOT VERIFIED` |

**Lệnh theo `package.json` thực tế**

- `backend/`: `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run generate:openapi`, `npm test` (= `cross-env NODE_ENV=test vitest run`, cần PostgreSQL), `npm run test:coverage`, `npm run prisma:deploy` (migration), `npm audit --omit=dev`.
- `frontend/`: `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build` (gồm prerender), `npm test`, `npm run test:e2e` (cần backend thật + Postgres), `npm run verify:hydration`, `npm audit --omit=dev`.
- Chạy **riêng trong từng package** (D-S6-15); không chạy ở gốc repo.

**Phân tách bằng chứng (theo quy ước Sprint 6):** (1) kết quả agent chạy cục bộ; (2) **log migration trên DB dev/test do Owner cung cấp**; (3) test cần PostgreSQL/Docker do Owner chạy; (4) **CI run đúng SHA của commit bằng chứng** (ghi SHA hiện tại, tránh lặp lại sai lệch sau `filter-repo` ở B-02); (5) phần chờ người có chuyên môn pháp lý duyệt. Trạng thái chỉ dùng: `PASS` · `PASS WITH KNOWN GAPS` · `ACCEPTED GAP` · `NOT VERIFIED — HUMAN CONFIRMATION REQUIRED`.

### Khung Evidence Matrix

File lưu trữ: `docs/implementation/archive/sprint-6/Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md`

1. Header: milestone, plan cha (phiên bản), baseline (`dev@e29f79b`), HEAD bằng chứng, môi trường, trạng thái milestone, bảng ánh xạ SHA (B-02).
2. §1 Tiền đề C0: đồng bộ M1 (trạng thái, SHA, CI của HEAD).
3. §2 Baseline M2: lint/format/typecheck/build/test BE+FE, `npm audit --omit=dev`.
4. §3 Từng task S6.2.1–S6.2.11: thay đổi, lệnh, kết quả, trạng thái, ai chạy.
5. §4 Migration: log `prisma migrate deploy` DB dev và test (Owner), `prisma migrate diff`.
6. §5 Redaction (trước/sau), Xoá tài khoản (bảng đếm bản ghi trước/sau).
7. §6 Chỉ mục commit M2 và CI run từng SHA.
8. §7 Tracker EC-S6-05…07 + EC regression/log.
9. §8 Known Gaps cập nhật, phần chờ rà pháp lý, checklist Owner sign-off.

---

## 6. Bàn giao Known Gaps và milestone khác

| ID | Xử lý tại M2 | Bàn giao |
|---|---|---|
| KG-S6-01 | Privacy Policy dùng placeholder `[CHỜ M5/M6]` cho nơi lưu dữ liệu | M5 chọn host; M6 điền và đóng |
| KG-S6-02 | Ghi trong chính sách và S6.2.11 rằng bản sao trong backup còn đến hết vòng đời; đề xuất nhật ký xoá cho restore (D-M2-13) | M5/M6 chốt retention theo hạ tầng, kiểm thử restore trước khi mở lưu lượng |
| KG-S6-03 | Runbook tiếp nhận và chuyển xử lý; ghi điều kiện mở luồng reset thật theo D-M2-11 | Sau go-live: xác minh email, đặt lại mật khẩu tự động |
| KG-S6-10 | Giữ trong danh sách điều kiện trước go-live (tư vấn pháp lý, email hỏi Astrodienst); trang Privacy/Terms cần nhất quán với `CONTENT_LICENSE.md` | M6/M7 theo registry |
| Mới đề xuất | `deleteExpired` chưa được gọi (F-04) và chưa có đổi mật khẩu (S6.2.7) | Ghi vào registry nếu Owner không xử lý ở M2 |

Giữ nguyên ranh giới: redesign UI ở M3 (các trang M2 dùng primitive hiện có), landing ở M4, chọn host/domain ở M5, deploy/backup/giám sát ở M6, bump `0.6.0` và tag ở M7.

---

## 7. Rủi ro

| Rủi ro | Giảm thiểu |
|---|---|
| Đổi hợp đồng đăng ký làm đỏ E2E giữa chừng | Chọn nhánh triển khai theo mục 3. Cập nhật fixture, MSW và E2E ngay tại bước đổi hành vi mà chúng sử dụng. |
| Xoá tài khoản bỏ sót dữ liệu khi thêm bảng mới | Test phát hiện bảng có `user_id` ngoài danh sách; dựa vào cascade DB |
| Sai mật khẩu bị FE coi là 401 và đăng xuất | 403 + mã riêng (F-16) và test FE |
| Cache client giữ dữ liệu cá nhân sau xoá/đăng xuất | `queryClient.clear()` và test (F-15) |
| Log lộ refresh token và email | S6.2.8 sửa và test tái hiện (F-08, F-09) |
| Email chưa xác minh làm yếu xác minh danh tính | D-M2-10/11. Dừng và chuyển xử lý khi chưa đủ bằng chứng sở hữu |
| Nội dung pháp lý bị hiểu là đã được duyệt | Marker `[CHỜ …]`, trạng thái `NOT VERIFIED`, cần người có chuyên môn duyệt |
| Bằng chứng gắn SHA không còn tồn tại | Ghi SHA từng bằng chứng và bảng ánh xạ; CI trên HEAD thật (B-02, B-04) |

---

## 8. Definition of Done của M2

1. Mọi task S6.2.1–S6.2.11 có commit rõ ràng trên `dev`; lint, typecheck, format:check, build, test xanh (BE+FE), E2E xanh.
2. Evidence Matrix M2 viết bằng lệnh thật; log migration do Owner cung cấp; CI run đúng SHA.
3. Known Gaps cập nhật; không `PASS` cho phần chưa kiểm chứng; nội dung pháp lý chờ duyệt ghi rõ.
4. Plan tạm này bị xoá khi M2 đóng; chỉ giữ matrix trong `archive/sprint-6/`.
5. Owner sign-off, rồi mới cập nhật `main` theo convention.
