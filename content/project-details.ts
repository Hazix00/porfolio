import type { ProjectSlug } from "./projects";

/**
 * Section ids rendered on each project detail page, in order.
 * Copy lives in content/dictionaries.ts under
 * `projects.<dictKey>.detail.<section>.title` / `.body`.
 */
export const projectDetailSections: Partial<Record<ProjectSlug, string[]>> = {
  keeze: ["role", "planning", "calendar", "booking"],
  lizee: ["role", "swikly", "sync", "carousel", "monitoring"],
  "devis-home": ["role", "tailwind", "transaction"],
  kyc: ["role", "arch", "llm"],
  dmp: ["role", "workflow", "forms", "monorepo", "recovery", "swagger"],
  metagis: ["role", "map", "cloud", "access"],
};