"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@/components/icons";

type CopyStatus = "idle" | "copied" | "error";

function legacyCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let succeeded = false;
  try {
    succeeded = document.execCommand("copy");
  } catch {
    succeeded = false;
  }

  document.body.removeChild(textarea);
  return succeeded;
}

function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => legacyCopy(text));
  }

  return Promise.resolve(legacyCopy(text));
}

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  async function handleCopy() {
    const copied = await copyText(email);
    setStatus(copied ? "copied" : "error");

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2200);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-paper/25 bg-paper/[0.06] px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-paper/60 hover:bg-paper/15"
      >
        {status === "copied" ? (
          <Check className="h-3.5 w-3.5 text-amber" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        {status === "copied"
          ? "Copied"
          : status === "error"
            ? "Copy failed"
            : "Copy"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied"
          ? "Email address copied to clipboard"
          : status === "error"
            ? "Could not copy the email address"
            : ""}
      </span>
    </>
  );
}
