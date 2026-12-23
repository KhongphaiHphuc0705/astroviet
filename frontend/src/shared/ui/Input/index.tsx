import { AlertCircle, Eye, EyeOff } from "lucide-react";
import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  useId,
  useState,
} from "react";

import { cn } from "@shared/lib/cn";
import { Label } from "@shared/ui/Label";

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  labelClassName?: string;
  error?: string | boolean;
  success?: boolean;
  helperText?: ReactNode;
  variant?: "default" | "filled";
  size?: "sm" | "md" | "lg";
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      labelClassName,
      error,
      success,
      helperText,
      variant = "default",
      size = "md",
      leftAdornment,
      rightAdornment,
      id,
      disabled,
      readOnly,
      required,
      type,
      ...props
    },
    ref,
  ) => {
    const internalId = useId();
    const inputId = id || internalId;
    const descriptionId = `${inputId}-description`;

    const hasError = !!error;
    const errorMessage = typeof error === "string" ? error : undefined;
    const showDescription = !!errorMessage || !!helperText;

    const isPassword = type === "password";
    const [showPassword, setShowPassword] = useState(false);

    const handleTogglePassword = () => setShowPassword((prev) => !prev);

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <Label
            htmlFor={inputId}
            required={required}
            className={cn(
              disabled &&
                "cursor-not-allowed opacity-50 auth:text-secondary auth:opacity-100",
              labelClassName,
            )}
          >
            {label}
          </Label>
        )}
        <div
          className={cn(
            "relative flex w-full items-center rounded-md border transition-colors focus-within:ring-2",
            // Variants
            !hasError &&
              !success &&
              variant === "default" &&
              "border-input-boundary bg-surface focus-within:border-accent-secondary focus-within:ring-focus",
            !hasError &&
              !success &&
              variant === "filled" &&
              "border-transparent bg-canvas focus-within:border-accent-secondary focus-within:bg-surface focus-within:ring-focus",
            // Error
            hasError &&
              "focus-within:ring-danger/20 auth:bg-danger/10 border-danger focus-within:border-danger auth:focus-within:ring-focus",
            // Success
            success &&
              !hasError &&
              "focus-within:ring-success/20 border-success focus-within:border-success",
            // Disabled & Readonly
            disabled &&
              "cursor-not-allowed opacity-50 auth:border-dashed auth:bg-surface-hover auth:opacity-100",
            readOnly && "bg-black/5 dark:bg-white/5",
            // Sizes (height)
            size === "sm" && "h-9",
            size === "md" && "h-11 auth:h-hit-area",
            size === "lg" && "h-14",
            className,
          )}
        >
          {leftAdornment && (
            <div className="flex items-center pl-3 text-muted">
              {leftAdornment}
            </div>
          )}
          <input
            {...props}
            id={inputId}
            ref={ref}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            type={isPassword && showPassword ? "text" : type}
            aria-invalid={hasError}
            aria-describedby={showDescription ? descriptionId : undefined}
            className={cn(
              "h-full w-full bg-transparent text-primary outline-none placeholder:text-input-hint disabled:cursor-not-allowed",
              // Size padding and text
              size === "sm" && "px-3 py-2 text-body-sm",
              size === "md" && "px-4 py-2 text-body-md",
              size === "lg" && "px-4 py-2 text-body-lg",
              leftAdornment && "pl-2",
              rightAdornment && "pr-2",
            )}
          />
          {isPassword ? (
            <button
              type="button"
              onClick={handleTogglePassword}
              disabled={disabled}
              className="flex items-center pr-3 text-input-hint hover:text-primary focus-visible:text-primary focus-visible:outline-none disabled:cursor-not-allowed auth:h-hit-area auth:w-hit-area auth:shrink-0 auth:justify-center auth:rounded-md auth:pr-0 auth:focus-visible:ring-2 auth:focus-visible:ring-inset auth:focus-visible:ring-focus"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          ) : rightAdornment ? (
            <div className="flex items-center pr-3 text-muted">
              {rightAdornment}
            </div>
          ) : null}
        </div>
        {showDescription && (
          <div
            id={descriptionId}
            className={cn(
              "text-body-sm",
              hasError
                ? "text-danger auth:flex auth:items-start auth:gap-1.5"
                : "text-muted",
              disabled && "cursor-not-allowed opacity-50 auth:opacity-100",
            )}
          >
            {hasError && (
              <AlertCircle
                size={15}
                aria-hidden="true"
                className="mt-0.5 hidden shrink-0 auth:inline-block"
              />
            )}
            {errorMessage || helperText}
          </div>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
