import { Sparkle } from "lucide-react";

/**
 * One scrolling ribbon of short phrases, the homepage's crossing-ribbon look.
 * The list is drawn twice for a seamless loop; the copy is hidden from screen
 * readers. Motion is the ribbon-left / ribbon-right CSS in globals.css (off
 * for reduced motion). Used in: (marketing)/page.tsx, learning-studio hub.
 */
export function Ribbon({ items, className, reverse }: { items: string[]; className: string; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-6 whitespace-nowrap font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
          {t}
          <Sparkle aria-hidden className="h-6 w-6 sm:h-8 sm:w-8" fill="currentColor" strokeWidth={0} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`overflow-hidden py-4 sm:py-5 ${className}`}>
      <div className={`flex w-max ${reverse ? "ribbon-right" : "ribbon-left"}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
