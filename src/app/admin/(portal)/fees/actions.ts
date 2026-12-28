"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCapability, type AdminProfile } from "@/lib/os/auth";
import { createServerSupabase } from "@/lib/os/supabase-server";
import { friendlyError, fail, type DbErrorLike, type MutationResult } from "@/lib/os/errors";

const id = z.string().uuid();
const amount = z.coerce.number({ error: "Enter an amount" }).positive("Enter an amount above zero").max(1_000_000, "That amount looks too high").multipleOf(0.01, "Use at most two decimals");
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");

const planSchema = z.object({
  student_id: id,
  monthly_amount: amount,
  due_day: z.coerce.number().int().min(1, "Due day must be 1 to 28").max(28, "Due day must be 1 to 28"),
  first_month: z.string().regex(/^\d{4}-\d{2}$/, "Choose the first month"),
  is_active: z.boolean(),
});
const paymentSchema = z.object({
  fee_id: id,
  amount,
  method: z.enum(["upi", "cash", "bank_transfer"]),
  paid_on: day,
  reference: z.string().trim().max(100).optional(),
});
const chargeSchema = z.object({
  student_id: id,
  kind: z.enum(["registration", "monthly", "other"]),
  title: z.string().trim().max(80).optional(),
  amount,
  due_date: day,
});

/** The fee functions raise plain sentences (code P0001) written for the person at the desk. */
function explain(err: DbErrorLike): string {
  return err.code === "P0001" && err.message ? err.message : friendlyError(err, "Couldn't save that. Please try again.");
}

/** The amount stays out of the log: every staff member can read the activity feed. */
async function log(admin: AdminProfile, studentId: string | null, action: string, summary: string) {
  await createServerSupabase().from("activity_logs").insert({
    actor_id: admin.id, student_id: studentId, entity_type: "fee", action, summary,
  });
}

async function studentName(studentId: string): Promise<string> {
  const { data } = await createServerSupabase().from("students").select("full_name").eq("id", studentId).maybeSingle();
  return data?.full_name ?? "a student";
}

async function feeStudent(feeId: string): Promise<string | null> {
  const { data } = await createServerSupabase().from("fees").select("student_id").eq("id", feeId).maybeSingle();
  return data?.student_id ?? null;
}

export async function savePlan(input: z.input<typeof planSchema>): Promise<MutationResult> {
  const admin = await requireCapability("fees.manage");
  const parsed = planSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const v = parsed.data;
  const { error } = await createServerSupabase().rpc("save_fee_plan", {
    p_student: v.student_id, p_amount: v.monthly_amount, p_due_day: v.due_day, p_starts_on: `${v.first_month}-01`, p_active: v.is_active,
  });
  if (error) return fail(explain(error));
  await log(admin, v.student_id, "fee_plan_saved", `Monthly fee ${v.is_active ? "updated" : "stopped"} for ${await studentName(v.student_id)}`);
  revalidatePath("/admin/fees");
  return { ok: true, message: v.is_active ? "Monthly fee saved" : "Monthly fee stopped" };
}

export async function addCharge(input: z.input<typeof chargeSchema>): Promise<MutationResult> {
  const admin = await requireCapability("fees.manage");
  const parsed = chargeSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const v = parsed.data;
  const { error } = await createServerSupabase().rpc("add_fee", {
    p_student: v.student_id, p_kind: v.kind, p_title: v.title ?? "", p_amount: v.amount, p_due: v.due_date,
  });
  if (error) return fail(explain(error));
  await log(admin, v.student_id, "fee_added", `Fee added for ${await studentName(v.student_id)}`);
  revalidatePath("/admin/fees");
  return { ok: true, message: "Fee added" };
}

export async function recordPayment(input: z.input<typeof paymentSchema>): Promise<MutationResult> {
  const admin = await requireCapability("fees.manage");
  const parsed = paymentSchema.safeParse(input);
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const v = parsed.data;
  const { error } = await createServerSupabase().rpc("record_fee_payment", {
    p_fee: v.fee_id, p_amount: v.amount, p_method: v.method, p_paid_on: v.paid_on, p_reference: v.reference ?? "",
  });
  if (error) return fail(explain(error));
  const student = await feeStudent(v.fee_id);
  await log(admin, student, "fee_paid", `Fee payment recorded for ${student ? await studentName(student) : "a student"}`);
  revalidatePath("/admin/fees");
  return { ok: true, message: "Payment saved" };
}

export async function undoPayment(paymentId: string): Promise<MutationResult> {
  const admin = await requireCapability("fees.manage");
  if (!id.safeParse(paymentId).success) return fail("That payment could not be found.");
  const { error } = await createServerSupabase().rpc("undo_fee_payment", { p_payment: paymentId });
  if (error) return fail(explain(error));
  await log(admin, null, "fee_payment_undone", "A fee payment was undone");
  revalidatePath("/admin/fees");
  return { ok: true, message: "Payment undone" };
}

export async function cancelCharge(feeId: string): Promise<MutationResult> {
  const admin = await requireCapability("fees.manage");
  if (!id.safeParse(feeId).success) return fail("That fee could not be found.");
  const student = await feeStudent(feeId);
  const { error } = await createServerSupabase().rpc("cancel_fee", { p_fee: feeId });
  if (error) return fail(explain(error));
  await log(admin, student, "fee_cancelled", `Fee cancelled for ${student ? await studentName(student) : "a student"}`);
  revalidatePath("/admin/fees");
  return { ok: true, message: "Fee cancelled" };
}
