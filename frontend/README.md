# AstroViet Frontend

## 1. Overview

AstroViet là một nền tảng chiêm tinh học trực tuyến, cung cấp tính năng vẽ và phân tích bản đồ sao cá nhân, bản đồ sao tương hợp, đồng thời đóng vai trò như một thư viện tri thức chiêm tinh.
Dự án frontend này đóng vai trò là giao diện người dùng chính (SPA) tiêu thụ REST API từ AstroViet Backend, mang lại trải nghiệm tương tác cao.

## 2. Features / Current Scope

**Current Status: Sprint F1–F5 Complete · Sprint F6 (Knowledge Base MVP) — Chờ Owner sign-off**

- **Sprint F1–F3:** Hạ tầng nền tảng (FSD, Design System, CI/CD, Testing), Authentication Flow (Register, Login, Session Bootstrap, Refresh Token, Logout) và Birth Profile CRUD (form 2 bước, Location search, phân trang).
- **Sprint F4–F5:** Natal Chart Viewer (SVG Chart Wheel, bảng hành tinh/nhà/góc chiếu, đồng bộ lựa chọn) và Natal Chart Interpretation Experience (diễn giải tiếng Việt, trạng thái suy giảm khi không rõ giờ sinh). _(Ghi chú: tài liệu chi tiết F4–F5 lưu tại các báo cáo đóng sprint trong `../docs/implementation/archive/`.)_
- **Sprint F6 (Knowledge Base — MVP, Frontend-only):** Thư viện 15 bài viết chiêm tinh tiếng Việt (5 danh mục × 3 bài) dạng Markdown tĩnh tại `/knowledge` và `/knowledge/:slug`, bộ lọc theo danh mục (không tìm kiếm/phân trang ở MVP), tích hợp điều hướng Navbar/Footer, build-time prerender HTML + `sitemap.xml`/`robots.txt` và conditional client hydration.
- **Sprint 6 M1–M4 (Hardening, Auth/Header UI & Landing Page):** Chính sách bản quyền/pháp lý bản nháp (`/privacy`, `/terms`), xoá tài khoản tại `/app/settings`, nâng cấp Auth & Header đã đăng nhập, và **Landing Page công khai (`/`)** (`features/landing`) kèm token tương phản `[data-marketing-layout]`, ảnh OG tĩnh `1200×630`, prerender `dist/landing.html`, `sitemap.xml` `17` URL và validator `LP-P01..LP-P06`.

## 3. Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite (kèm chế độ SSR build phạm vi hẹp cho prerender Knowledge Base)
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **State Management**: Zustand, TanStack Query
- **Form & Validation**: React Hook Form, Zod
- **API Integration**: Axios
- **Markdown Rendering**: `react-markdown` (`10.1.0`, exact, CommonMark thuần — không cài `remark-gfm`)
- **Testing**: Vitest (Unit/Component + `vitest-axe`), Playwright (E2E), MSW (Mocking)

## 4. Prerequisites

- **Node.js**: `>= 22.18.0`
- **Package Manager**: npm

## 5. Installation

Để bắt đầu cài đặt, clone repository và chạy lệnh:

```bash
cd frontend
npm install
```

## 6. Environment Configuration

Copy file `.env.example` thành `.env` để sử dụng cấu hình môi trường mặc định:

```bash
cp .env.example .env
```

Biến quan trọng cần lưu ý:

- `VITE_API_BASE_URL` **(bắt buộc cả lúc dev và lúc chạy `npm run build`)**: Địa chỉ URL gốc của backend REST API (mặc định `http://localhost:3000`). Bước SSR prerender cũng nạp `src/shared/config/env.ts` nên nếu thiếu biến này quá trình build sẽ báo lỗi `ZodError`.
- `VITE_SITE_URL` _(tùy chọn ở local/CI non-strict; **bắt buộc** khi `PRERENDER_STRICT=true`)_: Origin công khai của site dùng chung cho `canonical`, Open Graph URL và `sitemap.xml` (ví dụ `https://astroviet.vn`). Khi `PRERENDER_STRICT=false` (mặc định), thiếu biến sẽ fallback về `http://localhost:5173` kèm cảnh báo; tuy nhiên URL sai cú pháp **luôn** làm build fail.
- `PRERENDER_STRICT` _(không có tiền tố `VITE_`, chỉ dùng lúc build)_: Đặt `true` trong pipeline build/deploy production để bắt buộc `VITE_SITE_URL` dùng `https:` và từ chối `localhost`, IP nội bộ cũng như tên miền dành riêng theo RFC 2606/6761 (`.example`, `.test`, `.invalid`, `example.com/org/net`). Mặc định `false`; giá trị lạ sẽ làm build fail.
- `VITE_ENABLE_HYDRATION` _(tùy chọn lúc build)_: Điều khiển conditional hydration cho các route đã prerender (`/` và `/knowledge*`). Mặc định bật (`!== "false"`); đặt `false` làm công tắc tắt (kill-switch) để rơi hoàn toàn về CSR `createRoot`.

_Lưu ý: Khi phát triển và chạy E2E Test (`npm run test:e2e`), backend và Postgres cục bộ bắt buộc phải đang chạy (thông qua lệnh `docker compose up` từ thư mục `backend/`)._

## 7. Development

Bắt đầu Vite development server:

```bash
npm run dev
```

## 8. Testing

- `npm run test`: Chạy unit/component test một lần.
- `npm run test:watch`: Chạy test với chế độ tự động reload khi đổi file.
- `npm run test:coverage`: Chạy test và tạo báo cáo độ bao phủ mã nguồn.
- `npm run test:e2e`: Chạy Playwright E2E tests (yêu cầu local backend đang chạy).
- `npm run verify:hydration`: Script kiểm chứng cổng hydration cục bộ (`KB-H01..KB-H05`, CLS, 0 lỗi console, `h1Removed: false`) trên gói build thật qua `vite preview` (hỗ trợ thêm `-- --fallback` để đối chứng CSR). **Cần cài Chromium Playwright trên máy developer/Owner; không chạy trong GitHub Actions CI.**

_Pipeline CI sẽ chạy toàn bộ các lệnh `format:check`, `lint`, `typecheck`, `test:coverage`, `npm run build` (kèm prerender) và Playwright E2E tests với live Backend & PostgreSQL services trên mọi PR nhắm vào nhánh chính._

## 9. Linting

- `npm run lint`: Chạy ESLint để kiểm tra mã nguồn (CI sử dụng lệnh này).
- `npm run lint:fix`: Chạy ESLint và tự động sửa các lỗi có thể sửa.

_Lưu ý: Dự án sử dụng Husky và lint-staged để tự động chạy lint/format trước khi commit. Thời gian thực thi pre-commit hook (lint-staged) hiện tại được đo lường ở mức **~1.5 giây**, đáp ứng tiêu chuẩn AC6 (nhỏ hơn 10 giây)._

## 10. Formatting

- `npm run format`: Chạy Prettier để định dạng toàn bộ mã nguồn.
- `npm run format:check`: Kiểm tra xem mã nguồn đã chuẩn định dạng chưa (sử dụng trên CI).

## 11. Production Build & Knowledge Base Prerender

- `npm run build`: Thực hiện đầy đủ 3 bước: type-check (`tsc -p tsconfig.app.json --noEmit`) → build client SPA (`vite build`) → build SSR bundle và prerender tĩnh Knowledge Base (`npm run build:prerender`).
- `npm run build:prerender`: Chạy riêng bước biên dịch SSR entry (`vite build --ssr src/prerender/entry-server.tsx --outDir dist-ssr`) và script `node scripts/prerender.mjs`.
- `npm run typecheck`: Thực hiện kiểm tra lỗi TypeScript độc lập (`tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit`) mà không xuất file build.
- `npm run preview`: Chạy local server phục vụ thư mục `dist/` để kiểm tra gói build sản xuất và các trang HTML đã prerender.

**Đầu ra prerender (`dist/`):**

- `dist/index.html` (SPA shell trung tính cho `/login`, `/register`, `/app/*`, `/privacy`, `/terms` — **không bao giờ** bị prerender ghi đè).
- `dist/landing.html` (bản prerender của `/`, kèm preload `newsreader-semibold.woff2` và thẻ Open Graph đầy đủ trỏ tới `/og/astroviet-landing-1200x630.png`).
- `dist/knowledge.html` và `dist/knowledge/index.html` (nội dung giống nhau, canonical `/knowledge`, bảo đảm phục vụ đúng cho cả `/knowledge` và `/knowledge/`, `0` thẻ `og:image`).
- 15 file HTML phẳng `dist/knowledge/<slug>.html` tương ứng 15 bài viết trong `manifest.ts` (`0` thẻ `og:image`).
- `dist/sitemap.xml` (`17` URL công khai: `/` đầu tiên + `/knowledge` + 15 bài) và `dist/robots.txt`.
- Thư mục `dist-ssr/` là artifact trung gian phục vụ bước prerender (**không deploy** lên hosting).

**Kiểm tra đầu ra build & lưu ý Hosting (Nginx):**

- Trong quá trình `npm run build`, script tự chạy bộ tự kiểm `[prerender] Self-validation (KB-P01..KB-P11, LP-P01..LP-P06)` và kết thúc bằng `PRERENDER OK` (build sẽ fail nếu thiếu `<h1>`, nội dung, metadata, ảnh OG `1200×630` PNG, rò `og:image` vào KB, ô nhiễm `dist/index.html`, hoặc sai canonical/sitemap).
- Yêu cầu định tuyến Nginx production _(chưa kiểm chứng trên staging — theo dõi tại `KG-F6-20`, xem chi tiết tại [Landing_Seo_Handoff.md](../docs/frontend/design/sprint6-m4/Landing_Seo_Handoff.md))_: (1) `location = /` phục vụ `dist/landing.html` nội bộ (HTTP 200, không 301, không lộ `.html`); (2) `/knowledge` và `/knowledge/` phục vụ `dist/knowledge.html` / `dist/knowledge/index.html`; (3) `/knowledge/<slug>` hợp lệ phục vụ `dist/knowledge/<slug>.html`; (4) tài nguyên tĩnh (`/assets/*`, `/fonts/*`, `/images/*`, `/og/*`) phục vụ trực tiếp với đúng MIME; (5) mọi route SPA khác và slug lạ rơi về `dist/index.html` trung tính (mục tiêu nâng cấp staging M6 cho slug lạ là trả HTTP 404 thật kèm SPA `ArticleNotFound`). Khi build production, bắt buộc đặt `VITE_SITE_URL=https://<domain>` và `PRERENDER_STRICT=true`.

## 12. Knowledge Base (Content & Prerender Workflow)

- **Phạm vi render:** Landing Page (`/`) và Knowledge Base (`/knowledge`, `/knowledge/<slug>`) được build-time prerender; mọi route còn lại (`/login`, `/register`, `/app/*`, `/privacy`, `/terms`) giữ nguyên CSR. Chi tiết kiến trúc xem tại [Frontend_Architecture_Specification.md](../docs/frontend/Frontend_Architecture_Specification.md) (§5.1.1), [Frontend_UI_Specification.md](../docs/frontend/Frontend_UI_Specification.md) (§11, §13, §14.1, §18.3) và [Landing_Seo_Handoff.md](../docs/frontend/design/sprint6-m4/Landing_Seo_Handoff.md).
- **Không phải CMS:** Toàn bộ nội dung bài viết được quản lý trong Git (`src/features/knowledge-base/`), duyệt qua PR và cập nhật bằng cách build lại.
- **Cấu trúc mã nguồn KB:**
  - `src/features/knowledge-base/index.ts`: Barrel public của feature (tuyệt đối không export `MarkdownRenderer` để cô lập chunk).
  - `src/features/knowledge-base/content/<category>/<slug>.md`: 15 file nội dung Markdown thuần (5 danh mục: `fundamentals`, `planets`, `signs`, `houses`, `aspects`).
  - `src/features/knowledge-base/model/`: `articleViewState.ts`, `categoryFilter.ts`, `contentFiles.ts`, `contentIntegrity.ts`, `formatDate.ts`, `knowledgeContentService.ts`, `manifest.ts`, `markdownPolicy.ts`, `routes.ts`, `seo.ts`, `siteUrl.ts`, `types.ts`, `validateManifest.ts` và các bài test parity/lint/terminology.
  - `src/features/knowledge-base/ui/`: `ArticleCard.tsx`, `ArticleNotFound.tsx`, `CategoryFilter.tsx`, `KnowledgeArticleHeader.tsx`, `KnowledgeArticleView.tsx`, `KnowledgeListView.tsx`, `MarkdownRenderer.tsx`.
  - `src/features/knowledge-base/hooks/`: `query-keys.ts`, `useKnowledgeArticle.ts`, `useKnowledgeSiteUrl.ts`.
  - `src/prerender/`: `entry-server.tsx`, `marker.ts`, `validate.ts`.
- **Quy tắc viết Markdown (được kiểm tự động bởi Content Lint L1–L6 & Terminology Tests):**
  - Chỉ dùng Markdown thuần CommonMark (không dùng bảng GFM, task list, strikethrough; không HTML thô).
  - Không dùng tiêu đề `#` (H1 do trang bài viết render từ `manifest.ts`); nội dung bắt đầu từ `##` và không nhảy cấp heading.
  - Link nội bộ dùng đường dẫn `/knowledge/<slug>` tồn tại trong manifest; link ngoài chỉ cho phép `https:` (không `http:`, `mailto:`, `tel:`).
  - Nếu chèn ảnh, chỉ dùng đường dẫn cục bộ `/knowledge/images/...` và bắt buộc có `alt` mô tả (MVP hiện không chèn ảnh).
  - Bắt buộc dùng đúng 5 nhãn góc chiếu chuẩn (`Trùng tụ`, `Lục hợp`, `Vuông góc`, `Tam hợp`, `Đối đỉnh` — nguồn duy nhất tại UI Spec §12.11) và thuật ngữ thiên thể/điểm góc chuẩn theo `src/features/chart/model/labels.ts`.
- **Quy trình thêm hoặc cập nhật bài viết:**
  1. Tạo (hoặc sửa) file `src/features/knowledge-base/content/<category>/<slug>.md`. Không dùng các slug dành riêng `index`, `images`.
  2. Khai báo entry tương ứng trong `src/features/knowledge-base/model/manifest.ts` (`slug`, `title`, `category`, `summary` ≤ 160 ký tự, `order`, `updatedAt` dạng `YYYY-MM-DD`). Khi sửa nội dung bài có ý nghĩa, cập nhật thủ công `updatedAt`.
  3. Chạy kiểm thử toàn vẹn, lint nội dung và thuật ngữ: `npx vitest run src/features/knowledge-base src/prerender` (hoặc `npm run test`).
  4. Chạy `npm run build` để kiểm tra biên dịch SSR, sinh HTML/sitemap và cổng tự kiểm `KB-P01..KB-P11`, `LP-P01..LP-P06`.

## 13. Project Structure

Dự án được cấu trúc theo Feature-Sliced Design (FSD):

- `src/app`: Bootstrap tầng ứng dụng, cấu hình router, global styles.
- `src/pages`: Component tương ứng từng route (chỉ orchestration, không có business logic).
- `src/widgets`: Khối UI lớn kết hợp từ nhiều tính năng (VD: Navbar, Sidebar).
- `src/features`: Chứa business logic (module tính năng độc lập, cấu trúc bởi `api`, `hooks`, `components`, `model`).
- `src/entities`: Các object, model và giao diện dùng chung gắn liền với domain.
- `src/shared`: Utilities, hooks, design tokens, các API clients và UI primitives tái sử dụng trên toàn hệ thống.

## 14. Architecture Overview

Ứng dụng frontend tuân thủ kiến trúc "Feature-Sliced, Layered by Responsibility". Thay vì chia theo các lớp Domain như Backend, frontend chia nhỏ theo tính năng (features). Các layer (shared -> entities -> features -> widgets -> pages) tuân thủ quy tắc luồng phụ thuộc một chiều để đảm bảo maintainability và khả năng thay đổi.
Tham khảo [Frontend_Architecture_Specification.md](../docs/frontend/Frontend_Architecture_Specification.md) để biết thêm chi tiết.

## 15. Design System

Thiết kế Design System được cô lập trong `src/shared/ui`, sử dụng hệ thống token TailwindCSS map 1:1 với Figma.
Mọi UI primitive component được thiết kế tuân theo khả năng accessibility của WCAG, quản lý vòng đời chặt chẽ (Component Lifecycle Policy).

## 16. Component Development Guidelines

Quy ước đặt tên, kiểu dữ liệu Props (Interface), tách Component Container/Presentational được liệt kê đầy đủ tại [Frontend_Coding_Standards.md](../docs/frontend/Frontend_Coding_Standards.md). Bất kỳ PR UI nào cũng phải đảm bảo: (1) Tuân thủ Accessibility (2) Responsive Layout, (3) Không lạm dụng memoization khi chưa cần.

## 17. Future Development Guidance

Trong các Sprint tới, đặc biệt chú ý:

- Thực hiện nghiêm ngặt ranh giới (Boundaries) giữa các layer qua ESLint.
- Mọi logic giao tiếp Backend phải thông qua custom hooks (`useQuery`, `useMutation`), không dùng fetch trực tiếp trong component.
- API Error handling sẽ được chuẩn hóa 100% theo định dạng `ApiError` (RFC7807), hạn chế việc parse response thô ở tầng UI.

## 18. Known Limitations / Known Gaps Registry

Dưới đây là danh sách các khiếm khuyết được ghi nhận, có chủ đích hoặc cần khắc phục vào các Sprint kế tiếp:

1. `Checkbox` đang thiếu prop `error`/`helperText` (Chờ khi có thực tế ≥ 2 form sử dụng).
2. `uiStore.ts` chưa chứa trạng thái `activeModalId` như dự kiến tại Kiến trúc §7.3.
3. Cây định tuyến `router.tsx` đã ánh xạ các route Birth Profile (F3), Chart & Interpretation (F4/F5: `/app/charts`, `/app/charts/:chartId`), và Knowledge Base (F6: `/knowledge`, `/knowledge/:slug`); các route guest chart (`/chart/new`, `/chart/:chartId`) và `/app/settings` vẫn thuộc backlog.
4. Chưa kích hoạt `eslint-plugin-boundaries` vì quy mô codebase hiện tại còn gọn, đang duy trì bằng review thủ công và test biên kiến trúc (`boundaries.test.ts`).
5. AppLayout/MarketingLayout mobile menu chưa thay bằng Drawer thật + focus trap (Từ Backlog cũ M4).
6. `Radio` variant card chưa hoàn thiện icon/layout (Từ Backlog cũ M5/M6).
7. `<title>` và metadata động đã được hỗ trợ cho **Landing Page (`/`) và Knowledge Base (`/knowledge*`)** qua `shared/hooks/usePageMeta.ts` (trang chi tiết lá số tự đặt `document.title`); `OQ-M8-1` vẫn mở cho các route còn lại.
8. Focus management chủ động sau khi điều hướng navigate (`OQ-M8-2`, DEFERRED).
9. `Breadcrumb`, `PageHeader`, `ContentContainer`, `Toast` đã đặc tả nhưng chưa gán Milestone thực hiện.
10. `usePosition` chưa hỗ trợ flip/collision detection.
11. Các khoảng trống riêng của Sprint F6 (cấu hình Nginx/domain production `PRERENDER_STRICT`, tự động hóa `verify:hydration` trong CI, QA Narrator, `og:image`, v.v.) được theo dõi đầy đủ trong Known Gaps Registry F6.

_Xem thêm các bảng theo dõi Known Gaps lưu trữ: [Sprint_F6_Known_Gaps_Registry.md](../docs/implementation/archive/sprint-f6/Sprint_F6_Known_Gaps_Registry.md), [Sprint_F5_Known_Gaps_Registry.md](../docs/implementation/archive/sprint-f5/Sprint_F5_Known_Gaps_Registry.md), [Sprint_F3_Known_Gaps_Registry.md](../docs/implementation/archive/sprint-f3/Sprint_F3_Known_Gaps_Registry.md) và [Sprint_F2_Known_Gaps_Registry.md](../docs/implementation/archive/sprint-f2/Sprint_F2_Known_Gaps_Registry.md)._
