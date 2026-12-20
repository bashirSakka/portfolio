import { LuArrowRight } from "react-icons/lu";
import { sectionInfo, stack } from "../../data";
import SkillCard from "../cards/SkillCard";
import Stagger from "../motion/Stagger";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

/** Skills: intro on the left, the four main tools as cards on the right, the rest as one line. */
export default function Skills() {
  const main = stack.slice(0, 4);
  const more = stack.slice(4);
  const { eyebrow, title, intro } = sectionInfo("skills");

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-18 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_2fr] lg:items-center">
        <div>
          <SectionHeading id="skills-title" eyebrow={eyebrow}>
            {title}
          </SectionHeading>
          {intro && <p className="mt-4 max-w-[340px] text-[15px]">{intro}</p>}
          <Button href="#projects" variant="outlineAccent" className="mt-7">
            See it in projects <LuArrowRight aria-hidden className="size-4" />
          </Button>
        </div>

        <div>
          <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {main.map((tool) => (
              <SkillCard key={tool.name} tool={tool} />
            ))}
          </Stagger>
          {more.length > 0 && (
            <p className="mt-5 text-sm text-muted">
              Also:{" "}
              {more.map((tool, i) => (
                <span key={tool.name}>
                  <span className="font-medium text-ink">{tool.name}</span>
                  {i < more.length - 1 && " · "}
                </span>
              ))}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
