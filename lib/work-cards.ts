// What the work cards show, derived from the content that already exists
// (lib/content.ts). Nothing here is new copy: a study's tools come from its
// matching project row, its year from its dates.

import { projects, type CaseStudy } from "./content";

/** Tool names for a case study: its project row's stack, else its platform. */
export function studyStack(study: CaseStudy): string {
  return (
    projects.find((p) => p.detailHref === `/case-studies/${study.slug}`)
      ?.stack ?? study.meta.platform
  );
}

/** "October to November 2026" → "2026". */
export function studyYear(study: CaseStudy): string {
  return study.meta.duration.match(/\d{4}/)?.[0] ?? study.meta.duration;
}
