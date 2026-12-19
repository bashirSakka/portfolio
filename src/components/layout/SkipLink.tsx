/** Hidden "Skip to content" link that appears on keyboard focus, for keyboard and screen-reader users. */
export default function SkipLink() {
  return (
    <a href="#main" className="absolute -top-12 left-4 z-40 bg-ink px-3.5 py-2 text-white focus:top-4">
      Skip to content
    </a>
  );
}
