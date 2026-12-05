import Link from "next/link";
import { type LucideIcon, ArrowRight, GraduationCap, Briefcase, School, LogIn } from "lucide-react";
import { RECORD } from "@/lib/portfolio";

/**
 * Pathways: the homepage's three doors, one per business, set as equals.
 * Same size and parts: a keyword title (h3, the anchor that links each
 * landing page), one sentence, one fact and the link. One surface for all
 * three; each carries a small accent of its own from the brand palette
 * (chalk yellow, gold, brand green) on the icon and a thin top line. They
 * settle in from three sides as they scroll into view (CSS only). Chalkboard OS is a quiet full-width strip below.
 * Server component, zero client JS. Used in: (marketing)/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-deep";

type Path = {
  href: string;
  title: string;
  description: string;
  fact: string;
  cta: string;
  icon: LucideIcon;
  /** CSS colour (a token) that identifies this business. */
  hue: string;
  pan: string;
};

const PATHS: Path[] = [
  {
    href: "/tuitions",
    title: "Tuitions for Grades 1 to 10",
    description: "CBSE, ICSE and State Board tuitions in Kammanahalli, near Kalyan Nagar and HRBR Layout.",
    fact: "Small batches, 4 to 8 PM, Monday to Friday",
    cta: "See how classes run",
    icon: GraduationCap,
    hue: "var(--chalk-yellow)",
    pan: "pan-from-left",
  },
  {
    href: "/learning-studio/companies",
    title: "Corporate training for teams",
    description: "AI at work, POSH, Excel and Power BI, communication and custom eLearning for companies.",
    fact: "On site in Bengaluru, or live online for international teams",
    cta: "See training topics",
    icon: Briefcase,
    hue: "var(--gold)",
    pan: "pan-from-below",
  },
  {
    href: "/learning-studio/colleges",
    title: "Placement training for colleges",
    description: "Placement readiness and industry tracks in SQL, Python, Excel, Power BI and FinTech.",
    fact: RECORD,
    cta: "See college programmes",
    icon: School,
    hue: "var(--signal-green-light)",
    pan: "pan-from-right",
  },
];

function PathwayCard({ path }: { path: Path }) {
  const Icon = path.icon;
  return (
    <div className={`${path.pan} flex min-w-0`}>
      <Link
        href={path.href}
        style={{ ["--hue" as string]: path.hue }}
        className={`pw-card group relative flex w-full min-w-0 flex-col overflow-hidden rounded-2xl p-7 transition duration-500 hover:-translate-y-1 sm:p-8 ${focusRing}`}
      >
        <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-[color:var(--hue)] opacity-70" />
        <span
          aria-hidden
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[color:color-mix(in_srgb,var(--hue)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--hue)_8%,transparent)]"
        >
          <Icon size={22} className="text-[color:var(--hue)]" strokeWidth={1.75} />
        </span>
        <h3 className="mt-7 break-words font-playfair text-[1.65rem] font-bold leading-[1.15] tracking-tight text-chalk sm:text-[1.85rem]">{path.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-chalk/65">{path.description}</p>
        <p className="mt-5 border-t border-chalk/10 pt-4 text-sm text-chalk/80">{path.fact}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-[color:var(--hue)]">
          {path.cta}
          <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </Link>
    </div>
  );
}

export function Pathways() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {PATHS.map((p) => (
          <PathwayCard key={p.href} path={p} />
        ))}
      </div>

      {/* Quiet OS utility strip, full width */}
      <Link
        href="/admin/login"
        className={`pan-in group mt-5 flex items-center justify-between gap-4 rounded-2xl border border-chalk/10 bg-chalk/[0.03] px-5 py-4 transition-colors hover:bg-chalk/[0.07] ${focusRing}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-chalk/5" aria-hidden>
            <LogIn size={16} className="text-chalk/60" />
          </span>
          <p className="truncate text-sm font-semibold text-chalk/85">
            Chalkboard OS <span className="font-normal text-chalk/60">for students, parents, teachers and admin</span>
          </p>
        </div>
        <span className="inline-flex flex-shrink-0 items-center gap-1.5 text-sm font-medium text-chalk/60 group-hover:text-chalk">
          Login
          <ArrowRight size={15} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}
