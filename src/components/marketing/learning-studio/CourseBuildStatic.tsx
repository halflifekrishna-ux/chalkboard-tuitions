import { DELIVERABLES } from "./courseBuildContent";
import { ActCards, CourseBuildHeading } from "./ActCards";

/**
 * The course-build section as plain server HTML: the same words as the
 * animated CourseBuild, laid out as a list. It's what search engines read and
 * what a visitor sees until CourseBuildLazy swaps the animation in.
 */
export function CourseBuildStatic() {
  return (
    <section id="course-building" className="relative scroll-mt-20 overflow-hidden bg-board-deep bg-chalk-lines py-20 text-chalk">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <CourseBuildHeading />
        <ActCards />
      </div>
      <div className="mx-auto mt-14 max-w-4xl px-5 sm:px-6">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-chalk/10 bg-chalk/25 sm:grid-cols-2">
          {DELIVERABLES.map((d) => (
            <div key={d.k} className="bg-board-deep p-5 sm:p-6">
              <dt className="text-[11px] font-bold text-chalk-yellow">{d.k}</dt>
              <dd className="mt-2 text-[15px] leading-snug text-chalk/80">{d.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
