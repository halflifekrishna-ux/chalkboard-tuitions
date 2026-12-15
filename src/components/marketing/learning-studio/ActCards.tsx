import { ACTS, HEADING } from "./courseBuildContent";

/**
 * The four acts of "how a course gets built", as four colour cards with a small
 * picture each. Server-safe markup (no hooks), so the static version, the
 * reduced-motion version and the phone version all share it, and the words are
 * in the HTML for search engines. The pinned, scrubbed animation in
 * CourseBuild is for laptops only: on a phone it left a screen-high gap every
 * time a caption changed, so phones get these cards instead.
 *
 * Motion: each card pans in as it scrolls into view (pan-from-below, CSS) and
 * the pictures float slowly (hc-float-*, CSS); both are off for reduced motion.
 * Used in: CourseBuild (phones, reduced motion), CourseBuildStatic.
 */

const HUES = ["var(--chalk-yellow)", "var(--pop-pink)", "var(--pop-blue)", "var(--pop-lime)"];

/** Heading: the first sentence plain, the second in the gradient. */
export function CourseBuildHeading() {
  const [a, ...rest] = HEADING.title.split(". ");
  return (
    <div className="text-center">
      <p className="text-base font-semibold text-chalk-yellow">{HEADING.kicker}</p>
      <h2 className="mx-auto mt-4 max-w-3xl text-balance break-words font-display text-[clamp(2.2rem,6vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-chalk">
        {a}. <span className="hero-gradient-text">{rest.join(". ")}</span>
      </h2>
    </div>
  );
}

const chip = "rounded-lg border border-dashed px-2.5 py-1.5 text-[11px] font-bold";

/** One small picture per act. Decorative: the caption carries the meaning. */
function Picture({ i }: { i: number }) {
  if (i === 0)
    // scattered notes
    return (
      <div aria-hidden className="relative h-24 w-full">
        <span className={`hc-float-a absolute left-[4%] top-1 -rotate-[8deg] bg-chalk-yellow/15 text-chalk ${chip} border-chalk-yellow/60`}>The hook</span>
        <span className={`hc-float-b absolute right-[6%] top-3 rotate-[7deg] bg-chalk-yellow/15 text-chalk ${chip} border-chalk-yellow/60`}>The idea</span>
        <span className={`hc-float-c absolute bottom-1 left-[28%] -rotate-[3deg] bg-chalk-yellow/15 text-chalk ${chip} border-chalk-yellow/60`}>The decision</span>
      </div>
    );
  if (i === 1)
    // an ordered spine
    return (
      <div aria-hidden className="flex h-24 items-center justify-center gap-3">
        {["01", "02", "03"].map((n) => (
          <span key={n} className="relative flex h-20 w-14 items-end justify-center rounded-lg border border-dashed border-pop-pink/70 pb-2 text-xs font-bold text-pop-pink">
            {n}
          </span>
        ))}
        <span className="h-px w-6 bg-pop-pink/60" />
      </div>
    );
  if (i === 2)
    // a decision
    return (
      <div aria-hidden className="mx-auto flex h-24 w-full max-w-[220px] flex-col justify-center gap-2">
        <span className="rounded-lg border border-pop-blue/70 bg-pop-blue/15 px-3 py-2 text-sm font-bold text-pop-blue">Push back</span>
        <span className="rounded-lg border border-chalk/20 px-3 py-2 text-sm text-chalk/60">Concede</span>
      </div>
    );
  // a result
  return (
    <div aria-hidden className="flex h-24 items-end justify-center gap-4">
      <div className="flex items-end gap-1.5">
        {[28, 46, 34, 62, 80].map((h, n) => (
          <span key={n} className="w-3 rounded-sm bg-pop-lime/90" style={{ height: h }} />
        ))}
      </div>
      <p className="pb-1 text-xs font-bold text-chalk/70">streak · 3</p>
    </div>
  );
}

export function ActCards() {
  return (
    <ol className="mt-10 grid gap-5 md:grid-cols-2">
      {ACTS.map((act, i) => (
        <li
          key={act.kicker}
          className="pan-from-below relative overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/[0.04] p-6"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25"
            style={{ background: `radial-gradient(closest-side, ${HUES[i]}, transparent)` }}
          />
          <p className="relative font-display text-5xl font-extrabold leading-none tracking-tight" style={{ color: HUES[i] }}>
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="relative mt-4 font-display text-xl font-extrabold tracking-tight text-chalk">
            {act.kicker.replace(/^\d+ · /, "")}
          </p>
          <p className="relative mt-2 text-base leading-snug text-chalk/75">{act.line}</p>
          <div className="relative mt-5">
            <Picture i={i} />
          </div>
        </li>
      ))}
    </ol>
  );
}
