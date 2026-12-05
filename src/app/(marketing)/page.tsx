import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { ArrowRight, Sparkle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { HeroCollage } from "@/components/marketing/HeroCollage";
import { Pathways } from "@/components/marketing/Pathways";
import { CONTACT_EMAIL } from "@/lib/contact";
import { SITE_URL, OG_IMAGES } from "@/lib/site";
import { RATING } from "@/lib/reviews";
import { ENROLMENTS, FIRST_YEAR } from "@/lib/portfolio";

// The homepage's display face. Loaded here so only the homepage pays for it.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Chalkboard Bengaluru | Tuitions, Corporate and College Training" },
  description:
    "Chalkboard, Bengaluru: tuitions for Grades 1 to 10 in Kammanahalli, corporate training and eLearning for teams, and placement training for colleges.",
  keywords: [
    "Chalkboard",
    "Chalkboard Learning",
    "Chalkboard Tuitions",
    "Chalkboard Learning Studio",
    "tuitions in Kammanahalli",
    "corporate training Bengaluru",
    "placement training for colleges Bengaluru",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Chalkboard: tuitions, corporate training and college programmes in Bengaluru",
    description: "Tuitions for Grades 1 to 10, corporate training and eLearning for teams, and placement training for colleges.",
    url: SITE_URL,
    type: "website",
    images: OG_IMAGES,
    siteName: "Chalkboard",
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // The umbrella. The Tuitions business and the Learning Studio both name
      // this as their parentOrganization.
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Chalkboard",
      legalName: "Chalkboard Learning Services LLP",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      logo: `${SITE_URL}/logo-dark.png`,
      description:
        "Chalkboard is a learning company in Bengaluru: small-batch tuitions for Grades 1–10, interactive corporate training, and placement programmes for colleges.",
      // No foundingDate: 2018 is when Home Tuitions Bangalore started, not
      // Chalkboard or the LLP. That history belongs to the Tuitions pages.
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
      subOrganization: [
        { "@id": `${SITE_URL}/tuitions#tuitions` },
        { "@id": `${SITE_URL}/learning-studio#studio` },
      ],
      // The three businesses, each with its own landing page.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Chalkboard programmes",
        itemListElement: [
          { name: "Tuitions for Grades 1 to 10", url: `${SITE_URL}/tuitions`, area: "Kammanahalli, Bengaluru" },
          { name: "Corporate training for teams", url: `${SITE_URL}/learning-studio/companies`, area: "India and international" },
          { name: "Placement training for colleges", url: `${SITE_URL}/learning-studio/colleges`, area: "Bengaluru" },
        ].map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o.name, url: o.url, areaServed: o.area, provider: { "@id": `${SITE_URL}/#organization` } },
        })),
      },
      sameAs: ["https://www.instagram.com/chalkboard.tuitions/", "https://www.facebook.com/p/ChalkBoard-Tutions-61556611419426/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Chalkboard",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

const aboutLink =
  "font-semibold text-chalk underline decoration-chalk-yellow/50 decoration-2 underline-offset-4 transition-colors hover:decoration-chalk-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow";

/** Topics for the two ribbons. Real programmes only. */
const RIBBON_A = ["Tuitions for Grades 1 to 10", "CBSE, ICSE and State Board", "Kammanahalli, Bengaluru", "Small batches", "Free demo class"];
const RIBBON_B = ["AI at work", "POSH training", "Excel and Power BI", "Custom eLearning", "Placement programmes", "SQL and Python"];

/** One scrolling ribbon. The list is drawn twice for a seamless loop; the copy is hidden from screen readers. */
function Ribbon({ items, className, reverse }: { items: string[]; className: string; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-6 whitespace-nowrap font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
          {t}
          <Sparkle aria-hidden className="h-6 w-6 sm:h-8 sm:w-8" fill="currentColor" strokeWidth={0} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden py-4 sm:py-5 ${className}`}>
      <div className={`flex w-max ${reverse ? "ribbon-right" : "ribbon-left"}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** A real fact, set big. */
function FactTile({ figure, label, hue, pan }: { figure: string; label: string; hue: string; pan: string }) {
  return (
    <div className={`${pan} relative overflow-hidden rounded-3xl border border-chalk/10 bg-chalk/[0.04] p-6 sm:p-7`}>
      <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full opacity-30" style={{ background: `radial-gradient(closest-side, ${hue}, transparent)` }} />
      <p className="relative font-display text-5xl font-extrabold tracking-tight sm:text-6xl" style={{ color: hue }}>
        {figure}
      </p>
      <p className="relative mt-2 text-sm leading-snug text-chalk/75 sm:text-base">{label}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className={`${bricolage.variable} overflow-x-clip bg-[color:var(--board-black)] text-chalk`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* ── Hero: headline and two actions on the left, the three-card collage on the right ── */}
      <section className="relative pt-28 pb-20 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16">
        {/* Background layers, all decorative: moving colour light, a perspective grid floor, film grain */}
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
              <h1 className="break-words font-display font-extrabold leading-[0.95] tracking-[-0.04em] text-[clamp(3.25rem,9vw,7rem)]">
                <span className="hero-word hero-word-1 block">Learning,</span>
                <span className="hero-word hero-word-2 hero-gradient-text block">differently.</span>
              </h1>
              <p className="hero-rise mt-7 max-w-md text-lg leading-relaxed text-chalk/80 sm:text-xl">
                Tuitions, corporate training and college programmes, from Bengaluru.
              </p>
              <div className="hero-rise-late mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/learning-studio/companies"
                  className="btn-shine relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--chalk-yellow)_0%,var(--gold)_100%)] px-8 py-4 font-display text-base font-bold text-board-deep shadow-[0_12px_40px_-8px_color-mix(in_srgb,var(--chalk-yellow)_60%,transparent)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-8px_color-mix(in_srgb,var(--chalk-yellow)_75%,transparent)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Train my team
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link
                  href="/tuitions#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-chalk/25 bg-chalk/[0.06] px-8 py-4 font-display text-base font-bold text-chalk transition duration-200 hover:-translate-y-0.5 hover:border-pop-pink/70 hover:bg-pop-pink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Book a free demo class
                </Link>
              </div>
            </div>

            {/* Three cards, one per business, each showing a piece of the real work */}
            <div className="min-w-0">
              <HeroCollage />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Two crossing ribbons of what we teach ── */}
      <section aria-label="What we teach" className="relative z-10 -mt-6 pb-10 pt-6 sm:pb-16">
        <div className="ribbon-tilt-a relative z-10">
          <Ribbon items={RIBBON_A} className="bg-chalk-yellow text-[color:var(--ink)] shadow-2xl" />
        </div>
        <div className="ribbon-tilt-b relative -mt-3">
          <Ribbon items={RIBBON_B} className="bg-pop-pink text-[color:var(--ink)]" reverse />
        </div>
      </section>

      {/* ── Pathways ── */}
      <section className="relative py-16 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="aurora aurora-e" />
        </div>
        <Container className="relative z-10">
          <h2 className="pan-in-left mb-10 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em]">
            What brings <span className="outline-text">you</span> here?
          </h2>
          <Pathways />
        </Container>
      </section>

      {/* ── About: the story and three real facts, over a giant sliding wordmark ── */}
      <section className="relative overflow-hidden pb-28 pt-16 sm:pt-24" style={{ backgroundImage: "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--board-deep) 70%, transparent) 100%)" }}>
        <p aria-hidden className="wordmark-slide outline-text-big pointer-events-none absolute left-0 hidden md:block top-6 whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.05em] text-[clamp(6rem,22vw,20rem)]">
          Chalkboard Chalkboard
        </p>
        <Container className="relative z-10">
          <div className="grid gap-8 pt-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14 md:pt-36">
            <h2 className="pan-in-left font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] sm:text-6xl">
              About <span className="hero-gradient-text">Chalkboard</span>
            </h2>
            <div className="pan-in-slow min-w-0">
              <p className="max-w-2xl text-lg leading-relaxed text-chalk/80 sm:text-xl">
                Chalkboard is a learning company based in Bengaluru.{" "}
                <Link href="/tuitions" className={aboutLink}>Chalkboard Tuitions</Link> teaches Grades 1 to 10 for
                CBSE, ICSE and Karnataka State Board in Kammanahalli, close to Kalyan Nagar, HRBR Layout and
                Hennur. It grew out of Home Tuitions Bangalore, which has taught since 2018.{" "}
                <Link href="/learning-studio" className={aboutLink}>Chalkboard Learning Studio</Link> builds{" "}
                <Link href="/learning-studio/companies" className={aboutLink}>corporate training and eLearning</Link> for
                companies in India and for international teams, and runs{" "}
                <Link href="/learning-studio/colleges" className={aboutLink}>placement and industry programmes</Link> for
                colleges.
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 font-display text-base font-bold text-chalk-yellow underline decoration-chalk-yellow/40 decoration-2 underline-offset-4 transition-colors hover:decoration-chalk-yellow"
              >
                Read how it started
                <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            <FactTile pan="pan-from-left" figure="2018" label="Home Tuitions Bangalore started teaching" hue="var(--chalk-yellow)" />
            <FactTile pan="pan-from-below" figure={`${RATING.value}`} label={`Google rating from ${RATING.count} parents, as Home Tuitions Bangalore`} hue="var(--pop-pink)" />
            <FactTile pan="pan-from-right" figure={ENROLMENTS} label={`Student enrolments in college programmes since ${FIRST_YEAR}`} hue="var(--pop-blue)" />
          </div>
        </Container>
      </section>
    </div>
  );
}
