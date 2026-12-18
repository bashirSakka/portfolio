import { profile } from "../data";
import { Container, cx, external } from "./ui";

export default function Footer() {
  const link = "text-muted hover:text-ink";
  return (
    <footer className="border-t border-line pt-8 pb-12 text-[15px] text-muted">
      <Container className="flex flex-wrap justify-between gap-3">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="flex gap-6">
          <a href={profile.github} {...external} className={link}>
            GitHub
          </a>
          <a href={profile.linkedin.url} {...external} className={cx(link, profile.linkedin.todo && "todo")}>
            LinkedIn
          </a>
          <a href={profile.source} {...external} className={link}>
            Source
          </a>
        </p>
      </Container>
    </footer>
  );
}
