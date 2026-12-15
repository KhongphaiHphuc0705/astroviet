import { Link } from "react-router-dom";

import { TERMS_PATH } from "@shared/config/constants";
import {
  registrationConsentPreview,
  registrationDraftVersion,
} from "@shared/config/registrationPolicy";

import { LegalDraft } from "../LegalDraft";

export default function PrivacyPage() {
  return (
    <LegalDraft
      title="Chính sách riêng tư"
      draftVersion={
        registrationConsentPreview ? registrationDraftVersion : "2026-12-10"
      }
    >
      <section>
        <h2>Đơn vị xử lý và liên hệ</h2>
        <p>
          Tên đơn vị xử lý dữ liệu đang chờ xác nhận. Địa chỉ email hỗ trợ sẽ
          được bổ sung sau khi xác nhận tên miền và kiểm tra kênh liên hệ.
        </p>
      </section>
      <section>
        <h2>Dữ liệu và mục đích sử dụng</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Email, tên hiển thị và mật khẩu băm phục vụ quản lý tài khoản và xác
            thực.
          </li>
          <li>
            Tên, ngày giờ sinh, nơi sinh, tọa độ và múi giờ phục vụ tạo hồ sơ,
            tính lá số và lưu bản chụp thông tin dùng để tính.
          </li>
          <li>
            Thông tin phiên và nhật ký kỹ thuật phục vụ duy trì phiên, chẩn đoán
            lỗi và bảo vệ dịch vụ. Căn cứ xử lý và phạm vi lưu đang chờ rà soát.
          </li>
        </ul>
      </section>
      <section>
        <h2>Cookie và dữ liệu trên trình duyệt</h2>
        <p>
          Cookie làm mới phiên giúp duy trì đăng nhập. Trình duyệt cũng lưu tùy
          chọn giao diện để áp dụng lại khi bạn quay lại.
        </p>
      </section>
      <section>
        <h2>Tìm địa danh và lưu trữ</h2>
        <p>
          AstroViet gửi truy vấn tìm địa danh tới GeoNames để gợi ý nơi sinh. Vị
          trí lưu dữ liệu, thời hạn lưu và vòng đời bản sao lưu đang chờ xác
          nhận.
        </p>
      </section>
      <section>
        <h2>Quyền của chủ thể dữ liệu</h2>
        <p>
          Bạn có thể yêu cầu xem, sửa, nhận bản sao hoặc xoá dữ liệu, rút lại sự
          đồng ý, hạn chế hoặc phản đối việc xử lý theo điều kiện áp dụng. Khi
          đang đăng nhập, bạn có thể tự xoá tài khoản tại trang Cài đặt. Nếu
          quên mật khẩu (giai đoạn MVP chưa có tự đặt lại mật khẩu tự động) và
          không thể đăng nhập để tự xoá, bạn có thể gửi yêu cầu xoá tài khoản
          qua kênh hỗ trợ sau khi hoàn tất xác minh sở hữu tài khoản theo quy
          trình được duyệt. Quy trình xác minh, gửi yêu cầu qua hỗ trợ và thời
          hạn xử lý đang chờ duyệt. Nếu hồ sơ sinh chứa dữ liệu của người khác,
          phạm vi cung cấp cần được xem xét riêng.
        </p>
      </section>
      <Link to={TERMS_PATH} className="text-accent-primary underline">
        Điều khoản sử dụng
      </Link>
    </LegalDraft>
  );
}
