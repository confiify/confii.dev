import { useEffect, useState } from "react";

type Props = { value: string; label?: string };

export default function CopyButton({ value, label = "Copy" }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
  }

  return (
    <button
      className="copyButton"
      type="button"
      onClick={copy}
      aria-label={`${label}: ${value}`}
    >
      {copied ? "Copied" : label}
      <span className="srOnly" role="status" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
