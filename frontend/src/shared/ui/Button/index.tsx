import {
  forwardRef,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

import { cn } from "@shared/lib/cn";
import { Spinner } from "@shared/ui/Spinner";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    as?: React.ElementType<any>;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    to?: any; // To support react-router-dom Link when as={Link} is used
    variant?: "primary" | "secondary" | "ghost" | "danger" | "link";
    size?: "sm" | "md" | "lg";
    iconOnly?: boolean;
    isLoading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

export const Button = forwardRef<HTMLElement, ButtonProps>(
  (
    {
      as,
      className,
      variant = "primary",
      size = "md",
      iconOnly = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const Component = as || (props.href ? "a" : "button");

    return (
      <Component
        ref={ref}
        disabled={disabled}
        aria-disabled={disabled || isLoading ? "true" : undefined}
        aria-busy={isLoading ? "true" : undefined}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          if (disabled || isLoading) {
            e.preventDefault();
            return;
          }
          props.onClick?.(e);
        }}
        className={cn(
          "relative inline-flex items-center justify-center font-medium transition-all focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
          // Active state (Micro Spec §1.5)
          "active:scale-[0.98] motion-reduce:active:scale-100",
          // Size
          !iconOnly && size === "sm" && "h-9 rounded-md px-3 py-2 text-body-sm",
          !iconOnly &&
            size === "md" &&
            "h-11 rounded-md px-4 py-2 text-body-md auth:h-hit-area marketing:h-hit-area",
          !iconOnly &&
            size === "lg" &&
            "h-14 rounded-lg px-6 py-2 text-body-lg",
          // IconOnly sizing
          iconOnly && size === "sm" && "h-9 w-9 rounded-md",
          iconOnly &&
            size === "md" &&
            "h-11 w-11 rounded-md auth:h-hit-area auth:w-hit-area marketing:h-hit-area marketing:w-hit-area",
          iconOnly && size === "lg" && "h-14 w-14 rounded-lg",
          // Variant
          variant === "primary" &&
            "bg-accent-action text-on-accent hover:opacity-90 active:opacity-80 auth:hover:opacity-100 auth:focus-visible:ring-offset-2 auth:focus-visible:ring-offset-surface auth:active:opacity-100 auth:disabled:opacity-100 marketing:hover:opacity-100 marketing:focus-visible:ring-offset-2 marketing:focus-visible:ring-offset-surface marketing:active:opacity-100 marketing:disabled:opacity-100",
          variant === "primary" &&
            !disabled &&
            !isLoading &&
            "auth:hover:bg-auth-action-hover auth:active:bg-auth-action-pressed marketing:hover:bg-marketing-action-hover marketing:active:bg-marketing-action-pressed",
          variant === "primary" &&
            disabled &&
            !isLoading &&
            "auth:bg-surface-hover auth:text-secondary marketing:bg-surface-hover marketing:text-secondary",
          variant === "secondary" &&
            "border border-strong bg-surface text-primary hover:bg-surface-raised marketing:border-input-boundary marketing:hover:bg-surface-hover marketing:focus-visible:ring-offset-2 marketing:focus-visible:ring-offset-surface",
          variant === "ghost" &&
            "bg-transparent text-primary hover:bg-surface-raised marketing:hover:bg-surface-hover marketing:focus-visible:ring-offset-2 marketing:focus-visible:ring-offset-surface",
          variant === "danger" &&
            "bg-danger text-on-accent hover:opacity-90 active:opacity-80",
          variant === "link" &&
            "bg-transparent text-accent-action underline-offset-4 hover:underline auth:hover:text-auth-action-hover auth:focus-visible:underline auth:active:text-auth-action-pressed marketing:hover:text-marketing-action-hover marketing:focus-visible:underline marketing:active:text-marketing-action-pressed",
          "app:min-h-hit-area app:min-w-hit-area app:focus-visible:ring-offset-2 app:focus-visible:ring-offset-surface app:disabled:opacity-100",
          (variant === "primary" || variant === "danger") &&
            "app:hover:opacity-100 app:active:opacity-100",
          variant === "primary" &&
            !disabled &&
            !isLoading &&
            "app:hover:bg-app-action-hover app:active:bg-app-action-pressed",
          variant === "danger" &&
            !disabled &&
            !isLoading &&
            "app:underline-offset-4 app:hover:underline app:active:underline",
          variant === "secondary" && "app:border-input-boundary",
          (variant === "secondary" || variant === "ghost") &&
            "app:hover:bg-surface-hover",
          variant === "link" &&
            !disabled &&
            !isLoading &&
            "app:hover:text-app-action-hover app:focus-visible:underline app:active:text-app-action-pressed",
          disabled && !isLoading && "app:bg-surface-hover app:text-secondary",
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            "inline-flex items-center gap-2",
            isLoading ? "opacity-0" : "opacity-100",
          )}
        >
          {leftIcon}
          {children}
          {rightIcon}
        </span>
        {isLoading && (
          <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-current">
            <Spinner size="sm" label="" />
          </span>
        )}
      </Component>
    );
  },
);

Button.displayName = "Button";
