"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="font-mono-label min-h-[44px] cursor-pointer rounded-[4px] border border-[var(--line-strong)] px-4 py-2 text-xs uppercase tracking-[0.06em] text-[var(--text)] transition-colors duration-200 hover:bg-[var(--surface)]"
    >
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
