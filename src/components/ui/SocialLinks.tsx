import { FaLink } from "react-icons/fa6";
import { LuMail } from "react-icons/lu";
import { links, profile } from "../../data";
import { cx, external } from "../../lib/cx";
import { linkIcons } from "../../lib/icons";

// Round icon button; turns red on hover.
const item =
  "grid size-10 place-items-center rounded-full bg-white text-ink no-underline ring-1 ring-line transition hover:bg-accent hover:text-white hover:ring-accent";

/** Profile links (from the admin's Links list) and email as round icon links. Used in the hero and footer. */
export default function SocialLinks({ className }: { className?: string }) {
  return (
    <ul aria-label="Profiles" className={cx("flex flex-wrap gap-2.5", className)}>
      {links.map((link) => {
        // Unknown or missing icon keys fall back to a plain link icon.
        const Icon = linkIcons[link.icon] ?? FaLink;
        return (
          <li key={link.url + link.label}>
            <a
              href={link.url}
              {...external}
              rel="me noopener"
              aria-label={link.label}
              className={cx(item, link.todo && "todo")}
            >
              <Icon aria-hidden className="size-4" />
            </a>
          </li>
        );
      })}
      <li>
        <a href={`mailto:${profile.email.address}`} aria-label="Email" className={cx(item, profile.email.todo && "todo")}>
          <LuMail aria-hidden className="size-4" />
        </a>
      </li>
    </ul>
  );
}
