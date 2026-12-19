// All page content lives here. Set `todo: true` on anything that is still a placeholder;
// the flag has no visual effect; it just marks what still needs filling in.

export const profile = {
  name: "Bashir Sakka",
  role: "Full-stack developer",
  intro:
    "I build web apps, internal business tools and the mobile apps that go with them, in TypeScript, React and Node.js on MySQL, plus Flutter for mobile.",
  about: {
    text: "Two or three sentences: what you build, who you build it for, and where you work now.",
    todo: true,
  },
  resume: "/Bashir-Sakka-Resume.pdf",
  email: { address: "you@example.com", todo: true },
  github: "https://github.com/bashirSakka",
  linkedin: { url: "https://www.linkedin.com/in/YOUR-HANDLE", todo: true },
  source: "https://github.com/bashirSakka/portfolio",
};

export type Job = {
  role: string;
  meta: string;
  outcome: string;
  todo?: boolean;
};

export const experience: Job[] = [
  { role: "Full-Stack Developer", meta: "Company · 20XX – now", outcome: "One shipped outcome, ideally with a number.", todo: true },
  { role: "Role", meta: "Company · 20XX – 20XX", outcome: "One shipped outcome, ideally with a number.", todo: true },
  { role: "Role", meta: "Company · 20XX – 20XX", outcome: "One shipped outcome, ideally with a number.", todo: true },
  { role: "Freelance / open source", meta: "Clients or repos · 20XX – now", outcome: "A merged PR or a shipped client project.", todo: true },
];

// The first four show as cards in the Skills section; the rest as smaller chips.
// `mark` is the two-letter tile shown in place of a logo.
export const stack: { name: string; mark: string; use: string }[] = [
  { name: "TypeScript", mark: "TS", use: "Front and back end" },
  { name: "React", mark: "Re", use: "Web interfaces" },
  { name: "Node.js", mark: "No", use: "APIs and services" },
  { name: "Flutter", mark: "Fl", use: "Mobile apps" },
  { name: "Express", mark: "Ex", use: "" },
  { name: "MySQL", mark: "My", use: "" },
  { name: "Prisma", mark: "Pr", use: "" },
  { name: "Tailwind", mark: "Tw", use: "" },
  { name: "Git", mark: "Gi", use: "" },
  { name: "AWS S3", mark: "S3", use: "" },
];

// Shown under the About text. Replace with real numbers or delete the row.
export const stats = [
  { value: "X+", label: "Years building software", todo: true },
  { value: "X", label: "Apps shipped", todo: true },
  { value: "X", label: "Clients or teams", todo: true },
];

export type Project = {
  type: string;
  title: string;
  problem: string;
  architecture: string;
  hardestBug: string;
  tags: string[];
  live: string;
  source: string;
  image?: string;
  todo?: boolean;
};

export const projects: Project[] = [
  {
    type: "Full-stack app",
    title: "Project one",
    problem: "Who it's for and the bottleneck it removes.",
    architecture: "Why this database, framework and hosting, and what you skipped.",
    hardestBug: "One real failure mode and how you fixed it.",
    tags: ["React", "Node.js", "MySQL"],
    live: "#",
    source: "#",
    todo: true,
  },
  {
    type: "Backend / mobile",
    title: "Project two",
    problem: "Who it's for and the bottleneck it removes.",
    architecture: "Why this database, framework and hosting, and what you skipped.",
    hardestBug: "One real failure mode and how you fixed it.",
    tags: ["Flutter", "Express", "Prisma"],
    live: "#",
    source: "#",
    todo: true,
  },
];
