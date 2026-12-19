import type { ReactNode } from "react";
import { motion, type HTMLMotionProps, type Variants } from "motion/react";

// Shared, restrained motion: short fades with a small upward slide, played once when
// an element scrolls into view. <MotionConfig reducedMotion="user"> in App.tsx turns the
// movement off for people who ask their OS for reduced motion.

const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const viewport = { once: true, margin: "0px 0px -80px 0px" } as const;

type DivProps = HTMLMotionProps<"div"> & { delay?: number; children: ReactNode };

/** Fades and slides one block in when it enters the viewport. */
export function Reveal({ delay = 0, children, ...props }: DivProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{ hidden: fadeUp.hidden, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease, delay } } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** A list whose <StaggerItem> children reveal one after another. */
export function Stagger({ as = "ul", gap = 0.08, className, children }: { as?: "ul" | "ol" | "div"; gap?: number; className?: string; children: ReactNode }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Tag>
  );
}

/** Lift on hover, used on cards. */
export const hoverLift = {
  whileHover: { y: -6, boxShadow: "0 18px 40px -16px rgb(17 18 22 / 0.22)" },
  transition: { type: "spring", stiffness: 300, damping: 22 },
} as const;
