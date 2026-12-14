import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { ApiError } from "@shared/api/client";
import { useAuthStore } from "@shared/stores/authStore";

import { deleteAccount } from "../api/deleteAccount";

export function useDeleteAccountMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, string>({
    mutationFn: deleteAccount,
    retry: false,
    onSuccess: () => {
      useAuthStore.getState().clearSession();
      queryClient.clear();
    },
  });
}
