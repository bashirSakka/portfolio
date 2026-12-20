import { motion } from "motion/react";
import type { Tool } from "../../data";
import { techIcons } from "../../lib/icons";
import { fadeUp, hoverLift } from "../../lib/motion";

/**
 * One tool in the Skills grid: logo tile, name, what it's used for, and a red bar that
 * stretches on hover. Renders an <li>; place inside a <Stagger> list so it fades in in turn.
 */
export default function SkillCard({ tool }: { tool: Tool }) {
  // No icon (or an unknown key) shows the first two letters instead.
  const Icon = tool.icon ? techIcons[tool.icon] : undefined;
  return (
    <motion.li variants={fadeUp} {...hoverLift} className="group rounded-2xl bg-white p-5 shadow-card ring-1 ring-line">
      <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-ink text-white">
        {Icon ? <Icon className="size-5" /> : <span className="text-sm font-bold">{tool.name.slice(0, 2)}</span>}
      </span>
      <h3 className="mt-4 text-[15px] font-semibold">{tool.name}</h3>
      {tool.use && <p className="text-xs text-muted">{tool.use}</p>}
      <span aria-hidden="true" className="mt-4 block h-1 w-10 rounded bg-accent transition-all duration-300 group-hover:w-16" />
    </motion.li>
  );
}
