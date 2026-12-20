import type { Variants } from "motion/react";

/**
 * Shared animation settings for the Motion library (motion/react).
 *
 * Keep motion restrained: short fades with a small slide. <MotionConfig reducedMotion="user">
 * in App.tsx switches movement off for people who ask their OS for reduced motion.
 */

/** Ease-out curve used everywhere: quick start, soft landing. */
export const ease = [0.22, 1, 0.36, 1] as const;

/** Fade in while sliding up 24px. Used by headings, cards and list items. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Start scroll reveals slightly before the element is fully on screen, and play them once. */
export const revealViewport = { once: true, margin: "0px 0px -80px 0px" } as const;

/** Lift-on-hover for cards. Spread onto a motion element: <motion.li {...hoverLift} />. */
export const hoverLift = {
  whileHover: { y: -6, boxShadow: "0 18px 40px -16px rgb(17 18 22 / 0.22)" },
  transition: { type: "spring", stiffness: 300, damping: 22 },
} as const;

/* ---- Slanted photo blocks (hero portrait, About photo) ----
   Slower than the reveals above so the movement is easy to see. Driven by <PhotoStage>. */

/** Photo rises 60px into place. */
export const photoRise: Variants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease } },
};

/** Red shape behind a photo: starts upright and small, then swings out to `angle` degrees. */
export const slantIn = (angle: number): Variants => ({
  hidden: { opacity: 0, rotate: 0, scale: 0.85 },
  show: { opacity: 1, rotate: angle, scale: 1, transition: { duration: 1.5, delay: 0.35, ease } },
});

/** Handwritten note: slides in from the right, keeping its tilt, after the photo has landed. */
export const noteIn = (tilt: number, delay = 0.9): Variants => ({
  hidden: { opacity: 0, x: 24, rotate: tilt },
  show: { opacity: 1, x: 0, rotate: tilt, transition: { duration: 1, delay, ease } },
});

/** Simple fade with a delay, for small extras like the scroll cue. */
export const fadeIn = (delay = 0): Variants => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, delay } },
});
