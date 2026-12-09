// The contact sheet: one outlined card, one line per way to reach Moe. A
// grey label on the left, the value in the middle, and what you can do with
// it on the right. A click on the email or the phone row writes a mail or
// starts a call, and each has its own copy button; the Location row ends in
// the time there now; the last row holds the profiles and the CV as small
// dashed chips. The message form under it is drawn on the same grid.
// Server component: only the copy buttons and the clock are client pieces.

import type { ReactNode } from "react";
import { Brand } from "@/components/icons";
import { contact, site, socials } from "@/lib/content";
import { FileIcon } from "./contact-icons";
import CopyButton from "./copy-button";
import LocalTime from "./local-time";

/** Shared with the form: the card, a row, and the label column. */
export const SHEET = "overflow-hidden rounded-xl border border-rule bg-raised";
export const SHEET_ROW = "relative flex gap-3 px-3.5 sm:px-4";
export const SHEET_LABEL =
  "w-[4.75rem] shrink-0 text-sm leading-6 text-paper-mid";

const VALUE = "min-w-0 flex-1 text-[0.9375rem] font-medium leading-6 text-cream";
/** The link covers its whole row, and so does its focus ring. */
const COVER =
  "underline-offset-4 outline-none decoration-rule-strong after:absolute after:inset-0 hover:underline focus-visible:after:ring-1 focus-visible:after:ring-inset focus-visible:after:ring-paper";
const CHIP =
  "group/chip inline-flex h-8 items-center gap-1.5 rounded-md border border-dashed border-rule-strong bg-raised px-2 text-sm font-medium leading-5 text-cream transition-colors hover:border-paper-dim hover:bg-tint/[0.04] sm:h-7";

function Row({
  label,
  link,
  children,
}: {
  label: string;
  /** The row answers to a click: it tints on hover. */
  link?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`${SHEET_ROW} min-h-12 items-center ${
        link ? "transition-colors hover:bg-tint/[0.035]" : ""
      }`}
    >
      <dt className={SHEET_LABEL}>{label}</dt>
      <dd className="flex min-w-0 flex-1 items-center gap-2">{children}</dd>
    </div>
  );
}

function ArrowOut() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 shrink-0 text-paper-dim transition-colors group-hover/chip:text-cream"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function ContactSheet() {
  const elsewhere = [
    ...socials.map((social) => ({
      label: social.label,
      href: social.href,
      mark: <Brand slug={social.icon} className="h-4 w-4" />,
    })),
    {
      label: "View CV",
      href: site.cv,
      mark: <FileIcon className="h-4 w-4" />,
    },
  ];

  return (
    <dl className={`${SHEET} divide-y divide-rule`}>
      <Row label={contact.methods.email} link>
        <a href={`mailto:${site.email}`} className={`${VALUE} ${COVER} break-all`}>
          {site.email}
        </a>
        <CopyButton
          text={site.email}
          label={`Copy email address ${site.email}`}
        />
      </Row>

      <Row label={contact.methods.phone} link>
        <a
          href={`tel:${site.phone.replace(/\s+/g, "")}`}
          className={`${VALUE} ${COVER}`}
        >
          {site.phone}
        </a>
        <CopyButton
          text={site.phone}
          label={`Copy phone number ${site.phone}`}
        />
      </Row>

      <Row label={contact.methods.location}>
        <span className={VALUE}>{site.location}</span>
        <LocalTime />
      </Row>

      <Row label={contact.elsewhereLabel}>
        <ul className="flex flex-wrap gap-1.5 py-2">
          {elsewhere.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={CHIP}
              >
                {item.mark}
                {item.label}
                <ArrowOut />
              </a>
            </li>
          ))}
        </ul>
      </Row>
    </dl>
  );
}
