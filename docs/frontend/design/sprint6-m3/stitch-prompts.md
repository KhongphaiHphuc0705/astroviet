# Google Stitch · AstroViet UI Redesign

Ngày 2026-12-21 (UTC+7), Owner xác nhận đã chạy năm vòng chỉnh P0 trong [dự án Stitch](https://stitch.google.com/projects/12229889367856770561). Lịch sử hiển thị năm prompt chính dưới đây theo thứ tự gửi. Hai lượt bổ sung cho Consent được ghi cùng vòng 2. Các thử nghiệm chọn Direction B, Orbit và nền gradient diễn ra trước năm vòng này.

- Mỗi khối văn bản giữ nội dung prompt chính từ giao diện Stitch, chuẩn hoá khoảng trắng và xuống dòng cho dễ đọc. Ba prompt nháp S6.3.2 trước đó có trong [lịch sử Git](https://github.com/KhongphaiHphuc0705/astroviet/blob/ff96d23c7e266d71a44406574f37b0c5bf0f9c7b/docs/frontend/design/sprint6-m3/stitch-prompts.md).
- Giao diện lịch sử chỉ ghi thời gian tương đối. Chưa xác minh được chế độ Standard/Experimental hay model cho từng lượt. Không suy ra chế độ từ việc chuyển được thiết kế sang Figma.
- [Figma · Proposed](https://www.figma.com/design/gDBi841J8jy0r2icsWCnF6/AstroViet?node-id=46-61) là nguồn thiết kế. Đối chiếu [25 PNG đã duyệt](proposed/) và [UI Spec §10–11](../../Frontend_UI_Specification.md#10-authentication-screens) khi triển khai. Các màu trong prompt là đầu vào để kiểm ở S6.3.3b.

## Vòng 1 · Register mặc định

Stitch cập nhật bốn màn Register 1440/375 px ở hai theme. Giữ Orbit và bố cục, bỏ lựa chọn nhận tin và toàn bộ checkbox trong luồng mặc định. Giữ bốn trường, hai liên kết bản nháp và nút “Đăng ký”. Xem [Register](proposed/register/).

<details>
<summary>Prompt 1</summary>

```text
Continue working on the existing AstroViet UI Redesign project.

TASK:
Correct the existing Registration screens to match the actual AstroViet MVP functionality. This is a targeted refinement of the existing design.

DESIGN PRESERVATION REQUIREMENTS
Preserve the existing:
- Ephemeris Instrument visual identity.
- Desktop split-screen composition.
- Existing orbital illustration, planet positions, orbital paths, glow effects, coordinate axes and decorative details.
- Background gradients and atmospheric lighting.
- Light and Dark themes.
- Typography, card geometry, spacing and alignment.
- Existing AstroViet branding.
- Existing astronomical metadata and decorative elements.
- Existing mobile visual hierarchy.
- Existing theme toggle appearance.
- Existing footer composition. Reuse the existing Orbit illustration exactly. Do not regenerate, simplify, reposition or animate it. Only modify the registration form content and its necessary vertical layout adjustments.

FUNCTIONAL CORRECTIONS
The default registration form must contain exactly the following elements in this order:
1. Page heading: "ĐĂNG KÝ"
2. Email input: Label: "Email" Placeholder: "Nhập địa chỉ email"
3. Password input: Label: "Mật khẩu" Placeholder: "Nhập mật khẩu" Include the existing password visibility toggle.
4. Confirm password input: Label: "Xác nhận mật khẩu" Placeholder: "Nhập lại mật khẩu" Include the existing password visibility toggle.
5. Optional display name input: Label: "Tên hiển thị" Placeholder: "Nhập tên hiển thị (tùy chọn)"
6. A small legal information paragraph: "Xem bản nháp Chính sách riêng tư và Điều khoản sử dụng." Make "Chính sách riêng tư" and "Điều khoản sử dụng" separate, visibly underlined links.
7. Full-width primary button: "Đăng ký"
8. Secondary navigation: "Đã có tài khoản? Đăng nhập" Make "Đăng nhập" the interactive link.

REMOVE THE FOLLOWING ELEMENTS
- The entire optional preview preferences group.
- Newsletter subscription.
- Weekly planetary movement summaries.
- Marketing preferences.
- All consent checkboxes from the DEFAULT registration form. Do not introduce:
- Social authentication.
- Google, Facebook or Apple login.
- Phone number fields.
- Birth information fields.
- Password recovery.
- Email verification flows.
- Additional onboarding steps.
- New product functionality. The consent preview will be designed separately.

VISUAL SPECIFICATIONS
- Opaque authentication card.
- Desktop card maximum width: 448px.
- Desktop card padding: 32px.
- Mobile card padding: 20px.
- Card corner radius: 12px.
- Button height: 44px.
- Input height: 44px.
- Preserve existing visual rhythm and vertical spacing.
- Keep the form vertically balanced after removing the checkbox group.
- Preserve vertical scrolling when necessary.

TYPOGRAPHY
- Newsreader for brand and authentication headings.
- Inter for form fields, labels, links and buttons.
- IBM Plex Mono only for astronomical metadata.
- Preserve Vietnamese diacritics exactly.

COLOR REFERENCES
Light:
- Canvas: #F7F8FA
- Card surface: #FFFFFF
- Primary text: #1B2036
- Secondary text: #4B5563
- Primary action: #94651F
- Button label: #FFFFFF
Dark:
- Canvas: #10131F
- Card surface: #161B2E
- Primary text: #EEF0F4
- Secondary text: #9CA3AF
- Primary action: #D4A05E
- Button label: #12141F Preserve existing decorative background gradients.

FOOTER
Preserve the following links:
- Chính sách riêng tư
- Điều khoản sử dụng
- Mã nguồn Preserve the attribution: "Dữ liệu địa danh từ GeoNames (CC-BY 4.0) · © 2026 AstroViet (AGPL-3.0)"

OUTPUT
Update or create revised versions of these four screens:
- Register
- Default
- Dark (1440px)
- Register
- Default
- Light (1440px)
- Register
- Default
- Dark (375px)
- Register
- Default
- Light (375px) Keep all text editable and all components suitable for Figma export. Use meaningful layer names and responsive layout constraints. Do not modify Login, Signed-in Header or Component States screens. Perform a final visual consistency check against the existing AstroViet project before completing this task.
```

</details>

## Vòng 2 · Registration Consent Preview

Bản đầu có năm trạng thái. Trong cùng vòng này, Owner còn thử một biến thể theo hai mẫu đính kèm rồi yêu cầu hoàn thiện “Registration Consent Preview — Light & Dark”. [Bản chọn](proposed/states/registration-consent-preview.png) giữ nguyên thông báo M2 phiên bản `2026-12-14-draft`, mở rộng lên chín trạng thái, ba cỡ thẻ và sáu mẫu checkbox. Đây là trạng thái thử nghiệm tắt mặc định, tách khỏi Register mặc định.

<details>
<summary>Prompt 2</summary>

```text
Continue working on the existing AstroViet UI Redesign project.

TASK:
Create a separate Registration Consent Preview state based on the corrected Register Default screens. Preserve the existing Register Default screens. This is a conditional development/testing state of the same registration form. It is controlled by a feature flag that is disabled by default. Create reusable, editable consent components that can be inserted into the existing registration card.

DESIGN PRESERVATION
Reuse the existing:
- Light and Dark visual styles.
- Authentication card.
- Typography.
- Input components.
- Button components.
- Spacing and corner radii.
- Existing Orbit illustration and background.
- Existing desktop and mobile composition. Do not redesign the surrounding page.

CONSENT SECTION POSITION
Insert the consent section immediately AFTER: "Xem bản nháp Chính sách riêng tư và Điều khoản sử dụng." And immediately BEFORE the primary "Đăng ký" button. Keep the legal links visible.

CONSENT SECTION CONTENT
Use the exact Vietnamese text below. Section heading: "Xác nhận cho bản thử nghiệm" Description: "AstroViet do cá nhân vận hành. Họ tên pháp lý và kênh liên hệ chờ xác nhận trước khi công bố. Dữ liệu gồm tên, ngày giờ và nơi sinh, tọa độ và múi giờ, dùng để lập hồ sơ và tính lá số của chính bạn. Bạn có thể yêu cầu truy cập, sửa, xoá hoặc rút lại đồng ý theo Chính sách riêng tư. Vui lòng chỉ nhập dữ liệu của mình và cung cấp thông tin chính xác. Bản nháp 2026-12-14-draft." Checkbox 1: "Tôi chấp nhận Điều khoản sử dụng bản nháp" Checkbox 2: "Tôi đồng ý xử lý dữ liệu sinh của mình để lập lá số"

FUNCTIONAL RULES
- Both checkboxes are independent.
- Both checkboxes are unchecked by default.
- Both must be checked to pass preview form validation.
- Do not preselect either checkbox.
- Do not combine the two purposes.
- Do not add a select-all checkbox.
- Do not add marketing or newsletter preferences.
- Do not add a user-facing feature flag toggle.
- Do not rewrite, abbreviate or summarize the legal content.
- Do not introduce an additional registration step.

VALIDATION STATE
Create a separate error variant with the following exact messages: Under checkbox 1: "Cần chấp nhận Điều khoản." Under checkbox 2: "Cần xác nhận lựa chọn xử lý dữ liệu sinh."

COMPONENT STATES
Create the following variants for both Light and Dark:
1. Default — unchecked.
2. Checked — both selected.
3. Error — validation messages visible.
4. Disabled — while the registration request is pending.
5. Keyboard focus — visible focus ring on a checkbox.

VISUAL REQUIREMENTS
- Use a restrained, compact fieldset.
- Align checkbox controls with the first line of their labels.
- Allow long Vietnamese text to wrap naturally.
- Use readable secondary text.
- Use 14px body text where possible.
- Avoid nested scrolling inside the consent section.
- Allow the form and page to grow vertically.
- Keep the submit button accessible below the content.
- Ensure the component works at 320px, 375px and desktop widths.
- Keep touch targets accessible.
- Use a visible focus ring.
- Use the existing danger color for error indicators.
- Maintain sufficient text contrast in both themes.

OUTPUT
Create a dedicated component showcase named: "Registration Consent Preview — Light & Dark" Include three responsive examples of the consent section:
- Desktop registration card.
- Mobile 375px registration card.
- Mobile 320px registration card. Show the component in the context of the registration card, including the legal links and submit button. Keep component variants separate and clearly named for Figma export. Do not duplicate the entire desktop illustration for every state. Do not modify the default registration screens.
```

</details>

## Vòng 3 · Login và Register trên màn hình hẹp

Stitch tạo bốn màn 320 px. Với mẫu 375 px, Stitch báo khung thiết bị vẫn rộng 390 px dù phần nội dung giới hạn 375 px. Đã kiểm lại chiều rộng thật trong [Login](proposed/login/) và [Register](proposed/register/) sau khi chỉnh Figma.

<details>
<summary>Prompt 3</summary>

```text
Continue working on the existing AstroViet UI Redesign project.

TASK:
Complete the responsive authentication designs for narrow mobile devices. Use the existing Login and corrected Register Default 375px screens as the direct visual references. Preserve the existing design language, typography, component appearance, atmospheric backgrounds and visual hierarchy. Create four additional screens with an EXACT width of 320px.

REQUIRED NEW SCREENS
1. Login
- Dark (320px)
2. Login
- Light (320px)
3. Register
- Default
- Dark (320px)
4. Register
- Default
- Light (320px) Also verify that the existing 375px screens have an actual frame width of exactly 375px.

RESPONSIVE GEOMETRY
For 320px viewport:
- Frame width: exactly 320px.
- Outer horizontal margins: 16px on each side.
- Authentication card outer width: 288px.
- Authentication card internal padding: 20px.
- Card corner radius: 12px.
- Input and primary button widths: fill available content width.
- Input and primary button height: 44px.
For 375px viewport:
- Frame width: exactly 375px.
- Outer horizontal margins: 16px on each side.
- Authentication card outer width: 343px.
- Authentication card internal padding: 20px. Use the existing spacing scale in multiples of 4px. Do not use CSS zoom or uniform scaling to simulate a smaller viewport. Reflow the actual layout at the requested width.

MOBILE COMPOSITION
- Preserve the existing mobile AstroViet brand.
- Preserve the existing mobile visual identity.
- Preserve the current compact astronomical metadata styling.
- Keep the existing theme control if present in the reference.
- Hide the large desktop Orbit illustration.
- Use a single-column form.
- Preserve the existing subtle background gradient.
- Keep the card opaque.
- Allow vertical page scrolling.
- Prevent horizontal scrolling.
- Prevent footer overlap with form content.
- Keep the complete footer after the form.

LOGIN CONTENT
Heading: "ĐĂNG NHẬP" Fields:
- Email
- Mật khẩu Primary action: "Đăng nhập" Secondary navigation: "Chưa có tài khoản? Đăng ký"

REGISTER DEFAULT CONTENT
Heading: "ĐĂNG KÝ" Fields:
- Email
- Mật khẩu
- Xác nhận mật khẩu
- Tên hiển thị Legal information: "Xem bản nháp Chính sách riêng tư và Điều khoản sử dụng." Primary action: "Đăng ký" Secondary navigation: "Đã có tài khoản? Đăng nhập" Preserve all existing field placeholders and password visibility controls. The default registration form contains zero consent checkboxes.

RESPONSIVE TEXT REQUIREMENTS
- Allow Vietnamese labels and legal text to wrap.
- Do not truncate legal links.
- Do not reduce typography to fit the viewport.
- Do not clip text vertically.
- Do not collapse labels into placeholders.
- Keep password visibility icons fully accessible.
- Maintain readable spacing between the labels and inputs.
- Maintain the form field order.

FOOTER
Include:
- Chính sách riêng tư
- Điều khoản sử dụng
- Mã nguồn Preserve GeoNames attribution and AstroViet copyright. Allow footer links and attribution to wrap naturally.

VISUAL CONSISTENCY
Use the exact same existing Light and Dark styles.
Light:
- Surface: #FFFFFF
- Text: #1B2036
- Secondary text: #4B5563
- Action: #94651F
- Focus ring: #3B4C8C
Dark:
- Surface: #161B2E
- Text: #EEF0F4
- Secondary text: #9CA3AF
- Action: #D4A05E
- Focus ring: #A8B6E8 Do not introduce new colors, components, decorative elements, input fields or authentication methods.

OUTPUT REQUIREMENTS
- Four new 320px frames.
- Verify the four existing mobile 375px frames.
- Keep every element editable.
- Use responsive layout constraints.
- Maintain exact frame widths during export to Figma.
- Keep desktop screens unchanged. Do not generate device mockups, phone borders, browser chrome or presentation backgrounds.
```

</details>

## Vòng 4 · Header đã đăng nhập

Stitch cập nhật sáu [header](proposed/header/) và [bảng trạng thái](proposed/states/header-signed-in-states.png). Bỏ điều hướng ngang dư thừa, giữ sidebar/drawer. Ở mobile, các thao tác tài khoản dùng biểu tượng và có tên truy cập. Mẫu loading giữ kích thước nút Đăng xuất.

<details>
<summary>Prompt 4</summary>

```text
Continue working on the existing AstroViet UI Redesign project.

TASK:
Refine the current Signed-in Header screens to match the actual AstroViet application navigation architecture. Preserve the existing AstroViet visual identity, Light and Dark themes, logo typography, colors, alignment, spacing, icon style and understated surface treatments. Only refine the existing signed-in application header.

PRODUCT ARCHITECTURE
AstroViet uses a persistent desktop sidebar and a mobile navigation drawer. The signed-in header provides branding, theme selection, account settings and logout actions.

DESKTOP HEADER — 1440px
Create the following structure: Left:
- AstroViet brand. Right:
- Existing Light/Dark theme switch.
- User display name, for example "Hải Phúc".
- "Cài đặt" action.
- "Đăng xuất" action. Remove all additional horizontal navigation links, including any links named:
- Bản đồ sao
- Lịch thiên văn
- Hồ sơ Remove the desktop hamburger menu. Keep the center area visually clear. Do not add a search bar, notification bell, subscription action, avatar dropdown, user dropdown or additional navigation. Desktop specifications:
- Exact frame width: 1440px.
- Header height: 64px.
- Horizontal padding: 32px.
- Sticky header behavior.
- Subtle bottom border.
- Opaque surface.
- Retain the existing Sun/Moon theme switch.
- Settings and Logout use visible Vietnamese text.
- Use the existing ghost-action visual treatment.

MOBILE HEADER — 375px AND 320px
Preserve the existing compact header design. Required left-to-right order:
1. Menu icon.
2. AstroViet brand.
3. Theme toggle.
4. Settings icon.
5. Logout icon. Specifications:
- Exact frame widths: 375px and 320px.
- Header height: 64px.
- Horizontal padding: 16px per side.
- Minimum interactive hit area: 44px by 44px.
- Keep the full AstroViet wordmark whenever it fits.
- Hide the user display name below 640px.
- Use icon-only Settings and Logout below 640px.
- Keep the theme toggle accessible.
- Use the existing thin line icon style.
- Maintain consistent vertical alignment.
- Avoid overlapping controls and focus rings.
- Prevent horizontal overflow.
- Do not reduce hit areas to make the header fit.

ACCESSIBLE NAMES
Menu: "Menu" Theme switch: "Giao diện tối" Settings: "Cài đặt" Logout: "Đăng xuất" Keep these accessible names even when controls are icon-only.

LOGOUT LOADING STATE
Create a separate reusable logout component state:
- Replace the visible label or icon with a centered spinner.
- Preserve the original button dimensions.
- Disable repeated activation.
- Maintain the surrounding header alignment.
- Preserve the accessible name "Đăng xuất".
- Preserve the visual style of the existing header. Include desktop and mobile examples in Light and Dark.

INTERACTION STATES
Include these states in a separate compact component showcase:
- Default
- Hover
- Keyboard focus
- Pressed
- Logout loading Use a clear 2px focus ring. Do not add confirmation dialogs, account menus or extra logout flows.

THEME REFERENCES
Light:
- Header surface: #FFFFFF
- Primary text: #1B2036
- Secondary text: #4B5563
- Border: #E5E7EB
- Focus ring: #3B4C8C
Dark:
- Header surface: #161B2E
- Primary text: #EEF0F4
- Secondary text: #9CA3AF
- Border: #2A3150
- Focus ring: #A8B6E8

OUTPUT
Refine the following six existing header frames:
- Signed-in Header
- Light (1440px)
- Signed-in Header
- Dark (1440px)
- Signed-in Header
- Light (375px)
- Signed-in Header
- Dark (375px)
- Signed-in Header
- Light (320px)
- Signed-in Header
- Dark (320px) Create one additional component showcase: "Signed-in Header States — Light & Dark" Keep all controls editable and use meaningful layer names. Do not modify authentication screens or other project screens.
```

</details>

## Vòng 5 · Các trạng thái Auth

Stitch báo tạo năm bảng. Bản bàn giao gồm [Input](proposed/states/auth-input-states.png), [Button](proposed/states/auth-button-states.png), [Link](proposed/states/auth-link-states.png), [Alert](proposed/states/auth-alert-states.png) và [phản hồi trong form](proposed/states/auth-form-feedback.png). Bảng Input cuối minh hoạ focus và lỗi xác nhận mật khẩu. Các trạng thái trống, nhập liệu, khoá và che mật khẩu còn thể hiện trong màn chính hoặc bảng phản hồi. Chưa có ảnh riêng cho mật khẩu hiện rõ.

<details>
<summary>Prompt 5</summary>

```text
Continue working on the existing AstroViet UI Redesign project.

TASK:
Extend the existing Authentication Component States showcase with the missing interaction, validation and feedback states required by AstroViet Sprint
6. Preserve the existing component showcase composition, Light/Dark side-by-side presentation, typography, spacing, card styling and visual identity. Reuse existing components and extend their variants. Do not redesign the Login or Register pages. Create editable component examples with clearly named layers.

SECTION 1 — INPUT STATES
Show the following states in both Light and Dark:
1. Default empty.
2. Filled.
3. Keyboard focus.
4. Disabled while submitting.
5. Validation error.
6. Password hidden.
7. Password visible. Use the existing input design. Sample field: Label: "Email" Placeholder: "Nhập địa chỉ email" Example value: "haiphuc@example.com" Disabled inputs must:
- Preserve their dimensions.
- Clearly communicate that editing is unavailable.
- Keep the entered text readable. Validation examples: Email: "Email không hợp lệ." Password: "Mật khẩu phải có ít nhất 8 ký tự." Confirm password: "Mật khẩu không khớp." Existing email during registration: "Email này đã được đăng ký." Display these errors directly below their corresponding input.

SECTION 2 — PRIMARY BUTTON STATES
Show both Login and Register primary button styles. Required states:
- Default
- Hover
- Pressed
- Keyboard focus
- Loading
- Disabled Default labels: "Đăng nhập" "Đăng ký" Loading behavior:
- Show a centered spinner.
- Visually hide the original button label while loading.
- Preserve the original button width and height.
- Preserve its accessible name.
- Prevent repeated submission. Use dedicated solid colors for hover and pressed states. LIGHT ACTION COLORS Default: #94651F Hover: #865A1C Pressed: #754B15 Label: #FFFFFF Focus ring: #3B4C8C DARK ACTION COLORS Default: #D4A05E Hover: #DFAE74 Pressed: #C58F4D Label: #12141F Focus ring: #A8B6E8 Avoid whole-button opacity changes for hover and pressed.

SECTION 3 — AUTHENTICATION LINKS
Create separate interaction examples for:
- Đăng ký
- Đăng nhập
- Chính sách riêng tư
- Điều khoản sử dụng
- Mã nguồn Show:
- Default
- Hover
- Keyboard focus
- Pressed Use the existing role-specific action colors for authentication links and readable secondary colors for footer links. Underline interactive text on hover and keyboard focus. Include a visible keyboard focus ring. Maintain readable Vietnamese typography.

SECTION 4 — API ERROR ALERTS
Create full-width inline alerts that appear inside the authentication card, immediately above the first input. Use the existing danger alert visual language. Login invalid credentials: "Email hoặc mật khẩu không đúng." Rate limit HTTP 429: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút." Generic API error: "Đã có lỗi xảy ra, vui lòng thử lại." Each alert must include:
- A restrained status icon.
- Readable text.
- A subtle tinted background.
- Appropriate internal padding.
- Rounded corners consistent with the existing design. Keep the errors inside the form card. Do not add toast notifications, modal dialogs, recovery actions, countdown timers or new flows.

SECTION 5 — SUCCESS ALERTS
Create two distinct success examples. Login after account deletion: "Tài khoản đã được xoá" Register success before automatic redirect: "Đăng ký thành công! Đang chuyển tới trang đăng nhập..." During registration success:
- Display the success alert above the form fields.
- Disable the registration form and submit button.
- Preserve the existing field values.
- The application automatically redirects to Login after two seconds. Do not add a manual Continue button or a new success page.

SECTION 6 — ALERT COLOR REFERENCES
Light:
- Primary text: #1B2036
- Danger icon: #B14A4A
- Success icon: #3F7D58
- Surface: #FFFFFF
Dark:
- Primary text: #EEF0F4
- Danger icon: #D97575
- Success icon: #6FAE86
- Surface: #161B2E

Use a subtle 10% status color tint over the card surface. Use opaque primary text for readable alert messages.

SECTION 7 — ACCESSIBILITY AND RESPONSIVENESS
- Use a visible 2px keyboard focus ring.
- Target a minimum 4.5:1 contrast ratio for normal text.
- Target a minimum 3:1 contrast ratio for meaningful icons, focus indicators and input boundaries.
- Support long Vietnamese strings.
- Preserve password visibility controls.
- Allow alert messages and validation messages to wrap.
- Ensure components fit inside a 288px card with 20px padding.
- Avoid conveying status using color alone. Input boundary reference colors: Light: #6B7280 Dark: #9CA3AF

OUTPUT
Extend the existing component showcase or create the following separate, organized frames:
1. Auth Input States — Light & Dark
2. Auth Button States — Light & Dark
3. Auth Link States — Light & Dark
4. Auth Alert States — Light & Dark
5. Auth Form Feedback — Light & Dark Use side-by-side theme comparisons where appropriate. Keep the component examples visually consistent with the current AstroViet authentication screens. Keep all text, icons, backgrounds and controls editable for Figma import. Use concise labels outside the component examples to identify each state. Do not introduce new features, new color palettes, new fonts, or additional application pages.
```

</details>

## Hiệu chỉnh sau khi chuyển sang Figma

- Cả bốn thẻ ở 375 px rộng 343 px sau khi bỏ padding thừa. Bổ sung “Mã nguồn” ở tám footer mobile, cách nhau 16 px tại 375 px và xuống dòng tại 320 px.
- Vùng brand cao 44 px trên sáu header. Giữ nguyên hình thức chữ.
- Ẩn bảng Auth States trùng và bỏ thiết lập export của bản đó. Bảng Input dùng “Keyboard focus” và lỗi “Mật khẩu không khớp.” ở cả hai theme. Mẫu spinner nằm ở bảng Button.
- Xuất PNG 1×. Số đo tương phản, ánh xạ token và kiểm tra hành vi trình duyệt có bằng chứng riêng theo [Matrix M3](../../../implementation/archive/sprint-6/Sprint_6_M3_Exit_Criteria_Evidence_Matrix.md).
