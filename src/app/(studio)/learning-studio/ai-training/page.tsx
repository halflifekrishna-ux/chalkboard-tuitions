import type { Metadata } from "next";
import { Lightbulb, MessageSquareText, Wand2, SearchCheck, Presentation, CalendarRange, Brain, Target } from "lucide-react";
import { STUDIO_PAGES, studioAlternates, studioGraph, studioService, breadcrumbs } from "@/lib/studio";
import { Inner } from "@/components/marketing/learning-studio/Scene";
import { PopHero, PopSection, PopHeading, PopLead, PopCards, PopTags, PopLink, PopQuote, Pop } from "@/components/marketing/learning-studio/Pop";
import { PromptLessonLazy } from "@/components/marketing/learning-studio/PromptLessonLazy";
import { HeroDemo, RuleSequence, type RuleCard } from "@/components/marketing/learning-studio/AiMotion";
import { StudioFaq, type Faq } from "@/components/marketing/learning-studio/StudioFaq";
import { StudioEnquire } from "@/components/marketing/learning-studio/StudioParts";

/*
 * /learning-studio/ai-training: the Studio's flagship page.
 *
 * "AI-first" never floats here as an adjective. It's tied to two things only:
 *   1. The draft-before-AI rule: learners write first, then use AI to refine.
 *   2. AI as the subject: generative AI, prompt writing and AI-assisted work
 *      taught as curriculum.
 * Nothing on this page claims we run our own operations on AI.
 *
 * Search target: AI training for (non-technical) teams, generative AI
 * workshops for employees. The rule is the angle nobody else in that SERP has.
 *
 * This is the Studio's showcase page, so it carries the richest motion: the
 * hero's draft-then-refine loop, the pinned rule sequence, words that light
 * up as you read, a glowing frame around the live lesson. All of it is CSS
 * (see AiMotion.tsx and studio.css), built for a phone first.
 */

const PAGE = STUDIO_PAGES.aiTraining;

export const metadata: Metadata = {
  title: { absolute: "AI Training for Teams: ChatGPT and Copilot | Chalkboard" },
  description:
    "Hands-on AI training where people write the first draft themselves, then use AI to refine it. Generative AI and prompt writing for teams, on site or live online.",
  alternates: studioAlternates(PAGE.path),
  openGraph: {
    title: "AI training where your team writes the first draft",
    description: "Write it first, then let AI make it better. Generative AI, prompt writing and AI-assisted work, taught on your team's own work.",
    url: studioAlternates(PAGE.path).canonical,
    type: "website",
    siteName: "Chalkboard Learning Studio",
  },
};

/* The exercise, shown three ways. Illustrative copy, not a client's work. */
const DRAFTS: [RuleCard, RuleCard, RuleCard] = [
  {
    tag: "AI first",
    text: "Results-driven professional with strong analytical skills and a passion for leveraging data to drive impact.",
    note: "Fast, and it could describe anyone.",
    bad: true,
  },
  {
    tag: "Their own draft",
    text: "Made a Power BI dashboard for the college canteen that showed which items sold out by noon.",
    note: "Rough, and true to them.",
  },
  {
    tag: "Then refined with AI",
    text: "Built a Power BI dashboard of canteen sales by hour, showing which items sold out before noon and when to restock.",
    note: "Still theirs. Now it reads well.",
  },
];

const CURRICULUM = [
  {
    title: "Generative AI, plainly",
    body: "What the tools do well, where they make things up, what not to paste.",
    icon: Lightbulb,
  },
  {
    title: "Prompt writing",
    body: "The audience, the context and the goal, so the answer has a target.",
    icon: MessageSquareText,
  },
  {
    title: "AI-assisted work",
    body: "Drafts, summaries, analysis and reviews in the tools you already have.",
    icon: Wand2,
  },
  {
    title: "Checking the output",
    body: "Catching the confident mistake before a customer does.",
    icon: SearchCheck,
  },
];

const FORMATS = [
  {
    title: "A workshop",
    body: "One focused session on one kind of work, such as client emails. On site or online.",
    icon: Presentation,
  },
  {
    title: "A programme",
    body: "Several weeks of sessions, each built on the work done since the last.",
    icon: CalendarRange,
  },
];

const AI_FAQS: Faq[] = [
  {
    q: "What is AI training for teams?",
    a: "Training that teaches people to use generative AI tools well in their own jobs: writing prompts, checking what comes back, and fitting AI into the work they already do. Ours is built around one rule: write the first draft yourself, then use AI to improve it.",
  },
  {
    q: "Why write the first draft without AI?",
    a: "Because the draft is where the thinking happens. People who start with AI get a fast, generic answer and can't tell when it's wrong. People who start with their own draft give AI something real to improve, and they keep the judgement.",
  },
  {
    q: "Who is it for?",
    a: "Mostly non-technical teams: sales, support, operations, HR, finance and managers. Engineering teams use the same rule with code: write it, then let AI review and refine it.",
  },
  {
    q: "Which AI tools do you teach?",
    a: "The ones your team is allowed to use. ChatGPT, Microsoft Copilot, Gemini and Claude all work with the same method, so we teach in your approved tool and on your own kind of work.",
  },
  {
    q: "Do you offer ChatGPT or Microsoft Copilot training for employees?",
    a: "Yes. We teach in whichever tool your company approves, including ChatGPT, Microsoft Copilot, Gemini and Claude, on your team's own emails, reports and documents.",
  },
  {
    q: "Is there AI training for non-technical staff?",
    a: "That is who most of our AI training is for: sales, support, operations, HR, finance and managers. Nobody needs to code.",
  },
  {
    q: "Can it run online?",
    a: "Yes. Live online sessions follow the same structure as on-site ones in Bengaluru, with exercises on each person's own work.",
  },
  {
    q: "Do you teach AI to college students too?",
    a: "Yes. Our college programs teach the same draft-first rule with resumes, pitches and code.",
  },
];

const aiSchema = studioGraph(
  studioService({
    id: "ai-training",
    name: "AI training for teams",
    description:
      "Hands-on generative AI training for non-technical teams. Learners write the first draft themselves, then use AI to refine it. Covers generative AI basics, prompt writing, AI-assisted work and checking AI output.",
    path: PAGE.path,
    serviceType: "AI training",
    audience: "business",
  }),
  breadcrumbs([STUDIO_PAGES.hub, PAGE])
);

export default function AiTrainingPage() {
  return (
    <div className="overflow-x-clip bg-[color:var(--board-black)] text-chalk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aiSchema) }} />

      <PopHero
        label="AI training for teams"
        line1="Write it first."
        line2="Then add AI."
        sub="Hands-on AI training for non-technical teams, on their own emails, reports and code."
        primary={{ href: "#enquire", label: "Plan a session for your team" }}
        secondary={{ href: "#try", label: "Try a 60-second lesson" }}
      >
        <HeroDemo className="min-w-0" />
      </PopHero>

      {/* The rule, played as you scroll. A plain section (no overflow clipping) so the stage can pin on laptops. */}
      <section aria-labelledby="rule" className="relative bg-chalk pt-20 text-ink sm:pt-28">
        <Inner>
          <h2 id="rule" className="max-w-4xl break-words font-display text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em]">
            The draft comes <span className="text-gold-deep">before</span> the AI.
          </h2>
          <RuleSequence cards={DRAFTS} intro="One line from a student's resume, three ways." />
          <p className="pb-20 pt-6 text-sm text-sage-deep sm:pb-28">An example. Teams do it with their own emails, reports and code.</p>
        </Inner>
      </section>

      <PopSection labelledBy="why" variant={2}>
        <PopHeading id="why">
          The thinking stays with the person. <Pop>The speed comes from the tool.</Pop>
        </PopHeading>
        <PopCards
          cols={2}
          items={[
            { title: "They can tell when AI is wrong", body: "Whoever wrote the draft notices when the polished version changes it.", icon: Brain },
            { title: "AI gets something real to improve", body: "A rough draft holds the facts and the point. Refining it takes one prompt.", icon: Target },
          ]}
        />
      </PopSection>

      <PopSection labelledBy="curriculum">
        <PopHeading id="curriculum">
          What we <Pop>teach</Pop>
        </PopHeading>
        <PopCards items={CURRICULUM} cols={4} />
        <p className="mt-12 text-base font-semibold text-chalk/80">Built for the role in front of us</p>
        <PopTags className="mt-4" items={["Sales", "Customer support", "Operations", "HR", "Finance", "Managers", "Engineering"]} />
      </PopSection>

      <PopSection id="try" labelledBy="try-heading" variant={0}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <PopHeading id="try-heading">
              Sixty seconds. <Pop>One better prompt.</Pop>
            </PopHeading>
            <PopLead>Pick the better prompt, write your own, see what it&rsquo;s missing. A workshop works the same way.</PopLead>
          </div>
          <div className="ai-frame min-w-0 lg:col-span-7">
            <PromptLessonLazy />
          </div>
        </div>
      </PopSection>

      <PopSection labelledBy="formats" variant={2}>
        <PopHeading id="formats">
          Sized to the gap. <Pop>On site or online.</Pop>
        </PopHeading>
        <PopCards items={FORMATS} cols={2} />
      </PopSection>

      <PopSection labelledBy="proof">
        <h2 id="proof" className="sr-only">
          What educators say about how we teach AI
        </h2>
        <PopQuote />
        <PopLead>Our 2026 Advanced Excel programme taught AI-assisted analysis on real case studies. Your team gets the same rule.</PopLead>
        <PopLink href={STUDIO_PAGES.work.path}>See our programmes and their results</PopLink>
      </PopSection>

      <StudioFaq faqs={AI_FAQS} />

      <StudioEnquire
        title={<>What does your team write every week?</>}
        line="Tell us the team, the work and the tools you're allowed to use. We reply by email with a proposed session and what it costs."
        defaultAudience="Corporate team"
        elsewhere={["colleges", "trainers"]}
      />
    </div>
  );
}
