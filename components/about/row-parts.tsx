// The look of one row in the profile lists (a job, a school): the name in
// bold with an optional status chip, a grey second line, and on the right
// the dates and the place. Shared by the About page's opening rows and the
// home profile card's plain ones. No hooks: safe on both sides.

import type { ReactNode } from "react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "08.2024 – 04.2025" reads as "August 2024 – April 2025". */
export function longPeriod(period: string): string {
  return period.replace(
    /(\d{2})\.(\d{4})/g,
    (_, month: string, year: string) => `${MONTHS[Number(month) - 1]} ${year}`,
  );
}

/** The green chip after a name, e.g. the current job. */
export function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1 rounded-md bg-accent-green/10 px-2 py-1 text-xs leading-4 text-cream">
      <span
        className="h-2 w-2 rounded-full bg-accent-green motion-safe:animate-pulse"
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

type Props = {
  title: string;
  subtitle: string;
  badge?: string;
  /** The right-hand lines: dates, then the place. */
  lines: string[];
  /** A control after the name, e.g. the arrow that opens the row. */
  action?: ReactNode;
  heading?: "h3" | "h4";
};

/**
 * The two halves of a row. The parent lays them out:
 * `flex items-start justify-between gap-3`.
 */
export function RowHead({
  title,
  subtitle,
  badge,
  lines,
  action,
  heading: Heading = "h3",
}: Props) {
  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <Heading className="text-lg font-bold leading-7 text-cream">
            {title}
          </Heading>
          {badge ? <StatusBadge>{badge}</StatusBadge> : null}
          {action}
        </div>
        <p className="text-sm leading-5 text-paper-mid">{subtitle}</p>
        {/* Phones: the right-hand lines move under the role. */}
        <p className="mt-0.5 text-xs leading-5 text-paper-dim sm:hidden">
          {lines.join(" · ")}
        </p>
      </div>

      <div className="hidden min-w-[140px] shrink-0 flex-col text-right text-sm leading-5 text-paper-mid sm:flex">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </>
  );
}
