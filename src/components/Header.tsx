import { useEffect, useState } from "react";
import { profile } from "../data";
import { Container, cx, external } from "./ui";
import { GitHubIcon, LinkedInIcon } from "./icons";

const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Stack", "#stack"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-10 bg-surface shadow-[0_6px_22px_-3px_rgb(0_0_0/0.1)]">
      <Container>
        <nav aria-label="Main" className="flex min-h-18 items-center justify-between gap-6 md:min-h-[113px]">
          <a href="#main" className="font-display text-2xl no-underline">
            BS
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>

          <div
            id="nav-menu"
            onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
            className={cx(
              open ? "flex" : "hidden",
              "absolute inset-x-0 top-18 flex-col items-start gap-2 bg-surface px-5 pt-4 pb-6 shadow-[0_6px_22px_-3px_rgb(0_0_0/0.1)]",
              "md:static md:flex md:flex-row md:items-center md:gap-10 md:bg-transparent md:p-0 md:shadow-none",
            )}
          >
            <ul className="flex flex-col md:flex-row md:gap-8">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="inline-block py-2.5 text-[15px] font-medium no-underline opacity-85 hover:opacity-100">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <ul aria-label="Profiles" className="flex gap-4">
              <li>
                <a href={profile.github} {...external} rel="me noopener" aria-label="GitHub" className="grid size-11 place-items-center text-muted hover:text-ink">
                  <GitHubIcon />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin.url}
                  {...external}
                  rel="me noopener"
                  aria-label="LinkedIn"
                  className={cx("grid size-11 place-items-center text-muted hover:text-ink", profile.linkedin.todo && "todo")}
                >
                  <LinkedInIcon />
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </Container>
    </header>
  );
}
