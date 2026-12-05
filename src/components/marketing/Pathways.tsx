import Link from "next/link";
import { type LucideIcon, ArrowRight, GraduationCap, Briefcase, School, LogIn, Star } from "lucide-react";
import { RATING, REVIEW_QUOTES } from "@/lib/reviews";

/**
 * Pathways — the homepage "choose your path" area: one door per audience, so
 * each reader chooses their story before reading any of it. Composition
 * encodes the hierarchy: Tuitions (primary, tall) on the left, Learning
 * Studio's two audiences — teams and colleges — stacked beside it on desktop;
 * everything stacks on mobile. Chalkboard OS is a compact full-width utility
 * strip below. Each destination is one semantic link
 * (one-tap). All information is always visible (no hover-only); hover/focus
 * only adds emphasis. Server component — zero client JS. Entrance uses CSS
 * `animate-fade-up`, which the global reduced-motion guard neutralises.
 * Used in: (marketing)/page.tsx.
 */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-deep";

function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded-full border border-chalk/15 bg-chalk/5 px-3 py-1 text-xs font-medium text-chalk/80">{children}</li>;
}

function PathwayCard({
  href,
  eyebrow,
  title,
  description,
  tags,
  cta,
  icon: Icon,
  primary,
  delay,
  className,
  children,
}: {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  cta: string;
  icon: LucideIcon;
  primary?: boolean;
  delay: number;
  className?: string;
  /** Extra content between the description and the tags (the primary card's proof). */
  children?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      style={{ animationDelay: `${delay}ms` }}
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-3xl opacity-0 animate-fade-up transition-transform duration-300 hover:-translate-y-1 ${focusRing} ${primary ? "p-6 sm:p-9" : "p-6 sm:p-8"} ${className ?? ""}`}
    >
      {/* background + border via inline style to keep exact brand tokens */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-3xl"
        style={
          primary
            ? {
                border: "1px solid color-mix(in srgb, var(--chalk-yellow) 45%, transparent)",
                background: "linear-gradient(140deg, color-mix(in srgb, var(--chalk-yellow) 13%, transparent) 0%, color-mix(in srgb, var(--forest) 20%, transparent) 34%, color-mix(in srgb, var(--board-black) 92%, transparent) 72%)",
                boxShadow: "0 0 0 1px color-mix(in srgb, var(--chalk-yellow) 6%, transparent), 0 24px 60px -20px color-mix(in srgb, var(--black) 80%, transparent)",
                backdropFilter: "blur(6px)",
              }
            : {
                border: "1px solid color-mix(in srgb, var(--chalk) 11%, transparent)",
                background: "color-mix(in srgb, var(--chalk) 3.5%, transparent)",
                boxShadow: "0 20px 50px -24px color-mix(in srgb, var(--black) 70%, transparent)",
                backdropFilter: "blur(6px)",
              }
        }
      />
      {primary && (
        <span aria-hidden className="pointer-events-none absolute -top-20 -right-14 h-56 w-56 rounded-full opacity-45 blur-3xl transition-opacity duration-500 group-hover:opacity-75" style={{ background: "radial-gradient(circle, var(--chalk-yellow), transparent 70%)" }} />
      )}

      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="text-[11px] font-semibold text-chalk-yellow break-words">{eyebrow}</span>
        <span className={`flex-shrink-0 flex items-center justify-center rounded-full ${primary ? "h-11 w-11" : "h-10 w-10"}`} style={{ background: primary ? "color-mix(in srgb, var(--chalk-yellow) 15%, transparent)" : "color-mix(in srgb, var(--chalk) 8%, transparent)" }} aria-hidden>
          <Icon size={primary ? 20 : 18} className="text-chalk-yellow" />
        </span>
      </div>

      <h2 className={`relative z-10 mt-3 font-playfair font-bold tracking-tight text-chalk break-words ${primary ? "text-[1.9rem] sm:text-4xl" : "text-2xl sm:text-[1.75rem]"}`}>
        {title}
      </h2>

      <p className={`relative z-10 mt-2.5 text-chalk/65 leading-relaxed ${primary ? "text-base" : "text-sm"}`}>{description}</p>

      {children}

      <ul className="relative z-10 mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>

      <span className={`relative z-10 mt-auto pt-5 inline-flex items-center gap-2 font-semibold ${primary ? "text-chalk-yellow text-base" : "text-chalk/85 text-sm"}`}>
        {cta}
        <ArrowRight size={primary ? 18 : 16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
      </span>
    </Link>
  );
}

/**
 * The Tuitions card's proof: the public Google rating, one verbatim parent
 * review and the batch facts. The reviews come from the Home Tuitions
 * Bangalore profile (the tuition business Chalkboard absorbed), and the card
 * says so. Plain text, no nested links: the whole card is one link.
 */
function TuitionsProof() {
  const quote = REVIEW_QUOTES[0];
  return (
    <div className="relative z-10 mt-6 flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="flex gap-0.5 text-chalk-yellow" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
          ))}
        </span>
        <p className="text-sm text-chalk/75">
          <span className="font-semibold text-chalk">{RATING.value}</span> from {RATING.count} parents on Google, as Home
          Tuitions Bangalore
        </p>
      </div>

      <figure className="border-l-2 border-chalk-yellow/50 pl-5">
        <blockquote className="font-playfair text-lg leading-snug text-chalk/90 sm:text-xl">&ldquo;{quote.text}&rdquo;</blockquote>
        <figcaption className="mt-3 text-sm text-chalk/55">{quote.name}, parent review on Google</figcaption>
      </figure>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-chalk/55">Batch size</dt>
          <dd className="mt-1 font-playfair text-xl font-bold text-chalk">8 at most</dd>
        </div>
        <div>
          <dt className="text-xs text-chalk/55">Timings</dt>
          <dd className="mt-1 font-playfair text-xl font-bold text-chalk">4 to 8 PM, Mon to Fri</dd>
        </div>
        <div>
          <dt className="text-xs text-chalk/55">Centre</dt>
          <dd className="mt-1 font-playfair text-xl font-bold text-chalk">Kammanahalli Main Road</dd>
        </div>
      </dl>
    </div>
  );
}

export function Pathways() {
  return (
    <div>
      {/* Primary + the two Studio audiences — side by side on desktop, stacked on mobile */}
      <div className="grid gap-4 lg:grid-cols-5 lg:grid-rows-2">
        <PathwayCard
          className="lg:col-span-3 lg:row-span-2"
          href="/tuitions"
          eyebrow="For parents & students"
          title="Chalkboard Tuitions"
          description="Small batches, taught by the same people, the same way, since 2018."
          tags={["Grades 1 to 10", "CBSE", "ICSE", "State Board"]}
          cta="Explore Tuitions"
          icon={GraduationCap}
          primary
          delay={120}
        >
          <TuitionsProof />
        </PathwayCard>
        <PathwayCard
          className="lg:col-span-2"
          href="/learning-studio"
          eyebrow="Learning Studio · For teams"
          title="Training for companies"
          description="Interactive AI, sales, support and leadership training — and courses built from your own material."
          tags={["AI at work", "Sales", "Support", "Course building"]}
          cta="Explore training for teams"
          icon={Briefcase}
          delay={230}
        />
        <PathwayCard
          className="lg:col-span-2"
          href="/learning-studio/colleges"
          eyebrow="Learning Studio · For colleges"
          title="Colleges & universities"
          description="Placement readiness, industry tracks and faculty development — practised, not lectured."
          tags={["Placement", "Industry tracks", "Faculty"]}
          cta="Explore college programmes"
          icon={School}
          delay={300}
        />
      </div>

      {/* Quiet OS utility strip — full width */}
      <Link
        href="/admin/login"
        style={{ animationDelay: "380ms" }}
        className={`group mt-4 flex items-center justify-between gap-4 rounded-2xl border border-chalk/10 bg-chalk/[0.02] px-5 py-4 opacity-0 animate-fade-up transition-colors hover:bg-chalk/5 ${focusRing}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-chalk/5" aria-hidden>
            <LogIn size={16} className="text-chalk/60" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-chalk/60">Already part of Chalkboard?</p>
            <p className="text-sm font-semibold text-chalk/85 truncate">
              Chalkboard OS <span className="font-normal text-chalk/60">for students, parents, teachers and admin</span>
            </p>
          </div>
        </div>
        <span className="flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-chalk/60 group-hover:text-chalk">
          Login
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}
