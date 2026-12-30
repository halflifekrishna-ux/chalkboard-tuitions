import type { Metadata } from "next";
import { preload } from "react-dom";
import { Hero } from "@/components/sections/Hero";
import { SPLINE_SCENE } from "@/lib/robot";
import { Stats } from "@/components/sections/Stats";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { About } from "@/components/sections/About";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/JsonLd";
import { AreasServed } from "@/components/marketing/AreasServed";
import { LegacyProof } from "@/components/marketing/LegacyProof";
import { SITE_URL, OG_IMAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Tuition Centre in Kammanahalli, Bengaluru | Chalkboard" },
  description:
    "Small-batch tuitions for Grades 1–10 in Kammanahalli, for families in Kalyan Nagar & HRBR Layout. Max 8 per batch. CBSE, ICSE & State Board. Free demo class.",
  keywords: [
    "tuition centre Kammanahalli",
    "tuition classes Kalyan Nagar",
    "CBSE tuition Kalyan Nagar",
    "tuitions HRBR Layout",
    "CBSE tuitions Bangalore",
    "ICSE tuitions Bengaluru",
    "state board tuitions Bangalore",
    "small batch tuition centre near me",
  ],
  alternates: { canonical: `${SITE_URL}/tuitions` },
  openGraph: {
    title: "Small-Batch Tuitions in Kammanahalli, Bengaluru",
    description:
      "Grades 1–10, CBSE · ICSE · State Board. Max 8 students per batch, five days a week. Book a free demo class.",
    url: `${SITE_URL}/tuitions`,
    type: "website",
    siteName: "Chalkboard",
    images: OG_IMAGES,
  },
};

/**
 * /tuitions — the conversion-focused tuitions page. Composed from the existing,
 * proven section components (reused, not rewritten). Navbar + Footer are
 * provided by the (marketing) layout.
 */
export default function TuitionsPage() {
  // The hero robot's scene file (about 1.3 MB): start it from the <head> so it
  // downloads alongside the page instead of after the 3D runtime boots.
  preload(SPLINE_SCENE, { as: "fetch", crossOrigin: "anonymous" });
  return (
    <>
      <JsonLd />
      <Hero />
      <Stats />
      <LegacyProof />
      <Features />
      <Testimonials />
      <Pricing />
      <About />
      <AreasServed />
      <FAQ />
      <Contact />
    </>
  );
}
