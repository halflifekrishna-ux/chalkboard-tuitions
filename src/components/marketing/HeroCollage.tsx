import Link from "next/link";
import { ArrowUpRight, Check, Circle } from "lucide-react";

/**
 * HeroCollage: the homepage hero picture. Three cards, one per business, each
 * showing a small piece of the real work: a worked sum from a tuition class,
 * the draft-before-AI rule from corporate training, and a placement
 * checklist from the college programmes. Each card is a link to its page.
 *
 * Server component, no client JS and no images: every word is in the HTML.
 * Depth comes from CSS only: the cards drift apart on scroll (hx-card-*,
 * scroll-driven) and float slowly at rest (hc-float-*); both switch off for
 * reduced motion, and browsers without scroll timelines show them at rest.
 * Used in: (marketing)/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black";

function CardHead({ title, sub, tone }: { title: string; sub: string; tone: "light" | "dark" }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className={`font-playfair text-lg font-bold leading-tight sm:text-xl ${tone === "light" ? "text-[color:var(--ink)]" : "text-chalk"}`}>{title}</p>
        <p className={`mt-0.5 text-xs sm:text-sm ${tone === "light" ? "text-[color:color-mix(in_srgb,var(--ink)_70%,transparent)]" : "text-chalk/65"}`}>{sub}</p>
      </div>
      <ArrowUpRight
        size={18}
        aria-hidden
        className={`flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone === "light" ? "text-[color:var(--ink)]" : "text-chalk-yellow"}`}
      />
    </div>
  );
}

export function HeroCollage() {
  return (
    <nav aria-label="Choose where to go" className="relative mx-auto h-[500px] w-full max-w-[560px] sm:h-[480px] lg:h-[540px]">
      {/* soft light behind the cards, no frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[12%]"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--chalk-yellow) 16%, transparent) 0%, color-mix(in srgb, var(--board-stage) 70%, transparent) 45%, transparent 100%)" }}
      />

      {/* Tuitions: a page of chalk paper with a worked sum */}
      <div className="hx-card-1 absolute left-0 top-[2%] z-10 w-[66%] sm:w-[58%]">
        <div className="hc-float-a">
          <Link
            href="/tuitions"
            className={`group block -rotate-[5deg] rounded-2xl bg-[color:var(--paper)] p-5 shadow-2xl transition duration-300 hover:rotate-[-3deg] hover:scale-[1.02] sm:p-6 ${focusRing}`}
          >
            <CardHead title="Tuitions" sub="Grades 1 to 10, CBSE, ICSE and State Board" tone="light" />
            <div className="mt-4 space-y-1 border-t border-dashed border-[color:color-mix(in_srgb,var(--ink)_25%,transparent)] pt-4 font-special-elite text-base text-[color:var(--ink)] sm:text-lg">
              <p>3x + 5 = 20</p>
              <p>3x = 15</p>
              <p className="flex items-center gap-2">
                <span className="rounded bg-[color:color-mix(in_srgb,var(--chalk-yellow)_55%,transparent)] px-1.5">x = 5</span>
                <Check size={18} aria-hidden className="text-[color:var(--signal-green)]" strokeWidth={3} />
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Corporate training: the draft-first rule, on board green */}
      <div className="hx-card-2 absolute right-0 top-[34%] z-20 sm:top-[30%] w-[66%] sm:w-[58%]">
        <div className="hc-float-b">
          <Link
            href="/learning-studio/companies"
            className={`group block rotate-[4deg] rounded-2xl border border-chalk-yellow/40 bg-board-deep p-5 shadow-2xl transition duration-300 hover:rotate-[2deg] hover:scale-[1.02] sm:p-6 ${focusRing}`}
          >
            <CardHead title="Corporate training" sub="For Indian and international teams" tone="dark" />
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {["AI at work", "POSH", "Excel"].map((t) => (
                <li key={t} className="rounded-full bg-chalk/10 px-2.5 py-1 text-xs font-medium text-chalk/85">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-chalk-yellow">Draft it yourself first, then ask AI.</p>
            <div aria-hidden className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-chalk/10">
              <div className="h-full w-3/5 rounded-full bg-chalk-yellow" />
            </div>
          </Link>
        </div>
      </div>

      {/* Colleges: a placement checklist, on chalk yellow */}
      <div className="hx-card-3 absolute bottom-[2%] left-[6%] z-30 w-[62%] sm:w-[54%]">
        <div className="hc-float-c">
          <Link
            href="/learning-studio/colleges"
            className={`group block -rotate-[2deg] rounded-2xl bg-chalk-yellow p-5 shadow-2xl transition duration-300 hover:rotate-0 hover:scale-[1.02] sm:p-6 ${focusRing}`}
          >
            <CardHead title="Colleges" sub="Placement and industry programmes" tone="light" />
            <ul className="mt-4 space-y-1.5 text-sm font-medium text-[color:var(--ink)]">
              <li className="flex items-center gap-2">
                <Check size={16} aria-hidden strokeWidth={3} />
                SQL and Python
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} aria-hidden strokeWidth={3} />
                Excel and Power BI
              </li>
              <li className="flex items-center gap-2">
                <Circle size={16} aria-hidden strokeWidth={2.5} />
                Mock interview
              </li>
            </ul>
          </Link>
        </div>
      </div>
    </nav>
  );
}
