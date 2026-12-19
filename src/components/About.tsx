import { profile, stats } from "../data";
import { Button, Container, Heading, Placeholder, cx } from "./ui";
import { ArrowRight } from "./icons";
import { motion } from "motion/react";
import { Reveal } from "./motion";

export default function About() {
  const lead = stats[0];
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-white py-18 md:py-24">
      <Container className="grid items-center gap-14 md:grid-cols-2 md:gap-16">
        <Reveal className="relative mx-auto w-full max-w-[440px]">
          <div aria-hidden="true" className="absolute top-[12%] -right-5 -bottom-4 -z-0 w-1/2 rotate-6 rounded-[36px] bg-accent" />
          {/* TODO: replace with a working photo, e.g. <img src="/at-work.webp" alt="" className="aspect-[6/5] rounded-[36px] object-cover" /> */}
          <Placeholder label="Photo at work" className="relative aspect-[6/5] rounded-[36px] bg-tint!" />
          <p aria-hidden="true" className="absolute -top-8 -left-2 -rotate-12 font-script text-xl text-ink">
            Problem solver
          </p>
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className={cx("absolute -bottom-6 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card ring-1 ring-line", lead.todo && "todo")}>
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-accent text-xs font-bold text-white">
              {"</>"}
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold text-ink">{lead.value}</span>
              <span className="block text-xs text-muted">{lead.label}</span>
            </span>
          </motion.div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div aria-hidden="true" className="dots absolute -top-4 right-0 hidden h-16 w-20 md:block" />
          <Heading id="about-title" eyebrow="About me">
            I'm {profile.name}
            <span className="mt-1 block text-[clamp(1.3rem,2.4vw,1.7rem)] font-normal">{profile.role}</span>
          </Heading>
          <p className={cx("mt-5 max-w-[480px] text-[15px]", profile.about.todo && "todo")}>{profile.about.text}</p>
          <dl className="mt-8 grid max-w-[480px] grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className={cx(s.todo && "todo")}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-bold text-ink">{s.value}</dd>
                <dd className="text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <Button href="#contact" className="mt-8">
            Let's work together <ArrowRight />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
