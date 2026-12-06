"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { RATING, REVIEWS_URL } from "@/lib/reviews";
import { Ambient } from "@/components/ui/ambient";

/* Verbatim Google reviews of Home Tuitions Bangalore, the tuition business
   Chalkboard grew out of (read 6 Dec 2026). Never reword a quote; "..." marks
   where one was cut short. The highlight is the reviewer's own words. The
   three quotes in LegacyProof (REVIEW_QUOTES) are not repeated here. */
const testimonials = [
  {
    id: 1,
    name: "ranji jaan",
    role: "Parent, Google review",
    quote: "Best service given to my daughter happy to say she has scored well in her exams.. Thankyou for your service.. would like to continue",
    stars: 5,
    highlight: "Scored well in her exams",
  },
  {
    id: 2,
    name: "Radha Raj",
    role: "Parent, Google review",
    quote: "Good team of teachers are there . When i booked for my son 7th grade the tutor was good in understanding the student well and gave training on his weakness.",
    stars: 5,
    highlight: "Worked on his weakness",
  },
  {
    id: 3,
    name: "Bhav. Bbavani",
    role: "Parent, Google review",
    quote: "Good home tuition got very good result for my son would like to extend your services...",
    stars: 5,
    highlight: "Very good result",
  },
  {
    id: 4,
    name: "Shalan Kingston",
    role: "Google review",
    quote: "The facility is really good and they give students proper classes and inspire them to study hard .Proper time is utilized and useful for students.",
    stars: 5,
    highlight: "Inspire them to study",
  },
  {
    id: 5,
    name: "Chandana Raj",
    role: "Google review",
    quote: "Excellent Coaching well trained mentors highly recommend for children",
    stars: 5,
    highlight: "Highly recommend",
  },
  {
    id: 6,
    name: "Pavan Kumar",
    role: "Google review",
    quote: "It's good tuition center for students, it's good nature surrounded by, staffs are very supportive and so humbled, All the best for the team",
    stars: 5,
    highlight: "Very supportive",
  },
  {
    id: 7,
    name: "HIMA BINDU K SAI",
    role: "Google review",
    quote: "Very happy with the tutor service, they give a extraordinary services, excellent coaching.",
    stars: 5,
    highlight: "Excellent coaching",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-24 isolate chalk-bg relative overflow-hidden">
      <Ambient tone="dark" variant={1} />
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(244,196,48,0.08) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(232,120,77,0.06) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold text-chalk-yellow bg-chalk-yellow/10 px-3 py-1 rounded-full mb-4">
            From Google
          </span>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-chalk mb-4">
            What parents wrote on Google.
          </h2>
          <p className="text-chalk/60 text-lg max-w-xl mx-auto">
            {RATING.value} stars from {RATING.count} reviews, written over eight years of teaching.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid lg:grid-cols-2 gap-14 items-center"
        >
          {/* Left: summary stats */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: `${RATING.value}★`, label: "Google rating from parents", sub: `${RATING.count} reviews, as Home Tuitions Bangalore` },
                { value: "8", label: "Max students per batch", sub: "No child left behind" },
                { value: "3 boards", label: "CBSE · ICSE · State Board", sub: "Every syllabus covered" },
                { value: "5×/week", label: "Daily structured classes", sub: "Compound learning wins" },
              ].map(({ value, label, sub }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-chalk/10 p-5"
                  style={{ background: "rgba(30,58,47,0.6)" }}
                >
                  <p className="font-playfair text-2xl font-black text-chalk-yellow mb-1">{value}</p>
                  <p className="text-chalk text-xs font-semibold mb-0.5">{label}</p>
                  <p className="text-chalk/60 text-[11px]">{sub}</p>
                </div>
              ))}
            </div>

            <a
              href={REVIEWS_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex rounded-full border border-chalk-yellow/40 px-4 py-2 text-sm font-semibold text-chalk-yellow transition-colors hover:bg-chalk-yellow/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow"
            >
              Read all {RATING.count} reviews on Google
            </a>
          </div>

          {/* Right: stagger carousel */}
          <StaggerTestimonials testimonials={testimonials} />
        </motion.div>
      </div>
    </section>
  );
}
