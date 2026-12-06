import Link from "next/link";
import { type LucideIcon, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Ambient } from "@/components/ui/ambient";
import { cn } from "@/lib/utils";

/**
 * The Learning Studio's loud kit: the homepage look (dark board, moving colour
 * light, Bricolage display type, pop-colour cards) for every Studio page, so
 * the hub and the service pages read as one site. Server components, no JS;
 * motion is the homepage CSS in globals.css (hero-word, hero-rise, pan-*,
 * aurora, pw-card), all of it off for reduced motion.
 *
 * Rule for pages built on it: one idea per section, a heading plus one line
 * and something to look at. Detail goes in the FAQ, not in paragraphs.
 * Used in: learning-studio hub, companies, colleges, ai-training, custom-courses.
 */

export const popFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black";

const primaryBtn =
  "btn-shine relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--chalk-yellow)_0%,var(--gold)_100%)] px-8 py-4 font-display text-base font-bold text-board-deep shadow-[0_12px_40px_-8px_color-mix(in_srgb,var(--chalk-yellow)_60%,transparent)] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-chalk/25 bg-chalk/[0.06] px-8 py-4 font-display text-base font-bold text-chalk transition duration-200 hover:-translate-y-0.5 hover:border-pop-pink/70 hover:bg-pop-pink/10 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

type Action = { href: string; label: string };

/** The hero: a label, two short headline lines (the second in the gradient), one sentence, two actions, and an optional picture beside it. */
export function PopHero({
  label,
  line1,
  line2,
  sub,
  primary,
  secondary,
  children,
}: {
  label: string;
  line1: string;
  line2: string;
  sub: string;
  primary: Action;
  secondary?: Action;
  /** The picture: shown beside the copy on laptops, under it on phones. */
  children?: React.ReactNode;
}) {
  return (
    <section className="relative pb-20 pt-28 sm:pt-32 lg:flex lg:min-h-[92svh] lg:items-center lg:pb-16">
      <div aria-hidden className="hero-bg-fade pointer-events-none absolute inset-0 overflow-hidden">
        <span className="aurora aurora-a" />
        <span className="aurora aurora-b" />
        <span className="aurora aurora-c" />
        <span className="aurora aurora-d" />
        <div className="grid-floor">
          <div className="grid-floor-plane" />
        </div>
        <div className="grain absolute inset-0" />
      </div>
      <Container className="relative z-10">
        <div className={cn("grid items-center gap-12 lg:gap-10", children && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]")}>
          <div className="hx-copy min-w-0">
            <p className="hero-rise text-base font-semibold text-chalk-yellow">{label}</p>
            <h1 className="mt-4 break-words font-display font-extrabold leading-[0.95] tracking-[-0.04em] text-[clamp(3rem,8.5vw,6.5rem)]">
              <span className="hero-word hero-word-1 block">{line1}</span>
              <span className="hero-word hero-word-2 hero-gradient-text block">{line2}</span>
            </h1>
            <p className="hero-rise mt-7 max-w-md text-lg leading-relaxed text-chalk/80 sm:text-xl">{sub}</p>
            <div className="hero-rise-late mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={primary.href} className={cn(primaryBtn, popFocus)}>
                {primary.label}
                <ArrowRight size={18} aria-hidden />
              </Link>
              {secondary && (
                <Link href={secondary.href} className={cn(secondaryBtn, popFocus)}>
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
          {children && <div className="hero-rise-late min-w-0">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

/** A dark section with the looping colour light behind it. */
export function PopSection({
  id,
  labelledBy,
  variant = 1,
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  variant?: 0 | 1 | 2;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative isolate scroll-mt-28 overflow-clip py-16 sm:py-24", className)}>
      <Ambient tone="dark" variant={variant} />
      <Container className="relative z-10">{children}</Container>
    </section>
  );
}

/** The big section heading. Wrap one word in <Pop> or <Outline> for colour. */
export function PopHeading({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className={cn("pan-in-left max-w-4xl break-words font-display text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em]", className)}
    >
      {children}
    </h2>
  );
}

export const Pop = ({ children }: { children: React.ReactNode }) => <span className="hero-gradient-text">{children}</span>;
export const Outline = ({ children }: { children: React.ReactNode }) => <span className="outline-text">{children}</span>;

/** One line under a heading. */
export function PopLead({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("pan-in-slow mt-6 max-w-xl text-lg leading-relaxed text-chalk/75 sm:text-xl", className)}>{children}</p>;
}

/** The pop palette, in the order cards take it. */
const HUES: [string, string][] = [
  ["var(--pop-pink)", "var(--pop-orange)"],
  ["var(--chalk-yellow)", "var(--pop-orange)"],
  ["var(--pop-blue)", "var(--pop-lime)"],
  ["var(--pop-lime)", "var(--pop-blue)"],
];
const PANS = ["pan-from-left", "pan-from-below", "pan-from-below", "pan-from-right"];

export type PopCardItem = {
  title: string;
  body: string;
  pills?: string[];
  href?: string;
  cta?: string;
  icon?: LucideIcon;
  id?: string;
};

/** Colour-coded cards: icon, title, one line, tags, and a link when there is one. */
export function PopCards({ items, cols = 3 }: { items: PopCardItem[]; cols?: 2 | 3 | 4 }) {
  return (
    <>
    {/* Phones: one swipeable row (each card 82% wide, snapping), so six cards
        cost one card's height. Tablets and up: the grid. */}
    <div
      className={cn(
        "-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:snap-none sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2",
        cols === 3 && "lg:grid-cols-3",
        cols === 4 && "lg:grid-cols-4"
      )}
    >
      {items.map((it, i) => {
        const [hue, hue2] = HUES[i % HUES.length];
        const Icon = it.icon;
        const inner = (
          <>
            <span aria-hidden className="pw-glow pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 transition-opacity duration-500 group-hover:opacity-80" />
            {Icon ? (
              <span
                aria-hidden
                className="relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none"
                style={{ background: "linear-gradient(135deg, var(--hue), var(--hue2))" }}
              >
                <Icon size={26} className="text-[color:var(--ink)]" strokeWidth={2.25} />
              </span>
            ) : (
              <span aria-hidden className="relative font-display text-5xl font-extrabold leading-none" style={{ color: "var(--hue)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            <h3 className="relative mt-6 break-words font-display text-[1.6rem] font-extrabold leading-[1.1] tracking-tight text-chalk">{it.title}</h3>
            <p className="relative mt-3 text-base leading-relaxed text-chalk/70">{it.body}</p>
            {it.pills && (
              <ul className="relative mt-5 flex flex-wrap gap-1.5">
                {it.pills.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-[color:color-mix(in_srgb,var(--hue)_45%,transparent)] bg-[color:color-mix(in_srgb,var(--hue)_12%,transparent)] px-3 py-1 text-sm text-chalk/90"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            )}
            {it.href && it.cta && (
              <span className="relative mt-auto inline-flex items-center gap-2 pt-7 font-display text-base font-bold text-[color:var(--hue)]">
                {it.cta}
                <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none" />
              </span>
            )}
          </>
        );
        const style = { ["--hue" as string]: hue, ["--hue2" as string]: hue2 };
        const box = "pw-card group relative flex w-full min-w-0 flex-col overflow-hidden rounded-[28px] p-6 sm:p-7";
        return (
          <div key={it.id ?? it.title} id={it.id} className={`${PANS[i % PANS.length]} flex w-[82%] min-w-0 shrink-0 snap-start scroll-mt-28 sm:w-auto sm:shrink`}>
            {it.href ? (
              <Link
                href={it.href}
                style={style}
                className={cn(box, "transition duration-300 hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0", popFocus)}
              >
                {inner}
              </Link>
            ) : (
              <div style={style} className={box}>
                {inner}
              </div>
            )}
          </div>
        );
      })}
    </div>
      {items.length > 1 && <SwipeHint />}
    </>
  );
}

const STEP_HUES = ["var(--chalk-yellow)", "var(--pop-pink)", "var(--pop-blue)", "var(--pop-lime)"];

/** "Swipe" with an arrow, phones only, under a sideways row. */
export function SwipeHint() {
  return (
    <p aria-hidden className="mt-1 flex items-center gap-2 text-sm font-semibold text-chalk/55 sm:hidden">
      Swipe for more <ArrowRight size={15} className="motion-safe:animate-pulse" />
    </p>
  );
}

/** Numbered steps, big numbers, one line each. */
export function PopSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <>
    <ol
      className={cn(
        "-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:snap-none sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2",
        steps.length >= 4 && "lg:grid-cols-4",
        steps.length === 3 && "lg:grid-cols-3"
      )}
    >
      {steps.map((st, i) => (
        <li
          key={st.title}
          className={`${PANS[i % PANS.length]} relative w-[72%] shrink-0 snap-start overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/[0.04] p-6 sm:w-auto sm:shrink sm:p-7`}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full opacity-25"
            style={{ background: `radial-gradient(closest-side, ${STEP_HUES[i % 4]}, transparent)` }}
          />
          <p className="relative font-display text-6xl font-extrabold leading-none tracking-tight" style={{ color: STEP_HUES[i % 4] }}>
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="relative mt-5 font-display text-2xl font-extrabold tracking-tight">{st.title}</h3>
          <p className="relative mt-2 text-base leading-relaxed text-chalk/75">{st.body}</p>
        </li>
      ))}
    </ol>
    <SwipeHint />
    </>
  );
}

/** Tags on the dark board, for lists such as tools or roles. */
export function PopTags({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((t, i) => (
        <li
          key={t}
          className="rounded-full px-4 py-2 font-display text-sm font-bold text-[color:var(--ink)] sm:text-base"
          style={{ background: STEP_HUES[i % 4] }}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/** A text link with an arrow, in chalk yellow. */
export function PopLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "mt-10 inline-flex items-center gap-2 font-display text-base font-bold text-chalk-yellow underline decoration-chalk-yellow/40 decoration-2 underline-offset-4 transition-colors hover:decoration-chalk-yellow",
        popFocus,
        className
      )}
    >
      {children} <ArrowRight size={17} aria-hidden />
    </Link>
  );
}

/** The faculty line, set big with a pink rule. */
export function PopQuote() {
  return (
    <blockquote className="pan-in-slow mt-14 max-w-4xl border-l-4 border-pop-pink pl-6">
      <p className="font-display text-[clamp(1.5rem,3.6vw,2.4rem)] font-bold leading-[1.2] tracking-tight">
        &ldquo;Nobody in Bangalore is doing interactive training like this, or going this deep on AI with students.&rdquo;
      </p>
      <footer className="mt-4 text-sm text-chalk/65">Faculty, East Point College of Management</footer>
    </blockquote>
  );
}

const CLOUD_TILT = ["-rotate-[5deg]", "rotate-[4deg]", "-rotate-[2deg]", "rotate-[6deg]", "-rotate-[4deg]", "rotate-[2deg]"];
const CLOUD_FLOAT = ["hc-float-a", "hc-float-b", "hc-float-c"];
const CLOUD_BG = ["var(--chalk-yellow)", "var(--pop-pink)", "var(--pop-blue)", "var(--pop-lime)", "var(--pop-orange)", "var(--paper)"];

/**
 * The hero picture for a page without a demo: its real topics as big tilted
 * chips that fly in and float, over a spinning colour ring. The chips are a
 * list, so the topics are in the HTML.
 */
export function PopCloud({ items, label }: { items: string[]; label: string }) {
  return (
    <div className="relative mx-auto flex min-h-[340px] w-full max-w-[560px] items-center justify-center py-6 sm:min-h-[420px]">
      <div aria-hidden className="pointer-events-none absolute inset-[4%] flex items-center justify-center">
        <svg className="hc-ring aspect-square w-[88%] opacity-60" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="pc-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--chalk-yellow)" }} />
              <stop offset="40%" style={{ stopColor: "var(--pop-pink)" }} />
              <stop offset="75%" style={{ stopColor: "var(--pop-blue)" }} />
              <stop offset="100%" style={{ stopColor: "var(--pop-lime)" }} />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="47" fill="none" stroke="url(#pc-ring)" strokeWidth="2.5" />
        </svg>
      </div>
      <ul aria-label={label} className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {items.map((t, i) => (
          <li key={t} className={`hc-in-${["a", "b", "c"][i % 3]}`}>
            <span className={`${CLOUD_FLOAT[i % 3]} block`}>
              <span
                className={`${CLOUD_TILT[i % CLOUD_TILT.length]} block rounded-2xl px-4 py-3 font-display text-lg font-extrabold tracking-tight text-[color:var(--ink)] shadow-[0_20px_40px_-18px_color-mix(in_srgb,var(--black)_80%,transparent)] sm:px-5 sm:py-3.5 sm:text-2xl`}
                style={{ background: CLOUD_BG[i % CLOUD_BG.length] }}
              >
                {t}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
