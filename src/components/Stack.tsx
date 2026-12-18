import { stack } from "../data";
import { Section } from "./ui";

export default function Stack() {
  return (
    <Section id="stack" title="My stack" glow="top-10 right-0 h-[641px] w-[572px]">
      <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-7">
        {stack.map((tool) => (
          <li key={tool} className="flex flex-col items-center gap-2.5 text-sm text-muted">
            <span aria-hidden="true" className="size-16 rounded-[10px] border border-dashed border-line bg-surface-2" />
            {tool}
          </li>
        ))}
      </ul>
    </Section>
  );
}
