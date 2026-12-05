import Link from "next/link";
import { ArrowUpRight, Check, Circle, Sparkles, Calculator, BrainCircuit, Trophy, Code2 } from "lucide-react";

/**
 * HeroCollage: the homepage hero picture. Three cards, one per business, each
 * showing a small piece of the real work: a worked sum from a tuition class,
 * the draft-before-AI rule from corporate training, and a placement
 * checklist from the college programmes. Each card is a link to its page.
 *
 * Server component, no client JS and no images: every word is in the HTML.
 * Layers, outside in: hx-card-* (scroll depth) > hc-in-* (fly in on load) >
 * hc-float-* (slow float) > the link (tilt and hover). Behind them sit a
 * spinning colour ring and floating icon bubbles, all decorative. Every
 * animation is CSS and switches off for reduced motion.
 * Used in: (marketing)/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black";

function CardHead({ title, sub, tone }: { title: string; sub: string; tone: "light" | "dark" }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className={`font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl ${tone === "light" ? "text-[color:var(--ink)]" : "text-chalk"}`}>{title}</p>
        <p className={`mt-1 text-xs sm:text-sm ${tone === "light" ? "text-[color:color-mix(in_srgb,var(--ink)_72%,transparent)]" : "text-chalk/70"}`}>{sub}</p>
      </div>
      <span
        aria-hidden
        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${tone === "light" ? "bg-[color:var(--ink)] text-chalk" : "bg-chalk-yellow text-[color:var(--ink)]"}`}
      >
        <ArrowUpRight size={16} />
      </span>
    </div>
  );
}

/** A decorative icon bubble that bobs on its own rhythm. */
function Bubble({ icon: Icon, className, bg }: { icon: typeof Sparkles; className: string; bg: string }) {
  return (
    <span aria-hidden className={`hc-bubble pointer-events-none absolute flex items-center justify-center rounded-2xl shadow-2xl ${className}`} style={{ background: bg }}>
      <Icon className="h-1/2 w-1/2 text-[color:var(--ink)]" strokeWidth={2.25} />
    </span>
  );
}

export function HeroCollage() {
  return (
    <nav aria-label="Choose where to go" className="relative mx-auto h-[520px] w-full max-w-[560px] sm:h-[500px] lg:h-[560px]">
      {/* A slow spinning ring of colour and a soft light behind the cards */}
      <div aria-hidden className="pointer-events-none absolute inset-[6%] flex items-center justify-center">
        {/* An SVG stroke, not a masked shape: it spins on the compositor without repainting. */}
        <svg className="hc-ring aspect-square w-[92%] opacity-70" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="hc-ring-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--chalk-yellow)" }} />
              <stop offset="35%" style={{ stopColor: "var(--pop-pink)" }} />
              <stop offset="70%" style={{ stopColor: "var(--pop-blue)" }} />
              <stop offset="100%" style={{ stopColor: "var(--pop-lime)" }} />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="47" fill="none" stroke="url(#hc-ring-grad)" strokeWidth="3" />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[10%]"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--chalk-yellow) 18%, transparent) 0%, color-mix(in srgb, var(--pop-pink) 10%, transparent) 45%, transparent 100%)" }}
      />

      <Bubble icon={Calculator} className="hc-bubble-a left-[72%] top-[11%] z-40 h-12 w-12 sm:h-14 sm:w-14" bg="linear-gradient(135deg, var(--pop-lime), var(--chalk-yellow))" />
      <Bubble icon={BrainCircuit} className="hc-bubble-b -right-1 top-[22%] z-0 h-11 w-11 sm:h-14 sm:w-14" bg="linear-gradient(135deg, var(--pop-pink), var(--pop-orange))" />
      <Bubble icon={Code2} className="hc-bubble-c -left-2 top-[58%] z-0 h-11 w-11 sm:h-12 sm:w-12" bg="linear-gradient(135deg, var(--pop-blue), var(--pop-lime))" />
      <Bubble icon={Trophy} className="hc-bubble-d bottom-[4%] right-[8%] z-40 h-12 w-12 sm:h-14 sm:w-14" bg="linear-gradient(135deg, var(--chalk-yellow), var(--pop-orange))" />
      <Sparkles aria-hidden className="hc-twinkle pointer-events-none absolute right-[4%] top-[3%] z-40 h-8 w-8 text-chalk-yellow" />

      {/* Tuitions: a page of chalk paper with a worked sum */}
      <div className="hx-card-1 absolute left-0 top-[2%] z-10 w-[68%] sm:w-[58%]">
        <div className="hc-in-a">
          <div className="hc-float-a">
            <Link
              href="/tuitions"
              className={`group block -rotate-[6deg] rounded-3xl bg-[color:var(--paper)] p-5 shadow-[0_30px_60px_-20px_color-mix(in_srgb,var(--black)_80%,transparent)] transition duration-300 hover:rotate-[-2deg] hover:scale-[1.04] sm:p-6 ${focusRing}`}
            >
              <CardHead title="Tuitions" sub="Grades 1 to 10, CBSE, ICSE and State Board" tone="light" />
              <div className="mt-4 space-y-1 border-t-2 border-dashed border-[color:color-mix(in_srgb,var(--ink)_22%,transparent)] pt-4 font-special-elite text-lg text-[color:var(--ink)] sm:text-xl">
                <p>3x + 5 = 20</p>
                <p>3x = 15</p>
                <p className="flex items-center gap-2">
                  <span className="rounded-md bg-chalk-yellow px-2">x = 5</span>
                  <Check size={20} aria-hidden className="text-[color:var(--signal-green)]" strokeWidth={3.5} />
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Corporate training: the draft-first rule, on a glass layer */}
      <div className="hx-card-2 absolute right-0 top-[34%] z-20 w-[68%] sm:top-[29%] sm:w-[58%]">
        <div className="hc-in-b">
          <div className="hc-float-b">
            <Link
              href="/learning-studio/companies"
              className={`hc-glass group block rotate-[5deg] rounded-3xl p-5 transition duration-300 hover:rotate-[1deg] hover:scale-[1.04] sm:p-6 ${focusRing}`}
            >
              <CardHead title="Corporate training" sub="For Indian and international teams" tone="dark" />
              <ul className="mt-4 flex flex-wrap gap-1.5">
                <li className="rounded-full bg-pop-pink px-2.5 py-1 text-xs font-bold text-[color:var(--ink)]">AI at work</li>
                <li className="rounded-full bg-pop-blue px-2.5 py-1 text-xs font-bold text-[color:var(--ink)]">POSH</li>
                <li className="rounded-full bg-pop-lime px-2.5 py-1 text-xs font-bold text-[color:var(--ink)]">Excel</li>
              </ul>
              <p className="mt-4 font-display text-base font-bold text-chalk-yellow">Draft it yourself first, then ask AI.</p>
              <div aria-hidden className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-chalk/10">
                <div className="hc-progress h-full w-3/5 rounded-full" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Colleges: a placement checklist, on chalk yellow */}
      <div className="hx-card-3 absolute bottom-[2%] left-[4%] z-30 w-[64%] sm:w-[54%]">
        <div className="hc-in-c">
          <div className="hc-float-c">
            <Link
              href="/learning-studio/colleges"
              className={`group block -rotate-[3deg] rounded-3xl bg-chalk-yellow p-5 shadow-[0_30px_60px_-20px_color-mix(in_srgb,var(--black)_80%,transparent)] transition duration-300 hover:rotate-0 hover:scale-[1.04] sm:p-6 ${focusRing}`}
            >
              <CardHead title="Colleges" sub="Placement and industry programmes" tone="light" />
              <ul className="mt-4 space-y-1.5 text-sm font-semibold text-[color:var(--ink)]">
                <li className="flex items-center gap-2">
                  <Check size={16} aria-hidden strokeWidth={3.5} />
                  SQL and Python
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} aria-hidden strokeWidth={3.5} />
                  Excel and Power BI
                </li>
                <li className="flex items-center gap-2">
                  <Circle size={16} aria-hidden strokeWidth={3} />
                  Mock interview
                </li>
              </ul>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
