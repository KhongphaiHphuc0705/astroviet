import type { ReactNode } from "react";

import { usePageMeta } from "@shared/hooks/usePageMeta";
import { ViewportCornerArcs } from "@shared/ui/ViewportCornerArcs";

interface LegalDraftProps {
  title: string;
  draftVersion: string;
  children: ReactNode;
}

export function LegalDraft({ title, draftVersion, children }: LegalDraftProps) {
  usePageMeta({ title: `${title} — AstroViet`, robots: "noindex" });

  return (
    <>
      <ViewportCornerArcs animated belowHeader animationKey={title} />
      <article
        data-reading-backdrop=""
        className="space-y-7 relative z-[1] mx-auto w-full max-w-[45rem] text-[16px] leading-[1.7] [overflow-wrap:anywhere] text-secondary [&_h2]:mb-2.5 [&_h2]:font-display [&_h2]:text-heading-md [&_h2]:font-semibold [&_h2]:text-primary [&_p]:max-w-[65ch] [&_ul]:max-w-[65ch]"
      >
        <header className="space-y-4 border-b border-subtle pb-6">
          <h1 className="font-display text-heading-lg font-bold text-primary md:text-display-lg">
            {title}
          </h1>
          <p className="rounded-xl py-3.5 border border-warning/45 bg-surface px-4 text-body-md leading-relaxed text-secondary shadow-level-1">
            <strong className="font-semibold text-primary">
              Bản nháp chờ duyệt pháp lý.
            </strong>{" "}
            Phiên bản nháp {draftVersion}. Ngày hiệu lực: chờ xác nhận.
          </p>
        </header>
        {children}
      </article>
    </>
  );
}
