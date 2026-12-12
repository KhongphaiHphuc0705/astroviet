import { Link, useNavigate } from "react-router-dom";

import { useLogoutMutation } from "@features/auth/hooks/useLogoutMutation";
import { SETTINGS_PATH } from "@shared/config/constants";
import { useAuthStore } from "@shared/stores/authStore";
import { Button } from "@shared/ui/Button";
import { Stack } from "@shared/ui/Stack";
import { ThemeToggle } from "@shared/ui/ThemeToggle";

export function UserMenu() {
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => navigate("/login"),
    });
  };

  return (
    <Stack direction="horizontal" align="center" gap="3">
      <ThemeToggle />
      <span className="hidden text-body-sm text-muted sm:inline">
        {user?.displayName ?? user?.email ?? ""}
      </span>
      <Button as={Link} to={SETTINGS_PATH} variant="ghost">
        Cài đặt
      </Button>
      <Button
        type="button"
        variant="ghost"
        onClick={handleLogout}
        isLoading={logoutMutation.isPending}
        disabled={logoutMutation.isPending}
      >
        Đăng xuất
      </Button>
    </Stack>
  );
}
