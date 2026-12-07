// The two kinds of work card, filled from lib/content.ts: a UX project and
// a case study. Used by the home lists and the two index pages, so a card
// reads the same wherever it shows.

import WorkCard from "@/components/work/work-card";
import type { CaseStudy, Project } from "@/lib/content";
import { studyStack, studyYear } from "@/lib/work-cards";

type CardProps = {
  /** Load the cover ahead of the rest (first row of an index page). */
  eager?: boolean;
};

/** A project's status word; "Live" carries a green dot. */
export function WorkStatus({ status }: { status: string }) {
  if (status.trim().toLowerCase() !== "live") return <>{status}</>;
  return (
    <span className="inline-flex items-center gap-1.5 text-accent-green">
      <span
        className="h-1.5 w-1.5 rounded-full bg-accent-green"
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

export function ProjectWorkCard({
  project,
  eager,
}: CardProps & { project: Project }) {
  return (
    <WorkCard
      href={project.detailHref ?? "/projects"}
      title={project.title}
      aside={<WorkStatus status={project.year} />}
      description={project.bullets[0]}
      image={
        project.image
          ? { src: project.image, alt: project.imageAlt ?? "" }
          : undefined
      }
      stack={project.stack}
      eager={eager}
    />
  );
}

export function StudyWorkCard({
  study,
  eager,
}: CardProps & { study: CaseStudy }) {
  return (
    <WorkCard
      href={`/case-studies/${study.slug}`}
      title={study.title}
      aside={studyYear(study)}
      description={study.description}
      image={study.cover}
      stack={studyStack(study)}
      eager={eager}
    />
  );
}
