import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COURSES, NOTICE, getAccess, logView } from "@/lib/private-portfolio";
import { Scene, Inner, Kicker, Statement } from "@/components/marketing/learning-studio/Scene";
import { CodeForm } from "./CodeForm";
import { lock } from "./actions";

export const dynamic = "force-dynamic";

// Never indexed, never linked from a public page, never cached.
export const metadata: Metadata = {
  title: { absolute: "Private portfolio | Chalkboard Learning Studio" },
  robots: { index: false, follow: false, nocache: true, noarchive: true, nosnippet: true, noimageindex: true },
};

export default async function PrivatePortfolio() {
  const access = await getAccess();
  if (access) await logView(access, "list");

  return (
    <Scene tone="dark" ambient={1} className="min-h-[70vh]">
      <Inner>
        <Kicker tone="dark">Private portfolio</Kicker>
        {!access ? (
          <>
            <Statement as="h1" className="mt-8 text-[clamp(2.2rem,7vw,4.5rem)]">
              Courses we built for a client.
            </Statement>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-chalk/75">
              Shown to people we are in touch with, for review only. Enter the code we sent you.
            </p>
            <CodeForm />
          </>
        ) : (
          <>
            <Statement as="h1" className="mt-8 text-[clamp(2.2rem,7vw,4.5rem)]">
              Five courses, one client.
            </Statement>
            <p className="mt-6 max-w-2xl rounded-xl border border-chalk-yellow/40 bg-chalk-yellow/10 px-5 py-4 text-base leading-relaxed text-chalk">
              {NOTICE}
            </p>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {COURSES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/work/private/${c.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-chalk/15 bg-white/[0.03] p-6 transition-colors hover:border-chalk-yellow/50 sm:p-8"
                  >
                    <h2 className="font-playfair text-2xl font-bold sm:text-[1.75rem]">{c.title}</h2>
                    <p className="mt-3 text-base leading-relaxed text-chalk/70">{c.line}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold">
                      Read the notice and open
                      <ArrowUpRight size={16} aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <form action={lock} className="mt-12">
              <button type="submit" className="text-sm font-semibold text-chalk/70 underline underline-offset-4 hover:text-chalk">
                Lock this browser again
              </button>
            </form>
          </>
        )}
      </Inner>
    </Scene>
  );
}
