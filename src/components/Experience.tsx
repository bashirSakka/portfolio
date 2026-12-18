import { experience } from "../data";
import { Placeholder, Section, cx } from "./ui";

export default function Experience() {
  return (
    <Section id="experience" title="Work Experience" glow="top-0 left-1/3 h-[700px] w-[625px]">
      <ol className="mt-12 grid gap-6 md:grid-cols-2">
        {experience.map((job, i) => (
          <li key={i} className="card-gradient grid grid-cols-[64px_1fr] items-start gap-5 rounded-[15px] p-7">
            <div aria-hidden="true">
              <Placeholder className="aspect-square rounded-[10px]!" />
            </div>
            <div className={cx(job.todo && "todo")}>
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="mt-0.5 mb-3 text-[15px] text-muted">{job.meta}</p>
              <p className="text-soft">{job.outcome}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
