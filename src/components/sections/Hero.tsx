import { motion } from "motion/react";
import { LuArrowRight, LuMail } from "react-icons/lu";
import { profile } from "../../data";
import { fadeIn, fadeUp, noteIn, photoRise, slantIn } from "../../lib/motion";
import PhotoStage from "../motion/PhotoStage";
import Button from "../ui/Button";
import Container from "../ui/Container";
import HandwrittenNote from "../ui/HandwrittenNote";
import Placeholder from "../ui/Placeholder";
import ScrollCue from "../ui/ScrollCue";
import SocialLinks from "../ui/SocialLinks";

/**
 * Hero, split into two halves like the design:
 *  - left:  greeting, name (surname in red), role, intro, two buttons, social icons
 *  - right: portrait on a slanted red shape, plus (from lg up) a side strip holding the
 *           handwritten note at the top and the scroll cue at the bottom
 */
export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-tint">
      <Container className="relative grid items-end gap-10 pt-14 md:grid-cols-2 md:gap-8 md:pt-12 lg:min-h-[560px]">
        {/* ---- Left half: text. Plays on page load, each line 0.1s after the last. ---- */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="pb-4 md:self-center md:py-16"
        >
          <motion.p variants={fadeUp} className="eyebrow text-ink!">
            Hello, I'm
          </motion.p>
          <motion.h1
            variants={fadeUp}
            id="hero-title"
            className="mt-3 text-[clamp(2.4rem,5.4vw,3.6rem)] leading-[1.08] font-bold tracking-[-0.01em]"
          >
            {first} <span className="text-accent">{rest.join(" ")}</span>
            <span className="mt-1 block text-[clamp(1.5rem,3vw,2.1rem)] font-normal">{profile.role}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-[460px] text-[15px] text-body">
            {profile.intro}
          </motion.p>
          <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <li>
              <Button href="#projects">
                View my work <LuArrowRight aria-hidden className="size-4" />
              </Button>
            </li>
            <li>
              <Button href="#contact" variant="outline">
                Hire me <LuMail aria-hidden className="size-4" />
              </Button>
            </li>
          </motion.ul>
          <motion.div variants={fadeUp}>
            <SocialLinks className="mt-8" />
          </motion.div>
        </motion.div>

        {/* ---- Right half: portrait + side strip. lg:pr-40 reserves the 160px strip. ---- */}
        <PhotoStage className="relative mx-auto w-full max-w-[380px] self-stretch md:mx-0 md:flex md:max-w-none md:items-end md:justify-end lg:pr-40">
          <div className="relative w-full max-w-[380px]">
            {/* Red slanted shape behind the portrait; swings out to 10° when the stage shows. */}
            <motion.div
              aria-hidden="true"
              variants={slantIn(10)}
              className="absolute -inset-x-[6%] top-[4%] -bottom-6 -z-10 rounded-[40px] bg-accent"
            />
            {/* Portrait from the admin (Profile → Portrait), or a placeholder until one is uploaded.
                A transparent cut-out works best. */}
            <motion.div variants={photoRise} className="relative">
              {profile.portrait ? (
                <img
                  src={profile.portrait}
                  alt={profile.name}
                  width={380}
                  height={456}
                  className="aspect-[5/6] w-full rounded-t-[32px] object-cover"
                />
              ) : (
                <Placeholder label="Portrait photo" className="aspect-[5/6] rounded-t-[32px] border-ink/20! bg-white!" />
              )}
            </motion.div>
          </div>

          {/* Handwritten note: over the portrait's top-right corner below lg, top of the side strip from lg up. */}
          <motion.div
            variants={noteIn(-12)}
            className="absolute top-5 right-2 text-[22px] md:text-[26px] lg:top-14 lg:right-0 lg:text-[30px]"
          >
            <HandwrittenNote lines={["From Idea", "To Shipped", "Product"]} underline />
          </motion.div>

          {/* Scroll cue: hidden on phones, portrait's bottom-right on tablets, bottom of the side strip from lg up. */}
          <motion.div variants={fadeIn(1.3)} className="absolute right-3 bottom-6 hidden md:block lg:right-12 lg:bottom-12">
            <ScrollCue href="#skills" hint="to my stack" />
          </motion.div>
        </PhotoStage>
      </Container>
    </section>
  );
}
