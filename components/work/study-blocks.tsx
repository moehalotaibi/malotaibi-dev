// Content renderer for the study pages (case studies and project pages).
// One 640px reading column: paragraphs, serif headings, lists with bold
// lead-ins, and everything else as plain outlined frames and cards. Every
// screen keeps its natural proportions and opens full size on click.
//
// Server-compatible: the client pieces are the imported Zoomable (lightbox),
// StudyTabs (the tabbed screens card), BeforeAfter and MotionReveal.

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import MotionReveal from "@/components/motion/motion-reveal";
import { withArabic } from "@/components/work/arabic";
import BeforeAfter from "@/components/work/before-after";
import StudyTabs from "@/components/work/study-tabs";
import Zoomable from "@/components/work/zoomable";
import { imageSizes } from "@/lib/case-image-sizes";
import type {
  CaseBlock,
  CaseImage,
  CaseSection,
  CaseSectionItem,
  CaseTone,
} from "@/lib/case-studies";

// How wide each kind of figure renders, so next/image fetches the right
// rendition. The column is 640px from 720px up, the viewport less the
// gutters below that.
const SIZES = {
  full: "(min-width: 720px) 640px, calc(100vw - 2.5rem)",
  half: "(min-width: 720px) 314px, (min-width: 640px) calc(50vw - 2rem), calc(100vw - 2.5rem)",
  phone: "(min-width: 640px) 190px, 140px",
} as const;

// Phone exports already carry the device's corner radius; clip to the same
// proportion at any rendered size.
const PHONE_RADIUS = "rounded-[14.3%/6.6%]";

const TONE: Record<CaseTone, string> = {
  green: "text-accent-green",
  blue: "text-accent-blue",
  amber: "text-accent-amber",
  red: "text-accent-red",
};

const pad = (n: number) => String(n).padStart(2, "0");

const P = "text-[1rem] leading-[1.75] text-paper-mid";
const MONO = "font-mono text-[0.6875rem] leading-[1.5]";
const CARD = "rounded-xl border border-rule bg-raised";
const CELL_TITLE = "text-[0.875rem] font-semibold leading-snug text-cream";
const CELL_BODY = "text-[0.8125rem] leading-[1.6] text-paper-mid";

// ---------------------------------------------------------------- figures

const captionText = (image: CaseImage) =>
  [image.captionLead, image.caption].filter(Boolean).join(" ");

// A short label is set in mono, like a file name; a sentence is set in the
// text face so it stays easy to read.
const isSentence = (image: CaseImage) =>
  !!image.captionLead || captionText(image).length > 40;

type CaptionProps = {
  image: CaseImage;
  hint?: string;
  /** Set the caption as a sentence whatever its length (figure groups). */
  sentence?: boolean;
};

function FigureCaption({ image, hint, sentence }: CaptionProps) {
  const text = captionText(image);
  if (!text && !image.name) return null;
  if (text && (sentence || isSentence(image))) {
    return (
      <figcaption className="mt-2.5 text-[0.8125rem] leading-[1.6] text-paper-mid">
        {image.captionLead ? (
          <b className="font-semibold text-paper">{image.captionLead}</b>
        ) : null}
        {image.captionLead && image.caption ? " " : null}
        {image.caption}
      </figcaption>
    );
  }
  return (
    <figcaption
      className={`mt-2.5 flex justify-between gap-4 text-paper-mid ${MONO}`}
    >
      <span>{text || image.name}</span>
      {hint ? <span className="shrink-0 text-paper-dim">{hint}</span> : null}
    </figcaption>
  );
}

type FigureProps = {
  image: CaseImage;
  sizes?: string;
  /** Load ahead of the rest (the cover). */
  eager?: boolean;
  /** Set the caption as a sentence whatever its length. */
  sentence?: boolean;
};

/** A screen or board in a plain outlined frame, zoomable. */
export function Figure({
  image,
  sizes = SIZES.full,
  eager,
  sentence,
}: FigureProps) {
  // A cropped tile shows only the top of a long image. Say so when most of
  // it is hidden; the lightbox opens the whole thing.
  const hidesMost =
    !!image.crop && image.width / image.height < image.crop * 0.8;
  return (
    <figure>
      <Zoomable
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
      >
        <div className={`overflow-hidden ${CARD}`}>
          {image.crop ? (
            <div className="relative" style={{ aspectRatio: image.crop }}>
              <Image
                src={image.thumb ?? image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                preload={eager}
                className="object-cover object-top"
              />
              {hidesMost ? (
                <span
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-raised/90 to-transparent"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ) : (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={sizes}
              preload={eager}
              className="h-auto w-full"
            />
          )}
        </div>
      </Zoomable>
      <FigureCaption
        image={image}
        sentence={sentence}
        hint={hidesMost ? "opens the full page" : undefined}
      />
    </figure>
  );
}

/** A phone screen: just the device outline, with a short mono caption. */
function Phone({ image }: { image: CaseImage }) {
  const caption = [image.captionLead, image.caption].filter(Boolean).join(" ");
  return (
    <figure className="snap-start">
      <Zoomable
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        radiusClassName={PHONE_RADIUS}
      >
        <div
          className={`overflow-hidden border border-rule bg-ink ${PHONE_RADIUS}`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={SIZES.phone}
            className="h-auto w-full"
          />
        </div>
      </Zoomable>
      {caption ? (
        <figcaption className={`mt-2 text-center text-paper-mid ${MONO}`}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * A set of phone screens in one card. A swipeable row on phones; a grid
 * from the sm breakpoint up, so nothing hides off to the side on a laptop.
 */
function PhonesCard({ label, images }: { label?: string; images: CaseImage[] }) {
  const n = images.length;
  const cols =
    n % 5 === 0
      ? "sm:grid-cols-5"
      : n % 4 === 0
        ? "sm:grid-cols-4"
        : n % 3 === 0
          ? "sm:grid-cols-3"
          : "sm:grid-cols-4";
  return (
    <div role="group" aria-label={label} className={CARD}>
      {label ? (
        <div className="flex items-baseline justify-between gap-4 px-5 pt-4">
          <p className="text-[0.9375rem] font-medium text-cream">{label}</p>
          <p className={`shrink-0 text-paper-dim ${MONO}`}>{n} screens</p>
        </div>
      ) : null}
      <div
        className={`grid snap-x snap-mandatory scroll-ps-5 auto-cols-[8.75rem] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain p-5 sm:auto-cols-auto sm:grid-flow-row sm:overflow-visible ${cols} ${
          label ? "pt-4" : ""
        }`}
      >
        {images.map((image) => (
          <Phone key={image.src} image={image} />
        ))}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ cards

type CellGridProps = {
  items: CaseSectionItem[];
  cols: 2 | 3;
  /** Print 01, 02, 03 over each title. */
  numbered?: boolean;
};

/**
 * Short titled notes in one outlined card, split by hairlines. The last
 * cell stretches over whatever the last row leaves empty.
 */
function CellGrid({ items, cols, numbered }: CellGridProps) {
  const rest = items.length % cols;
  const empty = rest === 0 ? 0 : cols - rest;
  const lastSpan =
    empty === 2 ? "sm:col-span-3" : empty === 1 ? "sm:col-span-2" : "";
  const Tag = numbered ? "ol" : "div";
  const Cell = numbered ? "li" : "div";
  return (
    <Tag
      className={`grid gap-px overflow-hidden rounded-xl border border-rule bg-rule ${
        cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {items.map((item, i) => (
        <Cell
          key={item.title}
          className={`bg-raised p-5 ${i === items.length - 1 ? lastSpan : ""}`}
        >
          {numbered ? (
            <span
              className={`mb-3 block tabular-nums text-paper-dim ${MONO}`}
              aria-hidden="true"
            >
              {pad(i + 1)}
            </span>
          ) : null}
          <h3 className={CELL_TITLE}>{item.title}</h3>
          <p className={`mt-1.5 ${CELL_BODY}`}>{item.body}</p>
        </Cell>
      ))}
    </Tag>
  );
}

/** Title and text pairs as ruled rows: label left, text right. */
function RowsCard({ items }: { items: CaseSectionItem[] }) {
  // Short titles sit in a left column; long ones go above their text.
  const compact = items.every((item) => item.title.length <= 24);
  return (
    <dl className={`divide-y divide-rule overflow-hidden ${CARD}`}>
      {items.map((item) => (
        <div
          key={item.title}
          className={`px-5 py-4 ${
            compact ? "sm:grid sm:grid-cols-[10rem_1fr] sm:gap-5" : ""
          }`}
        >
          <dt className={CELL_TITLE}>{item.title}</dt>
          <dd className={`${CELL_BODY} ${compact ? "max-sm:mt-1" : "mt-1"}`}>
            {item.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A numbered list. Titles that end a sentence run into their text. */
function NumberedList({ items }: { items: CaseSectionItem[] }) {
  return (
    <ol className="list-decimal space-y-2.5 ps-5 marker:text-paper-dim">
      {items.map((item) => {
        const inline = /[.?!:]$/.test(item.title);
        return (
          <li key={item.title} className={`ps-1.5 ${P}`}>
            <strong
              className={`font-semibold text-paper ${inline ? "" : "block"}`}
            >
              {item.title}
            </strong>
            {inline ? " " : null}
            {item.body}
          </li>
        );
      })}
    </ol>
  );
}

/** Pull-quotes: the line itself, then who said it. */
function PullQuotes({ items }: { items: CaseSectionItem[] }) {
  return (
    <div className="space-y-7">
      {items.map((item) => (
        <figure key={item.title} className="border-s-2 border-rule-strong ps-5">
          <blockquote className="font-serif text-[1.5rem] leading-[1.25] text-cream">
            {item.title}
          </blockquote>
          <figcaption className={`mt-2.5 text-paper-mid ${MONO}`}>
            {item.body}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// ----------------------------------------------------------------- blocks

function Block({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "prose":
      return (
        <div className="space-y-4">
          {block.paragraphs.map((paragraph, i) => (
            <p
              key={paragraph}
              className={`text-[1rem] leading-[1.75] ${
                block.lead && i === 0 ? "text-paper" : "text-paper-mid"
              }`}
            >
              {withArabic(paragraph)}
            </p>
          ))}
        </div>
      );

    case "heading":
      return (
        <>
          <h3 className="font-serif text-[1.625rem] leading-[1.15] text-cream">
            {block.text}
          </h3>
          {block.note ? <p className={`mt-2 ${P}`}>{block.note}</p> : null}
        </>
      );

    case "rows":
      return <NumberedList items={block.items} />;

    case "question":
      return (
        <figure className="border-s-2 border-cream ps-5">
          <figcaption className={`text-paper-mid ${MONO}`}>
            {block.label}
          </figcaption>
          <p className="mt-2 font-serif text-[1.625rem] leading-[1.2] text-cream">
            {block.text}
          </p>
        </figure>
      );

    case "quotes": {
      const rest = block.items.length % 2;
      return (
        <div className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
          {block.items.map((item, i) => (
            <figure
              key={item.who}
              className={`bg-raised p-5 ${
                rest && i === block.items.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <blockquote className="text-[0.9375rem] leading-[1.55] text-paper">
                {`“${item.quote}”`}
              </blockquote>
              <figcaption className={`mt-3 text-paper-mid ${MONO}`}>
                {item.who}
              </figcaption>
            </figure>
          ))}
        </div>
      );
    }

    case "figure":
      return <Figure image={block.image} />;

    case "figures": {
      // One caption style for the whole group.
      const sentence = block.images.some(isSentence);
      return (
        <div className="grid items-start gap-x-3 gap-y-6 sm:grid-cols-2">
          {block.images.map((image) => (
            <Figure
              key={image.src}
              image={image}
              sizes={SIZES.half}
              sentence={sentence}
            />
          ))}
        </div>
      );
    }

    case "cards":
      return <CellGrid items={block.items} cols={2} numbered={block.numbered} />;

    case "notes":
      return <CellGrid items={block.items} cols={3} />;

    case "swatches":
      return (
        <ul className="grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
          {block.items.map((swatch) => (
            <li key={swatch.name} className="flex gap-4 bg-raised p-5">
              <span
                className="h-11 w-11 shrink-0 rounded-lg border border-rule"
                style={{ background: swatch.hex }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="flex items-baseline gap-2.5">
                  <span className={CELL_TITLE}>{swatch.name}</span>
                  <span className={`text-paper-mid ${MONO}`}>{swatch.hex}</span>
                </p>
                <p className={`mt-1 ${CELL_BODY}`}>{swatch.use}</p>
              </div>
            </li>
          ))}
        </ul>
      );

    case "screens":
      return <StudyTabs items={block.items} sizes={SIZES.full} />;

    case "steps":
      return <CellGrid items={block.items} cols={3} numbered />;

    case "table":
      return (
        <div className={`divide-y divide-rule overflow-hidden ${CARD}`}>
          {block.rows.map((row) => (
            <div key={row.name} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className={CELL_TITLE}>
                  <span className="sr-only">{block.columns[0]}: </span>
                  {row.name}
                </h3>
                <p
                  className={`inline-flex items-center gap-2 text-[0.8125rem] font-semibold ${TONE[row.tone]}`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-current"
                    aria-hidden="true"
                  />
                  <span className="sr-only">{block.columns[1]}: </span>
                  {row.needs}
                </p>
              </div>
              <dl className="mt-3 grid gap-x-4 gap-y-1.5 sm:grid-cols-[6.5rem_1fr]">
                <dt className={`text-paper-dim sm:pt-[0.2rem] ${MONO}`}>
                  {block.columns[2]}
                </dt>
                <dd className={CELL_BODY}>{row.examples}</dd>
                <dt
                  className={`text-paper-dim max-sm:mt-1.5 sm:pt-[0.2rem] ${MONO}`}
                >
                  {block.columns[3]}
                </dt>
                <dd className={CELL_BODY}>{row.how}</dd>
              </dl>
            </div>
          ))}
        </div>
      );

    case "callout":
      return (
        <div className="rounded-xl border border-rule bg-tint/[0.04] p-5">
          <h3 className="text-[0.9375rem] font-semibold text-cream">
            {block.title}
          </h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {block.items.map((item) => (
              <p key={item.title} className={CELL_BODY}>
                <b className="mb-1 block text-[0.875rem] font-semibold text-cream">
                  {item.title}
                </b>
                {item.body}
              </p>
            ))}
          </div>
        </div>
      );

    case "split": {
      // The wide screen and its phone screens share one row at the same
      // height: each takes a share of the width equal to its own ratio.
      const phones = block.phones ?? [];
      return (
        <>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-3">
            <div
              className="min-w-0 sm:[flex:var(--share)_1_0%]"
              style={
                {
                  "--share": block.image.width / block.image.height,
                } as CSSProperties
              }
            >
              <Figure image={block.image} />
            </div>
            {phones.length > 0 ? (
              <div className="flex gap-3 sm:contents">
                {phones.map((image) => (
                  <div
                    key={image.src}
                    className="w-32 min-w-0 sm:w-auto sm:[flex:var(--share)_1_0%]"
                    style={
                      {
                        "--share": image.width / image.height,
                      } as CSSProperties
                    }
                  >
                    <Phone image={image} />
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          {block.aside ? (
            <div className={`mt-5 p-5 ${CARD}`}>
              <h3 className={CELL_TITLE}>{block.aside.title}</h3>
              <p className={`mt-1.5 ${CELL_BODY}`}>{block.aside.body}</p>
            </div>
          ) : null}
        </>
      );
    }

    case "tabs":
      return <CellGrid items={block.items} cols={3} />;

    case "phones":
      return <PhonesCard label={block.label} images={block.images} />;

    case "next":
      return <CellGrid items={block.items} cols={3} numbered />;
  }
}

// Vertical rhythm: text hugs what it introduces, a sub-heading opens a new
// beat, frames and cards sit a full step below.
const GAP: Partial<Record<CaseBlock["type"], string>> = {
  prose: "mt-4",
  rows: "mt-5",
  heading: "mt-11",
};

function Blocks({ blocks }: { blocks: CaseBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        const gap = GAP[block.type] ?? "mt-7";
        // Blocks are static per study; position is a stable identity.
        const key = `${block.type}-${i}`;
        // Text is there at once; frames and cards rise in as they arrive.
        if (block.type === "prose" || block.type === "heading") {
          return (
            <div key={key} className={gap}>
              <Block block={block} />
            </div>
          );
        }
        return (
          <MotionReveal key={key} y={10} className={gap}>
            <Block block={block} />
          </MotionReveal>
        );
      })}
    </>
  );
}

// --------------------------------------------------- older study sections

type OldImage = NonNullable<CaseSection["images"]>[number];

// Used only when an image is missing from lib/case-image-sizes.ts.
const FALLBACK: Record<NonNullable<OldImage["ratio"]>, [number, number]> = {
  video: [1600, 900],
  wide: [1600, 1000],
  board: [1600, 1200],
  square: [1200, 1200],
  tall: [1200, 1500],
  phone: [810, 1761],
};

function toCaseImage(image: OldImage): CaseImage {
  const [width, height] =
    imageSizes[image.src] ?? FALLBACK[image.ratio ?? "phone"];
  const tall = height / width > 1.3;
  const isPhone = tall && width <= 1000 && width / height > 0.4;
  return {
    src: image.src,
    alt: image.alt,
    width,
    height,
    // A long board shows its top in the column and opens whole on click.
    ...(tall && !isPhone ? { crop: 5 / 4 } : null),
  };
}

const isPhoneShot = (image: CaseImage) =>
  !image.crop && image.height / image.width > 1.3;

/** Screens of an older study: phones gather into cards, boards stand alone. */
function OldImages({ images }: { images: OldImage[] }) {
  const groups: (CaseImage | CaseImage[])[] = [];
  for (const image of images.map(toCaseImage)) {
    const last = groups[groups.length - 1];
    if (isPhoneShot(image)) {
      if (Array.isArray(last)) last.push(image);
      else groups.push([image]);
    } else {
      groups.push(image);
    }
  }
  return (
    <>
      {groups.map((group) =>
        Array.isArray(group) ? (
          <MotionReveal key={group[0].src} y={10} className="mt-7">
            <PhonesCard images={group} />
          </MotionReveal>
        ) : (
          <MotionReveal key={group.src} y={10} className="mt-7">
            <Figure image={group} />
          </MotionReveal>
        ),
      )}
    </>
  );
}

/** Sections whose item titles are quotations (curly or straight). */
const QUOTE_START = /^[“”‘’"']/;

function OldItems({ section }: { section: CaseSection }) {
  const items = section.items;
  if (!items?.length) return null;
  let body: ReactNode;
  if (items.every((item) => QUOTE_START.test(item.title))) {
    body = <PullQuotes items={items} />;
  } else if (section.numbered) {
    body = <NumberedList items={items} />;
  } else {
    body = <RowsCard items={items} />;
  }
  return <div className={section.numbered ? "mt-5" : "mt-7"}>{body}</div>;
}

// ---------------------------------------------------------------- section

type SectionProps = {
  section: CaseSection;
  /** Zero-based position within the study: the number over the heading. */
  index: number;
};

/** One section of a study: number and kicker, serif heading, content. */
export default function StudySection({ section, index }: SectionProps) {
  return (
    <section aria-labelledby={section.id} className="mt-16">
      <p className={`flex gap-2.5 text-paper-dim ${MONO}`}>
        <span className="tabular-nums" aria-hidden="true">
          {pad(index + 1)}
        </span>
        {section.kicker ? (
          <span className="text-paper-mid">{section.kicker}</span>
        ) : null}
      </p>
      <h2
        id={section.id}
        className="mt-2 scroll-mt-28 font-serif text-[2rem] leading-[1.1] tracking-[-0.01em] text-cream"
      >
        {section.title}
      </h2>

      <div className="mt-4 [&>*:first-child]:mt-0">
        {section.intro ? <p className={P}>{section.intro}</p> : null}
        <OldItems section={section} />
        {section.images ? <OldImages images={section.images} /> : null}
        {section.beforeAfter ? (
          <MotionReveal y={10} className="mt-7">
            <div className={`overflow-hidden ${CARD}`}>
              <BeforeAfter
                before={section.beforeAfter.before}
                after={section.beforeAfter.after}
              />
            </div>
            <p className={`mt-2.5 text-paper-mid ${MONO}`}>drag to compare</p>
          </MotionReveal>
        ) : null}
        {section.blocks ? <Blocks blocks={section.blocks} /> : null}
      </div>
    </section>
  );
}
