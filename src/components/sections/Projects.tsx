import { LuArrowRight } from "react-icons/lu";
import { githubUrl, projects, sectionInfo } from "../../data";
import { external } from "../../lib/cx";
import ProjectCard from "../cards/ProjectCard";
import Stagger from "../motion/Stagger";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

/** Featured projects: heading with a "View all on GitHub" link, then one case-study card per project. */
export default function Projects() {
  const { eyebrow, title, intro } = sectionInfo("projects");
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-18 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionHeading id="projects-title" eyebrow={eyebrow}>
              {title}
            </SectionHeading>
            {intro && <p className="mt-3 max-w-[440px] text-[15px]">{intro}</p>}
          </div>
          {githubUrl && (
            <a
              href={githubUrl}
              {...external}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent no-underline hover:underline"
            >
              View all on GitHub <LuArrowRight aria-hidden className="size-4" />
            </a>
          )}
        </div>

        <Stagger as="div" gap={0.12} className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title + p.type} project={p} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
