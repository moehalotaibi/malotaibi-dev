"use client";

// One row of the About lists (a job, a school) that opens: the row itself
// comes from row-parts, with a small arrow after the name. A click on the
// row or on the arrow opens the details under a hairline. The details stay
// in the page while closed (`inert`, zero height), so search engines and
// "find in page" still reach them.

import { useId, useState, type ReactNode } from "react";
import { RowHead } from "@/components/about/row-parts";

type Props = {
  title: string;
  subtitle: string;
  /** A green status chip after the name, e.g. the current job. */
  badge?: string;
  /** The right-hand lines: dates, then the place. */
  aside: (string | undefined)[];
  children: ReactNode;
};

export default function ExpandRow({
  title,
  subtitle,
  badge,
  aside,
  children,
}: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const lines = aside.filter((line): line is string => Boolean(line));

  return (
    <div>
      <div
        className="flex cursor-pointer items-start justify-between gap-3"
        onClick={() => setOpen((value) => !value)}
      >
        <RowHead
          title={title}
          subtitle={subtitle}
          badge={badge}
          lines={lines}
          action={
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={`${open ? "Hide" : "Show"} details for ${title}`}
              onClick={(event) => {
                event.stopPropagation();
                setOpen((value) => !value);
              }}
              className={`grid h-6 w-6 place-items-center rounded-md text-paper-mid transition-colors hover:bg-tint/[0.06] hover:text-cream ${
                open ? "bg-tint/[0.06] text-cream" : ""
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                  open ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          }
        />
      </div>

      <div
        id={panelId}
        inert={!open}
        className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="mt-4 space-y-4 border-t border-rule pt-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
