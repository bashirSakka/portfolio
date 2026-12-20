import { PiArrowBendDownRightBold } from "react-icons/pi";
import { cx } from "../../lib/cx";

type Props = {
  /** One string per line, e.g. ["Problem", "Solver"]. */
  lines: string[];
  /** Add a red curved arrow after the text, pointing down-right (at a photo). */
  arrow?: boolean;
  className?: string;
};

/**
 * Tilted handwritten text in the script font (Caveat), as used in the About section.
 * Purely decorative, so it is hidden from screen readers. Position and tilt it from the parent.
 */
export default function HandwrittenNote({ lines, arrow, className }: Props) {
  return (
    <div aria-hidden="true" className={cx("flex items-end gap-1 font-script leading-[1.05] text-ink", className)}>
      <p className="whitespace-nowrap">
        {lines.map((line, i) => (
          // Indent each following line a little, like real handwriting drifting right.
          <span key={line} className="block" style={{ paddingLeft: `${i * 0.6}rem` }}>
            {line}
          </span>
        ))}
      </p>
      {arrow && <PiArrowBendDownRightBold className="mb-[-0.4em] size-8 shrink-0 text-accent" />}
    </div>
  );
}
