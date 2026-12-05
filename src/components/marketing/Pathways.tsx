import Link from "next/link";
import { type LucideIcon, ArrowRight, GraduationCap, Briefcase, School, LogIn } from "lucide-react";
import { RECORD } from "@/lib/portfolio";

/**
 * Pathways: the homepage's three doors, one per business, set as equals.
 * Same size, same surface, same parts: a keyword title (h3, the anchor that
 * links each landing page), one sentence, one fact and the link. The detail
 * lives on each landing page, so the cards stay short. Chalkboard OS is a
 * quiet full-width strip below. Server component, zero client JS.
 * Used in: (marketing)/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-deep";

type Path = { href: string; title: string; description: string; fact: string; cta: string; icon: LucideIcon };

const PATHS: Path[] = [
  {
    href: "/tuitions",
    title: "Tuitions for Grades 1 to 10",
    description: "CBSE, ICSE and State Board tuitions in Kammanahalli, near Kalyan Nagar and HRBR Layout.",
    fact: "Small batches, 4 to 8 PM, Monday to Friday",
    cta: "See how classes run",
    icon: GraduationCap,
  },
  {
    href: "/learning-studio/companies",
    title: "Corporate training for teams",
    description: "AI at work, POSH, Excel and Power BI, communication and custom eLearning for companies.",
    fact: "On site in Bengaluru, or live online for international teams",
    cta: "See training topics",
    icon: Briefcase,
  },
  {
    href: "/learning-studio/colleges",
    title: "Placement training for colleges",
    description: "Placement readiness and industry tracks in SQL, Python, Excel, Power BI and FinTech.",
    fact: RECORD,
    cta: "See college programmes",
    icon: School,
  },
];

function PathwayCard({ path, index }: { path: Path; index: number }) {
  const Icon = path.icon;
  return (
    // The wrapper pans in on scroll (each card a beat after the last); the link keeps its own hover lift.
    <div className="pan-in flex min-w-0" style={{ animationRange: `entry ${index * 10}% cover ${32 + index * 10}%` }}>
    <Link
      href={path.href}
      style={{
        border: "1px solid color-mix(in srgb, var(--chalk) 12%, transparent)",
        background: "linear-gradient(160deg, color-mix(in srgb, var(--chalk) 5%, transparent) 0%, color-mix(in srgb, var(--board-black) 60%, transparent) 100%)",
      }}
      className={`group flex w-full min-w-0 flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-chalk-yellow/40 sm:p-8 ${focusRing}`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-chalk-yellow/10" aria-hidden>
        <Icon size={20} className="text-chalk-yellow" />
      </span>
      <h3 className="mt-6 break-words font-playfair text-2xl font-bold tracking-tight text-chalk sm:text-[1.7rem]">{path.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-chalk/65">{path.description}</p>
      <p className="mt-4 text-sm text-chalk/80">{path.fact}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-chalk-yellow">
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
      <div className="grid gap-4 md:grid-cols-3">
        {PATHS.map((p, i) => (
          <PathwayCard key={p.href} path={p} index={i} />
        ))}
      </div>

      {/* Quiet OS utility strip, full width */}
      <Link
        href="/admin/login"
        className={`pan-in group mt-4 flex items-center justify-between gap-4 rounded-2xl border border-chalk/10 bg-chalk/[0.02] px-5 py-4 transition-colors hover:bg-chalk/5 ${focusRing}`}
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
