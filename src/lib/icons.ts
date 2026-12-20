// Icon lookup for content edited in the admin panel (/admin).
// JSON can't hold a React component, so content stores a short key ("github", "react")
// and components turn it into a react-icons icon here.
//
// To offer a new icon: add it below, then add the same key to the matching `options`
// list in public/admin/config.yml so it shows up in the admin dropdown.

import type { IconType } from "react-icons";
import {
  FaAws,
  FaBehance,
  FaDev,
  FaDribbble,
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaLink,
  FaLinkedinIn,
  FaMedium,
  FaStackOverflow,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  SiDart,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";

/** Brand icons for the social links row (Font Awesome 6 brands). */
export const linkIcons: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  instagram: FaInstagram,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  behance: FaBehance,
  medium: FaMedium,
  devto: FaDev,
  stackoverflow: FaStackOverflow,
  website: FaGlobe,
  link: FaLink,
};

/** Tech logos for the Skills cards (Simple Icons, plus Font Awesome for AWS). */
export const techIcons: Record<string, IconType> = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  react: SiReact,
  nextjs: SiNextdotjs,
  vue: SiVuedotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  flutter: SiFlutter,
  dart: SiDart,
  python: SiPython,
  php: SiPhp,
  laravel: SiLaravel,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  prisma: SiPrisma,
  firebase: SiFirebase,
  supabase: SiSupabase,
  tailwind: SiTailwindcss,
  docker: SiDocker,
  aws: FaAws,
  git: SiGit,
  figma: SiFigma,
};
