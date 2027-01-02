import type { ReactNode } from "react";

import { AppLayout } from "@widgets/app-layout";
import { UserMenu } from "@widgets/user-menu";

// Keep the signed-in shell and its actions out of the public entry bundle.
export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return <AppLayout headerActions={<UserMenu />}>{children}</AppLayout>;
}
