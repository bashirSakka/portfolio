import { useEffect, useState } from "react";
import { LuDownload } from "react-icons/lu";
import { navLinks, profile } from "../../data";
import { useActiveSection } from "../../hooks/useActiveSection";
import { cx } from "../../lib/cx";
import Brand from "../ui/Brand";
import Container from "../ui/Container";
import { buttonClass } from "../ui/Button";
import NavLink from "./NavLink";

const hrefs = navLinks.map((l) => l.href);

/**
 * Sticky header: brand on the left, centred nav with the current section underlined,
 * and a red "Download CV" button. Below lg the nav collapses behind a Menu button.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(hrefs);

  // Close the mobile menu with Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <Container>
        <nav aria-label="Main" className="flex min-h-18 items-center justify-between gap-6 md:min-h-21">
          <Brand />

          {/* Mobile / tablet menu toggle. */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium text-ink lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>

          {/* Links + CV button. A dropdown panel below lg, an inline row from lg up.
              Clicking any link inside closes the dropdown. */}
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
              {navLinks.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} label={link.label} active={active === link.href} />
                </li>
              ))}
            </ul>
            <a href={profile.resume} download className={buttonClass("solid")}>
              Download CV <LuDownload aria-hidden className="size-4" />
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
