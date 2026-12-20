import { PiArrowBendDownRightBold } from "react-icons/pi";
import { cx } from "../../lib/cx";

type Props = {
  /** One string per line, e.g. ["From Idea", "To Shipped", "Product"]. */
  lines: string[];
  /** Draw a short red underline below the text. */
  underline?: boolean;
  /** Add a red curved arrow after the text, pointing down-right (at a photo). */
  arrow?: boolean;
  className?: string;
};

/**
 * Tilted handwritten text in the script font (Caveat), as used in the design's hero and About.
 * Purely decorative, so it is hidden from screen readers. Position and tilt it from the parent.
 */
export default function HandwrittenNote({ lines, underline, arrow, className }: Props) {
  return (
    <div aria-hidden="true" className={cx("flex items-end gap-1 font-script leading-[1.05] text-ink", className)}>
      <p className="whitespace-nowrap">
        {lines.map((line, i) => (
          // Indent each following line a little, like real handwriting drifting right.
          <span key={line} className="block" style={{ paddingLeft: `${i * 0.6}rem` }}>
            {line}
          </span>
        ))}
        {underline && <span className="mt-1 block h-0.5 w-24 rounded bg-accent" />}
      </p>
      {arrow && <PiArrowBendDownRightBold className="mb-[-0.4em] size-8 shrink-0 text-accent" />}
    </div>
  );
}
