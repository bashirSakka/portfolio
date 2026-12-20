import { motion } from "motion/react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import type { Project } from "../../data";
import { cx, external } from "../../lib/cx";
import { fadeUp, hoverLift } from "../../lib/motion";
import Placeholder from "../ui/Placeholder";
import Tag from "../ui/Tag";

/**
 * A featured project as a short case study: screenshot, title, live-demo button,
 * problem / architecture / hardest bug, tech tags and a source link.
 * The demo button and source link are hidden while their URL is empty.
 * Place inside a <Stagger> so cards fade in one after another.
 */
export default function ProjectCard({ project: p }: { project: Project }) {
  // The three case-study questions from the portfolio brief, in reading order.
  const caseStudy = [
    ["Problem", p.problem],
    ["Architecture", p.architecture],
    ["Hardest bug", p.hardestBug],
  ];

  return (
    <motion.article
      variants={fadeUp}
      {...hoverLift}
      className={cx("flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line", p.todo && "todo")}
    >
      {/* Screenshot, or a dark placeholder until one is added in the admin. */}
      {p.image ? (
        <img src={p.image} alt={`${p.title} screenshot`} className="aspect-[16/8] w-full object-cover" />
      ) : (
        <Placeholder label="Project screenshot" className="aspect-[16/8] border-0! bg-night! text-white/50!" />
      )}

      <div className="flex flex-1 flex-col p-6">
        {/* Title row with the round live-demo button on the right. */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-[13px] text-muted">{p.type}</p>
          </div>
          {p.live && (
            <a
              href={p.live}
              {...external}
              aria-label={`${p.title} live demo`}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-accent no-underline transition hover:bg-accent hover:text-white"
            >
              <LuArrowRight aria-hidden className="size-4" />
            </a>
          )}
        </div>

        <dl className="mt-5 grid gap-3 border-t border-line pt-5 text-sm">
          {caseStudy.map(([term, desc]) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>

        {/* mt-auto pins tags + source link to the bottom so both cards line up. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <ul className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </ul>
          {p.source && (
            <a href={p.source} {...external} className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent">
              Source <LuArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
