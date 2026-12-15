import type { Metadata } from "next";
import { Mail, Presentation, PenTool, Layers } from "lucide-react";
import { STUDIO_PAGES, studioAlternates, studioGraph, breadcrumbs } from "@/lib/studio";
import { CONTACT_EMAIL } from "@/lib/contact";
import { PopHero, PopSection, PopHeading, PopLead, PopCards, PopSteps, PopCloud, Pop, popFocus } from "@/components/marketing/learning-studio/Pop";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";

/*
 * /learning-studio/trainers: the supply side. Freelance trainers,
 * instructional designers and learning experience designers email their CV;
 * HQ files each one (bin/talent.py) so we can call them when a project fits.
 *
 * Search target: "freelance instructional designer Bangalore", "corporate
 * trainer jobs Bangalore", "learning experience designer freelance". The URL
 * stays /trainers (it is linked from the footers and already indexed).
 *
 * Facts: we source freelance trainers once work is won (data/facts.md
 * studio.delivery_model). So: no roster size, no pay figures, no promise of
 * volume. Each mailto subject starts "Application: <role>" so HQ can sort it.
 */

const PAGE = STUDIO_PAGES.trainers;

export const metadata: Metadata = {
  title: { absolute: "Instructional Designer & Trainer Jobs in Bengaluru | Chalkboard" },
  description:
    "Freelance corporate trainers, instructional designers and learning experience designers: email your CV to Chalkboard Learning Studio, Bengaluru. We call when a project fits.",
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "Freelance trainers and instructional designers: send us your CV",
    description: "Chalkboard Learning Studio, Bengaluru. Trainers, instructional designers and learning experience designers: email your CV and we call when a project fits.",
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

const mailto = (role: string, ask: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Application: ${role} - [Your name]`)}&body=${encodeURIComponent(
    `Name:\nCity / time zone:\nWhat I do best:\n${ask}\nLinkedIn / portfolio:\nAvailability (hours a week, from when):\n\n(Please attach your CV.)`
  )}`;

const ROLES = [
  {
    title: "Trainers and facilitators",
    body: "You can hold a room, run an exercise and make a quiet group talk. AI, sales, data, communication, compliance or tech.",
    pills: ["Workshops", "Colleges", "Corporate teams"],
    icon: Presentation,
    href: mailto("Trainer", "Topics I train, formats (workshop, bootcamp, programme), who I have trained:\n"),
    cta: "Email as a trainer",
  },
  {
    title: "Instructional designers",
    body: "You turn a messy brief into a storyboard people learn from: outcomes, activities, scripts, assessments.",
    pills: ["Storyboards", "Scripts", "Assessments"],
    icon: PenTool,
    href: mailto("Instructional designer", "Courses I have designed, authoring tools I use (Storyline, Rise, others):\n"),
    cta: "Email as a designer",
  },
  {
    title: "Learning experience designers",
    body: "You design the whole journey: scenarios, practice, feedback and the moments that make behaviour change.",
    pills: ["Scenarios", "Interactive", "Blended"],
    icon: Layers,
    href: mailto("Learning experience designer", "Learning journeys or interactive work I have shipped (links welcome):\n"),
    cta: "Email as an LX designer",
  },
];

const STEPS = [
  { title: "Email us", body: "Your CV and a few lines. One email is enough." },
  { title: "We file it", body: "We read it and keep it on file." },
  { title: "A project fits", body: "We write to you with the brief and the dates." },
  { title: "You work with us", body: "Scope and fee are agreed per project before you start." },
];

const FAQS: Faq[] = [
  {
    q: "Is this a full-time job?",
    a: "No. We work with freelance and contract trainers and designers, project by project. We are a small Bengaluru studio, so we call people when a project fits rather than keeping a large team.",
  },
  {
    q: "Which roles do you work with?",
    a: "Corporate trainers and facilitators, instructional designers, and learning experience designers. If you build eLearning in Articulate Storyline or Rise, say so in your email.",
  },
  {
    q: "Do I need to be in Bengaluru?",
    a: "Not for design work. Training on campus or on site is in Bengaluru, and we also run live online sessions. Tell us your city and time zone.",
  },
  {
    q: "How do I apply?",
    a: `Email ${CONTACT_EMAIL} with your CV, a LinkedIn or portfolio link and a few lines on what you do best. The buttons on this page open an email with the right subject already filled in.`,
  },
  {
    q: "What happens after I email?",
    a: "We read your profile and keep it on file. When a project matches your work we write to you. If nothing fits right now, we may not reply.",
  },
  {
    q: "What do you do with my CV?",
    a: "We use it only to consider you for our projects and do not share it. To have it deleted, reply to us with the word delete.",
  },
];

const schema = studioGraph(breadcrumbs([STUDIO_PAGES.hub, PAGE]));

export default function TrainersPage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PopHero
        label="Work with us"
        line1="Teach. Design."
        line2="Send us your CV."
        sub="Freelance trainers, instructional designers and learning experience designers in Bengaluru and online."
        primary={{ href: "#roles", label: "Pick your role" }}
        secondary={{ href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Application: [Your name]")}`, label: "Just email us" }}
      >
        <PopCloud label="What we build and run" items={["Corporate training", "AI at work", "Custom eLearning", "Storyline and Rise", "SCORM", "College programmes", "Workshops", "Scenarios"]} />
      </PopHero>

      <PopSection id="roles" labelledBy="roles-heading" variant={2}>
        <PopHeading id="roles-heading">
          Three ways to <Pop>work with us.</Pop>
        </PopHeading>
        <PopLead>Pick the one that is closest to you. The button opens an email with the subject filled in.</PopLead>
        <div className="mt-12">
          <PopCards items={ROLES} cols={3} />
        </div>
      </PopSection>

      <PopSection labelledBy="how">
        <PopHeading id="how">
          One email. <Pop>That is the whole application.</Pop>
        </PopHeading>
        <PopSteps steps={STEPS} />
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Application: [Your name]")}`}
          className={`btn-shine mt-12 inline-flex items-center gap-2 rounded-full bg-chalk-yellow px-7 py-4 text-base font-bold text-[color:var(--board-black)] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 ${popFocus}`}
        >
          <Mail size={18} aria-hidden /> {CONTACT_EMAIL}
        </a>
      </PopSection>

      <StudioFaq faqs={FAQS} />
    </div>
  );
}
