"use client";

// The time in Riyadh right now, at the end of the Location row, so someone
// writing from another timezone can see whether it is the middle of the
// night there. Read from the visitor's clock and shown in Riyadh's zone.
// Empty on the server and until the page is live, so nothing is guessed.

import { useSyncExternalStore } from "react";

const RIYADH = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Riyadh",
});

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 10_000);
  return () => window.clearInterval(id);
}

const now = () => RIYADH.format(new Date());
const none = () => "";

export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, now, none);
  if (!time) return null;

  return (
    <span className="shrink-0 whitespace-nowrap text-sm leading-5 text-paper-mid">
      {time}
      <span className="hidden sm:inline"> local time</span>
    </span>
  );
}
