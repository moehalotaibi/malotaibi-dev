// The pieces of the profile header, shared by the About page and the home
// profile card: the small portrait with the name and the "role · email"
// line, a one-line fact (icon, bold label, a short rule, the value), the
// row of icon links, and the small buttons. Server-safe.

import Image from "next/image";
import type { ReactNode } from "react";
import CopyEmail from "@/components/about/copy-email";
import { PhoneIcon } from "@/components/contact/contact-icons";
import { Brand, UI } from "@/components/icons";
import { intro, site, socials } from "@/lib/content";

const BUTTON =
  "inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-sm font-medium transition-colors sm:h-8 sm:px-2.5";
export const BUTTON_OUTLINE = `${BUTTON} border-rule-strong bg-raised text-cream hover:bg-tint/[0.05]`;
export const BUTTON_SOLID = `${BUTTON} border-cream bg-cream text-ink hover:opacity-90`;

/** Section titles in this style: "Experience", "Education". */
export const PROFILE_H2 = "text-xl font-bold leading-7 text-cream";

const DOTTED =
  "inline-flex items-center before:w-[0.8em] before:shrink-0 before:text-center before:content-['·']";
const ICON_LINK =
  "grid h-6 w-6 place-items-center text-paper-mid transition-colors hover:text-cream";

/** Portrait, name, then the role and the email with its copy icon. */
export function ProfileHead({
  heading: Heading = "h1",
  preload,
}: {
  heading?: "h1" | "h2";
  /** The About page's portrait is the first thing on screen. */
  preload?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-rule bg-raised">
        <Image
          src="/work/mohammed-avatar.jpg"
          alt={site.fullName}
          fill
          sizes="96px"
          preload={preload}
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <Heading className="text-xl font-bold leading-7 text-cream sm:text-2xl sm:leading-8">
          {site.fullName}
        </Heading>
        {/* Every item starts with a dot; the row is pulled left by one dot
            so the one that opens a line is cut off. The email can then wrap
            on a narrow screen without leaving a stray dot. */}
        <div className="overflow-x-clip text-base leading-6 text-paper-mid">
          <div className="-ms-[0.8em] flex flex-wrap items-center">
            <span className={DOTTED}>{intro.accentTitle.join(" · ")}</span>
            <span className={DOTTED}>
              <CopyEmail />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One fact on one line: a small mark, a bold label, a rule, the value. */
export function FactLine({
  mark,
  label,
  children,
}: {
  mark: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-sm leading-5 text-paper-mid">
      {mark}
      <span className="shrink-0 font-medium">{label}</span>
      <span aria-hidden="true" className="h-px w-3 shrink-0 bg-paper-dim" />
      {children}
    </div>
  );
}

/** GitHub, LinkedIn, mail and phone as small grey icons. */
export function IconLinks() {
  return (
    <>
      {socials.map((social) => (
        <a
          key={social.href}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          title={social.label}
          className={ICON_LINK}
        >
          <Brand slug={social.icon} className="h-[1.125rem] w-[1.125rem]" />
          <span className="sr-only">{social.label}</span>
        </a>
      ))}
      <a href={`mailto:${site.email}`} title="Email" className={ICON_LINK}>
        <UI name="mail" className="h-5 w-5" />
        <span className="sr-only">Email</span>
      </a>
      <a
        href={`tel:${site.phone.replace(/\s/g, "")}`}
        title="Phone"
        className={ICON_LINK}
      >
        <PhoneIcon className="h-[1.125rem] w-[1.125rem]" />
        <span className="sr-only">Phone</span>
      </a>
    </>
  );
}
