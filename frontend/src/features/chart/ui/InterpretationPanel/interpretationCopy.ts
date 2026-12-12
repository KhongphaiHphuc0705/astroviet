import type { InterpretationGroupId } from "../../model/interpretation";

export const INTERPRETATION_COPY = {
  ascendantTitle: "Cung Mọc",
  panelTitle: "Diễn giải",
  navigationLabel: "Các nhóm diễn giải",
  groups: {
    core: "Cốt lõi",
    planets: "Các hành tinh",
  },
  parts: {
    bySign: "Theo cung",
    byHouse: "Theo nhà",
  },
  houseDataUnavailable:
    "Dữ liệu Nhà và một số góc trong lá số này chưa khả dụng. Bạn vẫn có thể xem các diễn giải theo cung.",
  coverage:
    "Diễn giải góc chiếu và nhận định tổng hợp toàn lá số hiện chưa có nội dung.",
  disclaimer:
    "Nội dung diễn giải chiêm tinh chỉ mang tính tham khảo và giúp bạn suy ngẫm về bản thân. Nội dung này không dự đoán chắc chắn tương lai và không thay thế tư vấn y tế, tài chính hoặc pháp lý từ người có chuyên môn.",
  unpublished: "Nội dung diễn giải chưa được phát hành",
  itemMissing: "Chưa có nội dung cho mục này",
  ascendantUnavailable: "Cung Mọc chưa khả dụng cho lá số này.",
  unavailable: "Hiện chưa thể hiển thị diễn giải cho lá số này.",
  selectedBadge: "Đang chọn",
  viewOnChart: "Xem trên biểu đồ",
} as const;

export function formatViewOnChartLabel(title: string): string {
  return `Xem trên biểu đồ: ${title}`;
}

export function formatItemLabel(title: string, detail: string): string {
  return detail ? `${title} \u00b7 ${detail}` : title;
}

export function formatCount(count: number): string {
  return `Có ${count} diễn giải cho lá số này`;
}

export function formatHouseLabel(houseNumber: number): string {
  return `Nhà ${houseNumber}`;
}

export function getInterpretationGroupHeadingId(
  id: InterpretationGroupId,
): string {
  return `interpretation-group-${id}`;
}
