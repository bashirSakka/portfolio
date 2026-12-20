import { cx } from "../../lib/cx";

/** One header nav link. When `active`, it turns red and shows a short red underline (as in the design). */
export default function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <a
      href={href}
      aria-current={active ? "location" : undefined}
      className={cx(
        "relative inline-block py-2.5 text-sm font-medium no-underline transition-colors",
        // The underline is an ::after bar that fades in when active.
        "after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded after:bg-accent after:opacity-0 after:transition-opacity",
        active ? "text-accent after:opacity-100" : "text-ink hover:text-accent",
      )}
    >
      {label}
    </a>
  );
}
