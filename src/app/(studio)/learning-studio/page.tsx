import type { Metadata } from "next";
import Link from "next/link";
import { type LucideIcon, ArrowRight, Briefcase, Sparkles, MonitorPlay, GraduationCap } from "lucide-react";
import { STUDIO_PAGES, studioAlternates, studioGraph, breadcrumbs } from "@/lib/studio";
import { PROGRAMS, RECORD } from "@/lib/portfolio";
import { ProgramGrid, StatBand } from "@/components/marketing/learning-studio/Portfolio";
import { StudioCollage } from "@/components/marketing/learning-studio/StudioCollage";
import { Ribbon } from "@/components/marketing/Ribbon";
import { Container } from "@/components/ui/container";
import { PopCards, PopSteps, SwipeHint } from "@/components/marketing/learning-studio/Pop";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";
import { StudioEnquire } from "@/components/marketing/learning-studio/StudioParts";
import { Ambient } from "@/components/ui/ambient";

/*
 * /learning-studio: the hub, in the homepage's loud style (dark board, colour
 * light, tilted cards, ribbons). Read top to bottom it answers, in order:
 * what is this (hero + collage), what do you make (four service doors),
 * how does it work (four steps), does it work (the record), what do you
 * believe (the draft-first rule). Then the FAQ and the enquiry form.
 *
 * Company detail lives on /companies, college detail on /colleges. The hub
 * targets the brand and the broad "training for companies and colleges"
 * query so it doesn't compete with either.
 */

const PAGE = STUDIO_PAGES.hub;

export const metadata: Metadata = {
  title: { absolute: "Chalkboard Learning Studio | Training for Companies and Colleges" },
  description: `Custom training built around what your people need to be able to do. Corporate training in AI, sales, support and leadership, and placement programs for colleges. ${RECORD}.`,
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "Custom training built around what your people need to be able to do",
    description: `Corporate training and college placement programs. ${RECORD}, every program measured.`,
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

const ABILITIES = [
  "Write the first draft before opening AI",
  "Handle the second objection",
  "Close a ticket on first contact",
  "Query a database without help",
  "Give feedback that lands",
  "Clean a messy dataset in Excel",
  "Push code a reviewer can follow",
  "Spot a phishing email before clicking",
];

const STEPS = [
  { title: "Diagnose", body: "We talk to your people and look at their real work." },
  { title: "Design", body: "You approve an outline before anything is built." },
  { title: "Run", body: "On site or online, practising on their own work." },
  { title: "Measure", body: "Feedback from every learner shapes the next round." },
];

/** The four things the Studio makes, one colour each (the homepage's pop palette). */
type Service = { href: string; title: string; body: string; fact: string; cta: string; icon: LucideIcon };
const SERVICES: Service[] = [
  {
    href: STUDIO_PAGES.companies.path,
    title: "Corporate training",
    body: "AI at work, POSH, Excel and Power BI, sales, support and leadership, taught on your team's own work.",
    fact: "On site in Bengaluru or live online",
    cta: "Training for companies",
    icon: Briefcase,
  },
  {
    href: STUDIO_PAGES.aiTraining.path,
    title: "AI training",
    body: "People write the first draft themselves, then use AI to make it better.",
    fact: "For teams and for students",
    cta: "How we teach AI",
    icon: Sparkles,
  },
  {
    href: STUDIO_PAGES.customCourses.path,
    title: "Custom eLearning",
    body: "Self-paced courses built from your own material, in the authoring tool you use.",
    fact: "SCORM or xAPI, with learner reporting",
    cta: "Custom courses",
    icon: MonitorPlay,
  },
  {
    href: STUDIO_PAGES.colleges.path,
    title: "College programmes",
    body: "Placement readiness and industry tracks, run on campus alongside the degree.",
    fact: RECORD,
    cta: "Programmes for colleges",
    icon: GraduationCap,
  },
];

const HUB_FAQS: Faq[] = [
  {
    q: "What does Chalkboard Learning Studio do?",
    a: "We design and run training around a skill people need to use. For companies that means AI at work, sales, customer support and leadership, plus courses built from their own material. For colleges it means placement readiness and industry tracks such as SQL, Python, Excel, Power BI, cybersecurity and FinTech.",
  },
  {
    q: "Do you have a course catalogue?",
    a: "No. Every program starts from what your people need to be able to do, and we design from there. Two teams that both ask for AI training usually need different things.",
  },
  {
    q: "Where do you run training?",
    a: "On site in Bengaluru, and live online. Self-paced material can sit alongside either.",
  },
  {
    q: "How does it start?",
    a: "A short call about the outcome you need and who it's for. We reply with a proposed outline and what it costs before anything is built.",
  },
  {
    q: "Where is the Studio based?",
    a: "Bengaluru, India. Chalkboard Learning Studio is part of Chalkboard Learning Services LLP.",
  },
];

const hubSchema = studioGraph(breadcrumbs([PAGE]));

export default function LearningStudioHub() {
  return (
    <div className={`overflow-x-clip bg-[color:var(--board-black)] text-chalk`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema) }} />

      {/* ── Hero: what this is, two actions, and the three-card picture of the work ── */}
      <section className="relative pb-20 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16">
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
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
            <div className="hx-copy min-w-0">
              <p className="hero-rise text-base font-semibold text-chalk-yellow">Chalkboard Learning Studio</p>
              <h1 className="mt-4 break-words font-display font-extrabold leading-[0.95] tracking-[-0.04em] text-[clamp(3.25rem,9vw,7rem)]">
                <span className="hero-word hero-word-1 block">Learn it.</span>
                <span className="hero-word hero-word-2 hero-gradient-text block">Use it.</span>
              </h1>
              <p className="hero-rise mt-7 max-w-md text-lg leading-relaxed text-chalk/80 sm:text-xl">
                Corporate training, custom eLearning and college programmes, built around what your people need to do.
              </p>
              <div className="hero-rise-late mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={STUDIO_PAGES.companies.path}
                  className="btn-shine relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--chalk-yellow)_0%,var(--gold)_100%)] px-8 py-4 font-display text-base font-bold text-board-deep shadow-[0_12px_40px_-8px_color-mix(in_srgb,var(--chalk-yellow)_60%,transparent)] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Train my team
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link
                  href={STUDIO_PAGES.colleges.path}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-chalk/25 bg-chalk/[0.06] px-8 py-4 font-display text-base font-bold text-chalk transition duration-200 hover:-translate-y-0.5 hover:border-pop-lime/70 hover:bg-pop-lime/10 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Programmes for colleges
                </Link>
              </div>
            </div>
            <div className="min-w-0">
              <StudioCollage />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Two crossing ribbons: what people can do after training ── */}
      <section aria-label="What people learn to do" className="relative z-10 -mt-6 pb-10 pt-6 sm:pb-16">
        <div className="ribbon-tilt-a relative z-10">
          <Ribbon items={ABILITIES.slice(0, 4)} className="bg-pop-blue text-[color:var(--ink)] shadow-2xl" />
        </div>
        <div className="ribbon-tilt-b relative -mt-3">
          <Ribbon items={ABILITIES.slice(4)} className="bg-chalk-yellow text-[color:var(--ink)]" reverse />
        </div>
      </section>

      {/* ── What we make: four doors ── */}
      <section className="relative isolate overflow-clip py-16 sm:py-24">
        <Ambient tone="dark" variant={1} />
        <Container className="relative z-10">
          <h2 className="pan-in-left mb-10 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em]">
            What we <span className="outline-text">make</span>
          </h2>
          <PopCards cols={4} items={SERVICES.map((sv) => ({ ...sv, pills: [sv.fact] }))} />
        </Container>
      </section>

      {/* ── How it works: four steps, big numbers ── */}
      <section id="how" aria-labelledby="how-heading" className="relative isolate overflow-clip py-16 sm:py-24">
        <Ambient tone="dark" variant={2} />
        <Container className="relative z-10">
          <h2 id="how-heading" className="pan-in-left max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em]">
            Four steps. <span className="hero-gradient-text">No guesswork.</span>
          </h2>
          <PopSteps steps={STEPS} />
        </Container>
      </section>

      {/* ── The record: real numbers, then three programmes ── */}
      <section aria-labelledby="record" className="relative isolate overflow-clip py-16 sm:py-24" style={{ backgroundImage: "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--board-deep) 70%, transparent) 100%)" }}>
        <Ambient tone="dark" variant={0} />
        <Container className="relative z-10">
          <h2 id="record" className="pan-in-left max-w-4xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em]">
            Every programme <span className="outline-text">measured</span>
          </h2>
          <div className="mt-12">
            <StatBand tone="dark" />
          </div>
          <div className="pan-in mt-16">
            <ProgramGrid programs={PROGRAMS.slice(0, 3)} tone="dark" swipe />
            <SwipeHint />
          </div>
          <blockquote className="pan-in-slow mt-16 max-w-4xl border-l-4 border-pop-pink pl-6">
            <p className="font-display text-[clamp(1.5rem,3.6vw,2.4rem)] font-bold leading-[1.2] tracking-tight">
              &ldquo;Nobody in Bangalore is doing interactive training like this, or going this deep on AI with students.&rdquo;
            </p>
            <footer className="mt-4 text-sm text-chalk/65">Faculty, East Point College of Management</footer>
          </blockquote>
          <Link
            href={STUDIO_PAGES.work.path}
            className="mt-12 inline-flex items-center gap-2 font-display text-base font-bold text-chalk-yellow underline decoration-chalk-yellow/40 decoration-2 underline-offset-4 transition-colors hover:decoration-chalk-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow"
          >
            See our programmes and sample lessons <ArrowRight size={17} aria-hidden />
          </Link>
        </Container>
      </section>

      {/* ── The rule we teach by ── */}
      <section aria-labelledby="rule" className="relative isolate overflow-clip py-20 sm:py-28">
        <Ambient tone="dark" variant={1} />
        <Container className="relative z-10">
          <h2 id="rule" className="pan-in-left max-w-5xl font-display text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            Write it first.
            <span className="hero-gradient-text block">Then let AI make it better.</span>
          </h2>
          <p className="pan-in-slow mt-8 max-w-xl text-lg leading-relaxed text-chalk/75">
            Skip the draft and you never learn what good looks like.
          </p>
          <Link
            href={STUDIO_PAGES.aiTraining.path}
            className="mt-8 inline-flex items-center gap-2 font-display text-base font-bold text-chalk-yellow underline decoration-chalk-yellow/40 decoration-2 underline-offset-4 transition-colors hover:decoration-chalk-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow"
          >
            How we teach AI <ArrowRight size={17} aria-hidden />
          </Link>
        </Container>
      </section>

      <StudioFaq faqs={HUB_FAQS} />

      <StudioEnquire
        title={<>What should your people be able to do next quarter?</>}
        line="Tell us who it's for and what needs to change. We reply by email with a proposed outline and what it costs."
        defaultAudience="Corporate team"
        elsewhere={["companies", "colleges", "trainers"]}
      />
    </div>
  );
}
