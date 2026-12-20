import type { ReactNode } from "react";
import { motion } from "motion/react";
import { revealViewport } from "../../lib/motion";

type Props = {
  /** Element to render: a list for cards, or a plain div for a grid of <article>s. */
  as?: "ul" | "ol" | "div";
  /** Seconds between one child starting and the next. */
  gap?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Container that reveals its children one after another when it scrolls into view.
 * Children must be motion elements using the same variant names, e.g.
 * <motion.li variants={fadeUp} />.
 */
export default function Stagger({ as = "ul", gap = 0.08, className, children }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  );
}
