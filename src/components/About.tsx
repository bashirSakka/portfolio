import { profile } from "../data";
import { Section, cx } from "./ui";

export default function About() {
  return (
    <Section
      id="about"
      narrow
      title={
        <>
          About <span className="gradient-text">me</span>
        </>
      }
    >
      <p className={cx("mt-5 text-[19px] text-soft", profile.about.todo && "todo")}>{profile.about.text}</p>
    </Section>
  );
}
