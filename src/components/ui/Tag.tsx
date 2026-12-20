/** Small grey pill for a technology name on a project card. Renders an <li>; wrap in a <ul>. */
export default function Tag({ children }: { children: string }) {
  return <li className="rounded-full bg-tint px-3 py-1 text-xs text-body">{children}</li>;
}
