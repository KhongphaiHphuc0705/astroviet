import { useEffect, useRef } from "react";

// Only the top overlay owns the keyboard, including portalled dialogs.
const traps: HTMLElement[] = [];

const FOCUSABLE_ELEMENTS =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface UseFocusTrapOptions {
  active: boolean;
  onEscape?: () => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  initialFocusRef?: React.RefObject<HTMLElement>;
}

export function useFocusTrap({
  active,
  onEscape,
  initialFocusRef,
  returnFocusRef,
}: UseFocusTrapOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onEscapeRef = useRef(onEscape);

  useEffect(() => {
    onEscapeRef.current = onEscape;
  }, [onEscape]);

  useEffect(() => {
    if (!active) return;

    const container = containerRef.current;
    if (!container) return;
    traps.push(container);

    // Applying inert can blur the trigger before this effect runs.
    const target = returnFocusRef?.current ?? document.activeElement;

    // Small delay to ensure render is complete before focusing
    const focusTimeout = setTimeout(() => {
      if (traps.at(-1) !== container) return;
      if (initialFocusRef?.current) {
        initialFocusRef.current.focus();
      } else {
        const focusableElements =
          container.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS);
        if (focusableElements.length > 0) {
          const preferred = Array.from(focusableElements).find((el) =>
            el.hasAttribute("data-initial-focus"),
          );
          (preferred ?? focusableElements[0])?.focus();
        } else {
          container.focus(); // container itself needs tabIndex={-1} for this to work
        }
      }
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (traps.at(-1) !== container || e.defaultPrevented) return;
      if (e.key === "Escape") {
        onEscapeRef.current?.();
        return;
      }

      if (e.key === "Tab") {
        const focusableElements = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS),
        );

        if (focusableElements.length === 0) {
          e.preventDefault();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!container.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? lastElement : firstElement)?.focus();
        } else if (e.shiftKey) {
          if (
            document.activeElement === firstElement ||
            document.activeElement === container
          ) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimeout);
      document.removeEventListener("keydown", handleKeyDown);
      const wasTop = traps.at(-1) === container;
      traps.splice(traps.lastIndexOf(container), 1);
      if (wasTop && target instanceof HTMLElement) {
        // another slight delay so focus isn't lost during react unmount batching
        setTimeout(() => {
          const top = traps.at(-1);
          if (target.isConnected && (!top || top.contains(target)))
            target.focus({ preventScroll: true });
        }, 10);
      }
    };
  }, [active, initialFocusRef, returnFocusRef]);

  return containerRef;
}
