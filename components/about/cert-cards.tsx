"use client";

// Certifications as small cards, two across: the title, then the issuer
// and year in grey. A card with a credential link opens it. Entries that
// share a `group` (the Tuwaiq courses, the workshop certificates) fold into
// one full-width card that opens on click, so the list stays short and
// nothing is lost.

import { useId, useState } from "react";
import { certifications, type Certification } from "@/lib/content";

const CARD = "rounded-xl border border-rule bg-raised";
const TITLE = "text-base font-semibold leading-tight text-cream";
const NOTE = "text-sm leading-5 text-paper-mid";

function ArrowOut() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-paper-dim transition-colors group-hover:text-cream"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function CertCard({ cert }: { cert: Certification }) {
  const text = (
    <div className="min-w-0 flex-1 space-y-0.5">
      <h3 className={TITLE}>{cert.title}</h3>
      <p className={NOTE}>
        {cert.issuer} · {cert.year}
      </p>
    </div>
  );
  if (!cert.href) {
    return <div className={`${CARD} h-full px-3 py-2.5`}>{text}</div>;
  }
  return (
    <a
      href={cert.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${CARD} group flex h-full items-center justify-between gap-3 px-3 py-2.5 transition-colors hover:border-rule-strong`}
    >
      {text}
      <ArrowOut />
    </a>
  );
}

/** "2026" when every member shares a year, else "2023 – 2026". */
function yearSpan(members: Certification[]) {
  const years = [...new Set(members.map((c) => c.year))].sort();
  return years.length === 1
    ? years[0]
    : `${years[0]} – ${years[years.length - 1]}`;
}

function GroupCard({
  name,
  members,
}: {
  name: string;
  members: Certification[];
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  // Every member of a group comes from one issuer: say it once, up top.
  const issuers = new Set(members.map((cert) => cert.issuer));
  const issuer = issuers.size === 1 ? members[0].issuer : null;

  return (
    <div className={CARD}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left"
      >
        <span className="min-w-0 flex-1 space-y-0.5">
          <span className={`block ${TITLE}`}>{name}</span>
          <span className={`block ${NOTE}`}>
            {issuer ? `${issuer} · ` : ""}
            {members.length} certificates · {yearSpan(members)}
          </span>
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 shrink-0 text-paper-mid transition-transform duration-200 motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={panelId}
        inert={!open}
        className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <ul className="grid gap-x-6 border-t border-rule px-3 py-1 sm:grid-cols-2">
            {members.map((cert) => (
              <li
                key={cert.title}
                className="flex items-baseline justify-between gap-3 py-1.5 text-sm leading-5"
              >
                <span className="font-medium text-cream">{cert.title}</span>
                <span className="shrink-0 text-paper-mid">{cert.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

type Row =
  | { kind: "cert"; cert: Certification }
  | { kind: "group"; name: string; members: Certification[] };

export default function CertCards() {
  // Walk in data order; a group card sits where its first member does.
  const rows: Row[] = [];
  const seen = new Set<string>();
  for (const cert of certifications) {
    if (!cert.group) {
      rows.push({ kind: "cert", cert });
    } else if (!seen.has(cert.group)) {
      seen.add(cert.group);
      rows.push({
        kind: "group",
        name: cert.group,
        members: certifications.filter((c) => c.group === cert.group),
      });
    }
  }

  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {rows.map((row) =>
        row.kind === "cert" ? (
          <li key={row.cert.title}>
            <CertCard cert={row.cert} />
          </li>
        ) : (
          <li key={`group-${row.name}`} className="sm:col-span-2">
            <GroupCard name={row.name} members={row.members} />
          </li>
        ),
      )}
    </ul>
  );
}
