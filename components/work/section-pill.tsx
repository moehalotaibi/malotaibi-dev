"use client";

// The pill at the bottom of a study page: it names the section being read
// and a ring fills as the page scrolls. Clicking it opens the list of
// sections to jump to. It replaces the top progress bar and the floating
// Visit pill on these pages; the study's own link sits at the foot of the
// list instead.
//
// One scroll listener, throttled to a frame. The ring is written straight
// to the SVG, so scrolling does not re-render React; state only changes
// when the section or the visibility does.

import { useEffect, useId, useRef, useState } from "react";

type Section = { id: string; title: string };

type Props = {
  /** id of the element whose scroll the ring measures (the article). */
  targetId: string;
  sections: Section[];
  /** The study's external link, offered at the foot of the list. */
  link?: { href: string; label: string };
};

const RADIUS = 9;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const pad = (n: number) => String(n).padStart(2, "0");

export default function SectionPill({ targetId, sections, link }: Props) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const viewport = window.innerHeight;
      // The section whose heading last crossed the upper part of the screen.
      let current = 0;
      for (let i = 0; i < sections.length; i++) {
        const heading = document.getElementById(sections[i].id);
        if (heading && heading.getBoundingClientRect().top <= viewport * 0.4) {
          current = i;
        }
      }
      const total = Math.max(1, rect.height - viewport);
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      if (ring.current) {
        ring.current.style.strokeDashoffset = String(
          CIRCUMFERENCE * (1 - progress),
        );
      }
      setActive(current);
      // Hidden over the hero, and again once the article has been read.
      setVisible(rect.top < -200 && rect.bottom > viewport * 0.9);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [targetId, sections]);

  const isOpen = open && visible;

  // Close on Escape or a click outside the pill.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  const go = (id: string) => {
    setOpen(false);
    const heading = document.getElementById(id);
    if (!heading) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    heading.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const title = sections[active]?.title ?? "";

  return (
    <div
      inert={!visible}
      className={`pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:bottom-5 ${
        visible ? "" : "translate-y-3 opacity-0"
      }`}
    >
      <div
        ref={root}
        className={`relative w-[17.5rem] max-w-full ${
          visible ? "pointer-events-auto" : ""
        }`}
      >
        {isOpen ? (
          <div
            id={panelId}
            className="absolute inset-x-0 bottom-full mb-2 overflow-hidden rounded-2xl bg-cream text-ink shadow-[0_16px_40px_-12px_rgb(0_0_0/0.5)]"
          >
            <ol
              data-lenis-prevent
              className="max-h-[min(58vh,23rem)] overflow-y-auto overscroll-contain p-1.5"
            >
              {sections.map((section, i) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => go(section.id)}
                    aria-current={i === active ? "true" : undefined}
                    className={`flex w-full items-baseline gap-3 rounded-lg px-3 py-2 text-left text-[0.8125rem] leading-snug transition-colors hover:bg-ink/10 ${
                      i === active ? "bg-ink/10 font-semibold" : "font-medium"
                    }`}
                  >
                    <span
                      className="font-mono text-[0.6875rem] font-normal tabular-nums opacity-60"
                      aria-hidden="true"
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="min-w-0 flex-1">{section.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            {link ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border-t border-ink/15 px-[1.125rem] py-3 text-[0.8125rem] font-semibold transition-colors hover:bg-ink/10"
              >
                {link.label}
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
              </a>
            ) : null}
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          aria-label={`Sections. Now reading: ${title}`}
          className="flex h-11 w-full items-center gap-3 rounded-full bg-cream pe-2.5 ps-4 text-ink shadow-[0_10px_28px_-10px_rgb(0_0_0/0.55)] transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
            aria-hidden="true"
          />
          <span className="min-w-0 flex-1 truncate text-left text-[0.8125rem] font-semibold">
            {title}
          </span>
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 shrink-0 -rotate-90"
            fill="none"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r={RADIUS}
              stroke="currentColor"
              opacity="0.25"
            />
            <circle
              ref={ring}
              cx="12"
              cy="12"
              r={RADIUS}
              stroke="currentColor"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE}
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
