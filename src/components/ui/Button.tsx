import type { ComponentProps } from "react";
import { cx } from "../../lib/cx";

// Pill-shaped buttons. Icons go inside as children, e.g. <Button>View my work <LuArrowRight /></Button>.
const base =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium leading-none no-underline transition";

const variants = {
  /** Red fill: the main call to action. */
  solid: "bg-accent text-white shadow-[0_8px_20px_-8px_var(--color-accent)] hover:bg-accent-dark",
  /** White with a grey ring, on light backgrounds. */
  outline: "bg-white text-ink ring-1 ring-inset ring-line hover:ring-ink/30",
  /** Transparent with a white ring, on the dark contact band. */
  outlineDark: "bg-transparent text-white ring-1 ring-inset ring-white/30 hover:ring-white",
  /** White with a red ring that fills red on hover. */
  outlineAccent: "bg-white text-accent ring-1 ring-inset ring-accent hover:bg-accent hover:text-white",
};

export type ButtonVariant = keyof typeof variants;

/** Class string for a button look, for elements that aren't links (e.g. a real <button>). */
export const buttonClass = (variant: ButtonVariant = "solid") => cx(base, variants[variant]);

/** A link styled as a button. */
export default function Button({ variant, className, ...props }: ComponentProps<"a"> & { variant?: ButtonVariant }) {
  return <a {...props} className={cx(buttonClass(variant), className)} />;
}
