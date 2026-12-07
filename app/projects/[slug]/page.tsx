import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectStatus from "@/components/project-status";
import SectionPill from "@/components/work/section-pill";
import StudySection, { Figure } from "@/components/work/study-blocks";
import {
  linkLabel,
  STUDY_ID,
  StudyFacts,
  StudyHeader,
  StudyPager,
  StudyShell,
} from "@/components/work/study-page";
import { imageSizes } from "@/lib/case-image-sizes";
import { projects } from "@/lib/content";
import type { CaseSection as CaseSectionData } from "@/lib/case-studies";
import { projectShots } from "@/lib/project-shots";

// Project page — one per UX project that is not a case study (those link to
// /case-studies/[slug]; NYX keeps its own page beside this folder). Same
// template as the case studies, shorter: the project's own description from
// lib/content.ts, its cover, then a few full-page screens that open in the
// lightbox. All copy is the project's existing bullets, nothing new.

type Params = Promise<{ slug: string }>;

const pages = projects.filter((project) => project.slug);

export function generateStaticParams() {
  return pages.map((project) => ({ slug: project.slug as string }));
}

// Only the slugs above exist; anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = pages.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.bullets[0],
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = pages.find((p) => p.slug === slug);
  if (!project) notFound();

  const [lead, ...rest] = project.bullets;
  const shots = projectShots[slug] ?? [];

  const sections: CaseSectionData[] = [];
  if (rest.length > 0) {
    sections.push({
      id: "overview",
      kicker: "Overview",
      title: "What it is",
      blocks: [{ type: "prose", paragraphs: rest }],
    });
  }
  if (shots.length > 0) {
    sections.push({
      id: "screens",
      kicker: "Screens",
      title: "A closer look",
      intro: "Each one opens full size. Long pages scroll.",
      blocks: [{ type: "figures", images: shots }],
    });
  }

  const coverSize = project.image ? imageSizes[project.image] : undefined;

  // Neighbours in the order of the UX Projects list; a project that is a
  // case study links to its study.
  const index = projects.indexOf(project);
  const toLink = (p: (typeof projects)[number] | undefined) =>
    p?.detailHref ? { href: p.detailHref, title: p.title } : undefined;

  return (
    <>
      <StudyShell>
        <StudyHeader
          back={{ href: "/projects", label: "Back to UX Projects" }}
          tag={project.category}
          title={project.title}
          titleLength={project.title.length}
          subtitle={lead}
          meta={<ProjectStatus status={project.year} />}
          stack={project.stack}
          href={project.href}
        />

        {project.image && coverSize ? (
          <div className="mt-8">
            <Figure
              image={{
                src: project.image,
                alt: project.imageAlt ?? project.title,
                width: coverSize[0],
                height: coverSize[1],
              }}
              eager
            />
          </div>
        ) : null}

        <div className="mt-8">
          <StudyFacts
            items={[
              { label: "Type", value: project.category },
              { label: "Status", value: project.year },
              { label: "Tools", value: project.stack },
            ]}
          />
        </div>

        {sections.map((section, sectionIndex) => (
          <StudySection
            key={section.id}
            section={section}
            index={sectionIndex}
          />
        ))}

        <StudyPager
          label="More projects"
          previous={toLink(projects[index - 1])}
          next={toLink(projects[index + 1])}
          all={{ href: "/projects", title: "All projects" }}
        />
      </StudyShell>

      {sections.length > 1 ? (
        <SectionPill
          targetId={STUDY_ID}
          sections={sections.map(({ id, title }) => ({ id, title }))}
          link={
            project.href
              ? { href: project.href, label: linkLabel(project.href) }
              : undefined
          }
        />
      ) : null}
    </>
  );
}
