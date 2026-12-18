import { projects, type Project } from "../data";
import { Placeholder, Section, cx, external } from "./ui";

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const p = project;
  return (
    <article className="relative isolate grid items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-14 [&+&]:mt-16 md:[&+&]:mt-24">
      <div aria-hidden="true" className={cx("glow top-1/2 h-[600px] w-[560px] -translate-y-1/2", flip ? "-left-40" : "-right-40")} />
      <div className={cx(flip && "md:order-2")}>
        {p.image ? (
          <img src={p.image} alt={`${p.title} screenshot`} className="aspect-[16/10] w-full rounded-2xl object-cover" />
        ) : (
          <Placeholder label="Project screenshot" />
        )}
      </div>
      <div className={cx(p.todo && "todo")}>
        <div className={cx(flip && "md:text-right")}>
          <p className="text-base font-semibold tracking-[0.02em] text-accent">{p.type}</p>
          <h3 className="mt-1 text-[clamp(1.6rem,3vw,2.125rem)] leading-tight font-semibold tracking-[0.02em] text-soft">{p.title}</h3>
        </div>
        <dl className="glass mt-5 grid gap-3 rounded-[14px] p-6 text-soft">
          {[
            ["Problem", p.problem],
            ["Architecture", p.architecture],
            ["Hardest bug", p.hardestBug],
          ].map(([term, desc]) => (
            <div key={term}>
              <dt className="text-sm font-semibold text-ink">{term}</dt>
              <dd className="mt-0.5">{desc}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-[13px] text-muted">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-5 flex gap-6 font-medium text-accent">
          <a href={p.live} {...external} className="inline-flex min-h-11 items-center">
            Live demo ↗
          </a>
          <a href={p.source} {...external} className="inline-flex min-h-11 items-center">
            Source ↗
          </a>
        </p>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="mt-12">
        {projects.map((p, i) => (
          <ProjectRow key={p.title} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
