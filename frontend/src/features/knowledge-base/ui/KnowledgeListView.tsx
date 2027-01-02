import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type JSX,
} from "react";

import { cn } from "@shared/lib/cn";
import { Button } from "@shared/ui/Button";
import { EmptyState } from "@shared/ui/EmptyState";

import {
  CATEGORY_FILTER_ALL,
  type KnowledgeCategoryFilterValue,
  filterArticlesByCategory,
} from "../model/categoryFilter";
import type { KnowledgeArticleMetadata } from "../model/types";

import { ArticleCard } from "./ArticleCard";
import { CategoryFilter } from "./CategoryFilter";

export interface KnowledgeListViewProps {
  readonly articles: readonly KnowledgeArticleMetadata[];
  readonly className?: string;
}

function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * KnowledgeListView component (KB-U13, KB-U14, KB-U35, KB-AC-13, 15, 16, 17, S6.4b.8a W11)
 *
 * Coordinates:
 * - CategoryFilter with 6 canonical filter buttons ("Tất cả" + 5 categories)
 * - Persistent accessible live announcement: `<p role="status">Hiển thị {n} bài viết</p>`
 * - Container-responsive 1->2->3 column grid (`656px` / `1008px` real grid width, `gap-6`)
 * - One-shot below-the-fold reveal on initial mount only (never replays on filter,
 *   never hides content in SSR/no-JS or under `prefers-reduced-motion`)
 * - EmptyState when 0 articles match filter, with reset button returning to "all" and restoring focus
 */
export function KnowledgeListView({
  articles,
  className,
}: KnowledgeListViewProps): JSX.Element {
  const [selectedCategory, setSelectedCategory] =
    useState<KnowledgeCategoryFilterValue>(CATEGORY_FILTER_ALL);
  const allButtonRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const revealObserverRef = useRef<IntersectionObserver | null>(null);

  const filteredArticles = useMemo(
    () => filterArticlesByCategory(articles, selectedCategory),
    [articles, selectedCategory],
  );

  // One-shot below-the-fold reveal on initial mount only (G1 Amendment W11 P0).
  useEffect(() => {
    const listEl = listRef.current;
    if (
      !listEl ||
      typeof IntersectionObserver === "undefined" ||
      prefersReducedMotion()
    ) {
      return;
    }

    const viewportHeight = window.innerHeight;
    if (viewportHeight <= 0) {
      return;
    }

    const belowFoldItems = Array.from(listEl.children).filter(
      (child): child is HTMLElement => {
        if (!(child instanceof HTMLElement)) return false;
        const rect = child.getBoundingClientRect();
        return rect.height > 0 && rect.top > viewportHeight;
      },
    );

    if (belowFoldItems.length === 0) {
      return;
    }

    for (const item of belowFoldItems) {
      item.setAttribute("data-kb-reveal", "pending");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-kb-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );

    for (const item of belowFoldItems) {
      observer.observe(item);
    }
    revealObserverRef.current = observer;

    return () => {
      observer.disconnect();
      revealObserverRef.current = null;
    };
  }, []);

  // Never replay reveal when user filters categories; immediately show all matching cards.
  const handleSelectCategory = useCallback(
    (value: KnowledgeCategoryFilterValue) => {
      if (revealObserverRef.current) {
        revealObserverRef.current.disconnect();
        revealObserverRef.current = null;
      }
      const listEl = listRef.current;
      if (listEl) {
        for (const child of Array.from(listEl.children)) {
          if (child instanceof HTMLElement) {
            child.removeAttribute("data-kb-reveal");
          }
        }
      }
      setSelectedCategory(value);
    },
    [],
  );

  const handleReset = useCallback(() => {
    handleSelectCategory(CATEGORY_FILTER_ALL);
    allButtonRef.current?.focus();
  }, [handleSelectCategory]);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <CategoryFilter
        selected={selectedCategory}
        onSelect={handleSelectCategory}
        allButtonRef={allButtonRef}
      />

      <p role="status" className="text-body-sm text-secondary">
        Hiển thị {filteredArticles.length} bài viết
      </p>

      {filteredArticles.length === 0 ? (
        <div className="mt-1">
          <EmptyState
            headingLevel="h2"
            title="Chưa có bài viết trong chủ đề này"
            action={
              <Button
                variant="secondary"
                className="min-h-[44px]"
                onClick={handleReset}
              >
                Xem tất cả bài viết
              </Button>
            }
          />
        </div>
      ) : (
        <div className="[container-type:inline-size] mt-1">
          <ul
            ref={listRef}
            role="list"
            data-testid="knowledge-article-grid"
            className="kb-article-grid grid gap-6"
          >
            {filteredArticles.map((article) => (
              <li key={article.slug} className="kb-card-reveal flex h-full">
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
