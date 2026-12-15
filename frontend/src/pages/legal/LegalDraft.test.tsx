import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import PrivacyPage from "./privacy/page";
import TermsPage from "./terms/page";

describe("Legal drafts", () => {
  it.each([
    [
      PrivacyPage,
      "Chính sách riêng tư",
      "Quyền của chủ thể dữ liệu",
      "Điều khoản sử dụng",
      "/terms",
    ],
    [
      TermsPage,
      "Điều khoản sử dụng",
      "Dịch vụ AstroViet",
      "Chính sách riêng tư",
      "/privacy",
    ],
  ] as const)(
    "renders an accessible draft for %s",
    async (Page, title, section, link, href) => {
      const { container } = render(
        <MemoryRouter>
          <main>
            <Page />
          </main>
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: title }),
      ).toBeVisible();
      expect(
        screen.getByRole("heading", { level: 2, name: section }),
      ).toBeVisible();
      expect(screen.getByRole("link", { name: link })).toHaveAttribute(
        "href",
        href,
      );
      expect(
        screen.getByText(/Phiên bản bản nháp 2026-12-10.*chờ xác nhận/),
      ).toBeVisible();
      expect(document.title).toBe(`${title} — AstroViet`);
      expect(
        document.head.querySelector('meta[name="robots"]'),
      ).toHaveAttribute("content", "noindex");
      expect(await axe(container)).toHaveNoViolations();
    },
  );
});
