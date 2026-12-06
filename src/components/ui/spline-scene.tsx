"use client";

import { Suspense, lazy, useEffect, useState } from "react";
import { ErrorBoundary } from "@/components/ui/error-boundary";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
  /** A still of the scene, shown until the live scene is ready. */
  poster?: string;
  /** Load the live 3D scene only at or above this viewport width (px); below
   *  it the poster is all there is, so phones never download the runtime. */
  liveMinWidth?: number;
  /** The longest the poster stays up (ms) after the scene loads while its
   *  opening camera move plays; it is revealed sooner once the camera settles. */
  revealDelay?: number;
  /** Start the 3D download as soon as the component mounts instead of waiting
   *  for the page to finish loading and go idle. For a hero, where the scene
   *  is the first thing people see and touch. */
  eager?: boolean;
}

/**
 * The robot scene opens with its camera close on the head and pulling back
 * (about 3 s). Keep the still up until that move has finished: watch the
 * camera each frame and reveal once it has moved and then held still for a
 * few frames, or after `maxWait` ms, whichever comes first. The camera is a
 * runtime internal, so if it is missing this is just the plain `maxWait` timer.
 */
function revealWhenSettled(app: unknown, maxWait: number, reveal: () => void) {
  const camera = () => (app as { _camera?: { position?: { z: number } } })._camera?.position;
  const t0 = performance.now();
  let last: number | null = null;
  let moved = false;
  let still = 0;
  const tick = () => {
    const z = camera()?.z;
    if (z !== undefined) {
      if (last !== null && Math.abs(z - last) > 0.3) {
        moved = true;
        still = 0;
      } else if (moved) still++;
      last = z;
    }
    if ((moved && still >= 8) || performance.now() - t0 >= maxWait) reveal();
    else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * A still of the same robot, same framing. It is on screen from the first
 * paint, so there is never a loading screen: the live 3D scene loads behind it
 * and cross-fades in once it is ready.
 */
function Poster({ src, hidden, nudge }: { src: string; hidden: boolean; nudge: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden
      fetchPriority="high"
      decoding="async"
      // key restarts the bounce on every tap made before the 3D is ready
      key={nudge}
      className={`pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${nudge ? "robot-nudge" : ""} ${hidden ? "opacity-0" : "opacity-100"}`}
    />
  );
}

/**
 * Shown when the scene can't be fetched — a blocked network, an offline
 * visitor, or a Spline outage. Reads as a deliberate chalkboard panel rather
 * than a hole in the page, because the surrounding hero keeps its own chips.
 */
function SceneFallback() {
  return (
    <div
      className="w-full h-full"
      aria-hidden
      style={{
        backgroundColor: "var(--board)",
        backgroundImage:
          "radial-gradient(ellipse 70% 55% at 50% 45%, color-mix(in srgb, var(--chalk-yellow) 16%, transparent) 0%, transparent 70%), repeating-linear-gradient(0deg, transparent, transparent 27px, color-mix(in srgb, var(--chalk) 3.5%, transparent) 27px, color-mix(in srgb, var(--chalk) 3.5%, transparent) 28px)",
      }}
    />
  );
}

/** A slow pulsing ring with "tap here" under it — an invitation, not a label. */
function TapHint() {
  return (
    <span className="flex flex-col items-center gap-1.5">
      <span className="relative flex h-7 w-7 items-center justify-center">
        <span className="absolute inset-0 motion-safe:animate-ping rounded-full bg-chalk/15" style={{ animationDuration: "2.6s" }} />
        <span className="h-2 w-2 rounded-full bg-chalk/50" />
      </span>
      <span className="font-sans text-[11px] text-chalk/60">Tap here</span>
    </span>
  );
}

/**
 * The 3D hero scene is third-party and network-dependent, so it is fenced off:
 * a failure here used to throw during render and blank the whole page.
 *
 * The "drag it" hint lives in here rather than in the hero because it must only
 * appear once the scene has actually loaded — inviting someone to drag a blank
 * panel is worse than saying nothing. It fades out on first interaction.
 */
export function SplineScene({ scene, className, poster, liveMinWidth = 0, revealDelay = 0, eager = false }: SplineSceneProps) {
  const [loaded, setLoaded] = useState(false);
  const [touched, setTouched] = useState(false);
  // Taps that land before the live scene is ready: the still bounces, so the
  // robot still answers the touch, and the hint stays up for the live one.
  const [nudge, setNudge] = useState(0);
  // The 3D runtime is large. By default start it only once the page has
  // finished loading and the browser is idle; `eager` starts it on mount.
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (liveMinWidth && !window.matchMedia(`(min-width: ${liveMinWidth}px)`).matches) return;
    if (eager) {
      // Fetch the 3D runtime now, in parallel with the scene file the page preloads.
      void import("@splinetool/react-spline");
      setStart(true);
      return;
    }
    const go = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(() => setStart(true), { timeout: 2500 });
      else setTimeout(() => setStart(true), 600);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, [liveMinWidth, eager]);

  return (
    <ErrorBoundary label="SplineScene" fallback={<SceneFallback />}>
      <div className="relative h-full w-full" onPointerDown={() => (loaded ? setTouched(true) : setNudge((n) => n + 1))}>
        {poster && <Poster src={poster} hidden={loaded} nudge={nudge} />}
        {start && (
          <div className={`h-full w-full transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}>
            <Suspense fallback={null}>
              <Spline scene={scene} className={className} onLoad={(app) => revealWhenSettled(app, revealDelay, () => setLoaded(true))} />
            </Suspense>
          </div>
        )}

        {/* Two quiet prompts either side of the model, where a thumb already
            rests, plus the drag hint underneath. All three disappear the moment
            anyone touches the scene, so they nudge once and never nag. */}
        {!touched && (
          <>
            {/* Laptops: the two pulsing rings, once the live scene is up */}
            {loaded && (
              <>
                <span className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 lg:block" aria-hidden>
                  <TapHint />
                </span>
                <span className="pointer-events-none absolute right-6 top-[58%] hidden -translate-y-1/2 lg:block" aria-hidden>
                  <TapHint />
                </span>
              </>
            )}
            {/* The pill: on phones from the first paint (people decide in a
                second whether to stop), on laptops once the scene is live. */}
            <span
              className={`pointer-events-none absolute bottom-[17%] left-[37%] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-chalk-yellow/60 bg-board-deep/90 px-3.5 py-2 font-sans text-[13px] font-semibold text-chalk-yellow shadow-lg backdrop-blur-sm lg:bottom-3 lg:left-1/2 lg:text-xs lg:font-normal lg:text-chalk/80 ${loaded ? "flex" : "flex lg:hidden"}`}
              aria-hidden
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-chalk-yellow motion-safe:animate-ping" />
                <span className="relative h-2 w-2 rounded-full bg-chalk-yellow" />
              </span>
              <span className="lg:hidden">Tap or drag the robot</span>
              <span className="hidden lg:inline">Drag to explore</span>
            </span>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}
