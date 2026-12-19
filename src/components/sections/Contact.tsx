import { motion } from "motion/react";
import { LuArrowRight } from "react-icons/lu";
import { profile, sectionInfo } from "../../data";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { cx } from "../../lib/cx";
import { ease, revealViewport } from "../../lib/motion";
import { buttonClass } from "../ui/Button";
import Container from "../ui/Container";

/** Dark "Got a project in mind?" band with red corner shapes, an email button and a copy button. */
export default function Contact() {
  const { address, todo } = profile.email;
  const { status, copy } = useCopyToClipboard();
  const { eyebrow, title, intro } = sectionInfo("contact");

  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-18 pb-14 md:pt-24">
      <Container>
        {/* The whole band scales up slightly as it comes into view. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={revealViewport}
          transition={{ duration: 0.6, ease }}
          className="relative isolate overflow-hidden rounded-3xl bg-night px-7 py-12 md:px-16 md:py-14"
        >
          {/* Red corner shapes from the design: smaller on phones so they don't cover the text. */}
          <div aria-hidden="true" className="absolute -top-20 -left-24 -z-10 size-36 rotate-[30deg] rounded-[48px] bg-accent md:-top-16 md:-left-20 md:size-56" />
          <div aria-hidden="true" className="absolute -right-20 -bottom-24 -z-10 size-40 rotate-[30deg] rounded-[48px] bg-accent md:-right-16 md:-bottom-20 md:size-60" />
          {/* Fades the left shape into the band. */}
          <div aria-hidden="true" className="absolute top-0 left-0 -z-10 h-full w-48 bg-gradient-to-r from-night/0 to-night" />

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:pl-24">
            <div>
              {eyebrow && <p className="eyebrow">{eyebrow}</p>}
              <h2 id="contact-title" className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-bold text-white">
                {title}
              </h2>
              {intro && <p className="mt-3 max-w-[420px] text-[15px] text-white/70">{intro}</p>}
              <p className={cx("mt-4 text-[15px] font-medium [overflow-wrap:anywhere] text-white", todo && "todo")}>{address}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:mr-16">
              <a href={`mailto:${address}`} className={buttonClass("solid")}>
                Email me <LuArrowRight aria-hidden className="size-4" />
              </a>
              <button type="button" onClick={() => copy(address)} className={buttonClass("outlineDark")}>
                {status === "copied" ? "Copied" : "Copy address"}
              </button>
            </div>
          </div>

          {/* Announces the copy result to screen readers; also shown as small text. */}
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.6em] text-sm text-white/70 md:pl-24">
            {status === "copied" && "Email address copied."}
            {status === "failed" && "Couldn't copy. Select the address instead."}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
