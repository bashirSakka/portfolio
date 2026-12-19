import { profile } from "../data";
import { Button, Container, Placeholder } from "./ui";
import { ArrowDown, ArrowRight, MailIcon } from "./icons";
import Socials from "./Socials";
import { motion } from "motion/react";
import { fadeUp } from "./motion";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-tint">
      <Container className="relative grid items-end gap-10 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-10">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="pb-4 md:self-center md:pb-16"
        >
          <motion.p variants={fadeUp} className="eyebrow text-ink!">Hello, I'm</motion.p>
          <motion.h1 variants={fadeUp} id="hero-title" className="mt-3 text-[clamp(2.4rem,5.4vw,3.6rem)] leading-[1.08] font-bold tracking-[-0.01em]">
            {first} <span className="text-accent">{rest.join(" ")}</span>
            <span className="mt-1 block text-[clamp(1.5rem,3vw,2.1rem)] font-normal">{profile.role}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-[460px] text-[15px] text-body">{profile.intro}</motion.p>
          <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <li>
              <Button href="#projects">
                View my work <ArrowRight />
              </Button>
            </li>
            <li>
              <Button href="#contact" variant="outline">
                Hire me <MailIcon />
              </Button>
            </li>
          </motion.ul>
          <motion.div variants={fadeUp}>
            <Socials className="mt-8" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] md:mx-0 md:justify-self-end xl:mr-32"
        >
          {/* Red slanted shape behind the portrait, as in the design. */}
          <motion.div
            aria-hidden="true"
            initial={{ rotate: 0 }}
            animate={{ rotate: 10 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -inset-x-[6%] top-[4%] -bottom-6 -z-10 rounded-[40px] bg-accent"
          />
          {/* TODO: replace with <img src="/portrait.webp" alt={profile.name} width={420} height={500} /> (transparent cut-out works best). */}
          <Placeholder label="Portrait photo" className="relative aspect-[5/6] rounded-t-[32px] border-ink/20! bg-white!" />
          <p aria-hidden="true" className="absolute top-6 left-full ml-12 hidden whitespace-nowrap -rotate-12 font-script text-[28px] leading-[1.05] text-ink xl:block">
            Building
            <br />
            Useful
            <br />
            Software
            <span className="mt-1 block h-0.5 w-24 rounded bg-accent" />
          </p>
        </motion.div>

        <a href="#skills" className="absolute right-14 bottom-10 hidden flex-col items-center gap-2 text-[11px] text-muted no-underline hover:text-ink xl:flex">
          <span className="h-8 w-px bg-ink/20" />
          Scroll down
          <ArrowDown />
        </a>
      </Container>
    </section>
  );
}
