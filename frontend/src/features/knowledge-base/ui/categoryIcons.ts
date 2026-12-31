import {
  BookOpen,
  House,
  Orbit,
  Sparkles,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

import type { KnowledgeCategory } from "../model/types";

/**
 * Decorative Lucide icons per Knowledge Base category (Design Direction W11 P1).
 * Rendered with `aria-hidden="true"` inside article badges using the badge's
 * semantic text color (no per-category color divergence).
 */
export const KNOWLEDGE_CATEGORY_ICONS: Record<KnowledgeCategory, LucideIcon> = {
  fundamentals: BookOpen,
  planets: Orbit,
  signs: Sparkles,
  houses: House,
  aspects: Waypoints,
};
