import { profile, projects, type Project } from "../data";
import { Container, Heading, Placeholder, cx, external } from "./ui";
import { ArrowRight } from "./icons";
import { motion } from "motion/react";
import { Stagger, fadeUp, hoverLift } from "./motion";

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <motion.article variants={fadeUp} {...hoverLift} className={cx("flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line", p.todo && "todo")}>
      {p.image ? (
        <img src={p.image} alt={`${p.title} screenshot`} className="aspect-[16/8] w-full object-cover" />
      ) : (
        <Placeholder label="Project screenshot" className="aspect-[16/8] border-0! bg-night! text-white/50!" />
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-[13px] text-muted">{p.type}</p>
          </div>
          <a
            href={p.live}
            {...external}
            aria-label={`${p.title} live demo`}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-accent no-underline transition hover:bg-accent hover:text-white"
          >
            <ArrowRight />
          </a>
        </div>

        <dl className="mt-5 grid gap-3 border-t border-line pt-5 text-sm">
          {[
            ["Problem", p.problem],
            ["Architecture", p.architecture],
            ["Hardest bug", p.hardestBug],
          ].map(([term, desc]) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <ul className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full bg-tint px-3 py-1 text-xs text-body">
                {t}
              </li>
            ))}
          </ul>
          <a href={p.source} {...external} className="inline-flex min-h-11 items-center text-sm font-medium text-accent">
            Source ↗
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-18 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Heading id="projects-title" eyebrow="My work">
              Featured projects
            </Heading>
            <p className="mt-3 max-w-[440px] text-[15px]">What each project solves, how it's built, and the bug that took longest to fix.</p>
          </div>
          <a href={profile.github} {...external} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent no-underline hover:underline">
            View all on GitHub <ArrowRight />
          </a>
        </div>
        <Stagger as="div" gap={0.12} className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
