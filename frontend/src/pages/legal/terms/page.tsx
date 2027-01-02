import { Link } from "react-router-dom";

import { PRIVACY_PATH } from "@shared/config/constants";
import {
  registrationConsentPreview,
  registrationDraftVersion,
} from "@shared/config/registrationPolicy";

import { LegalDraft } from "../LegalDraft";

export default function TermsPage() {
  return (
    <LegalDraft
      title="Điều khoản sử dụng"
      draftVersion={
        registrationConsentPreview ? registrationDraftVersion : "2026-12-10"
      }
    >
      <section>
        <h2>Dịch vụ AstroViet</h2>
        <p>
          AstroViet cung cấp công cụ tạo, lưu và xem lá số sinh cùng nội dung
          chiêm tinh để tham khảo. Bạn cần đăng nhập để lập và xem lá số trong
          phiên bản hiện tại.
        </p>
      </section>
      <section>
        <h2>Tài khoản và thông tin bạn nhập</h2>
        <p>
          Trong phiên bản hiện tại, bạn chỉ nên tạo và quản lý hồ sơ sinh của
          chính mình. Hãy bảo vệ thông tin đăng nhập và kiểm tra dữ liệu trước
          khi lưu hồ sơ. Điều kiện nhập hoặc quản lý hồ sơ sinh của người khác
          đang chờ rà soát pháp lý.
        </p>
      </section>
      <section>
        <h2>Dữ liệu cá nhân</h2>
        <p>
          Xem{" "}
          <Link
            to={PRIVACY_PATH}
            className="rounded-sm font-medium text-accent-secondary underline underline-offset-4 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:outline-none motion-reduce:transition-none"
          >
            Chính sách riêng tư
          </Link>{" "}
          để biết dữ liệu dùng vào mục đích gì, cách dùng cookie và các quyền
          liên quan đến dữ liệu cá nhân.
        </p>
      </section>
      <section>
        <h2>Liên hệ</h2>
        <p>
          Đơn vị vận hành và địa chỉ hỗ trợ sẽ được bổ sung sau khi xác nhận.
        </p>
      </section>
    </LegalDraft>
  );
}
