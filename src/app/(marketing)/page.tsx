import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { HomeRobot } from "@/components/marketing/HomeRobot";
import { Reveal } from "@/components/marketing/Reveal";
import { Pathways } from "@/components/marketing/Pathways";
import { CONTACT_EMAIL } from "@/lib/contact";
import { SITE_URL, OG_IMAGES } from "@/lib/site";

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
          { name: "Corporate training for teams", url: `${SITE_URL}/learning-studio/companies`, area: "India and abroad" },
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
  "font-semibold text-chalk underline decoration-chalk-yellow/40 underline-offset-4 transition-colors hover:decoration-chalk-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow";

/** A labelled door pinned beside the robot: one tap to an audience's page. */
function RobotDoor({ href, label, sub, className }: { href: string; label: string; sub: string; className: string }) {
  return (
    <Link
      href={href}
      className={`absolute z-10 flex items-center gap-3 rounded-2xl border border-chalk/15 bg-[color:color-mix(in_srgb,var(--board-deep)_82%,transparent)] px-4 py-3 shadow-xl backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-chalk-yellow/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow ${className}`}
    >
      <span className="min-w-0">
        <span className="block font-playfair text-base font-bold leading-tight text-chalk">{label}</span>
        <span className="block text-xs text-chalk/60">{sub}</span>
      </span>
      <ArrowUpRight size={16} aria-hidden className="flex-shrink-0 text-chalk-yellow" />
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      {/* If JS never runs, reveal everything rather than leaving it transparent. */}
      <noscript>
        <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      {/* ── Hero: headline and two actions on the left, the robot on the right ── */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-12"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 45% 55% at 74% 50%, color-mix(in srgb, var(--chalk-yellow) 12%, transparent) 0%, transparent 70%), radial-gradient(ellipse 60% 60% at 10% 90%, color-mix(in srgb, var(--board) 70%, transparent) 0%, transparent 70%), repeating-linear-gradient(0deg, transparent, transparent 27px, color-mix(in srgb, var(--chalk) 2.2%, transparent) 27px, color-mix(in srgb, var(--chalk) 2.2%, transparent) 28px)",
        }}
      >
        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
            <div className="min-w-0">
              <h1 className="break-words font-playfair font-black leading-[1.02] tracking-tight text-[clamp(2.75rem,7.5vw,5.75rem)]">
                Learning, <span className="text-chalk-yellow">differently.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-chalk/70 sm:text-xl">
                Tuitions, corporate training and college programmes in Bengaluru.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/tuitions#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,var(--chalk-yellow)_0%,var(--gold)_100%)] px-7 py-4 text-[15px] font-bold text-board-deep shadow-lg transition duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Book a free demo class
                </Link>
                <Link
                  href="/learning-studio/companies"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-chalk/25 px-7 py-4 text-[15px] font-semibold text-chalk/90 transition duration-200 hover:border-chalk-yellow/50 hover:text-chalk focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-black"
                >
                  Train my team
                </Link>
              </div>
            </div>

            {/* The robot, with the three doors around it */}
            <div className="relative mx-auto h-[360px] w-full max-w-[540px] sm:h-[460px] lg:h-[560px]">
              <div className="absolute inset-0 overflow-hidden rounded-3xl border border-chalk-yellow/10 bg-[color:var(--board-stage)]">
                <HomeRobot />
              </div>
              <nav aria-label="Choose where to go">
                <RobotDoor href="/tuitions" className="left-3 top-[44%] sm:-left-6" label="Tuitions" sub="Grades 1 to 10" />
                <RobotDoor href="/learning-studio/companies" className="right-3 top-[14%] sm:-right-6" label="Teams" sub="Corporate training" />
                <RobotDoor href="/learning-studio/colleges" className="bottom-6 right-3 sm:-right-6" label="Colleges" sub="Placement programmes" />
              </nav>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Pathways ── */}
      <section className="relative py-20 sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-64" style={{ background: "radial-gradient(ellipse 70% 100% at 50% 0%, color-mix(in srgb, var(--chalk-yellow) 7%, transparent), transparent 70%)" }} />
        <Container className="relative z-10">
          <Reveal>
            <h2 className="mb-8 font-playfair text-3xl font-bold tracking-tight sm:text-4xl">What brings you here?</h2>
          </Reveal>
          <Reveal delay={90}>
            <Pathways />
          </Reveal>
        </Container>
      </section>

      {/* ── About: one short, linked paragraph that names all three, for readers and search ── */}
      <section className="relative pb-24 pt-4" style={{ backgroundImage: "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--board-deep) 55%, transparent) 100%)" }}>
        <Container>
          <Reveal>
            <div className="grid gap-6 border-t border-chalk/10 pt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
              <h2 className="font-playfair text-2xl font-bold tracking-tight sm:text-3xl">About Chalkboard</h2>
              <div className="min-w-0">
                <p className="max-w-2xl text-base leading-relaxed text-chalk/70 sm:text-lg">
                  Chalkboard is a learning company in Bengaluru.{" "}
                  <Link href="/tuitions" className={aboutLink}>Chalkboard Tuitions</Link> teaches Grades 1 to 10 for
                  CBSE, ICSE and Karnataka State Board in Kammanahalli, close to Kalyan Nagar, HRBR Layout and
                  Hennur. It grew out of Home Tuitions Bangalore, which has taught since 2018.{" "}
                  <Link href="/learning-studio" className={aboutLink}>Chalkboard Learning Studio</Link> builds{" "}
                  <Link href="/learning-studio/companies" className={aboutLink}>corporate training and eLearning</Link> for
                  companies in India and abroad, and runs{" "}
                  <Link href="/learning-studio/colleges" className={aboutLink}>placement and industry programmes</Link> for
                  colleges.
                </p>
                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-chalk-yellow underline decoration-chalk-yellow/30 underline-offset-4 transition-colors hover:decoration-chalk-yellow"
                >
                  Read how it started
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
