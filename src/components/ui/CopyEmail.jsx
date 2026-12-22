import { useState, useRef, useEffect } from "react";
import { Copy, Check } from "lucide-react";

import { profile } from "../../data/profile";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);

      setCopied(true);

      clearTimeout(timer.current);

      timer.current = setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {
      window.prompt("Copy email address:", profile.email);
    }
  }

  return (
    <button
      className="button button-secondary"
      onClick={copy}
      aria-live="polite"
    >
      {copied ? <Check size={17} /> : <Copy size={17} />}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
