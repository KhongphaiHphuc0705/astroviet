import type { JSX } from "react";
import { Link } from "react-router-dom";

import { cn } from "@shared/lib/cn";
import { Badge } from "@shared/ui/Badge";
import { Card } from "@shared/ui/Card";

import { formatKnowledgeDate } from "../model/formatDate";
import { knowledgeArticlePath } from "../model/routes";
import {
  KNOWLEDGE_CATEGORY_LABELS,
  type KnowledgeArticleMetadata,
} from "../model/types";

import { KNOWLEDGE_CATEGORY_ICONS } from "./categoryIcons";

export interface ArticleCardProps {
  readonly article: KnowledgeArticleMetadata;
  readonly className?: string;
}

/**
 * ArticleCard component (KB-U31a, D-F6.3-02, D-F6.3-04)
 * Renders an article card preview with category badge, title link,
 * summary, and formatted updated date.
 *
 * Uses the stretched link technique (Link has `after:absolute after:inset-0`)
 * inside an interactive `Card` to turn the entire card surface into an accessible link
 * without nested anchors or keyboard trap issues.
 */
export function ArticleCard({
  article,
  className,
}: ArticleCardProps): JSX.Element {
  const categoryLabel = KNOWLEDGE_CATEGORY_LABELS[article.category];
  const CategoryIcon = KNOWLEDGE_CATEGORY_ICONS[article.category];
  const formattedDate = formatKnowledgeDate(article.updatedAt);

  return (
    <Card
      as="article"
      padding="none"
      className={cn(
        "kb-article-card rounded-xl relative flex h-full w-full flex-col p-5 focus-within:border-accent-primary focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-2 focus-within:ring-offset-canvas sm:p-6",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <Badge
          variant="outline"
          size="sm"
          className="min-h-7 inline-flex h-auto items-center gap-1.5 px-3 py-1"
        >
          <CategoryIcon
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={1.75}
          />
          <span>{categoryLabel}</span>
        </Badge>
      </div>

      <h2 className="mb-2 font-display text-[18px] leading-[1.35] font-semibold break-words text-primary">
        <Link
          to={knowledgeArticlePath(article.slug)}
          className="after:rounded-xl after:absolute after:inset-0 focus:outline-none"
        >
          {article.title}
        </Link>
      </h2>

      <p className="mb-4 text-[14px] leading-[1.6] break-words text-secondary">
        {article.summary}
      </p>

      <p className="mt-auto border-t border-subtle pt-3 text-body-sm text-secondary">
        Cập nhật <time dateTime={article.updatedAt}>{formattedDate}</time>
      </p>
    </Card>
  );
}
