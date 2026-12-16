import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { createServiceClient } from "@/lib/supabase";
import { getResend, FROM_EMAIL, ADMIN_EMAIL } from "@/lib/resend";

/**
 * Private portfolio: de-branded courses shown only behind a per-lead access
 * code (Krishna, 16 Dec 2026; data/facts.md studio.private_portfolio).
 *
 * Codes live in Supabase (portfolio_codes) as SHA-256 hashes, are issued and
 * revoked from HQ (bin/portfolio_code.py) and expire. A correct code sets a
 * signed, httpOnly cookie that carries the code id, never the code. Every
 * request re-checks the code row, so revoking or expiring cuts access at once.
 */

export type Course = { slug: string; title: string; line: string };

/** One placeholder until Krishna's published HTML5 folders arrive in private-courses/<slug>/. */
export const COURSES: Course[] = [
  {
    slug: "placeholder-course",
    title: "Placeholder course",
    line: "A stand-in screen to check the notice, the frame and the view log. The five real courses replace it.",
  },
];

export const COOKIE = "pp_session";
export const NOTICE =
  "Designed by our team for a client. Shared with you for review only. Please do not copy, download, record or reuse any part of it.";

const SESSION_HOURS = 12;

export function normaliseCode(raw: string) {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function hashCode(raw: string) {
  return createHash("sha256").update(normaliseCode(raw)).digest("hex");
}

function secret() {
  return process.env.PORTFOLIO_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function makeSession(codeId: string) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_HOURS * 3600;
  const payload = `${codeId}.${exp}`;
  return { value: `${payload}.${sign(payload)}`, maxAge: SESSION_HOURS * 3600 };
}

/** The code id from a valid, unexpired cookie, else null. Does not touch the database. */
function readSession(value: string | undefined) {
  if (!value || !secret()) return null;
  const [id, exp, mac] = value.split(".");
  if (!id || !exp || !mac) return null;
  const want = sign(`${id}.${exp}`);
  const a = Buffer.from(mac);
  const b = Buffer.from(want);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  if (Number(exp) < Date.now() / 1000) return null;
  return id;
}

export type Access = { codeId: string; lead: string } | null;

/** The current visitor's access, re-checked against the code row (revoked or expired codes fail here). */
export async function getAccess(): Promise<Access> {
  const id = readSession(cookies().get(COOKIE)?.value);
  if (!id) return null;
  const { data } = await createServiceClient()
    .from("portfolio_codes")
    .select("id, lead, expires_at, revoked_at")
    .eq("id", id)
    .maybeSingle();
  if (!data || data.revoked_at || new Date(data.expires_at) < new Date()) return null;
  return { codeId: data.id, lead: data.lead };
}

/** Looks a typed code up. Returns the code row's id and lead when it is valid right now. */
export async function checkCode(raw: string): Promise<Access> {
  if (normaliseCode(raw).length < 8) return null;
  const { data } = await createServiceClient()
    .from("portfolio_codes")
    .select("id, lead, expires_at, revoked_at")
    .eq("code_hash", hashCode(raw))
    .maybeSingle();
  if (!data || data.revoked_at || new Date(data.expires_at) < new Date()) return null;
  return { codeId: data.id, lead: data.lead };
}

type ViewEvent = "unlock" | "list" | "notice" | "open" | "denied";

/** Writes the view to the log and, for the events worth acting on, emails connect@. */
export async function logView(access: NonNullable<Access>, event: ViewEvent, course?: string) {
  try {
    await createServiceClient().from("portfolio_views").insert({ code_id: access.codeId, event, course: course ?? null });
  } catch (e) {
    console.error("[private-portfolio] log failed", e);
  }
  console.log("[private-portfolio]", JSON.stringify({ lead: access.lead, event, course: course ?? null }));
  if ((event === "unlock" || event === "open") && process.env.RESEND_API_KEY) {
    const what = event === "unlock" ? "unlocked the private portfolio" : `opened "${course}"`;
    try {
      await getResend().emails.send({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject: `Private portfolio: ${access.lead} ${what}`,
        text: `Lead: ${access.lead}\nWhat happened: ${what}\nTime: ${new Date().toISOString()}`,
      });
    } catch (e) {
      console.error("[private-portfolio] email failed", e);
    }
  }
}
