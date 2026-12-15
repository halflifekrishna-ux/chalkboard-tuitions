import type { Metadata } from "next";
import { GitBranch, MousePointerClick, CircleHelp, Timer } from "lucide-react";
import { STUDIO_PAGES, studioAlternates, studioGraph, studioService, breadcrumbs } from "@/lib/studio";
import { RECORD } from "@/lib/portfolio";
import { PopHero, PopSection, PopHeading, PopLead, PopCards, PopSteps, PopTags, PopLink, Pop } from "@/components/marketing/learning-studio/Pop";
import { LessonClip } from "@/components/marketing/learning-studio/LessonClip";
import { CourseBuildLazy } from "@/components/marketing/learning-studio/CourseBuildLazy";
import { CourseBuildStatic } from "@/components/marketing/learning-studio/CourseBuildStatic";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";
import { StudioEnquire } from "@/components/marketing/learning-studio/StudioParts";

/*
 * /learning-studio/custom-courses: courses built from a client's own material.
 *
 * Company course builds are newer than our programs, so the page leads with
 * the course design the team has already done (every program in the
 * portfolio) and never claims a client build that hasn't happened. The FAQ
 * answers "have you built courses before?" truthfully.
 *
 * Search target: custom e-learning development, turning a deck or SOP into
 * an e-learning course, Storyline development. Tools are listed because we
 * build in whatever the client already uses.
 */

const PAGE = STUDIO_PAGES.customCourses;

export const metadata: Metadata = {
  title: { absolute: "Custom eLearning and SCORM Development | Chalkboard" },
  description:
    "Your deck, SOP or expert knowledge built into an interactive course. Storyline, Rise, Captivate or your tool, packaged as SCORM or xAPI with learner reporting.",
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "Your material, built into a course people practise in",
    description: "Custom e-learning built from your own material, in the authoring tool you use, with learner reporting.",
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

const FORMATS = [
  { title: "Branching scenarios", body: "A choice and its consequence, before it happens at work.", icon: GitBranch },
  { title: "Simulations", body: "A process or a tool, with the learner doing each step.", icon: MousePointerClick },
  { title: "Questions that teach", body: "Every wrong answer explains itself.", icon: CircleHelp },
  { title: "Short modules", body: "Five minutes, finished between calls or shifts.", icon: Timer },
];

const AUTHORING = [
  "Articulate Storyline 360",
  "Articulate Rise 360",
  "Adobe Captivate",
  "iSpring Suite",
  "Lectora",
  "Elucidat",
  "Camtasia",
  "H5P",
];

const STANDARDS = ["SCORM 1.2", "SCORM 2004", "xAPI", "cmi5"];

const STEPS = [
  { title: "Hand it over", body: "A deck, an SOP or an hour with your expert. However messy." },
  { title: "Storyboard", body: "You approve it before a screen is built." },
  { title: "Build", body: "In your tool, with your branding. You review working modules." },
  { title: "Launch", body: "Packaged for your LMS, with who finished and where they stopped." },
];

const COURSE_FAQS: Faq[] = [
  {
    q: "What is custom e-learning development?",
    a: "Building an online course from your own material for your own people, instead of buying a generic one off the shelf. Ours start from what people need to be able to do, and turn your content into scenarios, simulations and practice.",
  },
  {
    q: "Can you turn our PowerPoint or SOP into an e-learning course?",
    a: "Yes. That's the usual starting point. We storyboard it with you first, then build it as interactive modules rather than slides with a next button.",
  },
  {
    q: "Which authoring tools do you build in?",
    a: "Whichever your team uses or prefers: Articulate Storyline 360 and Rise 360, Adobe Captivate, iSpring Suite, Lectora, Elucidat, Camtasia or H5P. If you don't have one, we'll recommend one for what you're building.",
  },
  {
    q: "Will it work with our LMS?",
    a: "Yes. We package courses as SCORM 1.2, SCORM 2004, xAPI or cmi5, which standards-based learning management systems accept. That's also what gives you completion and score reporting.",
  },
  {
    q: "Do you develop SCORM courses?",
    a: "Yes. Every course we build is packaged as SCORM 1.2, SCORM 2004, xAPI or cmi5, whichever your LMS expects, with completion and score reporting.",
  },
  {
    q: "Do you build in Articulate Storyline or Rise?",
    a: "Yes, and in Adobe Captivate, iSpring Suite, Lectora, Elucidat, Camtasia and H5P. We build in the tool your team already uses, so you can edit the course later.",
  },
  {
    q: "Have you built courses before?",
    a: "Course design is part of every program we run. Our Excel, cybersecurity and placement programs were each built module by module, with hands-on practice and assessments, and the demo on this page shows how we turn a client's own material into a course.",
  },
  {
    q: "How does a project start?",
    a: "Send us the material and tell us who it's for. We reply with a proposed storyboard approach, a timeline and what it costs.",
  },
];

const schema = studioGraph(
  studioService({
    id: "custom-courses",
    name: "Custom e-learning course development",
    description:
      "Interactive courses built from a client's own material: branching scenarios, simulations and practice, built in the client's authoring tool and packaged as SCORM or xAPI with learner reporting.",
    path: PAGE.path,
    serviceType: "E-learning development",
    audience: "business",
  }),
  breadcrumbs([STUDIO_PAGES.hub, PAGE])
);

export default function CustomCoursesPage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PopHero
        label="Custom eLearning"
        line1="Your material,"
        line2="built to practise."
        sub="A deck, an SOP or one expert's know-how, built in your authoring tool and packaged for your LMS."
        primary={{ href: "#enquire", label: "Send us your material" }}
        secondary={{ href: "#course-building", label: "Watch one get built" }}
      >
        <LessonClip />
      </PopHero>

      <PopSection labelledBy="read" variant={2}>
        <PopHeading id="read">
          If they only read it, <Pop>they can&rsquo;t do it.</Pop>
        </PopHeading>
        <PopLead>So every course asks people to decide, try and get it wrong somewhere safe. Watch one come together.</PopLead>
      </PopSection>

      <CourseBuildLazy>
        <CourseBuildStatic />
      </CourseBuildLazy>

      <PopSection labelledBy="formats">
        <PopHeading id="formats">
          What we <Pop>build</Pop>
        </PopHeading>
        <PopCards items={FORMATS} cols={4} />
      </PopSection>

      <PopSection labelledBy="tools" variant={0}>
        <PopHeading id="tools">
          Built in the tool <Pop>you already use.</Pop>
        </PopHeading>
        <p className="mt-10 text-base font-semibold text-chalk/80">Authoring tools</p>
        <PopTags className="mt-4" items={AUTHORING} />
        <p className="mt-10 text-base font-semibold text-chalk/80">Packaged for your LMS, with completions and scores</p>
        <PopTags className="mt-4" items={STANDARDS} />
      </PopSection>

      <PopSection labelledBy="process" variant={2}>
        <PopHeading id="process">
          Storyboard first. <Pop>Then build.</Pop>
        </PopHeading>
        <PopSteps steps={STEPS} />
      </PopSection>

      <PopSection labelledBy="team">
        <PopHeading id="team">
          Built by the people <Pop>who teach it.</Pop>
        </PopHeading>
        <PopLead>The team designing your course has {RECORD}, every programme measured.</PopLead>
        <PopLink href={STUDIO_PAGES.work.path}>See the programmes and their results</PopLink>
      </PopSection>

      <StudioFaq faqs={COURSE_FAQS} />

      <StudioEnquire
        title={<>What should your course teach people to do?</>}
        line="Tell us what the material is and who it's for. We reply by email with a proposed approach, a timeline and what it costs."
        defaultAudience="Corporate team"
        elsewhere={["colleges", "trainers"]}
      />
    </div>
  );
}
