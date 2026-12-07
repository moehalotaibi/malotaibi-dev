// About: one narrow column. The header (small portrait, name, role and
// email on one line, a short bio, the certificate line, the links) and the
// Experience rows follow a reference Moe picked; everything under them is
// drawn in the same quiet style: bold names, grey second lines, thin
// outlined cards, dashed chips. The home profile card is the short version
// of this page and shares its pieces (components/about).

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import MotionReveal from "@/components/motion/motion-reveal";
import CertCards from "@/components/about/cert-cards";
import ExpandRow from "@/components/about/expand-row";
import {
  BUTTON_OUTLINE,
  BUTTON_SOLID,
  FactLine,
  IconLinks,
  PROFILE_H2,
  ProfileHead,
} from "@/components/about/profile-parts";
import { longPeriod } from "@/components/about/row-parts";
import ToolChips from "@/components/about/tool-chips";
import { COLUMN } from "@/components/work/study-page";
import {
  about,
  certifications,
  education,
  roles,
  site,
  testimonials,
  toolkit,
  type Role,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: `${site.fullName}, ${site.role}. Based in ${site.location}.`,
  alternates: { canonical: "/about" },
};

const H4 = "mb-2 text-sm font-semibold leading-5 text-cream";

function Section({
  id,
  title,
  delay,
  children,
}: {
  id: string;
  title: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <MotionReveal as="section" delay={delay} y={10} className="space-y-2">
      <h2 id={id} className={PROFILE_H2}>
        {title}
      </h2>
      {children}
    </MotionReveal>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-1 text-sm leading-5 text-paper-mid">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** What opens under a row: the tags as icon chips, then the bullets. */
function RowDetails({
  tags,
  bullets,
}: {
  tags: readonly string[];
  bullets: readonly string[];
}) {
  return (
    <>
      {tags.length > 0 ? (
        <div>
          <h4 className={H4}>Skills & Tools</h4>
          <ToolChips names={tags} compact />
        </div>
      ) : null}
      {bullets.length > 0 ? (
        <div>
          <h4 className={H4}>{"What I've done"}</h4>
          <Bullets items={bullets} />
        </div>
      ) : null}
    </>
  );
}

/**
 * An education entry names the school alone ("Imam ... University", with
 * the degree as its first detail) or the school and the programme in one
 * title ("Udacity · User Experience Nanodegree Program").
 */
function schoolRow(entry: Role) {
  const [name, ...rest] = entry.title.split(" · ");
  if (rest.length > 0) {
    return { name, programme: rest.join(" · "), bullets: entry.details };
  }
  return {
    name,
    programme: entry.details[0] ?? "",
    bullets: entry.details.slice(1),
  };
}

const bio = `${about.headline.map((part) => part.text).join("")} ${about.note}`;
const certificate = certifications.find(
  (cert) => cert.href === about.certified.href,
);

export default function AboutPage() {
  return (
    <div className={`${COLUMN} space-y-10`}>
      {/* Who */}
      <MotionReveal as="section" y={10} className="flex flex-col gap-4">
        <ProfileHead heading="h1" preload />

        <p className="max-w-xl text-sm leading-5 text-paper-mid">{bio}</p>

        <FactLine
          mark={
            <Image
              src="/work/logos/nng-ux-certified.png"
              alt=""
              width={16}
              height={16}
              className="h-4 w-4 shrink-0 rounded-[4px]"
            />
          }
          label={about.certified.label}
        >
          <a
            href={about.certified.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${about.certified.label}, ${about.certified.detail}. Opens the certificate`}
            className="underline-offset-2 hover:underline"
          >
            {about.certified.detail}
            {certificate ? (
              <span className="hidden sm:inline">{` · ${certificate.issuer}`}</span>
            ) : null}
          </a>
        </FactLine>

        <div className="flex flex-wrap items-center gap-0.5">
          <IconLinks />
          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON_OUTLINE} ms-auto`}
          >
            View CV
          </a>
        </div>
      </MotionReveal>

      <Section id="experience" title="Experience" delay={60}>
        <div className="flex flex-col gap-4">
          {roles.map((role) => (
            <ExpandRow
              key={role.org}
              title={role.org}
              subtitle={role.title}
              badge={role.period.endsWith("Now") ? "Working" : undefined}
              aside={[longPeriod(role.period), role.place]}
            >
              <RowDetails tags={role.tags} bullets={role.details} />
            </ExpandRow>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education" delay={120}>
        <div className="flex flex-col gap-4">
          {education.map((entry) => {
            const school = schoolRow(entry);
            return (
              <ExpandRow
                key={entry.title}
                title={school.name}
                subtitle={school.programme}
                aside={[longPeriod(entry.period), entry.place]}
              >
                <RowDetails tags={entry.tags} bullets={school.bullets} />
              </ExpandRow>
            );
          })}
        </div>
      </Section>

      <Section id="toolkit" title="Toolkit">
        <div className="space-y-4 pt-1">
          {toolkit.map((group) => (
            <div key={group.group}>
              <h3 className={H4}>{group.group}</h3>
              <ToolChips names={group.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <CertCards />
      </Section>

      <Section id="testimonials" title="Testimonials">
        <div className="space-y-2">
          {testimonials.map((item) => {
            const body = (
              <figure>
                <blockquote className="text-[0.9375rem] leading-6 text-paper">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2 text-sm leading-5">
                  <span className="font-semibold text-cream">
                    {item.authorName}
                  </span>
                  <span className="text-paper-mid">{item.authorTagline}</span>
                </figcaption>
              </figure>
            );
            const card =
              "block rounded-xl border border-rule bg-raised px-4 py-3.5";
            return item.href ? (
              <a
                key={item.authorName}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${card} transition-colors hover:border-rule-strong`}
              >
                {body}
              </a>
            ) : (
              <div key={item.authorName} className={card}>
                {body}
              </div>
            );
          })}
        </div>
      </Section>

      <MotionReveal y={10} className="flex justify-center gap-2 pt-2">
        <a
          href={site.cv}
          target="_blank"
          rel="noopener noreferrer"
          className={BUTTON_OUTLINE}
        >
          View CV
        </a>
        <Link href="/contact" className={BUTTON_SOLID}>
          Contact me
        </Link>
      </MotionReveal>
    </div>
  );
}
