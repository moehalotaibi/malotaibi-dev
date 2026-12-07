import type { Metadata } from "next";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { ListShell } from "@/components/work/study-page";
import { StudyWorkCard } from "@/components/work/work-cards";
import { caseStudies, workIntro } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "End-to-end UX and product design work, from research to shipped product.",
  alternates: { canonical: "/case-studies" },
};

// Case Studies: one narrow column, a small title, the cards two across.
// Each card is a plain link to its study. Server page.
export default function CaseStudiesPage() {
  return (
    <ListShell title="Case Studies" intro={workIntro}>
      <section aria-label="Case studies" className="mt-8">
        <StaggerGroup className="grid gap-2.5 sm:grid-cols-2" stagger={0.05}>
          {caseStudies.map((study, i) => (
            <StaggerItem key={study.slug} className="h-full">
              <StudyWorkCard study={study} eager={i < 4} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </ListShell>
  );
}
