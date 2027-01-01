import type { Metadata } from "next";
import { Sparkles, ShieldCheck, BarChart3, MessageSquare, MonitorPlay, Users } from "lucide-react";
import { STUDIO_PAGES, studioAlternates, studioGraph, studioService, breadcrumbs } from "@/lib/studio";
import { PopHero, PopSection, PopHeading, PopLead, PopCards, PopSteps, PopTags, PopLink, PopCloud, Pop, Outline } from "@/components/marketing/learning-studio/Pop";
import { StatBand } from "@/components/marketing/learning-studio/Portfolio";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";
import { StudioEnquire } from "@/components/marketing/learning-studio/StudioParts";

/*
 * /learning-studio/companies: the door for an L&D lead, a team manager or a
 * founder buying training for a team. The colleges door is its own page; the
 * two never share a pitch.
 *
 * Search target: corporate training programs, training for teams.
 */

const PAGE = STUDIO_PAGES.companies;

export const metadata: Metadata = {
  title: { absolute: "Corporate Training in Bengaluru: AI, POSH, Excel | Chalkboard" },
  description:
    "Corporate training and eLearning for teams in Bengaluru, across India and for international teams. AI at work, POSH, Excel and Power BI, communication and custom courses, on site or live online.",
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "Corporate training for teams in India and international teams",
    description: "AI at work, POSH, data, communication and eLearning, built around the work your team does.",
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

const TRACKS = [
  {
    id: "ai-at-work",
    kicker: "Most asked",
    title: "AI at work",
    service: "AI capability training for teams",
    body: "Your team drafts first, then uses AI to make it better.",
    icon: Sparkles,
    pills: ["Generative AI", "Prompt writing", "AI-assisted work"],
    href: STUDIO_PAGES.aiTraining.path,
    cta: "AI training for teams",
  },
  {
    id: "posh",
    kicker: "Compliance",
    title: "POSH awareness",
    service: "POSH awareness training",
    body: "Case-based sessions under the POSH Act, 2013, built on your own workplace.",
    icon: ShieldCheck,
    pills: ["POSH Act, 2013", "Case discussion", "Managers and staff"],
    href: STUDIO_PAGES.poshTraining.path,
    cta: "POSH training for companies",
  },
  {
    id: "data",
    kicker: "Numbers",
    title: "Data and Excel",
    service: "Excel and Power BI training",
    body: "Practised on your own reports, so the first dashboard is one they need.",
    icon: BarChart3,
    pills: ["Excel", "Power BI", "Dashboards"],
  },
  {
    id: "communication",
    kicker: "People",
    title: "Communication",
    service: "Business communication training",
    body: "Emails that get answers, short updates and the difficult conversation.",
    icon: MessageSquare,
    pills: ["Writing", "Presenting", "Difficult conversations"],
  },
  {
    id: "custom-courses",
    kicker: "Your material",
    title: "eLearning built for you",
    service: "Custom eLearning development",
    body: "Your deck or SOP, built into practice people do on their own.",
    icon: MonitorPlay,
    pills: ["Storyline", "Rise", "SCORM / xAPI"],
    href: STUDIO_PAGES.customCourses.path,
    cta: "Custom course development",
  },
  {
    id: "other",
    kicker: "Something else",
    title: "Sales, support, leadership, onboarding",
    service: "Team effectiveness and onboarding training",
    body: "Not listed? Tell us the gap and we design it, with the right trainer.",
    icon: Users,
    pills: ["Sales", "Customer support", "Onboarding"],
  },
];

const STEPS = [
  { title: "Diagnose", body: "We talk to your people and look at their real work." },
  { title: "Design", body: "You approve an outline before anything is built." },
  { title: "Run", body: "On site in Bengaluru or live online, on their own work." },
  { title: "Measure", body: "Attendance, feedback and progress for every learner." },
];

const FAQS: Faq[] = [
  {
    q: "What corporate training does Chalkboard Learning Studio offer?",
    a: "AI at work, POSH awareness, Excel and Power BI, business communication, and custom eLearning built from your own material. If your team needs something else, tell us and we design it around the gap.",
  },
  {
    q: "Can you train our team to use AI well?",
    a: "Yes. Our AI training is built on one rule: people write the first draft themselves, then use AI to improve it. It covers prompt writing, AI-assisted work and checking what AI gets wrong, in the tools your team is allowed to use.",
  },
  {
    q: "Do you run POSH awareness sessions?",
    a: "Yes. We run them as case-based sessions for managers and staff, built around the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013. We name the trainer in the proposal before you commit.",
  },
  {
    q: "Do you train teams outside India?",
    a: "Yes, online. Sessions run live in your team's working hours, with exercises on their own work. Courses we build as eLearning are packaged as SCORM or xAPI for any LMS.",
  },
  {
    q: "Do you run corporate training in Bengaluru?",
    a: "Yes. Teams in Bengaluru can train on site at their office, and the same programs run live online for teams anywhere in India.",
  },
  {
    q: "Can you train teams in the UK, US, Middle East or Australia?",
    a: "Yes, live online in your team's working hours. The exercises use each person's own work, the same as on site.",
  },
  {
    q: "Do you offer Excel and Power BI training for employees?",
    a: "Yes. People practise on your own reports and data, so the dashboards they build in the session are ones they use afterwards.",
  },
  {
    q: "Who delivers the training?",
    a: "A trainer matched to the topic. Once you tell us the subject and the audience, the proposal says who will run it.",
  },
  {
    q: "How does it start?",
    a: "A short call about the outcome you need and who it is for. We reply with a proposed outline and a quote before anything is built. You can also write to connect@chalkboardlearning.in.",
  },
];

const schema = studioGraph(
  ...TRACKS.map((t) => studioService({ id: t.id, name: t.service, description: t.body, path: PAGE.path, serviceType: t.service, audience: "business" })),
  breadcrumbs([STUDIO_PAGES.hub, PAGE])
);

export default function CompaniesPage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PopHero
        label="Corporate training"
        line1="Train your team"
        line2="on its own work."
        sub="AI at work, POSH, Excel and Power BI, communication and custom eLearning, for Indian and international teams."
        primary={{ href: "#enquire", label: "Talk to us about your team" }}
        secondary={{ href: "#tracks", label: "What we train" }}
      >
        <PopCloud label="Topics we train" items={["AI at work", "POSH", "Excel", "Power BI", "Communication", "Sales", "Support", "Leadership", "eLearning"]} />
      </PopHero>

      <PopSection id="tracks" labelledBy="tracks-heading">
        <PopHeading id="tracks-heading">
          Pick the problem. <Pop>We build the programme.</Pop>
        </PopHeading>
        <PopCards items={TRACKS} />
      </PopSection>

      <PopSection labelledBy="how" variant={2}>
        <PopHeading id="how">
          Four steps. <Pop>No guesswork.</Pop>
        </PopHeading>
        <PopSteps steps={STEPS} />
      </PopSection>

      <PopSection labelledBy="record" variant={0}>
        <PopHeading id="record">
          Every programme <Outline>measured</Outline>
        </PopHeading>
        <div className="mt-12">
          <StatBand tone="dark" />
        </div>
        <PopLink href={STUDIO_PAGES.work.path}>See the programmes</PopLink>
      </PopSection>

      <PopSection labelledBy="reach">
        <PopHeading id="reach">
          Same programme. <Pop>Wherever the team sits.</Pop>
        </PopHeading>
        <PopLead>On site in Bengaluru, or live online in your team&rsquo;s working hours.</PopLead>
        <PopTags className="mt-8" items={["Bengaluru, on site", "Across India", "Middle East", "UK and Europe", "United States", "Australia"]} />
      </PopSection>

      <StudioFaq faqs={FAQS} />

      <StudioEnquire
        title={<>What should your team be able to do next quarter?</>}
        line="Tell us who it's for and what needs to change. We reply by email with a proposed outline and a quote."
        defaultAudience="Corporate team"
        elsewhere={["colleges", "trainers"]}
      />
    </div>
  );
}
