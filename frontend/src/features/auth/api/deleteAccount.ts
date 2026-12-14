import { apiClient } from "@shared/api/client";

export async function deleteAccount(password: string): Promise<void> {
  await apiClient.delete("/api/v1/users/me", { data: { password } });
}
