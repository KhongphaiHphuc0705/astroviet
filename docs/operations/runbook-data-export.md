# Runbook xuất dữ liệu qua hỗ trợ

**S6.2.5 · Bản nội bộ chờ Owner và pháp lý duyệt**

Owner trực tiếp tiếp nhận và xử lý yêu cầu. MVP giao bản xuất qua hỗ trợ theo D-S6-11. Endpoint tự phục vụ thuộc v1.1. Địa chỉ hỗ trợ `[CHỜ M5]`. M6 kiểm tra gửi/nhận và phương thức bàn giao trước khi kích hoạt. [Quyết định vận hành S6.2.11](support-and-data-rights-decisions.md) · [Ma trận dữ liệu S6.2.1](../legal/personal-data-matrix.md)

## 1. Tiếp nhận và xác minh

1. Ghi mã yêu cầu, thời điểm tiếp nhận, loại quyền, phạm vi người yêu cầu muốn nhận và trạng thái xác minh. Ghi riêng thời điểm yêu cầu đủ thủ tục, hạn phản hồi và hạn thực hiện. Phân luồng yêu cầu hỗn hợp theo từng quyền.
2. Ưu tiên xác thực lại trong phiên đang đăng nhập theo phương thức được duyệt. Owner đối chiếu mã tài khoản của phiên đã xác thực với tài khoản cần xuất. Quy trình xác thực lại qua hỗ trợ và bằng chứng được chấp nhận còn chờ Owner và pháp lý duyệt. Việc gửi thư từ địa chỉ email chưa xác minh hoặc biết ngày sinh, nơi sinh hay thông tin lá số chưa đủ để nhận dữ liệu. Không yêu cầu gửi mật khẩu hay token qua hỗ trợ.
3. Khi thiếu bằng chứng, chưa xác minh tư cách đại diện hoặc có xung đột phạm vi, dừng nhánh xuất và chuyển Owner. Ghi lý do, bước tiếp theo và hạn xử lý áp dụng. Chỉ tiếp tục với phạm vi đã duyệt. Nếu người dùng không thể đăng nhập, chuyển xử lý theo thủ tục xác minh đã được duyệt trước khi truy xuất hoặc bàn giao.

## 2. Xác định phạm vi JSON

Chốt danh sách trường và bản ghi theo từng yêu cầu. Quyền sở hữu tài khoản chỉ cho biết tài khoản nào đang lưu hồ sơ. Khi hồ sơ hoặc snapshot mô tả người khác, giữ ngoài bản xuất cho đến khi xác minh quyền nhận dữ liệu hoặc quyền đại diện. Rà riêng lá số có snapshot và cả lá số đã mất liên kết hồ sơ. Với bản ghi soft-deleted còn trong DB, Owner và pháp lý quyết định cung cấp, thu hẹp hoặc loại theo phạm vi đã duyệt. Ghi quyết định cho từng nhóm bản ghi trước khi chạy truy vấn.

| Phạm vi đề xuất     | Trường hoặc giới hạn                                                                                                                                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tài khoản           | Mã tài khoản, email, tên hiển thị, thời điểm tạo và cập nhật.                                                                                                                                                                             |
| Hồ sơ sinh đã duyệt | Nhãn, họ tên, ngày giờ sinh, trạng thái biết giờ sinh, địa danh, tọa độ, múi giờ và các mốc của bản ghi.                                                                                                                                  |
| Lá số đã duyệt      | Loại lá số, hệ nhà, thời điểm tính, snapshot thông tin sinh. Rà việc cung cấp các kết quả tính của hành tinh, nhà, góc, góc chiếu và mẫu hình đã có trong ma trận. Truy vấn diễn tập bên dưới minh hoạ phần tài khoản, hồ sơ và snapshot. |
| Loại khỏi bản xuất  | Mật khẩu và hash, access/refresh token và token hash, cookie, bí mật cấu hình. Log, IP, backup và hồ sơ hỗ trợ cần quyết định phạm vi riêng trước khi xem xét đưa vào.                                                                    |

## 3. Tạo và kiểm tra bản xuất

Sau khi xác minh và duyệt phạm vi, dùng quyền DB chỉ đọc. Truy vấn trong một snapshot nhất quán, theo ID tài khoản lấy từ kết quả xác minh và các ID bản ghi đã duyệt. Dùng danh sách trường tường minh. Danh sách ID trống tương ứng không có bản ghi được duyệt trong nhóm đó. Kiểm tra số lượng, ID và trường trước khi giao. Khi kết quả rỗng, thiếu dòng hoặc có dòng ngoài phạm vi, đối chiếu lại yêu cầu trước khi bàn giao.

Ví dụ diễn tập với `psql`. Cung cấp `account_id` là UUID của tài khoản giả đã xác minh, còn `profile_ids` và `chart_ids` là mảng JSON chứa các UUID giả được duyệt. Các biến được quote dưới dạng giá trị. Không dùng bản ví dụ này để tự quyết định phạm vi cung cấp dữ liệu.

```sql
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;

SELECT jsonb_build_object(
  'account', jsonb_build_object(
    'id', u.id, 'email', u.email, 'displayName', u.display_name,
    'createdAt', u.created_at, 'updatedAt', u.updated_at
  ),
  'birthProfiles', COALESCE((
    SELECT jsonb_agg(jsonb_build_object(
      'id', p.id, 'label', p.label, 'fullName', p.full_name,
      'birthDate', p.birth_date, 'birthTime', p.birth_time,
      'birthTimeKnown', p.is_birth_time_known, 'placeName', p.place_name,
      'latitude', p.latitude, 'longitude', p.longitude,
      'timezoneId', p.historical_timezone_id,
      'createdAt', p.created_at, 'updatedAt', p.updated_at, 'deletedAt', p.deleted_at
    ) ORDER BY p.id)
    FROM astrology.birth_profiles p
    WHERE p.user_id = u.id
      AND p.id IN (SELECT jsonb_array_elements_text(:'profile_ids'::jsonb)::uuid)
  ), '[]'::jsonb),
  'charts', COALESCE((
    SELECT jsonb_agg(jsonb_build_object(
      'id', c.id, 'type', c.chart_type, 'houseSystem', c.house_system,
      'calculatedAt', c.calculated_at, 'deletedAt', c.deleted_at,
      'birthSnapshot', jsonb_build_object(
        'fullName', c.snapshot_full_name, 'birthDate', c.snapshot_birth_date,
        'birthTime', c.snapshot_birth_time, 'birthTimeKnown', c.snapshot_is_birth_time_known,
        'placeName', c.snapshot_place_name, 'latitude', c.snapshot_latitude,
        'longitude', c.snapshot_longitude, 'timezoneId', c.snapshot_timezone_id
      )
    ) ORDER BY c.id)
    FROM astrology.charts c
    WHERE c.user_id = u.id
      AND c.id IN (SELECT jsonb_array_elements_text(:'chart_ids'::jsonb)::uuid)
  ), '[]'::jsonb)
) AS export_json
FROM identity.users u
WHERE u.id = :'account_id'::uuid AND u.deleted_at IS NULL;

COMMIT;
```

## 4. Bàn giao và đóng yêu cầu

Đề xuất kênh tải xác thực và có hạn dùng, chỉ cấp quyền cho người nhận đã xác minh. Owner và pháp lý chốt kênh, thời hạn giữ bản xuất và cách thu hồi quyền tải. M5 chọn hạ tầng. M6 thử người nhận được phép, người nhận khác bị từ chối và liên kết hết hạn. Khi phương thức giao chưa được duyệt hoặc người nhận chưa xác minh, giữ trạng thái chờ. Tránh đính kèm JSON thô vào email hoặc đưa vào log và hồ sơ hỗ trợ.

Ghi thời điểm giao, kết quả, nhóm dữ liệu đã cung cấp, lý do loại nếu có, và thời điểm hết hạn hoặc xoá bản xuất tạm theo chính sách đã duyệt. Hồ sơ xử lý giữ mã yêu cầu và kết quả xác minh thay vì các bí mật xác thực.

## 5. Thời hạn và diễn tập

Theo bảng tham chiếu của S6.2.11, yêu cầu xem, chỉnh sửa hoặc cung cấp dữ liệu có mốc phản hồi **2 ngày làm việc** và mốc thực hiện **10 ngày** tính từ khi nhận đúng thủ tục. Mốc 15 ngày ở khoản 3 áp dụng khi cần bên xử lý hoặc bên thứ ba **chỉnh sửa**. Khi đủ điều kiện gia hạn, tối đa một lần và thêm không quá 10 ngày, đồng thời thông báo lý do. Yêu cầu xoá, hạn chế hoặc rút đồng ý đi theo mốc của quyền tương ứng. Pháp lý xác nhận cách áp dụng trước khi công bố. [Bảng thời hạn S6.2.11](support-and-data-rights-decisions.md#thời-hạn-thực-hiện-quyền-dữ-liệu) · [Điều 5 Nghị định 356/2025/NĐ-CP](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf)

- Diễn tập với hai tài khoản giả, hồ sơ tự thân, hồ sơ người khác, bản ghi soft-deleted, snapshot và refresh token giả. Kiểm tra truy vấn từ chối dữ liệu tài khoản khác dù ID bị đưa nhầm vào danh sách. Kiểm tra nhánh chưa xác minh dừng trước truy vấn, nhánh đã xác minh ghi đủ mốc và nhánh chưa có kênh giao giữ yêu cầu ở trạng thái chờ.
- Owner chạy lại với dữ liệu giả và ghi ngày, mã yêu cầu thử, phạm vi được duyệt và kết quả vào Evidence Matrix. Kiểm chứng kênh giao thật thuộc M6.
