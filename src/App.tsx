import { MotionConfig } from "motion/react";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import SkipLink from "./components/layout/SkipLink";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import { sections, type SectionId } from "./data";

// Which component draws each section id from src/content/sections.json.
const sectionComponents: Record<SectionId, () => React.JSX.Element> = {
  skills: Skills,
  about: About,
  projects: Projects,
  experience: Experience,
  contact: Contact,
};

/**
 * Page layout, top to bottom. The hero is always first; the order and visibility of the
 * other sections come from the admin panel (src/content/sections.json).
 *
 * MotionConfig reducedMotion="user" turns off movement for people whose OS asks for
 * reduced motion; fades still happen, slides and rotations don't.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <Header />
      <main id="main" className="overflow-x-clip">
        <Hero />
        {sections.map(({ id }) => {
          const SectionComponent = sectionComponents[id];
          return SectionComponent ? <SectionComponent key={id} /> : null;
        })}
      </main>
      <Footer />
    </MotionConfig>
  );
}
