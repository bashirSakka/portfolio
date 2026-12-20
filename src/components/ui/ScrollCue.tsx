import { motion } from "motion/react";
import { LuArrowDown } from "react-icons/lu";
import { cx } from "../../lib/cx";

/** "Scroll down" hint: thin line, label and a gently bobbing arrow, linking to the next section. */
export default function ScrollCue({ href, hint, className }: { href: string; hint?: string; className?: string }) {
  return (
    <a
      href={href}
      className={cx(
        "flex flex-col items-center gap-1.5 text-center text-[11px] leading-tight whitespace-nowrap text-muted no-underline hover:text-ink",
        className,
      )}
    >
      <span className="mb-1 h-8 w-px bg-ink/20" />
      Scroll down
      {hint && <span className="text-[10px] text-muted/80">{hint}</span>}
      {/* Endless 5px bob so the cue reads as "keep going". */}
      <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
        <LuArrowDown aria-hidden className="size-4" />
      </motion.span>
    </a>
  );
}
