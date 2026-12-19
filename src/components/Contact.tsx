import { useEffect, useRef, useState } from "react";
import { profile } from "../data";
import { Container, buttonClass, cx } from "./ui";
import { ArrowRight } from "./icons";
import { motion } from "motion/react";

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
    <section id="contact" aria-labelledby="contact-title" className="pt-18 pb-14 md:pt-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-3xl bg-night px-7 py-12 md:px-16 md:py-14"
        >
          {/* Red corner shapes from the design. */}
          <div aria-hidden="true" className="absolute -top-20 -left-24 -z-10 size-36 md:-top-16 md:-left-20 md:size-56 rotate-[30deg] rounded-[48px] bg-accent" />
          <div aria-hidden="true" className="absolute -right-20 -bottom-24 -z-10 size-40 md:-right-16 md:-bottom-20 md:size-60 rotate-[30deg] rounded-[48px] bg-accent" />
          <div aria-hidden="true" className="absolute top-0 left-0 -z-10 h-full w-48 bg-gradient-to-r from-night/0 to-night" />

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:pl-24">
            <div>
              <p className="eyebrow">Let's talk</p>
              <h2 id="contact-title" className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-bold text-white">
                Got a project in mind?
              </h2>
              <p className="mt-3 max-w-[420px] text-[15px] text-white/70">
                I'm open to full-stack roles and freelance work. Email is the quickest way to reach me.
              </p>
              <p className={cx("mt-4 text-[15px] font-medium [overflow-wrap:anywhere] text-white", todo && "todo")}>{address}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:mr-16">
              <a href={`mailto:${address}`} className={buttonClass("solid")}>
                Email me <ArrowRight />
              </a>
              <button type="button" onClick={copy} className={buttonClass("outlineDark")}>
                {status === "copied" ? "Copied" : "Copy address"}
              </button>
            </div>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.6em] text-sm text-white/70 md:pl-24">
            {status === "copied" && "Email address copied."}
            {status === "failed" && "Couldn't copy. Select the address instead."}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
