import { motion } from "motion/react";
import { LuCodeXml } from "react-icons/lu";
import type { Stat } from "../../data";
import { cx } from "../../lib/cx";

/**
 * White card that floats over the corner of the About photo ("3+ Years of Experience" in
 * the design) and bobs gently. Position it from the parent with `className`.
 */
export default function StatBadge({ stat, className }: { stat: Stat; className?: string }) {
  return (
    <motion.div
      // Endless slow 6px bob.
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className={cx(
        "flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card ring-1 ring-line",
        stat.todo && "todo",
        className,
      )}
    >
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-accent text-white">
        <LuCodeXml className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-bold text-ink">{stat.value}</span>
        <span className="block text-xs text-muted">{stat.label}</span>
      </span>
    </motion.div>
  );
}
