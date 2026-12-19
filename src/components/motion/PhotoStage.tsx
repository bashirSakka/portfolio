import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

/**
 * Wrapper for a slanted photo block (hero portrait, About photo). When at least 35% of it
 * is on screen it switches its children to "show", so children using photoRise / slantIn /
 * noteIn from lib/motion animate together.
 *
 * Each stage watches its own position, so the two photos play separately, and they replay
 * every time they scroll back into view (once: false).
 */
export default function PhotoStage({ children, ...props }: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.35 }} {...props}>
      {children}
    </motion.div>
  );
}
