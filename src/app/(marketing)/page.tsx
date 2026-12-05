import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { HeroCollage } from "@/components/marketing/HeroCollage";
import { Pathways } from "@/components/marketing/Pathways";
import { CONTACT_EMAIL } from "@/lib/contact";
import { SITE_URL, OG_IMAGES } from "@/lib/site";
import { RATING } from "@/lib/reviews";
import { ENROLMENTS, FIRST_YEAR } from "@/lib/portfolio";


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

/** Topics for the ticker. Real programmes only. */
const TOPICS = [
  "Tuitions for Grades 1 to 10",
  "CBSE, ICSE and State Board",
  "AI at work",
  "POSH training",
  "Excel and Power BI",
  "Custom eLearning",
  "Placement programmes",
  "SQL and Python",
];

/** A slow ticker between two gold hairlines. The list is drawn twice for a seamless loop; the copy is hidden from screen readers. */
function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {TOPICS.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap font-playfair text-xl text-chalk/70 sm:text-2xl">
          <span className="px-8">{t}</span>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker-edges overflow-hidden border-y border-[color:color-mix(in_srgb,var(--gold)_35%,transparent)] py-5">
      <div className="ribbon-left flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** A real fact, set big. */
function FactTile({ figure, label, hue, pan }: { figure: string; label: string; hue: string; pan: string }) {
  return (
    <div className={`${pan} border-t border-chalk/15 pt-6`}>
      <p className="font-playfair text-5xl font-bold tracking-tight sm:text-6xl" style={{ color: hue }}>
        {figure}
      </p>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-chalk/65 sm:text-base">{label}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* ── Hero: headline and two actions on the left, the three-card collage on the right ── */}
      <section className="relative pt-28 pb-20 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16">
        {/* Background, all decorative: faint chalk ruling, one slow gold light, a fine grain */}
        <div aria-hidden className="hero-bg-fade pointer-events-none absolute inset-0 overflow-hidden">
          <div className="chalk-ruling absolute inset-0" />
          <span className="glow glow-gold" />
          <span className="glow glow-green" />
          <div className="grain absolute inset-0" />
        </div>

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
            <div className="hx-copy min-w-0">
              <h1 className="break-words font-playfair font-bold leading-[1] tracking-tight text-[clamp(3rem,8vw,6.25rem)]">
                <span className="hero-word hero-word-1 block">Learning,</span>
                <span className="hero-word hero-word-2 block text-chalk-yellow">differently.</span>
              </h1>
              <p className="hero-rise mt-7 max-w-md text-lg leading-relaxed text-chalk/70 sm:text-xl">
                Tuitions, corporate training and college programmes, from Bengaluru.
              </p>
              <div className="hero-rise-late mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/learning-studio/companies"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-chalk-yellow px-8 py-4 text-[15px] font-semibold text-board-deep transition duration-300 hover:bg-[color:var(--chalk-yellow-light)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Train my team
                  <ArrowRight size={18} aria-hidden />
                </Link>
                <Link
                  href="/tuitions#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-chalk/25 px-8 py-4 text-[15px] font-semibold text-chalk transition duration-300 hover:border-chalk-yellow/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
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

      {/* ── A quiet ticker of what we teach ── */}
      <section aria-label="What we teach" className="relative z-10 py-6 sm:py-10">
        <Ticker />
      </section>

      {/* ── Pathways ── */}
      <section className="relative py-16 sm:py-24">
        <Container className="relative z-10">
          <h2 className="pan-in-left mb-12 max-w-3xl font-playfair text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight">
            What brings you here?
          </h2>
          <Pathways />
        </Container>
      </section>

      {/* ── About: the story and three real facts, over a giant sliding wordmark ── */}
      <section className="relative overflow-hidden pb-28 pt-16 sm:pt-24" style={{ backgroundImage: "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--board-deep) 70%, transparent) 100%)" }}>
        <p aria-hidden className="outline-text-big pointer-events-none absolute left-0 top-6 whitespace-nowrap font-playfair font-bold leading-none tracking-tight text-[clamp(6rem,22vw,20rem)]">
          Chalkboard Chalkboard
        </p>
        <Container className="relative z-10">
          <div className="grid gap-8 pt-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14 sm:pt-36">
            <h2 className="pan-in-left font-playfair text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              About Chalkboard
            </h2>
            <div className="pan-in-slow min-w-0">
              <p className="max-w-2xl text-lg leading-relaxed text-chalk/70 sm:text-xl">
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
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-chalk-yellow underline decoration-chalk-yellow/40 decoration-2 underline-offset-4 transition-colors hover:decoration-chalk-yellow"
              >
                Read how it started
                <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
            <FactTile pan="pan-from-left" figure="2018" label="Home Tuitions Bangalore started teaching" hue="var(--chalk-yellow)" />
            <FactTile pan="pan-from-below" figure={`${RATING.value}`} label={`Google rating from ${RATING.count} parents, as Home Tuitions Bangalore`} hue="var(--gold)" />
            <FactTile pan="pan-from-right" figure={ENROLMENTS} label={`Student enrolments in college programmes since ${FIRST_YEAR}`} hue="var(--signal-green-light)" />
          </div>
        </Container>
      </section>
    </div>
  );
}
