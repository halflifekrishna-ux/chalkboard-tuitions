"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Play } from "lucide-react";

/**
 * A silent looping screen recording of a real sample lesson ("Using AI at
 * work", from /learning-studio/sample-lessons.html) being played. It shows
 * what a Chalkboard course feels like faster than a paragraph can.
 * Muted, inline and looping; with reduced motion it stays on its poster frame.
 * Used in: custom-courses hero.
 */
export function LessonClip() {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.current?.pause();
  }, []);
  return (
    <figure className="relative mx-auto w-full max-w-[560px]">
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[40px] opacity-60 blur-2xl"
        style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--pop-blue) 40%, transparent), color-mix(in srgb, var(--pop-pink) 35%, transparent))" }}
      />
      <div className="hc-glass relative overflow-hidden rounded-[28px] p-2">
        <video
          ref={v}
          className="block aspect-[4/3] w-full rounded-[22px] bg-board-black object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/learning-studio/lesson-clip.jpg"
          aria-label="A sample lesson being played: spot the made-up AI fact, then hide the secrets in a message before asking AI"
        >
          <source src="/learning-studio/lesson-clip.webm" type="video/webm" />
          <source src="/learning-studio/lesson-clip.mp4" type="video/mp4" />
        </video>
      </div>
      <figcaption className="relative mt-4 flex items-center justify-center gap-2 text-sm text-chalk/75">
        <Play size={14} aria-hidden className="text-pop-blue" fill="currentColor" />
        A sample lesson we built.{" "}
        <Link
          href="/learning-studio/work#lessons"
          className="font-semibold text-chalk-yellow underline decoration-chalk-yellow/40 underline-offset-4 hover:decoration-chalk-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chalk-yellow"
        >
          Play it yourself
        </Link>
      </figcaption>
    </figure>
  );
}
