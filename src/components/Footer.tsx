import { profile } from "../data";
import { Container, Logo, external } from "./ui";
import { navLinks } from "./Header";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="text-sm text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-6 border-b border-line py-8">
        <a href="#main" className="flex items-center gap-2.5 no-underline">
          <Logo />
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold text-ink">{profile.name}</span>
            <span className="block text-xs text-muted">{profile.role}</span>
          </span>
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-ink no-underline hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Socials />
      </Container>
      <Container className="flex flex-wrap justify-between gap-3 py-6 text-xs">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>
          Built with React, Vite and Tailwind ·{" "}
          <a href={profile.source} {...external} className="text-accent">
            Source
          </a>
        </p>
      </Container>
    </footer>
  );
}
