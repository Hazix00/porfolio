"use client";

import { useRef, useState } from "react";

const EMAIL = "taoussi.hamza.dev@gmail.com";

type Dict = Record<string, string>;

export default function CopyEmail({ dict }: { dict: Dict }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus(dict["contact.emailCopied"]);
    } catch {
      setStatus(dict["contact.copyFailed"]);
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2500);
  };

  return (
    <>
      <button className="copy-email" type="button" onClick={copy}>
        <span className="copy-email-icon" aria-hidden="true">
          ⧉
        </span>
        <span>{dict["contact.copyEmail"]}</span>
      </button>
      <span className="copy-email-status" role="status" aria-live="polite">
        {status}
      </span>
    </>
  );
}