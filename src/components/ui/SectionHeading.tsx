import type { ReactNode } from "react";
import Reveal from "../motion/Reveal";

type Props = {
  /** id for the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  /** Small red uppercase label above the heading, e.g. "About me". Omitted when empty. */
  eyebrow?: string;
  className?: string;
  children: ReactNode;
};

/** Red eyebrow + bold heading: the pattern every section in the design opens with. Fades in on scroll. */
export default function SectionHeading({ id, eyebrow, className, children }: Props) {
  return (
    <Reveal className={className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-[clamp(1.6rem,3.2vw,2.1rem)] leading-[1.2] font-bold">
        {children}
      </h2>
    </Reveal>
  );
}
