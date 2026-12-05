import Link from "next/link";
import { ArrowUpRight, Check, Circle } from "lucide-react";

/**
 * HeroCollage: the homepage hero picture. Three cards, one per business, each
 * showing a small piece of the real work: a worked sum from a tuition class,
 * the draft-before-AI rule from corporate training, and a placement
 * checklist from the college programmes. Each card is a link to its page.
 *
 * Brand palette only: paper, board green with a gold hairline, chalk yellow.
 * Server component, no client JS and no images: every word is in the HTML.
 * Layers, outside in: hx-card-* (scroll depth) > hc-in-* (settles in on
 * load) > hc-float-* (a slow, small float) > the link (tilt and hover).
 * Every animation is CSS and switches off for reduced motion.
 * Used in: (marketing)/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black";

const shadow = "shadow-[0_28px_56px_-24px_color-mix(in_srgb,var(--black)_85%,transparent)]";

function CardHead({ title, sub, tone }: { title: string; sub: string; tone: "light" | "dark" }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className={`font-playfair text-xl font-bold leading-tight sm:text-[1.4rem] ${tone === "light" ? "text-[color:var(--ink)]" : "text-chalk"}`}>{title}</p>
        <p className={`mt-1 text-xs sm:text-sm ${tone === "light" ? "text-[color:color-mix(in_srgb,var(--ink)_68%,transparent)]" : "text-chalk/60"}`}>{sub}</p>
      </div>
      <ArrowUpRight
        size={18}
        aria-hidden
        className={`mt-1 flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone === "light" ? "text-[color:var(--ink)]" : "text-chalk-yellow"}`}
      />
    </div>
  );
}

export function HeroCollage() {
  return (
    <nav aria-label="Choose where to go" className="relative mx-auto h-[500px] w-full max-w-[540px] sm:h-[480px] lg:h-[540px]">
      {/* Tuitions: a page of chalk paper with a worked sum */}
      <div className="hx-card-1 absolute left-0 top-[2%] z-10 w-[66%] sm:w-[58%]">
        <div className="hc-in-a">
          <div className="hc-float-a">
            <Link
              href="/tuitions"
              className={`group block -rotate-[4deg] rounded-2xl bg-[color:var(--paper)] p-5 ${shadow} transition duration-500 hover:-rotate-[2deg] sm:p-6 ${focusRing}`}
            >
              <CardHead title="Tuitions" sub="Grades 1 to 10, CBSE, ICSE and State Board" tone="light" />
              <div className="mt-4 space-y-1 border-t border-dashed border-[color:color-mix(in_srgb,var(--ink)_22%,transparent)] pt-4 font-special-elite text-lg text-[color:var(--ink)]">
                <p>3x + 5 = 20</p>
                <p>3x = 15</p>
                <p className="flex items-center gap-2">
                  <span className="rounded bg-[color:color-mix(in_srgb,var(--chalk-yellow)_55%,transparent)] px-1.5">x = 5</span>
                  <Check size={18} aria-hidden className="text-[color:var(--forest)]" strokeWidth={3} />
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Corporate training: the draft-first rule, on board green with a gold hairline */}
      <div className="hx-card-2 absolute right-0 top-[34%] z-20 w-[66%] sm:top-[30%] sm:w-[58%]">
        <div className="hc-in-b">
          <div className="hc-float-b">
            <Link
              href="/learning-studio/companies"
              className={`group block rotate-[3deg] rounded-2xl border border-[color:color-mix(in_srgb,var(--gold)_55%,transparent)] bg-board-deep p-5 ${shadow} transition duration-500 hover:rotate-[1.5deg] sm:p-6 ${focusRing}`}
            >
              <CardHead title="Corporate training" sub="For Indian and international teams" tone="dark" />
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {["AI at work", "POSH", "Excel"].map((t) => (
                  <li key={t} className="rounded-full border border-chalk/15 px-2.5 py-1 text-xs text-chalk/80">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-playfair text-base text-chalk-yellow">Draft it yourself first, then ask AI.</p>
              <div aria-hidden className="mt-3 h-px w-full bg-chalk/10">
                <div className="h-px w-3/5 bg-chalk-yellow" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Colleges: a placement checklist, on chalk yellow */}
      <div className="hx-card-3 absolute bottom-[2%] left-[5%] z-30 w-[62%] sm:w-[54%]">
        <div className="hc-in-c">
          <div className="hc-float-c">
            <Link
              href="/learning-studio/colleges"
              className={`group block -rotate-[2deg] rounded-2xl bg-chalk-yellow p-5 ${shadow} transition duration-500 hover:-rotate-[0.5deg] sm:p-6 ${focusRing}`}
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
      </div>
    </nav>
  );
}
