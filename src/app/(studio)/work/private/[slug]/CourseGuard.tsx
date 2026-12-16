"use client";

import { useEffect } from "react";

/**
 * Raises the cost of casual copying around a course: no right-click menu, no
 * text selection or drag, and the save / print / view-source shortcuts are
 * swallowed. A browser can always be used to capture what it displays, so the
 * notice and the view log are the real protection; this only stops the easy
 * moves.
 */
export function CourseGuard({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const stop = (e: Event) => e.preventDefault();
    const keys = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u", "c", "a"].includes(k)) e.preventDefault();
    };
    document.addEventListener("contextmenu", stop);
    document.addEventListener("dragstart", stop);
    document.addEventListener("selectstart", stop);
    document.addEventListener("copy", stop);
    document.addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("contextmenu", stop);
      document.removeEventListener("dragstart", stop);
      document.removeEventListener("selectstart", stop);
      document.removeEventListener("copy", stop);
      document.removeEventListener("keydown", keys);
    };
  }, []);
  return (
    <div className="select-none print:hidden" style={{ WebkitTouchCallout: "none" }}>
      {children}
    </div>
  );
}
