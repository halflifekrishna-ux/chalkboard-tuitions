"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Outreach links can point at any Studio page (`?ref=<code>`). On the first
 * view of a page in a visit, tell /api/lesson-event which page the code
 * opened, so the team can follow up. The sample-lessons page reports for
 * itself (LessonPlayer), so it is skipped here. Sends only the code, a random
 * session id and the page name. Nothing renders.
 */
const REF_RE = /^[a-z0-9][a-z0-9-]{1,39}$/;
const PAGES: Record<string, string> = {
  "/learning-studio": "home",
  "/learning-studio/companies": "companies",
  "/learning-studio/colleges": "colleges",
  "/learning-studio/ai-training": "ai-training",
  "/learning-studio/custom-courses": "custom-courses",
};

export function RefBeacon() {
  const path = usePathname();
  useEffect(() => {
    const page = PAGES[path.replace(/\/$/, "")];
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (!page || !ref || !REF_RE.test(ref)) return;
    try {
      const key = `cb-ref-${ref}-${page}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      let sid = sessionStorage.getItem("cb-sid");
      if (!sid) {
        sid = Math.random().toString(36).slice(2, 10).padEnd(4, "0");
        sessionStorage.setItem("cb-sid", sid);
      }
      const body = JSON.stringify({ ev: "page", page, ref, sid });
      if (!navigator.sendBeacon?.("/api/lesson-event", body)) {
        fetch("/api/lesson-event", { method: "POST", body, keepalive: true }).catch(() => {});
      }
    } catch {
      /* storage blocked: skip, tracking is optional */
    }
  }, [path]);
  return null;
}
