import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { ease, fadeUp, revealViewport } from "../../lib/motion";

type Props = HTMLMotionProps<"div"> & {
  /** Seconds to wait before starting, to offset one block from its neighbour. */
  delay?: number;
  children: ReactNode;
};

/** Fades a block in and slides it up once, when it scrolls into view. */
export default function Reveal({ delay = 0, children, ...props }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      // Same as fadeUp, with the delay folded into the "show" transition
      // (a transition prop on the element would be overridden by the variant's own).
      variants={{ hidden: fadeUp.hidden, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease, delay } } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
