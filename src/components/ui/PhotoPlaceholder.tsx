import { LuImage } from "react-icons/lu";
import { cx } from "../../lib/cx";

/**
 * Neutral box that holds a photo's space until a real one is uploaded.
 * Pass the same size and radius classes as the photo it stands in for.
 */
export default function PhotoPlaceholder({ label = "Photo coming soon", className }: { label?: string; className?: string }) {
  return (
    <div
      className={cx(
        "flex flex-col items-center justify-center gap-3 border border-line bg-neutral-100 text-sm text-neutral-600",
        className,
      )}
    >
      <LuImage aria-hidden className="size-10" />
      {label}
    </div>
  );
}
