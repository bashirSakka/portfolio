import { useEffect, useRef, useState } from "react";
import { profile } from "../data";
import { Section, buttonClass, cx } from "./ui";

export default function Contact() {
  const { address, todo } = profile.email;
  const [status, setStatus] = useState<"" | "copied" | "failed">("");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2500);
  };

  return (
    <Section
      id="contact"
      narrow
      className="pb-18 text-center md:pb-28"
      title={
        <>
          Let's <span className="gradient-text">work together</span>
        </>
      }
    >
      <p className="mt-5 text-[19px] text-muted">
        I'm open to full-stack roles and freelance work. Email is the quickest way to reach me.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-4">
        <a
          href={`mailto:${address}`}
          className={cx("text-[clamp(1.4rem,3.4vw,2.1rem)] font-semibold [overflow-wrap:anywhere] no-underline hover:underline", todo && "todo")}
        >
          {address}
        </a>
        <button type="button" onClick={copy} className={buttonClass("ghost")}>
          {status === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-2.5 min-h-[1.6em] text-[15px] text-muted">
        {status === "copied" && "Email address copied."}
        {status === "failed" && "Couldn't copy. Select the address instead."}
      </p>
    </Section>
  );
}
