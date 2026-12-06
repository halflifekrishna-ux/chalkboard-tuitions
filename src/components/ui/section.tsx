import { cn } from "@/lib/utils";
import { Ambient } from "@/components/ui/ambient";

/**
 * Section — vertical rhythm + background variant for page bands.
 * Props:
 *   bg: "cream" (default warm) | "white" | "dark" (board-green) | "transparent"
 *   size: "default" | "sm" | "lg" vertical padding
 *   ambient: where the looping background glows start (0 to 2), or false
 *   id, className, children
 * Used in: all marketing pages to compose consistent, alternating bands.
 */
export function Section({
  bg = "cream",
  size = "default",
  id,
  className,
  children,
  ambient = 0,
}: {
  bg?: "cream" | "white" | "dark" | "transparent";
  size?: "default" | "sm" | "lg";
  id?: string;
  className?: string;
  children: React.ReactNode;
  ambient?: 0 | 1 | 2 | false;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-clip scroll-mt-20",
        size === "sm" && "py-12 sm:py-16",
        size === "default" && "py-16 sm:py-24",
        size === "lg" && "py-20 sm:py-32",
        bg === "cream" && "bg-cream-bg dark:bg-board-deep/40",
        bg === "white" && "bg-white dark:bg-board/10",
        bg === "dark" && "bg-board-deep text-chalk",
        className
      )}
    >
      {ambient !== false && bg !== "transparent" && <Ambient tone={bg === "dark" ? "dark" : "light"} variant={ambient} />}
      {children}
    </section>
  );
}
