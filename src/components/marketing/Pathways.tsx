import Link from "next/link";
import { type LucideIcon, ArrowRight, GraduationCap, Briefcase, School, LogIn } from "lucide-react";
import { RECORD } from "@/lib/portfolio";

/**
 * Pathways: the homepage's three doors, one per business, set as equals.
 * Same size and parts: a keyword title (h3, the anchor that links each
 * landing page), one sentence, one fact and the link. Each business has its
 * own colour (yellow, pink, blue), shown in the icon tile, the glowing edge
 * and the link. They pan in from three directions as they scroll into view
 * (CSS only). Chalkboard OS is a quiet full-width strip below.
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
  /** Second colour for the icon tile's gradient. */
  hue2: string;
  pan: string;
};

const PATHS: Path[] = [
  {
    href: "/tuitions",
    title: "Tuitions for Grades 1 to 10",
    description: "CBSE, ICSE and State Board tuitions in Kammanahalli, near Kalyan Nagar and HRBR Layout.",
    fact: "Small batches, centre open 4 to 8:30 PM, Monday to Saturday",
    cta: "See how classes run",
    icon: GraduationCap,
    hue: "var(--chalk-yellow)",
    hue2: "var(--pop-orange)",
    pan: "pan-from-left",
  },
  {
    href: "/learning-studio/companies",
    title: "Corporate training for teams",
    description: "AI at work, POSH, Excel and Power BI, communication and custom eLearning for companies.",
    fact: "On site in Bengaluru, or live online for international teams",
    cta: "See training topics",
    icon: Briefcase,
    hue: "var(--pop-pink)",
    hue2: "var(--pop-orange)",
    pan: "pan-from-below",
  },
  {
    href: "/learning-studio/colleges",
    title: "Placement training for colleges",
    description: "Placement readiness and industry tracks in SQL, Python, Excel, Power BI and FinTech.",
    fact: RECORD,
    cta: "See college programmes",
    icon: School,
    hue: "var(--pop-blue)",
    hue2: "var(--pop-lime)",
    pan: "pan-from-right",
  },
];

function PathwayCard({ path }: { path: Path }) {
  const Icon = path.icon;
  return (
    <div className={`${path.pan} flex min-w-0`}>
      <Link
        href={path.href}
        style={{ ["--hue" as string]: path.hue, ["--hue2" as string]: path.hue2 }}
        className={`pw-card group relative flex w-full min-w-0 flex-col overflow-hidden rounded-[28px] p-6 transition duration-300 hover:-translate-y-2 sm:p-8 ${focusRing}`}
      >
        {/* the business's colour, glowing from the top corner; brighter on hover */}
        <span aria-hidden className="pw-glow pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 transition-opacity duration-500 group-hover:opacity-80" />
        <span
          aria-hidden
          className="relative flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
          style={{ background: "linear-gradient(135deg, var(--hue), var(--hue2))" }}
        >
          <Icon size={30} className="text-[color:var(--ink)]" strokeWidth={2.25} />
        </span>
        <h3 className="relative mt-7 break-words font-display text-[1.7rem] font-extrabold leading-[1.1] tracking-tight text-chalk sm:text-3xl">{path.title}</h3>
        <p className="relative mt-3 text-base leading-relaxed text-chalk/70">{path.description}</p>
        <p className="relative mt-5 inline-flex w-fit rounded-full border border-[color:color-mix(in_srgb,var(--hue)_45%,transparent)] bg-[color:color-mix(in_srgb,var(--hue)_12%,transparent)] px-3 py-1.5 text-sm font-medium text-chalk/90">
          {path.fact}
        </p>
        <span className="relative mt-auto inline-flex items-center gap-2 pt-7 font-display text-base font-bold text-[color:var(--hue)]">
          {path.cta}
          <ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover:translate-x-2" />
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
