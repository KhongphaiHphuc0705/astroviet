import { LogOut, Settings } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useLogoutMutation } from "@features/auth/hooks/useLogoutMutation";
import { SETTINGS_PATH } from "@shared/config/constants";
import { cn } from "@shared/lib/cn";
import { useAuthStore } from "@shared/stores/authStore";
import { Button } from "@shared/ui/Button";
import { ThemeToggle } from "@shared/ui/ThemeToggle";

export function UserMenu() {
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (logoutMutation.isPending) {
      return;
    }
    logoutMutation.mutate(undefined, {
      onSettled: () => navigate("/login"),
    });
  };

  return (
    <div className="flex items-center gap-[2px] min-[375px]:gap-1 sm:gap-3">
      <ThemeToggle />
      <span className="hidden max-w-[160px] truncate text-body-sm text-secondary sm:inline md:max-w-[220px]">
        {user?.displayName ?? user?.email ?? ""}
      </span>
      <Button
        as={Link}
        to={SETTINGS_PATH}
        variant="ghost"
        className="h-hit-area w-hit-area shrink-0 px-0 text-secondary hover:bg-surface-hover hover:text-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:bg-surface-hover sm:w-auto sm:px-3 sm:text-primary"
      >
        <Settings
          size={20}
          aria-hidden="true"
          className="shrink-0 sm:h-4 sm:w-4"
        />
        <span className="sr-only sm:not-sr-only">Cài đặt</span>
      </Button>
      <Button
        type="button"
        variant="ghost"
        onClick={handleLogout}
        isLoading={logoutMutation.isPending}
        disabled={logoutMutation.isPending}
        className={cn(
          "h-hit-area w-hit-area shrink-0 px-0 text-secondary hover:bg-surface-hover hover:text-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:bg-surface-hover sm:w-auto sm:px-3 sm:text-primary",
          logoutMutation.isPending && "bg-surface-hover disabled:opacity-100",
        )}
      >
        <LogOut size={20} aria-hidden="true" className="shrink-0 sm:hidden" />
        <span className="sr-only sm:not-sr-only">Đăng xuất</span>
      </Button>
    </div>
  );
}
