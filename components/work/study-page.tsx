// The frame of a study page (a case study or a project page): one 640px
// reading column with a back link, a serif title, a line of meta with the
// links on the right, then the cover. The sections below it come from
// components/work/study-blocks. Server-safe.

import Link from "next/link";
import type { ReactNode } from "react";
import { serif } from "@/components/work/serif";
import ToolMarks from "@/components/work/tool-marks";

/** The article's id: the section pill measures its scroll. */
export const STUDY_ID = "study";

const MONO = "font-mono text-[0.6875rem] leading-[1.5]";

// One 640px column, centred, with the page gutters outside it.
export const COLUMN =
  "mx-auto w-full max-w-[calc(40rem+var(--gutter)*2)] px-[var(--gutter)] pb-24 pt-10 md:pt-14";

/** The reading column. Carries the serif font variable for everything in it. */
export function StudyShell({ children }: { children: ReactNode }) {
  return (
    <article id={STUDY_ID} className={`${serif.variable} ${COLUMN}`}>
      {children}
    </article>
  );
}

/**
 * The same column for the list pages (UX Projects, Case Studies): a small
 * title, one grey line under it, then whatever the page lists.
 */
export function ListShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className={COLUMN}>
      <header>
        <h1 className="text-[1.375rem] font-semibold leading-tight tracking-[-0.01em] text-cream">
          {title}
        </h1>
        <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-paper-mid">
          {intro}
        </p>
      </header>
      {children}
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
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** What a study's outside link opens, said plainly. */
export function linkLabel(href: string): string {
  if (href.includes("figma.com")) return "Open in Figma";
  if (href.includes("drive.google.com")) return "Open in Drive";
  return "Visit site";
}

const BUTTON =
  "inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-[0.8125rem] font-medium transition-[opacity,border-color] sm:h-8";

type HeaderProps = {
  back: { href: string; label: string };
  /** Small mono line over the title. */
  tag: string;
  /** The title; may carry an Arabic form beside it. */
  title: ReactNode;
  /** Length of the title text: long sentences are set a step smaller. */
  titleLength: number;
  subtitle?: string;
  /** Left of the meta line: a date, a status. */
  meta: ReactNode;
  /** Tool names for the chips beside the meta. */
  stack?: string;
  /** The work's outside link, when it has one. */
  href?: string;
};

export function StudyHeader({
  back,
  tag,
  title,
  titleLength,
  subtitle,
  meta,
  stack,
  href,
}: HeaderProps) {
  return (
    <header>
      <Link
        href={back.href}
        className="-my-2 inline-flex items-center gap-2 py-2 text-[0.875rem] font-medium text-paper transition-colors hover:text-cream"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M9 14 4 9l5-5" />
          <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
        </svg>
        {back.label}
      </Link>

      <p className={`mt-10 text-paper-mid ${MONO}`}>{tag}</p>
      <h1
        className={`mt-3 font-serif tracking-[-0.01em] text-cream ${
          titleLength > 28
            ? "text-[2.125rem] leading-[1.08] sm:text-[2.625rem]"
            : "text-[2.75rem] leading-[1.05] sm:text-[3.25rem]"
        }`}
      >
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-4 text-[1.125rem] leading-[1.4] text-paper-mid sm:text-[1.25rem] sm:leading-[1.35]">
          {subtitle}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.875rem] text-paper-mid">
          {meta}
          {stack ? <ToolMarks stack={stack} chips /> : null}
        </div>
        <div className="flex flex-wrap gap-2.5">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} bg-cream text-ink hover:opacity-85`}
            >
              {linkLabel(href)}
              <ArrowOut />
            </a>
          ) : null}
          <Link
            href="/contact"
            className={`${BUTTON} border ${
              href
                ? "border-rule-strong bg-raised text-cream hover:border-paper"
                : "border-cream bg-cream text-ink hover:opacity-85"
            }`}
          >
            Let&apos;s Talk
          </Link>
        </div>
      </div>
      <hr className="mt-6 border-rule" />
    </header>
  );
}

/** A mono line under a frame (the cover's note). */
export function FrameNote({ children }: { children: ReactNode }) {
  return <p className={`mt-2.5 text-paper-mid ${MONO}`}>{children}</p>;
}

type Stat = { value: string; label: string };

/** The study's numbers in one outlined card, split by hairlines. */
export function StudyStats({ stats }: { stats: Stat[] }) {
  const n = stats.length;
  const cols =
    n === 5 ? "sm:grid-cols-6" : n === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <dl
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule ${cols}`}
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`flex flex-col bg-raised p-5 ${
            n === 5 ? (i < 2 ? "sm:col-span-3" : "sm:col-span-2") : ""
          } ${n % 2 === 1 && i === n - 1 ? "max-sm:col-span-2" : ""}`}
        >
          <dt className="order-2 mt-2 text-[0.8125rem] leading-[1.5] text-paper-mid">
            {stat.label}
          </dt>
          <dd className="font-serif text-[2.25rem] leading-none text-cream">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Role, timeline and the rest as ruled rows: label left, value right. */
export function StudyFacts({
  items,
}: {
  items: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="divide-y divide-rule border-y border-rule">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[5.5rem_1fr] gap-4 py-3 sm:grid-cols-[7rem_1fr]"
        >
          <dt className={`pt-[0.25rem] text-paper-dim ${MONO}`}>
            {item.label}
          </dt>
          <dd className="text-[0.875rem] leading-[1.6] text-paper">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

type PagerLink = { href: string; title: string };

function PagerCard({
  label,
  link,
  end,
}: {
  label: string;
  link: PagerLink;
  end?: boolean;
}) {
  return (
    <Link
      href={link.href}
      className={`block rounded-xl border border-rule bg-raised px-4 py-3.5 transition-colors hover:border-rule-strong ${
        end ? "sm:text-end" : ""
      }`}
    >
      <span className={`block text-paper-dim ${MONO}`}>{label}</span>
      <span className="mt-1 block truncate text-[0.875rem] font-medium text-cream">
        {link.title}
      </span>
    </Link>
  );
}

type PagerProps = {
  /** Accessible name, e.g. "More case studies". */
  label: string;
  previous?: PagerLink;
  next?: PagerLink;
  /** The list page, offered in place of a missing neighbour. */
  all: PagerLink;
};

/** Previous and next at the foot of a study. */
export function StudyPager({ label, previous, next, all }: PagerProps) {
  return (
    <nav aria-label={label} className="mt-20 grid gap-3 sm:grid-cols-2">
      <PagerCard
        label={previous ? "Previous" : "Back to"}
        link={previous ?? all}
      />
      <PagerCard label={next ? "Next" : "Back to"} link={next ?? all} end />
    </nav>
  );
}
