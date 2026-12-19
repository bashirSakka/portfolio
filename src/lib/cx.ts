/**
 * Joins class names, skipping falsy values.
 * Example: cx("card", isActive && "card--active") → "card card--active" or "card".
 */
export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

/** Props for links that open in a new tab without giving the new page access to this one. */
export const external = { target: "_blank", rel: "noopener" } as const;
