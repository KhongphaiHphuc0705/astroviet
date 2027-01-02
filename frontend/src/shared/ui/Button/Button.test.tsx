import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, it, expect, vi } from "vitest";
import { axe } from "vitest-axe";

import { Button } from "./index";

describe("Button", () => {
  it("scopes solid states to Auth, Marketing and App while preserving defaults", () => {
    render(<Button>Submit</Button>);
    expect(screen.getByRole("button")).toHaveClass(
      "bg-accent-action",
      "text-on-accent",
      "hover:opacity-90",
      "active:opacity-80",
      "auth:hover:opacity-100",
      "auth:active:opacity-100",
      "auth:hover:bg-auth-action-hover",
      "auth:active:bg-auth-action-pressed",
      "marketing:hover:opacity-100",
      "marketing:active:opacity-100",
      "marketing:hover:bg-marketing-action-hover",
      "marketing:active:bg-marketing-action-pressed",
      "marketing:h-hit-area",
      "app:hover:opacity-100",
      "app:active:opacity-100",
      "app:hover:bg-app-action-hover",
      "app:active:bg-app-action-pressed",
      "app:focus-visible:ring-offset-2",
    );
  });

  it("uses action colors for link buttons and preserves the danger palette", () => {
    render(
      <>
        <Button variant="link" href="/login">
          Login
        </Button>
        <Button variant="danger">Delete</Button>
      </>,
    );
    expect(screen.getByRole("link")).toHaveClass(
      "text-accent-action",
      "auth:hover:text-auth-action-hover",
      "auth:active:text-auth-action-pressed",
      "auth:focus-visible:underline",
      "marketing:hover:text-marketing-action-hover",
      "marketing:active:text-marketing-action-pressed",
      "marketing:focus-visible:underline",
      "app:hover:text-app-action-hover",
      "app:active:text-app-action-pressed",
    );
    expect(screen.getByRole("button")).toHaveClass(
      "bg-danger",
      "app:hover:opacity-100",
      "app:active:opacity-100",
      "hover:opacity-90",
      "active:opacity-80",
    );
  });

  it("keeps small controls unchanged outside App and scopes disabled colors", () => {
    render(
      <Button size="sm" disabled>
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.closest("[data-app-layout]")).toBeNull();
    expect(button).toHaveClass(
      "h-9",
      "disabled:opacity-50",
      "app:min-h-hit-area",
      "app:min-w-hit-area",
      "app:bg-surface-hover",
      "app:text-secondary",
    );
    expect(button).not.toHaveClass("bg-surface-hover");
    expect(button).not.toHaveClass("app:hover:bg-app-action-hover");
  });

  it("keeps the loading spinner on solid action color when also disabled", () => {
    const { rerender } = render(<Button disabled>Register</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("auth:bg-surface-hover", "auth:text-secondary");
    rerender(
      <Button disabled isLoading>
        Register
      </Button>,
    );
    expect(button).toHaveClass("bg-accent-action", "auth:disabled:opacity-100");
    expect(button).not.toHaveClass("auth:bg-surface-hover");
    expect(button).not.toHaveClass("app:bg-surface-hover");
    expect(button).not.toHaveClass("app:hover:bg-app-action-hover");
    expect(button).not.toHaveClass("auth:hover:bg-auth-action-hover");
  });

  it("renders children correctly", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: "Click me" }),
    ).toBeInTheDocument();
  });

  it("forwards ref successfully", () => {
    const ref = createRef<HTMLElement>();
    render(<Button ref={ref}>Focus me</Button>);

    expect(ref.current).not.toBeNull();
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });

  it("renders as anchor when href is provided or as='a' is used", () => {
    render(
      <>
        <Button href="https://example.com" variant="link">
          Link href
        </Button>
        <Button as="a" href="https://example.com" data-testid="as-a">
          Link as
        </Button>
      </>,
    );

    const linkHref = screen.getByRole("link", { name: "Link href" });
    expect(linkHref).toHaveAttribute("href", "https://example.com");

    const linkAs = screen.getByTestId("as-a");
    expect(linkAs.tagName).toBe("A");
  });

  it("handles click events", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);

    await user.click(screen.getByRole("button", { name: "Click me" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("is disabled when disabled prop is true", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Click me
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Click me" });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("sets aria-busy when isLoading is true", () => {
    render(<Button isLoading>Click me</Button>);
    const button = screen.getByRole("button", { name: "Click me" });
    expect(button).not.toBeDisabled(); // Native disabled is not used for isLoading
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("prevents layout shift when isLoading toggles (measures offsetWidth)", () => {
    const { rerender } = render(<Button>Submit form data</Button>);
    const button = screen.getByRole("button", { name: "Submit form data" });

    const initialWidth = button.offsetWidth;

    rerender(<Button isLoading>Submit form data</Button>);

    const loadingWidth = button.offsetWidth;
    expect(loadingWidth).toBe(initialWidth);

    const childrenSpan = button.querySelector("span");
    expect(childrenSpan).toHaveClass("opacity-0");
  });

  it("renders left and right icons", () => {
    render(
      <Button
        leftIcon={<span data-testid="left-icon" />}
        rightIcon={<span data-testid="right-icon" />}
      >
        Click
      </Button>,
    );
    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });

  it("applies iconOnly sizing correctly", () => {
    render(<Button iconOnly size="sm" data-testid="icon-btn" />);
    const btn = screen.getByTestId("icon-btn");
    expect(btn).toHaveClass("w-9", "h-9");
  });

  it("passes accessibility check", async () => {
    const { container } = render(<Button>Accessible</Button>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
