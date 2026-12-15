import { reportError } from "./report-error";

const ERROR_MESSAGES: Record<string, string> = {
  INVALID_CREDENTIALS: "Email hoặc mật khẩu không đúng.",
  EMAIL_ALREADY_EXISTS: "Email này đã được đăng ký.",
  PASSWORD_CONFIRMATION_FAILED: "Mật khẩu hiện tại không đúng.",
  TOKEN_EXPIRED: "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.",
  UNAUTHORIZED: "Bạn cần đăng nhập để tiếp tục.",
  MALFORMED_REQUEST: "Dữ liệu gửi lên không hợp lệ.",
  POLICY_VERSION_MISMATCH:
    "Nội dung đăng ký đã thay đổi. Vui lòng tải lại trang để xem bản mới trước khi tiếp tục.",
  REGISTRATION_CONSENT_PREVIEW_UNAVAILABLE:
    "Chế độ thử nghiệm xác nhận đăng ký hiện không được bật trên máy chủ. Vui lòng thử lại sau hoặc liên hệ hỗ trợ.",
  RATE_LIMIT_EXCEEDED:
    "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.",

  // Birth Profile — Sprint F3 §2.4 (+ INVALID_BIRTH_TIME, xem Decision Log D-03)
  RESOURCE_NOT_FOUND:
    "Không tìm thấy nội dung bạn yêu cầu. Có thể nội dung đã bị xóa.",
  FORBIDDEN: "Bạn không có quyền thực hiện thao tác này.",
  VALIDATION_ERROR: "Thông tin bạn nhập chưa hợp lệ. Vui lòng kiểm tra lại.",
  INVALID_BIRTH_DATE:
    "Ngày sinh không hợp lệ. Vui lòng chọn một ngày có thật trong quá khứ.",
  INVALID_BIRTH_TIME_STATE:
    "Thông tin giờ sinh chưa nhất quán. Vui lòng nhập giờ sinh, hoặc đánh dấu là chưa rõ giờ sinh.",
  INVALID_LATITUDE_RANGE:
    "Vĩ độ của nơi sinh không hợp lệ. Vui lòng chọn lại nơi sinh.",
  INVALID_LONGITUDE_RANGE:
    "Kinh độ của nơi sinh không hợp lệ. Vui lòng chọn lại nơi sinh.",
  INVALID_TIMEZONE:
    "Múi giờ của nơi sinh không hợp lệ. Vui lòng chọn lại nơi sinh.",
  INVALID_BIRTH_LOCATION:
    "Thông tin nơi sinh không hợp lệ. Vui lòng tìm và chọn lại nơi sinh.",
  INVALID_BIRTH_TIME:
    "Giờ sinh không hợp lệ. Vui lòng nhập giờ từ 00:00 đến 23:59.",

  // Chart — Sprint F4 M1
  INVALID_DATETIME:
    "Ngày hoặc giờ sinh của hồ sơ này không thể dùng để tính lá số (ví dụ giờ sinh không tồn tại do đổi múi giờ). Vui lòng kiểm tra lại hồ sơ.",
  UNRESOLVABLE_TIMEZONE:
    "Không xác định được múi giờ của nơi sinh. Vui lòng chọn lại nơi sinh trong hồ sơ.",
  INVALID_COORDINATES:
    "Tọa độ nơi sinh không hợp lệ. Vui lòng chọn lại nơi sinh trong hồ sơ.",
};

export function getErrorMessage(errorCode: string): string {
  const message = ERROR_MESSAGES[errorCode];
  if (!message) {
    reportError(
      new Error(`Unmapped errorCode: ${errorCode}`),
      "error-messages",
    );
    return "Đã có lỗi xảy ra, vui lòng thử lại.";
  }
  return message;
}

export function isKnownBusinessError(errorCode: string): boolean {
  return errorCode in ERROR_MESSAGES;
}
