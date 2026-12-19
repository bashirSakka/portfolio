import { navLinks, profile } from "../../data";
import { external } from "../../lib/cx";
import Brand from "../ui/Brand";
import Container from "../ui/Container";
import SocialLinks from "../ui/SocialLinks";

/** Footer: brand, nav links and social icons on one row; copyright and source link below. */
export default function Footer() {
  return (
    <footer className="text-sm text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-6 border-b border-line py-8">
        <Brand />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-ink no-underline hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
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
