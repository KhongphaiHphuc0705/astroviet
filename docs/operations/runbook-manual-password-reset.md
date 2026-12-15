# Runbook hỗ trợ quên mật khẩu

**S6.2.7 · Bản nội bộ chờ review**

Owner tiếp nhận và xử lý yêu cầu qua hộp thư hỗ trợ chính thức sau khi địa chỉ được chốt ở M5 và thử gửi nhận ở M6. D-M2-11 hiện chỉ cho phép quy trình tiếp nhận và chuyển xử lý. Khả năng đặt lại mật khẩu thật đang chờ quyết định go-live. [Quyết định vận hành S6.2.11](support-and-data-rights-decisions.md) · [Evidence Matrix M2](../implementation/archive/sprint-6/Sprint_6_M2_Exit_Criteria_Evidence_Matrix.md) · [Plan Sprint 6](../implementation/Sprint_6_Pre_Deploy_Hardening_Implementation_Plan.md)

## 1. Tiếp nhận

1. Cấp mã yêu cầu, ghi thời điểm nhận và kênh liên hệ. Chỉ yêu cầu thông tin tối thiểu để phân loại và chuyển xử lý. Trả lời bằng thông báo trung tính để người gửi biết bước tiếp theo mà vẫn giữ kín việc một địa chỉ có tài khoản hay không.
2. Tách yêu cầu đặt lại mật khẩu khỏi yêu cầu xem, xuất, sửa hoặc xoá dữ liệu đi kèm. Chuyển phần xuất sang S6.2.5 và theo dõi hạn của từng quyền riêng. [Runbook xuất dữ liệu](runbook-data-export.md)
3. Giữ mật khẩu, mã dùng một lần, token, cookie và ảnh giấy tờ ngoài nội dung trao đổi hỗ trợ thông thường. Nếu người gửi tự đính kèm thông tin nhạy cảm, hạn chế người truy cập và chuyển Owner xử lý theo quy trình được duyệt.

## 2. Xác minh và chuyển xử lý

| Tình huống                                                                             | Hành động                                                                                                                         | Trạng thái ghi nhận    |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Chỉ có email chưa xác minh, biết ngày/nơi sinh hoặc nêu đúng chi tiết hồ sơ hoặc lá số | Dừng yêu cầu khôi phục và chuyển Owner. Thông báo trung tính về giới hạn hiện tại.                                                | Chờ xác minh           |
| Còn phiên đăng nhập                                                                    | Ghi nhận để Owner xem xét. Một phiên đang mở chưa đủ để đặt lại mật khẩu. Chỉ sử dụng một phương thức xác thực lại đã được duyệt. | Chuyển Owner           |
| Không còn phiên, mất quyền truy cập email hoặc chưa rõ tư cách đại diện                | Chuyển Owner đánh giá theo thủ tục đã duyệt. Giữ yêu cầu ở bước xác minh khi thiếu căn cứ.                                        | Chờ xác minh           |
| Đã có bằng chứng qua phương thức được duyệt nhưng luồng reset thật chưa bật            | Ghi kết quả xác minh và chuyển Owner. Giữ nguyên tài khoản, mật khẩu và phiên hiện tại.                                           | Chờ khả năng khôi phục |
| Nghi ngờ yêu cầu giả mạo hoặc có bằng chứng mâu thuẫn                                  | Dừng và báo Owner. Hạn chế truy cập hồ sơ hỗ trợ và phản hồi trung tính.                                                          | Chuyển Owner xử lý     |

Theo D-M2-10/11, phương thức xác minh phải đủ để ràng buộc người yêu cầu với đúng tài khoản và được Owner cùng pháp lý duyệt. Luồng hỗ trợ hiện tại dừng ở tiếp nhận và chuyển xử lý. Không đổi mật khẩu bằng CLI hoặc SQL, cấp mật khẩu tạm, đổi email hay dùng quyền vận hành để đăng nhập thay người dùng.

## 3. Ghi nhận và theo dõi thời hạn

Ghi mã yêu cầu, thời điểm nhận, phân loại, trạng thái và kết quả xác minh, người xử lý, lý do chuyển hoặc dừng, bước tiếp theo, thời điểm phản hồi và kết quả đóng. Chỉ ghi kết luận xác minh cần thiết, giới hạn người truy cập và áp dụng thời hạn giữ hồ sơ sau khi được duyệt.

- **Quên mật khẩu:** SLA phản hồi và xử lý riêng `[CHỜ OWNER]` theo D-M2-11/13.
- **Yêu cầu quyền dữ liệu đi kèm:** ghi riêng thời điểm đủ thủ tục và hạn phản hồi/thực hiện theo từng loại quyền. Cách áp dụng và ngoại lệ chờ pháp lý xác nhận. [Bảng thời hạn S6.2.11](support-and-data-rights-decisions.md#thời-hạn-thực-hiện-quyền-dữ-liệu)

### 3.1 Yêu cầu xoá tài khoản khi người dùng quên mật khẩu (xoá hộ qua hỗ trợ)

Vì chức năng tự xoá tại `/app/settings` yêu cầu mật khẩu hiện tại trong khi luồng đặt lại mật khẩu tự động chưa mở ở MVP (`KG-S6-03`), người dùng quên mật khẩu vẫn có quyền yêu cầu **xoá tài khoản hộ qua hỗ trợ**:

1. Phân luồng nhánh yêu cầu xoá theo mốc **Điều 5 khoản 4 Nghị định 356/2025/NĐ-CP** (phản hồi **2 ngày làm việc**, thực hiện **20 ngày**; 30 ngày nếu có bên xử lý/bên thứ ba).
2. Thực hiện xác minh sở hữu an toàn theo phương thức đã được Owner và pháp lý duyệt (`D-M2-10` — email chưa xác minh hoặc thông tin hồ sơ dễ đoán là không đủ; thiếu bằng chứng thì dừng và chuyển Owner).
3. Chỉ sau khi hoàn tất xác minh hợp lệ, Owner thực thi đúng thủ tục xoá cứng cascade một câu lệnh đã duyệt tại [Runbook xuất dữ liệu & xoá hộ S6.2.5 §3.1](runbook-data-export.md#31-xoá-tài-khoản-hộ-qua-hỗ-trợ-khi-không-dùng-được-settings--quên-mật-khẩu).
4. **Ràng buộc công bố khi go-live:** Nếu quyết định go-live không bật luồng đặt lại mật khẩu tự động, bản chính thức của Chính sách riêng tư (`/privacy`) và Điều khoản (`/terms`) **bắt buộc nêu rõ** giới hạn quên mật khẩu thủ công và hướng dẫn đường dẫn yêu cầu xoá tài khoản qua hỗ trợ.

## 4. Điều kiện mở luồng reset thật

**Owner cần quyết định theo D-M2-11** liệu khả năng khôi phục thật có là điều kiện go-live. Nếu cần, chỉ bật sau khi phương thức xác minh đã được duyệt, người dùng có thể tự đặt mật khẩu mới, và các phiên cũ hết hiệu lực. Diễn tập trên tài khoản giả để xác nhận người dùng đăng nhập được bằng mật khẩu mới, mật khẩu cũ bị từ chối, access token và refresh token cũ hết hiệu lực, và yêu cầu không đủ bằng chứng giữ nguyên tài khoản. Ghi bằng chứng trước khi đánh dấu khả năng vận hành đạt.

## 5. Diễn tập và bằng chứng

| Ca với dữ liệu giả                                         | Kết quả mong đợi                                                                                             |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Gửi yêu cầu từ email chưa xác minh kèm ngày sinh đúng      | Dừng ở xác minh và chuyển Owner, không tiết lộ tài khoản tồn tại.                                            |
| Báo quên mật khẩu khi còn phiên                            | Chuyển Owner theo thủ tục xác thực lại đã duyệt. Trong lúc chờ, mật khẩu và phiên giữ nguyên.                |
| Yêu cầu đặt lại mật khẩu kèm xuất dữ liệu                  | Tạo hai nhánh theo dõi. Nhánh xuất có mốc theo loại quyền và chỉ bàn giao sau khi xác minh và duyệt phạm vi. |
| Ca giả định đã xác minh nhưng khả năng reset thật chưa bật | Giữ trạng thái chờ, không có tác động lên tài khoản.                                                         |

**Trạng thái tài liệu:** chờ Owner review và diễn tập trên tài khoản giả. Ghi ngày, mã ca, kết quả và người xác nhận vào Evidence Matrix M2 cho EC-S6-07.

**Trạng thái khả năng reset thật:** chờ quyết định Owner. M5/M6 chốt và xác minh hộp thư hỗ trợ theo D-S6-14.
