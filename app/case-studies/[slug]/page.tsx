import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MotionReveal from "@/components/motion/motion-reveal";
import { Ar } from "@/components/work/arabic";
import CaseVideo from "@/components/work/case-video";
import SectionPill from "@/components/work/section-pill";
import StudySection, { Figure } from "@/components/work/study-blocks";
import {
  FrameNote,
  linkLabel,
  STUDY_ID,
  StudyFacts,
  StudyHeader,
  StudyPager,
  StudyShell,
  StudyStats,
} from "@/components/work/study-page";
import { caseStudies } from "@/lib/content";
import { getCaseStudyDetail } from "@/lib/case-studies";
import { studyStack } from "@/lib/work-cards";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: `/case-studies/${slug}` },
  };
}

// Case study page: one 640px reading column. Back link, serif headline,
// the description, a line of meta with the links, the cover (or the
// walkthrough), the numbers, the facts, then the sections. A pill at the
// bottom names the section being read. Server page; the interactive parts
// are the imported client components.
export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const index = caseStudies.findIndex((s) => s.slug === slug);
  const study = caseStudies[index];
  const detail = getCaseStudyDetail(slug);
  if (!study || !detail) notFound();

  const facts = detail.meta ?? [
    { label: "Role", value: study.meta.role },
    { label: "Platform", value: study.meta.platform },
    { label: "Duration", value: study.meta.duration },
  ];

  const previous = caseStudies[index - 1];
  const next = caseStudies[index + 1];
  const toLink = (s: (typeof caseStudies)[number]) => ({
    href: `/case-studies/${s.slug}`,
    title: s.title,
  });

  return (
    <>
      <StudyShell>
        <StudyHeader
          back={{ href: "/case-studies", label: "Back to Case Studies" }}
          tag={study.tag}
          title={
            <>
              {detail.headline}
              {detail.headlineAr ? (
                <Ar className="ms-[0.28em] align-[0.42em] text-[0.4em] font-semibold tracking-normal text-paper-dim">
                  {detail.headlineAr}
                </Ar>
              ) : null}
            </>
          }
          titleLength={detail.headline.length}
          // Some headlines are the description itself (with or without
          // the full stop); say it once.
          subtitle={
            study.description.replace(/.$/, "") ===
            detail.headline.replace(/.$/, "")
              ? undefined
              : study.description
          }
          meta={<span>{study.meta.duration}</span>}
          // The same marks as the study's card.
          stack={studyStack(study)}
          href={study.link}
        />

        {/* Cover: the study's own (Diwan), or its walkthrough (Sadu). */}
        {detail.cover ? (
          <div className="mt-8">
            <Figure image={{ ...detail.cover.image, name: undefined }} eager />
            {detail.cover.note ? (
              <FrameNote>{detail.cover.note}</FrameNote>
            ) : null}
          </div>
        ) : null}
        {detail.video ? (
          <div className="mt-8">
            <CaseVideo {...detail.video} plain />
            <FrameNote>{detail.video.title}</FrameNote>
          </div>
        ) : null}

        <MotionReveal y={10} className="mt-8">
          <StudyStats stats={[study.heroStat, ...study.stats]} />
        </MotionReveal>
        <div className="mt-6">
          <StudyFacts items={facts} />
        </div>

        {detail.sections.map((section, sectionIndex) => (
          <StudySection
            key={section.id}
            section={section}
            index={sectionIndex}
          />
        ))}

        <StudyPager
          label="More case studies"
          previous={previous ? toLink(previous) : undefined}
          next={next ? toLink(next) : undefined}
          all={{ href: "/case-studies", title: "All case studies" }}
        />
      </StudyShell>

      <SectionPill
        targetId={STUDY_ID}
        sections={detail.sections.map(({ id, title }) => ({ id, title }))}
        link={
          study.link
            ? { href: study.link, label: linkLabel(study.link) }
            : undefined
        }
      />
    </>
  );
}
