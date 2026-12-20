import { motion } from "motion/react";
import type { Education } from "../../data";
import { fadeUp } from "../../lib/motion";

/** One degree: its name, then school and dates. Same look as ExperienceCard. Renders an <li> for a <Stagger as="ol">. */
export default function EducationCard({ education }: { education: Education }) {
  return (
    <motion.li variants={fadeUp} className="rounded-2xl border-l-4 border-accent bg-white p-6 shadow-card">
      <h3 className="text-[17px] font-semibold">{education.degree}</h3>
      <p className="text-[13px] text-muted">{education.meta}</p>
    </motion.li>
  );
}
