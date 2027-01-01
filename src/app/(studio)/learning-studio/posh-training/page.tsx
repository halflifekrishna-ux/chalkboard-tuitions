import type { Metadata } from "next";
import { Users, ClipboardList, UserCheck, MonitorPlay } from "lucide-react";
import { STUDIO_PAGES, studioAlternates, studioGraph, studioService, breadcrumbs } from "@/lib/studio";
import { PopHero, PopSection, PopHeading, PopLead, PopCards, PopLink, PopSteps, Pop } from "@/components/marketing/learning-studio/Pop";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";
import { StudioEnquire } from "@/components/marketing/learning-studio/StudioParts";

/*
 * /learning-studio/posh-training
 *
 * Search target: POSH training for companies in Bengaluru (brief:
 * seo/briefs/2026-11-19-posh-training-companies-bengaluru.md in chalkbrd-hq).
 *
 * Legal content rule: only points checked against the Act text on 13 Nov 2026
 * (facts.md studio.posh_act_sections): s.4(1), s.5, s.6(1), s.9(1). Nothing on
 * penalties, annual reports or mandatory workshops goes here until those
 * sections are checked. No trainer roster, client or language claim.
 * This is training, not legal advice.
 */

const PAGE = STUDIO_PAGES.poshTraining;

export const metadata: Metadata = {
  title: { absolute: "POSH Training for Companies in Bengaluru | Chalkboard Learning Studio" },
  description:
    "POSH awareness, Internal Committee and manager training for Bengaluru companies, on site or live online. Tell us your headcount and we scope it.",
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "POSH training for companies in Bengaluru and across India",
    description: "Three programmes under the POSH Act, 2013: all employees, Internal Committee members and managers. On site or live online.",
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

const PROGRAMMES = [
  {
    title: "All employees: awareness",
    body: "Who the Act protects, what counts as harassment, where a complaint goes. Case discussion on situations from your own workplace. Leaves with: a shared picture and the next step to take.",
    pills: ["Everyone", "Case-based"],
    icon: Users,
  },
  {
    title: "Internal Committee members: procedure",
    body: "How a complaint moves: receiving it, the three-month window, handling it fairly and recording it. Practised on a mock complaint. Leaves with: a procedure the committee can follow.",
    pills: ["IC members", "Mock complaint"],
    icon: ClipboardList,
  },
  {
    title: "Managers: spot and escalate",
    body: "What a manager notices, what to say, what not to do, and who to tell. Leaves with: a clear escalation path for their team.",
    pills: ["Managers", "Scenarios"],
    icon: UserCheck,
  },
  {
    title: "New-joiner eLearning module",
    body: "A short module and quiz so new hires cover the basics without another workshop. Packaged as SCORM or xAPI for your LMS. Play our sample lesson first.",
    pills: ["SCORM / xAPI", "Quiz"],
    icon: MonitorPlay,
    href: "/learning-studio/work/lessons",
    cta: "Play the POSH sample lesson",
  },
];

const STEPS = [
  { title: "Tell us the team", body: "Headcount, locations and whether an Internal Committee already exists." },
  { title: "We scope it", body: "You get an outline and a quote by email before anything is booked." },
  { title: "Trainer named", body: "The proposal names who will run the session, before you commit." },
  { title: "Run and follow up", body: "On site in Bengaluru or live online, then the eLearning module for new joiners." },
];

const FAQS: Faq[] = [
  {
    q: "What does POSH training for companies cover?",
    a: "The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, in plain words: who it protects, what counts as harassment, how a complaint is made and handled. We run it in three versions: all employees, Internal Committee members and managers.",
  },
  {
    q: "Who has to set up an Internal Committee?",
    a: "Section 4(1) of the Act says every employer must constitute an Internal Complaints Committee by written order. Where an establishment has fewer than ten workers, or the complaint is against the employer, section 6 routes it to a Local Complaints Committee set up by the District Officer. If you are unsure which applies to you, ask your legal adviser; this is training, not legal advice.",
  },
  {
    q: "How long does a woman have to file a complaint?",
    a: "Section 9(1) asks for a written complaint within three months of the incident, or of the last incident in a series. We cover this in the Internal Committee session, with a mock complaint.",
  },
  {
    q: "Do you give legal advice?",
    a: "No. We run training. For questions about what your company must do, or a live complaint, speak to a lawyer.",
  },
  {
    q: "Can you run POSH training on site in Bengaluru?",
    a: "Yes, at your office. The same programmes run live online for teams elsewhere in India. Overseas teams with Indian operations can join online; the content is about Indian law.",
  },
  {
    q: "Who delivers the session?",
    a: "A trainer matched to the programme. The proposal names the trainer before you commit.",
  },
  {
    q: "Is there an eLearning version for new joiners?",
    a: "Yes. We build a short module with a quiz, packaged as SCORM or xAPI so it loads in your LMS. You can play our POSH sample lesson on the Our work page.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on headcount, the programmes and whether it runs on site. Write to us with the team size and we reply with a quote.",
  },
];

const schema = studioGraph(
  studioService({
    id: "posh-training",
    name: "POSH training for companies",
    description:
      "POSH awareness training for employees, procedure training for Internal Committee members and briefings for managers, based on the Sexual Harassment of Women at Workplace Act, 2013. On site in Bengaluru or live online. Training, not legal advice.",
    path: PAGE.path,
    serviceType: "POSH awareness training",
    audience: "business",
  }),
  breadcrumbs([STUDIO_PAGES.hub, STUDIO_PAGES.companies, PAGE])
);

export default function PoshTrainingPage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PopHero
        label="POSH training for companies"
        line1="The Act is clear."
        line2="Is your team?"
        sub="POSH awareness, Internal Committee and manager training for companies in Bengaluru and across India."
        primary={{ href: "#enquire", label: "Scope a session for your team" }}
        secondary={{ href: "#programmes", label: "The three programmes" }}
      />

      <PopSection id="programmes" labelledBy="programmes-heading">
        <PopHeading id="programmes-heading">
          One Act. <Pop>Three audiences.</Pop>
        </PopHeading>
        <PopLead>Everyone needs the basics. The committee needs the procedure. Managers need to know what to do first.</PopLead>
        <div className="mt-12">
          <PopCards items={PROGRAMMES} cols={2} />
        </div>
      </PopSection>

      <PopSection labelledBy="law" variant={2}>
        <PopHeading id="law">
          What the Act says, <Pop>in plain words</Pop>
        </PopHeading>
        <PopCards
          cols={3}
          items={[
            { title: "Section 4: a committee", body: "Every employer constitutes an Internal Complaints Committee by written order." },
            { title: "Section 6: small teams", body: "Under ten workers, or a complaint against the employer: a Local Complaints Committee set up by the District Officer." },
            { title: "Section 9: three months", body: "A written complaint, within three months of the incident or the last of a series." },
          ]}
        />
        <p className="mt-10 max-w-2xl text-sm text-chalk/70">
          This is training, not legal advice. For what your company must do, ask your lawyer. Checked against the Act text in November 2026.
        </p>
      </PopSection>

      <PopSection labelledBy="how">
        <PopHeading id="how">
          Four steps. <Pop>Named trainer.</Pop>
        </PopHeading>
        <PopSteps steps={STEPS} />
        <div className="mt-10">
          <PopLink href={STUDIO_PAGES.companies.path}>All corporate training</PopLink>
        </div>
      </PopSection>

      <StudioFaq faqs={FAQS} />

      <StudioEnquire
        title={<>How many people, and where?</>}
        line="Tell us the headcount, the city and whether you already have an Internal Committee. We reply by email with an outline and a quote."
        defaultAudience="Corporate team"
        elsewhere={["colleges", "trainers"]}
      />
    </div>
  );
}
