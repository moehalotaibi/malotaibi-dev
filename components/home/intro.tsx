// Intro: the profile card, a short version of the About page in the same
// design. Left: the small portrait, the name, the role and email, one
// sentence, two one-line facts (languages, certificates with each issuer's
// logo) and the links. Right: where he works now and where he worked
// before, then one solid button to the About page. The details of each job
// are left out on purpose: they are the reason to click through.
//
// The portrait stays small (Moe: "my pic is so big" on an earlier
// version). The card is `relative` so the decorative spine passes behind
// it instead of drawing across it. Every fact is read from the content it
// already lives in, so the card cannot drift from the About page.

import Image from "next/image";
import Link from "next/link";
import MotionReveal from "@/components/motion/motion-reveal";
import {
  BUTTON_OUTLINE,
  BUTTON_SOLID,
  FactLine,
  IconLinks,
  PROFILE_H2,
  ProfileHead,
} from "@/components/about/profile-parts";
import { RowHead, longPeriod } from "@/components/about/row-parts";
import { Brand, UI } from "@/components/icons";
import { certifications, intro, roles, site } from "@/lib/content";

// Each named certificate, joined to its full record for the title and link.
const certified = intro.certified.map((entry) => ({
  ...entry,
  record: certifications.find((c) => c.issuer === entry.issuer),
}));

export default function IntroSection() {
  return (
    <section className="shell pb-section pt-section" aria-label="About Mohammed">
      <MotionReveal>
        <div className="card relative grid gap-6 p-6 md:p-8 lg:grid-cols-2 lg:gap-0">
          {/* Who */}
          <div className="flex flex-col gap-4 lg:pe-10">
            <ProfileHead heading="h2" />

            <p className="max-w-xl text-sm leading-5 text-paper-mid">
              {intro.lead}
            </p>

            <div className="flex flex-col gap-2">
              <FactLine
                mark={<UI name="globe" className="h-4 w-4 shrink-0" />}
                label="Languages"
              >
                <span>{intro.languages}</span>
              </FactLine>

              <FactLine
                mark={<UI name="check" className="h-4 w-4 shrink-0" />}
                label="Certified"
              >
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {certified.map((cert) => {
                    const mark =
                      "image" in cert ? (
                        <Image
                          src={cert.image}
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 rounded-[4px]"
                        />
                      ) : (
                        <Brand slug={cert.brand} colored className="h-3.5 w-3.5" />
                      );
                    const title = cert.record?.title ?? cert.label;
                    const inner = (
                      <>
                        <span className="grid h-4 w-4 shrink-0 place-items-center">
                          {mark}
                        </span>
                        {cert.label}
                      </>
                    );
                    return (
                      <li key={cert.issuer}>
                        {cert.record?.href ? (
                          <a
                            href={cert.record.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={title}
                            aria-label={`${title}, ${cert.issuer}. Opens the certificate`}
                            className="inline-flex items-center gap-1.5 text-paper transition-opacity hover:opacity-70"
                          >
                            {inner}
                          </a>
                        ) : (
                          <span
                            title={title}
                            className="inline-flex items-center gap-1.5 text-paper"
                          >
                            {inner}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </FactLine>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-0.5 pt-1">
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
          </div>

          {/* Where: the jobs, names and dates only */}
          <div className="flex flex-col gap-2 border-t border-rule pt-6 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
            <h3 className={PROFILE_H2}>Experience</h3>
            <div className="flex flex-col gap-4">
              {roles.map((role) => (
                <div
                  key={role.org}
                  className="flex items-start justify-between gap-3"
                >
                  <RowHead
                    heading="h4"
                    title={role.org}
                    subtitle={role.title}
                    badge={role.period.endsWith("Now") ? "Working" : undefined}
                    lines={[longPeriod(role.period), role.place].filter(
                      (line): line is string => Boolean(line),
                    )}
                  />
                </div>
              ))}
            </div>
            <div className="mt-auto flex justify-center pt-4">
              <Link href="/about" className={BUTTON_SOLID}>
                More about me
                <UI name="arrow-right" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
