import { cx } from "../../lib/cx";

/**
 * Dashed grey box standing in for an image that hasn't been added yet.
 * Pass size/shape classes (aspect ratio, radius); the default is 16:10.
 */
export default function Placeholder({ label, className }: { label?: string; className?: string }) {
  return (
    <div
      className={cx(
        "grid w-full place-items-center border border-dashed border-ink/15 bg-tint text-sm text-muted",
        className ?? "aspect-[16/10]",
      )}
    >
      {label}
    </div>
  );
}
