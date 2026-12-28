import type { SupabaseClient } from "@supabase/supabase-js";
import { followUpDays, lastTen, nextActionFields } from "@/lib/mobile/leads";
import { OPEN_STATUSES, routeNewLead } from "@/lib/os/leads";

export interface WebsiteEnquiry {
  name: string;
  email: string;
  phone: string;
  child_grade: string;
  board: string;
  message?: string | null;
}

const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

/** "98450 12345", "098450 12345" and "+91 98450-12345" all become +919845012345. */
export function cleanPhone(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, "").replace(/^0+/, "");
  if (digits.length === 10) return `+91${digits}`;
  return digits.length > 10 && digits.length <= 15 ? `+${digits}` : raw.trim().slice(0, 40);
}

function gradeOf(label: string): number | null {
  const n = Number(/\d+/.exec(label)?.[0]);
  return n >= 1 && n <= 12 ? n : null;
}

function boardOf(label: string): "cbse" | "icse" | "state_board" | null {
  if (/cbse/i.test(label)) return "cbse";
  if (/icse/i.test(label)) return "icse";
  return /state/i.test(label) ? "state_board" : null; // "Not sure yet" stays empty
}

/**
 * Puts a Tuitions demo-form enquiry on the Leads page: same owner and follow-up
 * clock as a lead added by staff, due now. If the number already has an open
 * lead, that lead gets a note and comes back as due, so nobody is listed twice.
 *
 * Needs the service client: the parent filling in the form isn't signed in.
 * Throws on failure; the caller decides what the parent sees.
 */
export async function addWebsiteLead(db: SupabaseClient, enquiry: WebsiteEnquiry): Promise<"added" | "updated"> {
  const phone = cleanPhone(text(enquiry.phone, 60));
  const message = text(enquiry.message, 2000) || null;
  const now = new Date().toISOString();
  const due = { follow_up_at: now, follow_up_step: 0, ...nextActionFields(0, await followUpDays(db), now, "Demo class") };

  const ten = lastTen(phone);
  if (ten.length === 10) {
    const { data: open, error } = await db.from("crm_leads").select("id")
      .eq("vertical", "tuitions").like("phone", `%${ten}`).is("deleted_at", null).in("status", OPEN_STATUSES)
      .order("created_at", { ascending: false }).limit(1);
    if (error) throw new Error(`lead lookup: ${error.message}`);
    if (open?.[0]) {
      const { error: updateError } = await db.from("crm_leads").update(due).eq("id", open[0].id);
      if (updateError) throw new Error(`lead update: ${updateError.message}`);
      const asked = `Filled in the website demo form again: ${text(enquiry.child_grade, 40)}, ${text(enquiry.board, 60)}.`;
      await logEvent(db, open[0].id, "note", null, message ? `${asked} ${message}` : asked);
      return "updated";
    }
  }

  const { data: branch } = await db.from("branches").select("id").eq("is_active", true).order("created_at").limit(1).maybeSingle();
  const routing = await routeNewLead(db as never, "tuitions");
  const { data: lead, error } = await db.from("crm_leads").insert({
    branch_id: branch?.id ?? null,
    vertical: "tuitions",
    status: routing.status,
    assigned_to: routing.assigned_to,
    full_name: text(enquiry.name, 120),
    phone,
    email: text(enquiry.email, 200) || null,
    source: "website",
    notes: message,
    student_grade: gradeOf(text(enquiry.child_grade, 40)),
    board: boardOf(text(enquiry.board, 60)),
    contact_reason: "demo_class",
    ...due,
  }).select("id").single();
  if (error || !lead) throw new Error(`lead insert: ${error?.message ?? "no row returned"}`);

  await logEvent(db, lead.id, "created", routing.status, "From the website demo form");
  return "added";
}

/** The lead is already saved here, so a missing timeline entry is only logged. */
async function logEvent(db: SupabaseClient, leadId: string, action: string, to: string | null, note: string) {
  const { error } = await db.from("crm_lead_events").insert({ lead_id: leadId, action, to_status: to, note });
  if (error) console.error("Website lead timeline entry failed:", error.message);
}
