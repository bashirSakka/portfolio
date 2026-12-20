import type { Stat } from "../../data";
import { cx } from "../../lib/cx";

/** Row of big numbers with small labels (About section). */
export default function StatList({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <dl className={cx("grid grid-cols-3 gap-4", className)}>
      {stats.map((s) => (
        <div key={s.label} className={cx(s.todo && "todo")}>
          {/* Label first for screen readers ("Apps shipped: 12"); shown visually below the number. */}
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-2xl font-bold text-ink">{s.value}</dd>
          <dd aria-hidden="true" className="text-xs text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
