import { PRIVACY_PATH, TERMS_PATH } from "@shared/config/constants";

export interface LandingActionLink {
  readonly label: string;
  readonly to: string;
}

export interface LandingValueCardItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export interface LandingStepItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const LANDING_CONTENT = {
  hero: {
    eyebrow: "Chiêm tinh học phương Tây",
    title: "Khám phá bản đồ sao phương Tây của bạn",
    subheadline:
      "Nhập ngày sinh, nơi sinh và giờ sinh nếu biết để lập bản đồ sao cá nhân (lá số natal), xem bánh xe lá số và đọc diễn giải cơ bản bằng tiếng Việt.",
    primaryAnonymous: {
      label: "Tạo tài khoản để bắt đầu",
      to: "/register",
    } satisfies LandingActionLink,
    primaryAuthenticated: {
      label: "Vào ứng dụng",
      to: "/app",
    } satisfies LandingActionLink,
    secondaryKnowledge: {
      label: "Đọc kiến thức chiêm tinh",
      to: "/knowledge",
    } satisfies LandingActionLink,
    shortDisclaimer: "Nội dung chiêm tinh chỉ mang tính tham khảo.",
  },
  preview: {
    title: "Xem trước giao diện lá số trên AstroViet",
    description:
      "Bánh xe lá số phương Tây kèm bảng hành tinh, 12 nhà và các góc chiếu chính — giao diện bạn sẽ thấy sau khi nhập hồ sơ sinh.",
    caption: "Ví dụ minh hoạ · Dữ liệu sinh hư cấu",
    meta: "Placidus · 10 hành tinh · 12 nhà",
    alt: "Ảnh minh hoạ giao diện xem lá số trên AstroViet với dữ liệu giả: bánh xe lá số 12 cung hoàng đạo, vị trí các hành tinh, hệ nhà và bảng góc chiếu.",
    images: {
      light: "/images/landing-chart-preview-light.png",
      dark: "/images/landing-chart-preview-dark.png",
      width: 1144,
      height: 848,
    },
  },
  values: {
    title: "Những gì bạn làm được với AstroViet",
    items: [
      {
        id: "ephemeris",
        index: "01",
        title: "Tính lá số từ dữ liệu sinh",
        description:
          "AstroViet dùng Swiss Ephemeris để tính vị trí hành tinh, hỗ trợ hai hệ nhà Placidus và Whole Sign. Nhà và Cung Mọc hiển thị khi đủ dữ liệu để tính.",
      },
      {
        id: "wheel",
        index: "02",
        title: "Xem bánh xe lá số trực quan",
        description:
          "Quan sát bánh xe lá số cùng bảng vị trí hành tinh, 12 nhà và các góc chiếu chính trong giao diện rõ ràng trên máy tính lẫn điện thoại.",
      },
      {
        id: "interpretation",
        index: "03",
        title: "Diễn giải cơ bản bằng tiếng Việt",
        description:
          "Đọc phần diễn giải nền tảng cho hành tinh theo cung hoàng đạo và, khi đủ dữ liệu, hành tinh theo nhà và Cung Mọc.",
      },
    ] satisfies readonly LandingValueCardItem[],
  },
  knowledge: {
    title: "Chưa sẵn sàng đăng ký? Đọc trước kiến thức chiêm tinh",
    articleCount: 15,
    description:
      "Bạn có thể đọc ngay 15 bài viết tiếng Việt công khai về các thành phần cốt lõi của lá số mà không cần tạo tài khoản.",
    topicsHeading: "Năm nhóm chủ đề trong thư viện",
    topics: [
      "Khái niệm cơ bản",
      "Hành tinh",
      "Cung",
      "Nhà",
      "Góc chiếu",
    ] as const,
    cta: {
      label: "Đọc 15 bài viết kiến thức",
      to: "/knowledge",
    } satisfies LandingActionLink,
  },
  howItWorks: {
    title: "Bốn bước lập và xem lá số",
    steps: [
      {
        number: "01",
        title: "Tạo tài khoản",
        description:
          "Đăng ký bằng email và mật khẩu để lưu nhiều hồ sơ sinh và lá số, mở lại bất cứ lúc nào.",
      },
      {
        number: "02",
        title: "Nhập hồ sơ sinh",
        description:
          "Điền ngày sinh, nơi sinh (hỗ trợ tìm địa danh) và giờ sinh nếu bạn biết.",
      },
      {
        number: "03",
        title: "Tính và xem lá số",
        description:
          "Chọn hệ nhà Placidus hoặc Whole Sign để dựng bánh xe lá số và các bảng chi tiết.",
      },
      {
        number: "04",
        title: "Đọc diễn giải và kiến thức",
        description:
          "Xem diễn giải cơ bản gắn với từng yếu tố trên lá số và tra cứu thêm tại mục Kiến thức.",
      },
    ] satisfies readonly LandingStepItem[],
    trustHighlights: [
      "Lưu nhiều hồ sơ & lá số",
      "Tự xoá tài khoản trong Cài đặt",
    ] as const,
    legalLinks: [
      { label: "Chính sách riêng tư", to: PRIVACY_PATH },
      { label: "Điều khoản sử dụng", to: TERMS_PATH },
    ] satisfies readonly LandingActionLink[],
  },
  finalCta: {
    title: "Sẵn sàng lập lá số đầu tiên của bạn?",
    description:
      "Tạo tài khoản cá nhân để lưu hồ sơ sinh và mở lại lá số bất cứ lúc nào.",
    anonymousPrimary: {
      label: "Tạo tài khoản",
      to: "/register",
    } satisfies LandingActionLink,
    anonymousSecondary: {
      label: "Đã có tài khoản? Đăng nhập",
      to: "/login",
    } satisfies LandingActionLink,
    authenticatedPrimary: {
      label: "Vào ứng dụng",
      to: "/app",
    } satisfies LandingActionLink,
    authenticatedSecondary: {
      label: "Đọc kiến thức chiêm tinh",
      to: "/knowledge",
    } satisfies LandingActionLink,
  },
  disclaimer: {
    title: "Lưu ý về tính chất tham khảo",
    body: "Nội dung chiêm tinh trên AstroViet chỉ mang tính tham khảo và giúp bạn suy ngẫm về bản thân, không phải dự đoán chắc chắn tương lai và không thay thế tư vấn y tế, tài chính hay pháp lý từ người có chuyên môn.",
  },
} as const;
