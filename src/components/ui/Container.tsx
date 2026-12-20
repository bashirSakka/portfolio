import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

/** Centres content at the site's max width (1180px) with side padding. */
export default function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto max-w-site px-5 md:px-8", className)}>{children}</div>;
}
