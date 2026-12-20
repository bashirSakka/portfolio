import { motion } from "motion/react";
import { LuArrowRight } from "react-icons/lu";
import { profile, sectionInfo, stats } from "../../data";
import { cx } from "../../lib/cx";
import { photoRise, slantIn } from "../../lib/motion";
import StatBadge from "../cards/StatBadge";
import PhotoStage from "../motion/PhotoStage";
import Reveal from "../motion/Reveal";
import Button from "../ui/Button";
import Container from "../ui/Container";
import HandwrittenNote from "../ui/HandwrittenNote";
import Placeholder from "../ui/Placeholder";
import SectionHeading from "../ui/SectionHeading";
import StatList from "../ui/StatList";

/**
 * About: photo on the left (red slanted shape, handwritten note with arrow, floating stat
 * badge), and on the right the intro, a row of stats and a call to action.
 */
export default function About() {
  const { eyebrow } = sectionInfo("about");
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-white py-18 md:py-24">
      <Container className="grid items-center gap-14 md:grid-cols-2 md:gap-16">
        {/* ---- Left: photo block. Animates each time it scrolls into view. ---- */}
        <PhotoStage className="relative mx-auto mt-10 w-full max-w-[440px] md:mt-0">
          <motion.div
            aria-hidden="true"
            variants={slantIn(6)}
            className="absolute top-[12%] -right-5 -bottom-4 w-1/2 rounded-[36px] bg-accent"
          />
          {/* Photo from the admin (Profile → Photo at work), or a placeholder until one is uploaded. */}
          <motion.div variants={photoRise} className="relative">
            {profile.workPhoto ? (
              <img src={profile.workPhoto} alt="" className="aspect-[6/5] w-full rounded-[36px] object-cover" />
            ) : (
              <Placeholder label="Photo at work" className="aspect-[6/5] rounded-[36px] bg-tint!" />
            )}
          </motion.div>

          {/* Note sits fully above the photo (bottom-full + mb-3) so the arrow tip stops short of it. */}
          <HandwrittenNote
            lines={["Problem", "Solver"]}
            arrow
            className="absolute bottom-full left-2 z-10 mb-3 -rotate-6 text-xl xl:-left-6"
          />

          {stats[0] && <StatBadge stat={stats[0]} className="absolute -bottom-6 left-4" />}
        </PhotoStage>

        {/* ---- Right: text, starting 0.15s after the photo. ---- */}
        <Reveal delay={0.15} className="relative">
          {/* Decorative dot grid in the top-right corner. */}
          <div aria-hidden="true" className="dots absolute -top-4 right-0 hidden h-16 w-20 md:block" />
          <SectionHeading id="about-title" eyebrow={eyebrow}>
            I'm {profile.name}
            <span className="mt-1 block text-[clamp(1.3rem,2.4vw,1.7rem)] font-normal">{profile.role}</span>
          </SectionHeading>
          <p className={cx("mt-5 max-w-[480px] text-[15px]", profile.about.todo && "todo")}>{profile.about.text}</p>
          <StatList stats={stats} className="mt-8 max-w-[480px]" />
          <Button href="#contact" className="mt-8">
            Let's work together <LuArrowRight aria-hidden className="size-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
