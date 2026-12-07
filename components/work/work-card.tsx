// One piece of work as a compact card, for the UX Projects and Case Studies
// lists (home page and the two index pages). A framed cover inside the
// card, then the title with a short note on the right (a year, a status),
// two lines of description, and the tool marks. The whole card is one link.
//
// Server-safe: the hover is CSS only. WorkCardAll is the quiet last tile
// that leads to the full list.

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ToolMarks from "@/components/work/tool-marks";

// Two across in the 640px column of the index pages, three across in the
// home page's shell: never wider than about 360px from the sm breakpoint.
const SIZES =
  "(min-width: 1024px) 360px, (min-width: 640px) 46vw, calc(100vw - 3.5rem)";

const CARD =
  "group flex h-full flex-col rounded-xl border border-rule bg-raised p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-rule-strong hover:shadow-[0_14px_30px_-20px_rgb(0_0_0/0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

type Props = {
  href: string;
  title: string;
  /** Right of the title: a year, or a status. */
  aside: ReactNode;
  description: string;
  image?: {
    src: string;
    alt: string;
    /** Centre a logo on `bg` instead of filling the frame. */
    fit?: "contain";
    bg?: string;
  };
  /** Tool names for the marks, e.g. a project's `stack`. */
  stack?: string;
  /** Load the cover ahead of the rest (first row of an index page). */
  eager?: boolean;
};

export default function WorkCard({
  href,
  title,
  aside,
  description,
  image,
  stack,
  eager,
}: Props) {
  return (
    <Link href={href} className={CARD}>
      <div
        className="relative aspect-[16/9] overflow-hidden rounded-lg border border-rule bg-ink"
        style={image?.bg ? { background: image.bg } : undefined}
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={SIZES}
            preload={eager}
            className={
              image.fit === "contain"
                ? "object-contain p-[16%]"
                : "object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            }
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[0.9375rem] font-semibold leading-snug text-cream">
            {title}
          </h3>
          <div className="shrink-0 text-[0.75rem] text-paper-mid">{aside}</div>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[0.84375rem] leading-[1.5] text-paper-mid">
          {description}
        </p>
        {stack ? <ToolMarks stack={stack} className="mt-auto pt-4" /> : null}
      </div>
    </Link>
  );
}

/** The last tile of a home list: the way to the full list. */
export function WorkCardAll({
  href,
  label,
  note,
}: {
  href: string;
  label: string;
  /** Small mono line under the label, e.g. a count. */
  note: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full min-h-[10rem] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-rule-strong p-6 text-center transition-colors duration-200 hover:border-paper hover:bg-raised"
    >
      <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-cream">
        {label}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
      <span className="font-mono text-[0.6875rem] leading-[1.5] text-paper-mid">
        {note}
      </span>
    </Link>
  );
}
