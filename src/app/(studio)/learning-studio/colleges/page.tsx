import type { Metadata } from "next";
import { STUDIO_PAGES, studioAlternates, studioGraph, studioService, breadcrumbs } from "@/lib/studio";
import { programsFor, ENROLMENTS } from "@/lib/portfolio";
import { ProgramGrid } from "@/components/marketing/learning-studio/Portfolio";
import { BigStat } from "@/components/marketing/learning-studio/Scene";
import { PopHero, PopSection, PopHeading, PopLead, PopSteps, PopLink, PopCloud, PopQuote, Pop, Outline, SwipeHint } from "@/components/marketing/learning-studio/Pop";
import { TransformBoring } from "@/components/marketing/learning-studio/TransformBoring";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";
import { StudioEnquire } from "@/components/marketing/learning-studio/StudioParts";

/*
 * /learning-studio/colleges: for a placement officer, a dean or a training
 * and placement cell.
 *
 * Search target: "campus recruitment training for colleges" and "training
 * partner for colleges". The audit found "placement training … Bangalore" is a
 * students' search (institutes selling to individuals), so the page speaks to
 * the college buying for its students.
 *
 * Proof comes from src/lib/portfolio.ts: every college program we've run,
 * each with its own results. Only tracks we've taught are listed. Faculty
 * development is not an offer, so it isn't here.
 */

const PAGE = STUDIO_PAGES.colleges;

export const metadata: Metadata = {
  title: { absolute: "Placement Training for Colleges in Bengaluru | Chalkboard" },
  description:
    "Placement readiness and industry tracks run as practice: SQL, Python, Excel, Power BI, cybersecurity and FinTech. Six college programs since 2023, every one measured.",
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "Placement and industry training for colleges, run as practice",
    description: "Six college programs since 2023: placement accelerators, Advanced Excel, cybersecurity and FinTech. 97% rated our Excel program 4 or 5 out of 5.",
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

const STRANDS = [
  {
    id: "placement-readiness",
    service: "Campus recruitment training",
    body: "Preparation for placement drives, run as practice with feedback on every attempt.",
  },
  {
    id: "industry-tracks",
    service: "Industry tracks for students",
    body: "Applied tracks alongside the degree: SQL, Python, Git and GitHub, Excel, Power BI, cybersecurity and FinTech.",
  },
];

const COLLEGE_PROGRAMS = programsFor("college");

const STEPS = [
  { title: "Scope", body: "With your placement cell: which students, which roles." },
  { title: "Fit", body: "Planned around exams and placement season." },
  { title: "Run", body: "On campus, practice with feedback on every attempt." },
  { title: "Report", body: "Attendance and progress for every student." },
];

const COLLEGE_FAQS: Faq[] = [
  {
    q: "What does Chalkboard Learning Studio run for colleges?",
    a: "Campus recruitment training and applied industry tracks. We've run programs in SQL, Python, Git and GitHub, Excel, Power BI, cybersecurity and FinTech. Each program is scoped to your students and the roles they're applying for.",
  },
  {
    q: "What is campus recruitment training?",
    a: "Training that prepares final-year students for placement drives and the rounds recruiters run. Ours is built as practice: students attempt the task, get feedback and try again, so the skill is there on the day.",
  },
  {
    q: "How is it set up with the college?",
    a: "Usually through an MOU with the college, which is how our current placement programs run. Shorter skill programs can also run as a single engagement.",
  },
  {
    q: "Will it clash with our academic calendar?",
    a: "No. We plan around your semester, exams and placement season, and our programs run alongside the degree.",
  },
  {
    q: "Do you run placement training for BCA and B.Com students?",
    a: "Yes. Our BCA Placement Accelerator and B.Com Industry Accelerator run in 2026 under an MOU with East Point College of Management in Bengaluru, alongside the degree.",
  },
  {
    q: "Do you run Advanced Excel or cybersecurity programmes for colleges?",
    a: "Yes. We have run Advanced Excel in 2023, 2025 and 2026, the latest with AI-assisted analysis, and a cybersecurity and ethical hacking programme in 2023.",
  },
  {
    q: "Do you train on campus?",
    a: "Yes, on campus in Bengaluru. For colleges elsewhere, ask us about live online delivery.",
  },
  {
    q: "How does it start?",
    a: "A conversation with your placement or training cell about the students, the timeline and the outcome you need. We come back with a proposed program and what it costs.",
  },
];

const collegeSchema = studioGraph(
  ...STRANDS.map((s) =>
    studioService({ id: s.id, name: s.service, description: s.body, path: PAGE.path, serviceType: s.service, audience: "college" })
  ),
  breadcrumbs([STUDIO_PAGES.hub, PAGE])
);

export default function CollegesPage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collegeSchema) }} />

      <PopHero
        label="College programmes"
        line1="Students who"
        line2="can do the work."
        sub="Campus recruitment training and industry tracks, run as practice inside your semester."
        primary={{ href: "#enquire", label: "Talk to us about your students" }}
        secondary={{ href: "#programs", label: "Programmes we've run" }}
      >
        <PopCloud label="What students practise" items={["SQL", "Python", "Git and GitHub", "Excel", "Power BI", "Cybersecurity", "FinTech", "Mock interviews"]} />
      </PopHero>

      <PopSection labelledBy="gap" variant={2}>
        <PopHeading id="gap">
          Knowing it and <Pop>saying it in the interview</Pop> are two skills.
        </PopHeading>
        <PopLead>Lectures build the first. Only practice builds the second. Try one chapter as a student would.</PopLead>
      </PopSection>

      <TransformBoring eyebrow="Try it as a student" title="The communication chapter, rebuilt as something you do." />

      <PopSection id="programs" labelledBy="programs-heading">
        <PopHeading id="programs-heading">
          {ENROLMENTS} enrolments. <Outline>All measured.</Outline>
        </PopHeading>
        <div className="pan-in mt-12">
          <ProgramGrid programs={COLLEGE_PROGRAMS} tone="dark" swipe />
          <SwipeHint />
        </div>
      </PopSection>

      <PopSection labelledBy="proof" variant={0}>
        <h2 id="proof" className="sr-only">
          How our college programmes run
        </h2>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
          <BigStat
            tone="dark"
            value="0"
            label="sessions missed"
            source="Across the 2026 placement and industry programmes, 80 students in all. Both continue next semester."
          />
          <div className="pan-in-slow">
            <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              A trainer left mid-programme. <Pop>Not one session was lost.</Pop>
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-chalk/75">We rebuilt the plan around the trainer who stayed, and the timetable held.</p>
          </div>
        </div>
        <PopQuote />
        <PopLink href={STUDIO_PAGES.work.path}>See every programme and its results</PopLink>
      </PopSection>

      <PopSection labelledBy="ai-rule">
        <PopHeading id="ai-rule">
          Resume first. <Pop>AI second.</Pop>
        </PopHeading>
        <PopLead>A student who drafted it can tell when AI makes it worse. That is what interviewers test.</PopLead>
        <PopLink href={STUDIO_PAGES.aiTraining.path}>How we teach AI</PopLink>
      </PopSection>

      <PopSection labelledBy="how" variant={2}>
        <PopHeading id="how">
          Planned with your placement cell. <Pop>Run on your campus.</Pop>
        </PopHeading>
        <PopSteps steps={STEPS} />
      </PopSection>

      <StudioFaq faqs={COLLEGE_FAQS} />

      <StudioEnquire
        title={<>Placement season coming up?</>}
        line="Tell us about your students, your timeline and what needs to change. We reply by email with a proposed program and what it costs."
        defaultAudience="College / institution"
        elsewhere={["companies", "trainers"]}
      />
    </div>
  );
}
