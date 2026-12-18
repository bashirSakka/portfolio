import { profile } from "../data";
import { Button, Container, Placeholder } from "./ui";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate pt-14 md:pt-24">
      <Container className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-display text-[19px] tracking-[-0.02em]">
            Hello! I Am <span className="text-accent-deep">{profile.name}</span>
          </p>
          <h1 id="hero-title" className="mt-4 font-display text-[clamp(2.2rem,5vw,3.125rem)] leading-[1.2] tracking-[0.02em]">
            I'm a {profile.role}.
          </h1>
          <p className="mt-6 max-w-[600px] font-display text-[clamp(1.1rem,2vw,1.375rem)] leading-[1.6] tracking-[0.02em] text-ink/90">
            {profile.intro}
          </p>
          <ul className="mt-9 flex flex-wrap gap-3.5">
            <li>
              <Button href={profile.resume} download>
                Download resume
              </Button>
            </li>
            <li>
              <Button href="#projects" variant="ghost">
                View projects
              </Button>
            </li>
          </ul>
        </div>

        {/* TODO: replace with <img src="/avatar.webp" width={320} height={320} alt="Bashir Sakka" /> */}
        <div className="relative isolate -order-1 w-45 justify-self-start md:order-none md:w-[min(340px,80%)] md:justify-self-center">
          <div aria-hidden="true" className="glow -inset-1/2" />
          <div className="bg-gradient rounded-full p-1.5">
            <Placeholder label="Avatar" className="aspect-square rounded-full! border-6! border-solid! border-bg!" />
          </div>
        </div>
      </Container>
    </section>
  );
}
