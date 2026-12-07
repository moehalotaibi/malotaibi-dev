"use client";

// The email in the About header: the address with a small copy icon after
// it. A click copies the address and the icon turns into a tick for two
// seconds. If the clipboard is not available nothing happens: the mail
// icon in the row below still opens a message.

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/contact/contact-icons";
import { site } from "@/lib/content";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: leave the icon as it is.
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy email address ${site.email}`}
      className="group inline-flex items-center gap-1.5 text-paper-mid transition-colors hover:text-cream"
    >
      <span aria-hidden="true">{site.email}</span>
      <span
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center ${
          copied ? "text-accent-green" : ""
        }`}
      >
        {copied ? (
          <CheckIcon className="h-4 w-4" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
