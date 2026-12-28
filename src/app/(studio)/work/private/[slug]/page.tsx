import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { COURSES, NOTICE, getAccess, logView } from "@/lib/private-portfolio";
import { Scene, Inner, Kicker } from "@/components/marketing/learning-studio/Scene";
import { CourseGuard } from "./CourseGuard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Private course | Chalkboard Learning Studio" },
  robots: { index: false, follow: false, nocache: true, noarchive: true, nosnippet: true, noimageindex: true },
};

/**
 * Each course opens with the notice. The course frame loads only after the
 * visitor presses "I understand" (?start=1), and that press is the view that
 * is logged and emailed to connect@.
 */
export default async function PrivateCourse({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { start?: string };
}) {
  const course = COURSES.find((c) => c.slug === params.slug);
  if (!course) notFound();
  const access = await getAccess();
  if (!access) redirect("/work/private");

  const started = searchParams.start === "1";
  await logView(access, started ? "open" : "notice", course.slug);

  return (
    <Scene tone="dark" ambient={false} className="py-10 sm:py-14">
      <Inner>
        <Link href="/work/private" className="text-sm font-semibold text-chalk/70 underline underline-offset-4 hover:text-chalk">
          All courses
        </Link>
        <Kicker tone="dark">{course.title}</Kicker>
        {!started ? (
          <div className="mt-8 max-w-2xl">
            <h1 className="font-playfair text-[clamp(2rem,6vw,3.5rem)] font-bold leading-tight">Before you open this course</h1>
            <p className="mt-6 rounded-xl border border-chalk-yellow/40 bg-chalk-yellow/10 px-5 py-4 text-lg leading-relaxed">{NOTICE}</p>
            <p className="mt-4 text-sm leading-relaxed text-chalk/65">
              Opening it is logged against the code you were given. The course has no download, and copying from it is blocked where a browser allows it.
            </p>
            <Link
              href={`/work/private/${course.slug}?start=1`}
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-chalk-yellow px-7 text-base font-semibold text-board hover:opacity-90"
            >
              I understand, open the course
            </Link>
          </div>
        ) : (
          <CourseGuard>
            <p className="mt-6 text-sm leading-relaxed text-chalk/75">{NOTICE}</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-chalk/20 bg-black">
              <iframe
                title={course.title}
                src={`/work/private/course/${course.slug}/index.html`}
                sandbox="allow-scripts allow-same-origin"
                referrerPolicy="no-referrer"
                className="block h-[78vh] min-h-[480px] w-full border-0"
              />
            </div>
          </CourseGuard>
        )}
      </Inner>
    </Scene>
  );
}
