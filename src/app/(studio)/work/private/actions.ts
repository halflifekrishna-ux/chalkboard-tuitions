"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, checkCode, logView, makeSession } from "@/lib/private-portfolio";

export type UnlockState = { error?: string };

export async function unlock(_prev: UnlockState, form: FormData): Promise<UnlockState> {
  const raw = String(form.get("code") ?? "").slice(0, 40);
  const access = await checkCode(raw);
  if (!access) {
    // Slows down guessing; the code space is far too large to brute-force at this rate.
    await new Promise((r) => setTimeout(r, 800));
    return { error: "That code is not valid, has expired, or was withdrawn. Ask the person who sent it for a new one." };
  }
  const s = makeSession(access.codeId);
  cookies().set(COOKIE, s.value, { httpOnly: true, secure: true, sameSite: "strict", path: "/work/private", maxAge: s.maxAge });
  await logView(access, "unlock");
  redirect("/work/private");
}

export async function lock() {
  cookies().delete({ name: COOKIE, path: "/work/private" });
  redirect("/work/private");
}
