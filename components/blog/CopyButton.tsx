"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  text,
  label,
  className,
}: {
  /** Text to copy. Leave out to copy the address of the current page. */
  text?: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text ?? window.location.href.split("#")[0]);
      setCopied(true);
    } catch {
      // Clipboard blocked by the browser: leave the label unchanged.
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <button type="button" onClick={copy} className={className}>
      <Icon className="h-4 w-4" aria-hidden />
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
