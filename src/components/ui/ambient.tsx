/**
 * Ambient: the slow looping light behind a section. Two soft glows in brand
 * colours drift on long loops (30 to 40 s) and a faint chalk-line texture sits
 * under them, so every section has some quiet life without a single word moving.
 *
 * Decorative only (aria-hidden, no pointer events). CSS transforms on the
 * compositor, no JS, no images; switches to still for reduced motion.
 * Place it inside a section that has `relative isolate` (and clips overflow):
 * it sits at z -10 inside that section, so it paints over the section's own
 * background and under all of its content, with no wrapper needed.
 *
 * Used by: learning-studio Scene (every Studio section), the /tuitions and
 * /about sections, and the homepage.
 */
export function Ambient({
  tone = "dark",
  variant = 0,
  lines = true,
}: {
  tone?: "dark" | "light";
  /** 0 to 2: where the glows start, so stacked sections don't look identical. */
  variant?: 0 | 1 | 2;
  /** Faint horizontal chalk ruling under the glows. */
  lines?: boolean;
}) {
  return (
    <div aria-hidden className={`amb amb-${tone} amb-v${variant} pointer-events-none absolute inset-0 -z-10 overflow-hidden`}>
      {lines && <div className="amb-lines" />}
      <span className="amb-orb amb-orb-1" />
      <span className="amb-orb amb-orb-2" />
    </div>
  );
}
