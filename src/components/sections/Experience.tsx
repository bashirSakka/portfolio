import { experience, sectionInfo } from "../../data";
import ExperienceCard from "../cards/ExperienceCard";
import Stagger from "../motion/Stagger";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

/**
 * Work history as a 2-column list of cards.
 * Not in the Figma screen; kept because the portfolio brief asks for scannable experience.
 */
export default function Experience() {
  const { eyebrow, title, intro } = sectionInfo("experience");
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-tint py-18 md:py-24">
      <Container>
        <SectionHeading id="experience-title" eyebrow={eyebrow}>
          {title}
        </SectionHeading>
        {intro && <p className="mt-3 max-w-[440px] text-[15px]">{intro}</p>}
        <Stagger as="ol" className="mt-10 grid gap-4 md:grid-cols-2">
          {experience.map((job, i) => (
            <ExperienceCard key={i} job={job} />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
