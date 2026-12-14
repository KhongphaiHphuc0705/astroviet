import type { ReactNode } from "react";

import { usePageMeta } from "@shared/hooks/usePageMeta";

interface LegalDraftProps {
  title: string;
  draftVersion: string;
  children: ReactNode;
}

export function LegalDraft({ title, draftVersion, children }: LegalDraftProps) {
  usePageMeta({ title: `${title} — AstroViet`, robots: "noindex" });

  return (
    <article className="text-body-base mx-auto max-w-container-narrow space-y-6 leading-relaxed text-secondary [&_h2]:mb-2 [&_h2]:text-heading-sm [&_h2]:font-semibold [&_h2]:text-primary">
      <header className="space-y-3">
        <h1 className="text-heading-lg font-bold text-primary md:text-display-lg">
          {title}
        </h1>
        <p className="rounded-md border border-subtle bg-surface p-4">
          <strong className="text-primary">Bản nháp chờ duyệt pháp lý.</strong>{" "}
          Phiên bản bản nháp {draftVersion}. Ngày hiệu lực: chờ xác nhận.
        </p>
      </header>
      {children}
    </article>
  );
}
