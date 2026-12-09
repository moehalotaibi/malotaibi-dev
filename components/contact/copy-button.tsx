"use client";

// The small copy button at the end of a contact row (the email, the phone
// number). The icon turns into a green tick for two seconds. It sits above
// the row's own link, so it is a separate, keyboard-reachable control.

import { useCopied } from "@/lib/use-copied";
import { CheckIcon, CopyIcon } from "./contact-icons";

export default function CopyButton({
  text,
  label,
}: {
  /** What lands on the clipboard. */
  text: string;
  /** For screen readers: "Copy email address ...". */
  label: string;
}) {
  const [copied, copy] = useCopied(text);

  return (
    <button
      type="button"
      onClick={copy}
      title={copied ? "Copied" : "Copy"}
      aria-label={label}
      className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-md transition-colors hover:bg-tint/[0.07] hover:text-cream ${
        copied ? "text-accent-green" : "text-paper-mid"
      }`}
    >
      {copied ? (
        <CheckIcon className="h-4 w-4" />
      ) : (
        <CopyIcon className="h-4 w-4" />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
