import { useEffect, useState } from "react";
import { profile } from "../data";
import { Container, Logo, buttonClass, cx } from "./ui";
import { DownloadIcon } from "./icons";

export const navLinks = [
  ["Home", "#main"],
  ["Skills", "#skills"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

/** Tracks which section is on screen so the nav can underline it. */
function useActiveSection() {
  const [active, setActive] = useState("#main");
  useEffect(() => {
    const ids = navLinks.map(([, h]) => h.slice(1));
    const onScroll = () => {
      let current = "#main";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = `#${id}`;
      }
      if (window.scrollY < 40) current = "#main";
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <Container>
        <nav aria-label="Main" className="flex min-h-18 items-center justify-between gap-6 md:min-h-21">
          <a href="#main" className="flex items-center gap-2.5 no-underline">
            <Logo />
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold text-ink">{profile.name}</span>
              <span className="block text-xs text-muted">{profile.role}</span>
            </span>
          </a>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium text-ink lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>

          <div
            id="nav-menu"
            onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
            className={cx(
              open ? "flex" : "hidden",
              "absolute inset-x-0 top-full flex-col items-start gap-3 border-b border-line bg-white px-5 pt-2 pb-6",
              "lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:border-0 lg:bg-transparent lg:p-0 lg:pl-10",
            )}
          >
            <ul className="flex flex-col lg:mx-auto lg:flex-row lg:gap-8">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={active === href ? "location" : undefined}
                    className={cx(
                      "relative inline-block py-2.5 text-sm font-medium no-underline transition-colors",
                      "after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded after:bg-accent after:opacity-0 after:transition-opacity",
                      active === href ? "text-accent after:opacity-100" : "text-ink hover:text-accent",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={profile.resume} download className={buttonClass("solid")}>
              Download CV <DownloadIcon />
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
