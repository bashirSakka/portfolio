import { profile } from "../../data";
import Logo from "./Logo";

/** Logo + name + role, linking to the top of the page. Used in the header and footer. */
export default function Brand() {
  return (
    <a href="#main" className="flex items-center gap-2.5 no-underline">
      <Logo />
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold text-ink">{profile.name}</span>
        <span className="block text-xs text-muted">{profile.role}</span>
      </span>
    </a>
  );
}
