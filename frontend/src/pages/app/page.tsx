import { useBirthProfilesQuery } from "@features/birth-profile/hooks/useBirthProfilesQuery";
import { useChartsQuery } from "@features/chart";
import { Dashboard } from "@features/dashboard";
import { useAuthStore } from "@shared/stores/authStore";

// ProtectedRoute mounts this page only after session resolution.
export default function AppPage() {
  const displayName = useAuthStore((state) => state.user?.displayName);
  const profiles = useBirthProfilesQuery({
    page: 1,
    pageSize: 3,
    sortBy: "createdAt",
    order: "desc",
  });
  const charts = useChartsQuery({
    page: 1,
    pageSize: 3,
    sortBy: "calculatedAt",
    order: "desc",
  });

  return (
    <Dashboard displayName={displayName} profiles={profiles} charts={charts} />
  );
}
