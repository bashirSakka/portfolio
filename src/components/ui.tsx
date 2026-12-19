import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "./motion";

export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto max-w-site px-5 md:px-8", className)}>{children}</div>;
}

/** Red eyebrow label + bold heading, the pattern every section in the design opens with. */
export function Heading({ id, eyebrow, children, className }: { id: string; eyebrow: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-[clamp(1.6rem,3.2vw,2.1rem)] leading-[1.2] font-bold">
        {children}
      </h2>
    </Reveal>
  );
}

const btnBase =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium leading-none no-underline transition";

const variants = {
  solid: "bg-accent text-white shadow-[0_8px_20px_-8px_var(--color-accent)] hover:bg-accent-dark",
  outline: "bg-white text-ink ring-1 ring-inset ring-line hover:ring-ink/30",
  outlineDark: "bg-transparent text-white ring-1 ring-inset ring-white/30 hover:ring-white",
  outlineAccent: "bg-white text-accent ring-1 ring-inset ring-accent hover:bg-accent hover:text-white",
};

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "solid") => cx(btnBase, variants[variant]);

export function Button({ variant, className, ...props }: ComponentProps<"a"> & { variant?: ButtonVariant }) {
  return <a {...props} className={cx(buttonClass(variant), className)} />;
}

export function Placeholder({ label, className }: { label?: string; className?: string }) {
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

/** Small monogram mark used in the header and footer. */
export function Logo() {
  return (
    <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-lg bg-ink text-[15px] font-bold tracking-tight text-white">
      B<span className="text-accent">S</span>
    </span>
  );
}

export const external = { target: "_blank", rel: "noopener" } as const;
