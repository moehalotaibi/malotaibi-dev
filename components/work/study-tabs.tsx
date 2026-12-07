"use client";

// A set of screens in one card: a segmented control picks the screen, the
// frame below shows it, and its title and description sit under the frame.
// Used for the long runs of same-sized screens (Diwan on the Mac), so six
// screenshots take the room of one. Arrow keys move between tabs.

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import Zoomable from "@/components/work/zoomable";
import type { CaseImage } from "@/lib/case-studies";

type Item = { image: CaseImage; label: string; title: string; body: string };

type Props = {
  items: Item[];
  /** next/image `sizes` for the frame. */
  sizes: string;
};

export default function StudyTabs({ items, sizes }: Props) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active];

  const select = (index: number, focus = false) => {
    setActive(index);
    const tab = tabs.current[index];
    if (!tab) return;
    if (focus) tab.focus({ preventScroll: true });
    // Keep the chosen tab in view when the row scrolls sideways (phones).
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <div className="rounded-xl border border-rule bg-raised p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Screens"
          onKeyDown={onKeyDown}
          className="flex min-w-0 gap-0.5 overflow-x-auto rounded-[0.625rem] bg-tint/[0.06] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((tab, i) => (
            <button
              key={tab.image.src}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-[0.8125rem] font-medium transition-colors max-sm:py-2 ${
                i === active
                  ? "bg-raised text-cream shadow-[0_1px_2px_rgb(0_0_0/0.08)] ring-1 ring-rule"
                  : "text-paper-mid hover:text-cream"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>
        <p
          className="shrink-0 font-mono text-[0.6875rem] tabular-nums text-paper-dim max-sm:hidden"
          aria-hidden="true"
        >
          {active + 1} / {items.length}
        </p>
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="mt-4"
      >
        <Zoomable
          key={item.image.src}
          src={item.image.src}
          alt={item.image.alt}
          width={item.image.width}
          height={item.image.height}
          radiusClassName="rounded-lg"
        >
          <div className="overflow-hidden rounded-lg border border-rule bg-ink">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              sizes={sizes}
              className="h-auto w-full"
            />
          </div>
        </Zoomable>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="text-[0.9375rem] font-semibold text-cream">
            {item.title}
          </h3>
          {item.label !== item.title ? (
            <p className="font-mono text-[0.6875rem] text-paper-mid">
              {item.label}
            </p>
          ) : null}
        </div>
        {/* Room for three lines, so the card keeps its height between tabs. */}
        <p className="mt-1.5 text-[0.875rem] leading-[1.65] text-paper-mid sm:min-h-[4.35rem]">
          {item.body}
        </p>
      </div>
    </div>
  );
}
