import Link from "next/link";
import { ArrowUpRight, Check, Circle, Play, Sparkles, Bot, GraduationCap, MonitorPlay, Presentation } from "lucide-react";

/**
 * StudioCollage: the Learning Studio hub's hero picture, in the homepage's
 * style (HeroCollage): three tilted cards, one per kind of work, each showing a
 * small piece of it and linking to its page.
 *   AI at work: the draft-first rule as three steps, on chalk paper.
 *   Custom eLearning: a lesson player, on a glass layer.
 *   College programmes: a placement checklist, on chalk yellow.
 * Reuses the homepage's hc-* and hx-card-* motion (globals.css): fly in on
 * load, slow float, scroll depth; all CSS, all off for reduced motion.
 * Server component, no images, every word in the HTML.
 * Used in: (studio)/learning-studio/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black";

const shadow = "shadow-[0_30px_60px_-20px_color-mix(in_srgb,var(--black)_80%,transparent)]";

function CardHead({ title, sub, tone }: { title: string; sub: string; tone: "light" | "dark" }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className={`font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl ${tone === "light" ? "text-[color:var(--ink)]" : "text-chalk"}`}>{title}</p>
        <p className={`mt-1 text-xs sm:text-sm ${tone === "light" ? "text-[color:color-mix(in_srgb,var(--ink)_72%,transparent)]" : "text-chalk/70"}`}>{sub}</p>
      </div>
      <span
        aria-hidden
        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none ${tone === "light" ? "bg-[color:var(--ink)] text-chalk" : "bg-chalk-yellow text-[color:var(--ink)]"}`}
      >
        <ArrowUpRight size={16} />
      </span>
    </div>
  );
}

function Bubble({ icon: Icon, className, bg }: { icon: typeof Sparkles; className: string; bg: string }) {
  return (
    <span aria-hidden className={`hc-bubble pointer-events-none absolute flex items-center justify-center rounded-2xl shadow-2xl ${className}`} style={{ background: bg }}>
      <Icon className="h-1/2 w-1/2 text-[color:var(--ink)]" strokeWidth={2.25} />
    </span>
  );
}

export function StudioCollage() {
  return (
    <nav aria-label="What the Studio makes" className="relative mx-auto h-[540px] w-full max-w-[560px] sm:h-[520px] lg:h-[570px]">
      {/* Slow spinning ring and a soft light behind the cards */}
      <div aria-hidden className="pointer-events-none absolute inset-[6%] flex items-center justify-center">
        <svg className="hc-ring aspect-square w-[92%] opacity-70" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="sc-ring-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--pop-blue)" }} />
              <stop offset="35%" style={{ stopColor: "var(--pop-pink)" }} />
              <stop offset="70%" style={{ stopColor: "var(--chalk-yellow)" }} />
              <stop offset="100%" style={{ stopColor: "var(--pop-lime)" }} />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="47" fill="none" stroke="url(#sc-ring-grad)" strokeWidth="3" />
        </svg>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[10%]"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--pop-blue) 16%, transparent) 0%, color-mix(in srgb, var(--pop-pink) 10%, transparent) 45%, transparent 100%)" }}
      />

      <Bubble icon={Bot} className="hc-bubble-a left-[70%] top-[9%] z-40 h-12 w-12 sm:h-14 sm:w-14" bg="linear-gradient(135deg, var(--chalk-yellow), var(--pop-orange))" />
      <Bubble icon={Presentation} className="hc-bubble-b -right-1 top-[24%] z-0 h-11 w-11 sm:h-14 sm:w-14" bg="linear-gradient(135deg, var(--pop-pink), var(--pop-orange))" />
      <Bubble icon={MonitorPlay} className="hc-bubble-c -left-2 top-[60%] z-0 h-11 w-11 sm:h-12 sm:w-12" bg="linear-gradient(135deg, var(--pop-blue), var(--pop-lime))" />
      <Bubble icon={GraduationCap} className="hc-bubble-d bottom-[3%] right-[8%] z-40 h-12 w-12 sm:h-14 sm:w-14" bg="linear-gradient(135deg, var(--pop-lime), var(--chalk-yellow))" />
      <Sparkles aria-hidden className="hc-twinkle pointer-events-none absolute right-[4%] top-[2%] z-40 h-8 w-8 text-chalk-yellow" />

      {/* AI at work: the draft-first rule, on chalk paper */}
      <div className="hx-card-1 absolute left-0 top-[1%] z-10 w-[70%] sm:w-[58%]">
        <div className="hc-in-a">
          <div className="hc-float-a">
            <Link
              href="/learning-studio/ai-training"
              className={`group block -rotate-[6deg] rounded-3xl bg-[color:var(--paper)] p-5 ${shadow} transition duration-300 motion-reduce:transition-none hover:rotate-[-2deg] hover:scale-[1.04] sm:p-6 ${focusRing}`}
            >
              <CardHead title="AI at work" sub="Draft first, then ask AI" tone="light" />
              <ol className="mt-4 space-y-1.5 border-t-2 border-dashed border-[color:color-mix(in_srgb,var(--ink)_22%,transparent)] pt-4 font-special-elite text-base text-[color:var(--ink)] sm:text-lg">
                <li>1. Write your own draft</li>
                <li>2. Ask AI to improve it</li>
                <li className="flex items-center gap-2">
                  <span className="rounded-md bg-chalk-yellow px-2">3. Keep what&rsquo;s better</span>
                  <Check size={20} aria-hidden className="text-[color:var(--signal-green)]" strokeWidth={3.5} />
                </li>
              </ol>
            </Link>
          </div>
        </div>
      </div>

      {/* Custom eLearning: a lesson player, on glass */}
      <div className="hx-card-2 absolute right-0 top-[35%] z-20 w-[70%] sm:top-[30%] sm:w-[58%]">
        <div className="hc-in-b">
          <div className="hc-float-b">
            <Link
              href="/learning-studio/custom-courses"
              className={`hc-glass group block rotate-[5deg] rounded-3xl p-5 transition duration-300 motion-reduce:transition-none hover:rotate-[1deg] hover:scale-[1.04] sm:p-6 ${focusRing}`}
            >
              <CardHead title="Custom eLearning" sub="Built from your own material" tone="dark" />
              <div className="mt-4 flex items-center gap-3">
                <span aria-hidden className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-pop-blue text-[color:var(--ink)]">
                  <Play size={18} fill="currentColor" />
                </span>
                <p className="min-w-0 font-display text-sm font-bold leading-snug text-chalk">Module 2: handling the second objection</p>
              </div>
              <div aria-hidden className="mt-3 h-2 w-full overflow-hidden rounded-full bg-chalk/10">
                <div className="hc-progress h-full w-3/5 rounded-full" />
              </div>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                <li className="rounded-full bg-pop-blue px-2.5 py-1 text-xs font-bold text-[color:var(--ink)]">SCORM</li>
                <li className="rounded-full bg-pop-pink px-2.5 py-1 text-xs font-bold text-[color:var(--ink)]">xAPI</li>
                <li className="rounded-full bg-pop-lime px-2.5 py-1 text-xs font-bold text-[color:var(--ink)]">Learner reports</li>
              </ul>
            </Link>
          </div>
        </div>
      </div>

      {/* College programmes: a placement checklist, on chalk yellow */}
      <div className="hx-card-3 absolute bottom-[1%] left-[4%] z-30 w-[64%] sm:w-[54%]">
        <div className="hc-in-c">
          <div className="hc-float-c">
            <Link
              href="/learning-studio/colleges"
              className={`group block -rotate-[3deg] rounded-3xl bg-chalk-yellow p-5 ${shadow} transition duration-300 motion-reduce:transition-none hover:rotate-0 hover:scale-[1.04] sm:p-6 ${focusRing}`}
            >
              <CardHead title="College programmes" sub="Placement and industry tracks" tone="light" />
              <ul className="mt-4 space-y-1.5 text-sm font-semibold text-[color:var(--ink)]">
                <li className="flex items-center gap-2">
                  <Check size={16} aria-hidden strokeWidth={3.5} />
                  SQL and Python
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} aria-hidden strokeWidth={3.5} />
                  Cybersecurity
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
