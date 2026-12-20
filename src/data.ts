// Typed access to the page content. The content itself lives in src/content/*.json and
// is edited through the admin panel at /admin (Sveltia CMS, config in public/admin/config.yml).
// Each save there is a commit to GitHub, and the host rebuilds the site from it.
//
// `todo: true` marks a placeholder that still needs filling in; it has no visual effect.

import educationJson from "./content/education.json";
import experienceJson from "./content/experience.json";
import linksJson from "./content/links.json";
import profileJson from "./content/profile.json";
import projectsJson from "./content/projects.json";
import sectionsJson from "./content/sections.json";
import stackJson from "./content/stack.json";
import statsJson from "./content/stats.json";

export type Profile = {
  name: string;
  role: string;
  intro: string;
  about: { text: string; todo?: boolean };
  /** Hero portrait. Empty shows a placeholder. */
  portrait?: string;
  /** About section photo. Empty hides the photo block. */
  workPhoto?: string;
  resume: string;
  email: { address: string; todo?: boolean };
  source: string;
};

/** A profile link shown as a round icon in the hero and footer. `icon` is a key in linkIcons. */
export type SocialLink = { label: string; url: string; icon: string; todo?: boolean };

export type SectionId = "skills" | "about" | "projects" | "experience" | "contact";

/** One page section: its place in the list sets page and nav order. */
export type Section = {
  id: SectionId;
  /** Nav label. */
  label: string;
  visible: boolean;
  eyebrow?: string;
  title?: string;
  intro?: string;
};

/** `outcome` is hidden on the card when empty. */
export type Job = { role: string; meta: string; outcome?: string; todo?: boolean };

export type Education = { degree: string; meta: string };

export type Tool = {
  name: string;
  /** Short line under the name on the card. Only used by the first four. */
  use?: string;
  /** Key in techIcons. Only used by the first four. */
  icon?: string;
};

export type Stat = { value: string; label: string; todo?: boolean };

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

export const profile: Profile = profileJson;
export const links: SocialLink[] = linksJson.items;
export const sections = (sectionsJson.items as Section[]).filter((s) => s.visible);
export const experience: Job[] = experienceJson.items;
export const education: Education[] = educationJson.items;
export const stack: Tool[] = stackJson.items;
// Shown under the About text; the first one also floats on the About photo.
export const stats: Stat[] = statsJson.items;
export const projects: Project[] = projectsJson.items;

/** First GitHub link, used for "View all on GitHub". Undefined hides that link. */
export const githubUrl = links.find((l) => l.icon === "github")?.url;

/** Settings for one section; an empty object if it's missing, so headings fall back to defaults. */
export const sectionInfo = (id: SectionId): Partial<Section> => sections.find((s) => s.id === id) ?? {};

/** In-page navigation in page order: Home, then each visible section. Used by the header and footer. */
export const navLinks = [{ label: "Home", href: "#main" }, ...sections.map((s) => ({ label: s.label, href: `#${s.id}` }))];
