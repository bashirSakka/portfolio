/** "BS" monogram tile: dark square with the S in red. Decorative; the name sits next to it. */
export default function Logo() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-10 items-center justify-center rounded-lg bg-ink text-[15px] font-bold tracking-tight text-white"
    >
      B<span className="text-accent">S</span>
    </span>
  );
}
