// Small marks for the tools and methods behind a piece of work: a real logo
// where there is one, a drawn icon for a method. Two sizes: bare 16px marks
// for the work cards, outlined chips for a study's header. Server-safe.
//
// A name with no mark (a market, a platform) is skipped rather than given
// a made-up icon; the full list still reads out to screen readers.

import { Brand, UI, type UIIconName } from "@/components/icons";
import type { BrandSlug } from "@/lib/content";

export type ToolMark =
  | { img: string }
  | { brand: BrandSlug }
  | { icon: UIIconName }
  | { glyph: string }
  // An Adobe-style lettered square, for an app with no logo file.
  | { adobe: string; bg: string; fg: string }
  // Four small squares, two by two (Microsoft's mark).
  | { tiles: readonly [string, string, string, string] };

type Mark = ToolMark;

export const TOOL_MARKS: Record<string, Mark> = {
  Figma: { img: "/tech/figma.svg" },
  SwiftUI: { brand: "swift" },
  Xcode: { brand: "xcode" },
  "Claude Code": { brand: "claude" },
  Miro: { brand: "miro" },
  Tauri: { brand: "tauri" },
  React: { img: "/tech/react.svg" },
  TypeScript: { img: "/tech/typescript.svg" },
  Python: { brand: "python" },
  "Claude Agent SDK": { brand: "claude" },
  "Design Systems": { icon: "stack" },
  Prototyping: { icon: "pointer" },
  "UX Research": { icon: "search" },
  "Design Thinking": { icon: "bulb" },
  "Web Design": { icon: "layout" },
  "Web Development": { icon: "code" },
  "Logo Design": { icon: "pen" },
  // The letter ain: right-to-left work.
  "Arabic RTL": { glyph: "ع" },
};

/** Splits "Figma, Prototyping" or "iOS · Figma" into names. */
function names(stack: string): string[] {
  return stack
    .split(/[,·]/)
    .map((name) => name.trim())
    .filter(Boolean);
}

export function ToolGlyph({ mark, size }: { mark: Mark; size: string }) {
  if ("tiles" in mark) {
    return (
      <span
        className={`${size} grid grid-cols-2 gap-px p-px`}
        aria-hidden="true"
      >
        {mark.tiles.map((colour) => (
          <span key={colour} style={{ background: colour }} />
        ))}
      </span>
    );
  }
  if ("adobe" in mark) {
    return (
      <span
        className={`${size} grid place-items-center rounded-[3px] text-[0.5625rem] font-bold leading-none`}
        style={{ background: mark.bg, color: mark.fg }}
        aria-hidden="true"
      >
        {mark.adobe}
      </span>
    );
  }
  if ("img" in mark) {
    // Self-hosted devicon SVG, same files as the tech-stack band.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={mark.img} alt="" className={size} draggable={false} />;
  }
  if ("brand" in mark) {
    return <Brand slug={mark.brand} className={size} colored />;
  }
  if ("icon" in mark) {
    return <UI name={mark.icon} className={`${size} text-paper-mid`} />;
  }
  return (
    <span
      lang="ar"
      className={`${size} grid place-items-center text-[0.875rem] font-semibold leading-none text-paper-mid`}
      aria-hidden="true"
    >
      {mark.glyph}
    </span>
  );
}

type Props = {
  /** Comma- or dot-separated names, e.g. a project's `stack`. */
  stack: string;
  /** Outlined squares (a study's header) instead of bare marks (cards). */
  chips?: boolean;
  className?: string;
};

export default function ToolMarks({ stack, chips, className = "" }: Props) {
  const known = names(stack).filter((name) => name in TOOL_MARKS);
  if (known.length === 0) return null;
  return (
    <ul
      aria-label="Tools and methods"
      className={`flex flex-wrap items-center ${chips ? "gap-1.5" : "gap-2.5"} ${className}`}
    >
      {known.map((name) => (
        <li
          key={name}
          title={name}
          className={
            chips
              ? "grid h-7 w-7 place-items-center rounded-md border border-rule bg-raised"
              : "grid place-items-center"
          }
        >
          <ToolGlyph
            mark={TOOL_MARKS[name]}
            size={chips ? "h-3.5 w-3.5" : "h-4 w-4"}
          />
          <span className="sr-only">{name}</span>
        </li>
      ))}
    </ul>
  );
}
