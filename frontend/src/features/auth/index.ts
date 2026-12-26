import { setRefreshHandler } from "@shared/api/auth-refresh-coordinator";
import { ApiError } from "@shared/api/client";
import { queryClient } from "@shared/api/queryClient";
import { useAuthStore } from "@shared/stores/authStore";

import { refresh } from "./api/refresh";

export { useLoginMutation } from "./hooks/useLoginMutation";
export { useRegisterMutation } from "./hooks/useRegisterMutation";
export { useLogoutMutation } from "./hooks/useLogoutMutation";
export { useSessionBootstrap } from "./hooks/useSessionBootstrap";

export function registerAuthInfrastructure(): void {
  setRefreshHandler(async () => {
    const session = useAuthStore.getState();
    try {
      const result = await refresh();
      if (useAuthStore.getState() !== session) {
        throw new ApiError(
          "Session changed",
          401,
          "UNAUTHORIZED",
          "Unauthorized",
        );
      }
      useAuthStore.getState().setSession(result.user, result.accessToken);
      return result.accessToken;
    } catch (error) {
      if (useAuthStore.getState() === session) {
        session.clearSession();
        // Clear all user/private queries while preserving public static Knowledge Base
        // articles preloaded for SSR hydration (prevents React #418 on anonymous refresh 401).
        queryClient.removeQueries({
          predicate: (query) => query.queryKey[0] !== "knowledge",
        });
      }
      throw error;
    }
  });
}
