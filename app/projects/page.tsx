import type { Metadata } from "next";
import Link from "next/link";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { ListShell } from "@/components/work/study-page";
import { ProjectWorkCard, WorkStatus } from "@/components/work/work-cards";
import { projects, projectsIntro, sideProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "UX Projects",
  description:
    "Featured UX design work: brand identity, product design, and live platforms.",
  alternates: { canonical: "/projects" },
};

// UX Projects: one narrow column. A small title, the cards two across, then
// the side project as a plain row. Each card opens the project's own page,
// where the full description and the screens live. Server page.
export default function ProjectsPage() {
  return (
    <ListShell title="UX Projects" intro={projectsIntro}>
      <section aria-label="UX projects" className="mt-8">
        <StaggerGroup className="grid gap-2.5 sm:grid-cols-2" stagger={0.05}>
          {projects.map((project, i) => (
            <StaggerItem key={project.title} className="h-full">
              <ProjectWorkCard project={project} eager={i < 4} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section aria-labelledby="side-project" className="mt-12">
        <h2
          id="side-project"
          className="text-[1.125rem] font-semibold tracking-[-0.01em] text-cream"
        >
          Side Project
        </h2>
        <ul className="mt-3 divide-y divide-rule border-y border-rule">
          {sideProjects.map((project) => (
            <li key={project.title}>
              <Link
                href={project.detailHref ?? "/projects"}
                className="group flex items-center justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span className="text-[0.9375rem] font-semibold text-cream">
                    {project.title}
                  </span>
                  <span className="ms-2.5 text-[0.8125rem] text-paper-mid">
                    {project.category}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-3 text-[0.75rem] text-paper-mid">
                  <WorkStatus status={project.year} />
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ListShell>
  );
}
