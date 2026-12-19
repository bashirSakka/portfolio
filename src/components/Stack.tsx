import { stack } from "../data";
import { Button, Container, Heading } from "./ui";
import { ArrowRight } from "./icons";
import { motion } from "motion/react";
import { Stagger, fadeUp, hoverLift } from "./motion";

export default function Stack() {
  const main = stack.slice(0, 4);
  const more = stack.slice(4);
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-18 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_2fr] lg:items-center">
        <div>
          <Heading id="skills-title" eyebrow="My stack">
            Tools I ship with every week
          </Heading>
          <p className="mt-4 max-w-[340px] text-[15px]">
            One language across the web, the API and the database layer, plus Flutter when the product needs a mobile app.
          </p>
          <Button href="#projects" variant="outlineAccent" className="mt-7">
            See it in projects <ArrowRight />
          </Button>
        </div>

        <div>
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {main.map((s) => (
              <motion.li key={s.name} variants={fadeUp} {...hoverLift} className="group rounded-2xl bg-white p-5 shadow-card ring-1 ring-line">
                <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-ink text-sm font-bold text-white">
                  {s.mark}
                </span>
                <h3 className="mt-4 text-[15px] font-semibold">{s.name}</h3>
                <p className="text-xs text-muted">{s.use}</p>
                <span aria-hidden="true" className="mt-4 block h-1 w-10 rounded bg-accent transition-all duration-300 group-hover:w-16" />
              </motion.li>
            ))}
          </Stagger>
          <p className="mt-5 text-sm text-muted">
            Also:{" "}
            {more.map((s, i) => (
              <span key={s.name}>
                <span className="font-medium text-ink">{s.name}</span>
                {i < more.length - 1 && " · "}
              </span>
            ))}
          </p>
        </div>
      </Container>
    </section>
  );
}
