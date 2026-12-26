import { useMemo } from "react";

import {
  buildLandingSeo,
  ChartPreview,
  FinalCta,
  HowItWorks,
  KnowledgeTeaser,
  LandingDisclaimer,
  LandingHero,
  useLandingSiteUrl,
  ValueCards,
} from "@features/landing";
import { usePageMeta } from "@shared/hooks/usePageMeta";
import { useAuthStore } from "@shared/stores/authStore";

export default function HomePage() {
  const authStatus = useAuthStore((state) => state.status);
  const siteUrl = useLandingSiteUrl();
  const seo = useMemo(() => buildLandingSeo(siteUrl), [siteUrl]);

  usePageMeta(seo);

  return (
    <div
      data-landing-page=""
      className="space-y-10 py-2 sm:space-y-12 lg:space-y-14"
    >
      <LandingHero authStatus={authStatus} />
      <ChartPreview />
      <ValueCards />
      <KnowledgeTeaser />
      <HowItWorks />
      <div className="space-y-6">
        <FinalCta authStatus={authStatus} />
        <LandingDisclaimer />
      </div>
    </div>
  );
}
