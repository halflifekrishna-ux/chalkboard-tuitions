"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const SplineScene = dynamic(
  () => import("@/components/ui/spline-scene").then((m) => ({ default: m.SplineScene })),
  { ssr: false }
);

/** The same scene as the /tuitions hero. */
const SCENE = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

/**
 * HomeRobot: the homepage hero picture.
 *
 * A still of the /tuitions robot paints with the page, so the first screen
 * never waits on a 3D runtime. On large screens with motion allowed and no
 * data saver, the live Spline scene mounts once the browser is idle and the
 * still fades out when it has loaded. Phones, reduced motion and data saver
 * keep the still.
 */
export function HomeRobot() {
  const [mount3d, setMount3d] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!wide || still || saveData) return;
    const start = () => setMount3d(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative h-full w-full">
      <Image
        src="/home/robot.webp"
        alt="Chalkboard's 3D robot, arms open in welcome"
        fill
        priority
        sizes="(min-width: 1024px) 540px, 90vw"
        className={`object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`}
      />
      {mount3d && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}>
          <SplineScene scene={SCENE} className="h-full w-full" hints={false} loader={false} onLoad={() => setLive(true)} />
        </div>
      )}
    </div>
  );
}
