"use client";

// The email in the About header: the address with a small copy icon after
// it. A click copies the address and the icon turns into a tick for two
// seconds. If the clipboard is not available nothing happens: the mail
// icon in the row below still opens a message.

import { CheckIcon, CopyIcon } from "@/components/contact/contact-icons";
import { site } from "@/lib/content";
import { useCopied } from "@/lib/use-copied";

export default function CopyEmail() {
  const [copied, copy] = useCopied(site.email);

  return (
    <button
      type="button"
      onClick={copy}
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
