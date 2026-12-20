import { useEffect, useRef, useState } from "react";

export type CopyStatus = "" | "copied" | "failed";

/**
 * Copies text to the clipboard and reports the result for a few seconds.
 *
 * Usage:
 *   const { status, copy } = useCopyToClipboard();
 *   <button onClick={() => copy(email)}>{status === "copied" ? "Copied" : "Copy"}</button>
 */
export function useCopyToClipboard(resetAfterMs = 2500) {
  const [status, setStatus] = useState<CopyStatus>("");
  const timer = useRef<number>(undefined);

  // Clear the pending reset if the component unmounts.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      // Clipboard can be blocked (insecure context, permissions); let the UI say so.
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), resetAfterMs);
  };

  return { status, copy };
}
