"use client";

// Copy a string to the clipboard and report "copied" for two seconds, for
// the small copy buttons (the email on About, the email card on Contact).
// If the clipboard is not available nothing happens.

import { useCallback, useEffect, useRef, useState } from "react";

export function useCopied(text: string): [boolean, () => Promise<void>] {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: leave the button as it is.
    }
  }, [text]);

  return [copied, copy];
}
