// Case studies on the home page: the same work cards as UX Projects above
// it, one per study, with the last tile leading to the full list. Sits
// under UX Projects (Moe's order, 2026-11-18).

import MotionReveal from "@/components/motion/motion-reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import SectionHeader from "@/components/section-header";
import { WorkCardAll } from "@/components/work/work-card";
import { StudyWorkCard } from "@/components/work/work-cards";
import { caseStudies } from "@/lib/content";

export default function CaseStudiesSection() {
  return (
    <section className="shell pb-section" aria-labelledby="case-studies">
      <MotionReveal>
        <SectionHeader id="case-studies" title="Case Studies" badge="list" />
      </MotionReveal>
      {/* relative + page background: the decorative spine passes behind the
          whole grid instead of showing in the gaps between cards. */}
      <StaggerGroup
        className="relative grid gap-3 bg-ink sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.06}
      >
        {caseStudies.map((study) => (
          <StaggerItem key={study.slug} className="h-full">
            <StudyWorkCard study={study} />
          </StaggerItem>
        ))}
        <StaggerItem className="h-full">
          <WorkCardAll
            href="/case-studies"
            label="All case studies"
            note={`${caseStudies.length} case studies`}
          />
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
