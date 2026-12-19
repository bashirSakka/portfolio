import { experience } from "../data";
import { motion } from "motion/react";
import { Container, Heading, cx } from "./ui";
import { Stagger, fadeUp } from "./motion";

// Not in the Figma screen; kept because the portfolio brief asks for scannable work history.
// Styled to match the design's light cards.
export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-tint py-18 md:py-24">
      <Container>
        <Heading id="experience-title" eyebrow="Experience">
          Where I've worked
        </Heading>
        <Stagger as="ol" className="mt-10 grid gap-4 md:grid-cols-2">
          {experience.map((job, i) => (
            <motion.li key={i} variants={fadeUp} className={cx("rounded-2xl border-l-4 border-accent bg-white p-6 shadow-card", job.todo && "todo")}>
              <h3 className="text-[17px] font-semibold">{job.role}</h3>
              <p className="text-[13px] text-muted">{job.meta}</p>
              <p className="mt-3 text-[15px]">{job.outcome}</p>
            </motion.li>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
