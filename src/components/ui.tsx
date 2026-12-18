import type { ComponentProps, ReactNode } from "react";

export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ narrow, className, children }: { narrow?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cx("mx-auto px-5 md:px-8", narrow ? "max-w-[calc(var(--container-prose)+4rem)]" : "max-w-site", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  title,
  narrow,
  className,
  glow,
  children,
}: {
  id: string;
  title: ReactNode;
  narrow?: boolean;
  className?: string;
  /** Position/size classes for a decorative purple glow behind the section. */
  glow?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx("relative isolate pt-18 md:pt-28", className)}>
      {glow && <div aria-hidden="true" className={cx("glow", glow)} />}
      <Container narrow={narrow}>
        <h2 id={`${id}-title`} className="font-display text-[clamp(1.9rem,4vw,2.5rem)] leading-[1.2] tracking-[0.02em]">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}

const btnBase =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-6 text-base font-medium leading-none no-underline transition";

const variants = {
  solid: "bg-gradient text-white hover:brightness-110",
  ghost: "bg-transparent text-ink ring-1 ring-inset ring-edge hover:ring-accent",
};

export const buttonClass = (variant: keyof typeof variants = "solid") => cx(btnBase, variants[variant]);

export function Button({ variant, className, ...props }: ComponentProps<"a"> & { variant?: keyof typeof variants }) {
  return <a {...props} className={cx(buttonClass(variant), className)} />;
}

export function Placeholder({ label, className }: { label?: string; className?: string }) {
  return (
    <div
      className={cx(
        "grid w-full place-items-center rounded-2xl border border-dashed border-line bg-surface-2 text-sm text-muted",
        className ?? "aspect-[16/10]",
      )}
    >
      {label}
    </div>
  );
}

export const external = { target: "_blank", rel: "noopener" } as const;
