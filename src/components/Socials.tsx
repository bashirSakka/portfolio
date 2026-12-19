import { profile } from "../data";
import { cx, external } from "./ui";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

/** Row of round icon links (GitHub, LinkedIn, email) used in the hero and footer. */
export default function Socials({ className }: { className?: string }) {
  const item =
    "grid size-10 place-items-center rounded-full bg-white text-ink no-underline ring-1 ring-line transition hover:bg-accent hover:text-white hover:ring-accent";
  return (
    <ul aria-label="Profiles" className={cx("flex gap-2.5", className)}>
      <li>
        <a href={profile.github} {...external} rel="me noopener" aria-label="GitHub" className={item}>
          <GitHubIcon />
        </a>
      </li>
      <li>
        <a href={profile.linkedin.url} {...external} rel="me noopener" aria-label="LinkedIn" className={cx(item, profile.linkedin.todo && "todo")}>
          <LinkedInIcon />
        </a>
      </li>
      <li>
        <a href={`mailto:${profile.email.address}`} aria-label="Email" className={cx(item, profile.email.todo && "todo")}>
          <MailIcon />
        </a>
      </li>
    </ul>
  );
}
