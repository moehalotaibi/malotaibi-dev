// UX Projects on the home page: a grid of work cards (framed cover, title
// with its status, the first line of the description, tool marks). Order is
// the content order (lib/content.ts); the side project follows the client
// work, and the last tile leads to the full list. Each card links to the
// project's own page when it has one, else to /projects.

import MotionReveal from "@/components/motion/motion-reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import SectionHeader from "@/components/section-header";
import { WorkCardAll } from "@/components/work/work-card";
import { ProjectWorkCard } from "@/components/work/work-cards";
import { projects, sideProjects } from "@/lib/content";

const all = [...projects, ...sideProjects];

export default function ProjectsIndex() {
  return (
    <section className="shell pb-section" aria-labelledby="projects">
      <MotionReveal>
        <SectionHeader id="projects" title="UX Projects" badge="briefcase" />
      </MotionReveal>
      <StaggerGroup
        // relative + page background: the decorative spine passes behind
        // the whole grid instead of showing in the gaps between cards.
        className="relative grid gap-3 bg-ink sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.05}
      >
        {all.map((project) => (
          <StaggerItem key={project.title} className="h-full">
            <ProjectWorkCard project={project} />
          </StaggerItem>
        ))}
        <StaggerItem className="h-full">
          <WorkCardAll
            href="/projects"
            label="All projects"
            note={`${all.length} projects`}
          />
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
