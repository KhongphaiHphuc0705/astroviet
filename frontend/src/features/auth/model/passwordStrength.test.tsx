import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { CapsLockHint } from "../ui/CapsLockHint";
import { PasswordStrengthMeter } from "../ui/PasswordStrengthMeter";

import { evaluatePasswordStrength } from "./passwordStrength";

describe("evaluatePasswordStrength", () => {
  it("caps short or digit-less passwords at weak", () => {
    expect(evaluatePasswordStrength("Abc!1").tier).toBe("weak");
    expect(evaluatePasswordStrength("Abc!1").meetsRequired).toBe(false);
    expect(evaluatePasswordStrength("LongPasswordWithoutDigit!").tier).toBe(
      "weak",
    );
    expect(evaluatePasswordStrength("LongPasswordWithoutDigit!").score).toBe(1);
  });

  it("classifies medium, good, and strong tiers cleanly", () => {
    const medium = evaluatePasswordStrength("password1");
    expect(medium.tier).toBe("medium");
    expect(medium.score).toBe(2);
    expect(medium.label).toBe("Trung bình");

    const good = evaluatePasswordStrength("Password1");
    expect(good.tier).toBe("good");
    expect(good.score).toBe(3);
    expect(good.label).toBe("Tốt");

    const strong = evaluatePasswordStrength("Password1!");
    expect(strong.tier).toBe("strong");
    expect(strong.score).toBe(4);
    expect(strong.label).toBe("Mạnh");
  });
});

describe("PasswordStrengthMeter & CapsLockHint", () => {
  it("stays hidden when empty and renders accessible feedback when typing", async () => {
    const { container, rerender } = render(
      <PasswordStrengthMeter password="" />,
    );
    expect(container.firstChild).toBeNull();

    rerender(<PasswordStrengthMeter password="short" />);
    expect(screen.getByText("Yếu")).toBeInTheDocument();
    expect(screen.getByText("Ít nhất 8 ký tự và 1 chữ số")).toBeInTheDocument();

    rerender(<PasswordStrengthMeter password="StrongPass123!" />);
    expect(screen.getByText("Mạnh")).toBeInTheDocument();
    expect(
      screen.queryByText("Ít nhất 8 ký tự và 1 chữ số"),
    ).not.toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders CapsLockHint only when active", async () => {
    const { container, rerender } = render(<CapsLockHint active={false} />);
    expect(container.firstChild).toBeNull();

    rerender(<CapsLockHint active={true} />);
    expect(screen.getByText("Caps Lock đang bật")).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
