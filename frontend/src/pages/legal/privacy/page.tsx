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
        <h2>Tìm địa danh</h2>
        <p>
          AstroViet gửi truy vấn tìm địa danh tới GeoNames để gợi ý nơi sinh.
        </p>
      </section>
      <section>
        <h2>Lưu trữ dữ liệu</h2>
        <p>
          Nơi lưu dữ liệu, thời hạn lưu và vòng đời bản sao lưu đang chờ xác
          nhận.
        </p>
      </section>
      <section>
        <h2>Quyền của chủ thể dữ liệu</h2>
        <div className="space-y-2">
          <p>
            Bạn có thể yêu cầu xem, sửa, nhận bản sao hoặc xoá dữ liệu, rút lại
            sự đồng ý, hạn chế hoặc phản đối việc xử lý theo điều kiện áp dụng.
          </p>
          <p>
            Khi đang đăng nhập, bạn có thể tự xoá tài khoản tại trang Cài đặt.
          </p>
          <p>
            Nếu không thể đăng nhập, bạn chưa thể tự xoá tài khoản. Phiên bản
            hiện tại chưa hỗ trợ tự đặt lại mật khẩu. Kênh tiếp nhận yêu cầu xoá
            tài khoản, quy trình xác minh quyền sở hữu và thời hạn xử lý đang
            chờ xác nhận.
          </p>
          <p>
            Nếu hồ sơ sinh chứa dữ liệu của người khác, phạm vi cung cấp cần
            được xem xét riêng.
          </p>
        </div>
      </section>
      <Link
        to={TERMS_PATH}
        className="inline-flex min-h-[44px] items-center rounded-sm font-medium text-accent-secondary underline underline-offset-4 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none motion-reduce:transition-none"
      >
        Điều khoản sử dụng
      </Link>
    </LegalDraft>
  );
}
