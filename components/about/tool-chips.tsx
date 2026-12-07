// The small dashed chips on the About page: a tool or a method, with its
// logo or a drawn icon in front where there is one. Two forms. With names
// (the Toolkit): icon, then the name. Compact (the chips inside a job or
// a school): the icon alone, and the chip opens to the name on hover, on
// keyboard focus, or on a tap. Server-safe.

import {
  TOOL_MARKS,
  ToolGlyph,
  type ToolMark,
} from "@/components/work/tool-marks";

// The work cards' marks plus the ones only the About page names.
const MARKS: Record<string, ToolMark> = {
  ...TOOL_MARKS,
  Framer: { brand: "framer" },
  Photoshop: { img: "/tech/photoshop.svg" },
  Illustrator: { img: "/tech/illustrator.svg" },
  "After Effects": { img: "/tech/aftereffects.svg" },
  "Premiere Pro": { img: "/tech/premierepro.svg" },
  // No logo file for InDesign: the lettered square in its own colours.
  InDesign: { adobe: "Id", bg: "#49021f", fg: "#ff3366" },
  "Microsoft Office": { tiles: ["#f25022", "#7fba00", "#00a4ef", "#ffb900"] },
  // No logo available for Spline: a cube, for a 3D tool.
  Spline: { icon: "cube" },
  HTML: { img: "/tech/html5.svg" },
  CSS: { img: "/tech/css3.svg" },
  JavaScript: { img: "/tech/javascript.svg" },
  "UI/UX Design": { icon: "pen" },
  Wireframing: { icon: "layout" },
  "User Research": { icon: "search" },
  "User Personas": { icon: "user" },
  "Usability Testing": { icon: "check" },
  "Information Architecture": { icon: "sitemap" },
  "Motion Graphics": { icon: "film" },
  Marketing: { icon: "megaphone" },
  Communication: { icon: "chat" },
  Business: { icon: "briefcase" },
  Strategy: { icon: "target" },
};

const CHIP =
  "inline-flex items-center rounded-md border border-dashed border-rule-strong bg-raised px-2 py-1 text-sm font-medium leading-5 text-cream";
// The name stays in the page (screen readers read it) at zero width, and
// grows out when the chip is hovered, focused or tapped.
const HIDDEN_NAME =
  "max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out motion-reduce:transition-none group-hover/chip:ms-1.5 group-hover/chip:max-w-48 group-hover/chip:opacity-100 group-focus/chip:ms-1.5 group-focus/chip:max-w-48 group-focus/chip:opacity-100";

type Props = {
  names: readonly string[];
  /** Icons only; each chip opens to its name on hover, focus or tap. */
  compact?: boolean;
};

export default function ToolChips({ names, compact }: Props) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => {
        const mark = MARKS[name];
        if (!compact) {
          return (
            <li key={name} className={`${CHIP} gap-1.5`}>
              {mark ? <ToolGlyph mark={mark} size="h-4 w-4" /> : null}
              {name}
            </li>
          );
        }
        return (
          <li
            key={name}
            tabIndex={0}
            className={`${CHIP} group/chip cursor-default transition-colors hover:border-paper-dim`}
          >
            <span className="grid h-5 w-4 shrink-0 place-items-center">
              {mark ? (
                <ToolGlyph mark={mark} size="h-4 w-4" />
              ) : (
                // A name with no mark yet: its first letter, not a made-up icon.
                <span
                  className="text-xs font-semibold text-paper-mid"
                  aria-hidden="true"
                >
                  {name.charAt(0)}
                </span>
              )}
            </span>
            <span className={HIDDEN_NAME}>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
