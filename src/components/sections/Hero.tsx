"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, MessageCircle, Star } from "lucide-react";
import { AcernitySpotlight, Spotlight } from "@/components/ui/spotlight";
// SplineScene renders its still poster on the server; the 3D runtime inside
// it is lazy and starts only on the client, once the page is idle.
import { SplineScene } from "@/components/ui/spline-scene";
import { Ambient } from "@/components/ui/ambient";


const WHATSAPP = "917411446381";

// ── Replace this URL with your own Spline scene ────────────────────────────
// Browse free scenes at: https://app.spline.design/community
// This scene is a stylised interactive 3D robot — great as a "study buddy"
const SPLINE_SCENE = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  }),
};

const badges = [
  { label: "CBSE · ICSE · State Board", color: "bg-chalk-yellow/15 text-chalk-yellow border-chalk-yellow/30" },
  { label: "Grades 1 – 10", color: "bg-chalk/10 text-chalk/70 border-chalk/20" },
  { label: "Max 8 Students", color: "bg-chalk-orange/15 text-chalk-orange border-chalk-orange/30" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate min-h-svh overflow-hidden bg-board-deep flex items-center"
      style={{
        backgroundImage: `
          radial-gradient(ellipse 80% 60% at 60% 40%, color-mix(in srgb, var(--gold) 7%, transparent) 0%, transparent 70%),
          radial-gradient(ellipse 50% 70% at 10% 80%, color-mix(in srgb, var(--board) 60%, transparent) 0%, transparent 60%),
          repeating-linear-gradient(0deg, transparent, transparent 27px, color-mix(in srgb, var(--white) 2.5%, transparent) 27px, color-mix(in srgb, var(--white) 2.5%, transparent) 28px)
        `,
      }}
    >
      <Ambient tone="dark" variant={1} />
      {/* Aceternity SVG spotlight — top-left glow */}
      <AcernitySpotlight
        className="-top-40 -left-20 md:left-60 md:-top-20"
        fill="color-mix(in srgb, var(--gold) 70%, transparent)"
      />

      {/* Cursor-tracking spotlight */}
      <Spotlight size={500} />

      {/* Floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-[45%] w-64 h-64 rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, var(--chalk-yellow), transparent 70%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.1, 0.06] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-32 left-12 w-48 h-48 rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, var(--chalk-orange), transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12 w-full grid lg:grid-cols-2 gap-8 items-center min-h-screen">

        {/* ── LEFT: TEXT ─────────────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col justify-center">
          {/* Eyebrow badges */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex flex-wrap gap-2 mb-8"
          >
            {badges.map((b) => (
              <span
                key={b.label}
                className={`inline-flex items-center text-[11px] font-semibold border rounded-full px-3 py-1 ${b.color}`}
              >
                {b.label}
              </span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.div custom={1} initial="hidden" animate="show" variants={fadeUp}>
            <h1 className="font-playfair text-5xl sm:text-6xl xl:text-7xl font-black text-chalk leading-[1.04] mb-6">
              {/* The local query, said in the H1 itself — the brand line below stays as it was. */}
              <span className="mb-4 block text-sm font-bold text-chalk-yellow/90 sm:text-base">
                Tuition centre in Kammanahalli, Bengaluru
              </span>
              Small batches.{" "}
              <span
                className="relative inline-block"
                style={{
                  background: "linear-gradient(135deg, var(--chalk-yellow) 0%, var(--gold) 50%, var(--chalk-yellow) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundSize: "200% auto",
                }}
              >
                Real progress.
              </span>
              <br />
              Every child seen.
            </h1>
          </motion.div>

          {/* Sub */}
          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-chalk/60 text-lg leading-relaxed mb-4 max-w-lg"
          >
            Grades 1 to 10 on Kammanahalli Main Road, near Kalyan Nagar, HRBR Layout and Banaswadi.
          </motion.p>

          {/* Social proof micro-line */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center gap-2 mb-10"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-chalk-yellow fill-chalk-yellow" />
              ))}
            </div>
            <span className="text-chalk/50 text-sm">Loved by parents in Kammanahalli</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex flex-wrap gap-3"
          >
            <a
              href={`https://wa.me/${WHATSAPP}?text=Hi! I'd like to book a free demo class at Chalkboard Tuitions.`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-[15px] text-chalk-dark shadow-2xl shadow-chalk-yellow/30 transition duration-300 motion-safe:hover:scale-[1.03] hover:shadow-chalk-yellow/50 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-deep"
              style={{
                background: "linear-gradient(135deg, var(--chalk-yellow) 0%, var(--gold) 100%)",
              }}
            >
              <MessageCircle size={18} />
              Book FREE Demo Class
              <ArrowRight
                size={16}
                className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-chalk/20 text-chalk/80 font-semibold text-[15px] hover:border-chalk-yellow/40 hover:text-chalk transition duration-200 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-board-deep"
            >
              View Packages
            </a>
          </motion.div>

        </div>

        {/* ── ROBOT ──────────────────────────────────────────────────────────
            Phones and tablets: a still of the robot stands behind the text,
            large and low on the right, so it is the first thing seen and
            nothing heavy loads. Laptops: its own column, where the live 3D
            scene loads once the page is idle and fades in over the still.
            No panel or border on either: the robot stands in the hero itself. */}
        <motion.div
          initial={{ scale: 0.97 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -right-[38%] bottom-[2%] z-0 aspect-square w-[110%] max-w-[640px] opacity-70 sm:-right-[8%] sm:w-[75%] lg:pointer-events-auto lg:relative lg:right-auto lg:bottom-auto lg:z-auto lg:aspect-auto lg:h-[600px] lg:w-full lg:max-w-none lg:opacity-100"
        >
          {/* Soft gold light behind the robot */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in srgb, var(--chalk-yellow) 16%, transparent) 0%, transparent 100%)",
            }}
          />

          <div className="robot-float robot-fade relative h-full w-full">
            <SplineScene
              scene={SPLINE_SCENE}
              poster="/tuitions/robot-poster.webp"
              liveMinWidth={1024}
              revealDelay={2200}
              className="w-full h-full"
            />
          </div>

          {/* Phones: shade the side of the robot that sits under the text */}
          <div
            aria-hidden
            className="absolute inset-0 lg:hidden"
            style={{ background: "linear-gradient(90deg, var(--board-deep) 0%, color-mix(in srgb, var(--board-deep) 55%, transparent) 35%, transparent 60%)" }}
          />

          {/* Floating info chips, laptops only (phones read the same facts in the text) */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-6 right-6 hidden backdrop-blur-md border border-chalk-yellow/30 rounded-2xl px-4 py-3 shadow-xl lg:block"
            style={{ background: "color-mix(in srgb, var(--board) 85%, transparent)" }}
          >
            <p className="font-playfair font-bold text-chalk-yellow text-sm">Max 8</p>
            <p className="text-chalk/60 text-xs font-sans">students per batch</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-6 left-6 hidden backdrop-blur-md border border-chalk/10 rounded-2xl px-4 py-3 shadow-xl lg:block"
            style={{ background: "color-mix(in srgb, var(--board-deep) 90%, transparent)" }}
          >
            <p className="flex items-center gap-1 text-xs font-semibold text-chalk/80 font-sans"><MapPin size={12} aria-hidden /> Kammanahalli</p>
            <p className="text-xs text-chalk/60 font-sans">near Kalyan Nagar, Blr</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade — matches Stats section bg (var(--board)) in both light and dark mode */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--board))" }}
      />
    </section>
  );
}
