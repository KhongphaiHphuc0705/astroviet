import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useAuthStore } from "@shared/stores/authStore";

import { logout } from "../api/logout";

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      useAuthStore.getState().clearSession();
      queryClient.clear();
    },
  });
}
