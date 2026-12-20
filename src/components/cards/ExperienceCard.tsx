import { motion } from "motion/react";
import type { Job } from "../../data";
import { cx } from "../../lib/cx";
import { fadeUp } from "../../lib/motion";

/** One job: role, company and dates, and one shipped outcome if there is one. Renders an <li> for a <Stagger as="ol">. */
export default function ExperienceCard({ job }: { job: Job }) {
  return (
    <motion.li
      variants={fadeUp}
      className={cx("rounded-2xl border-l-4 border-accent bg-white p-6 shadow-card", job.todo && "todo")}
    >
      <h3 className="text-[17px] font-semibold">{job.role}</h3>
      <p className="text-[13px] text-muted">{job.meta}</p>
      {job.outcome && <p className="mt-3 text-[15px]">{job.outcome}</p>}
    </motion.li>
  );
}
