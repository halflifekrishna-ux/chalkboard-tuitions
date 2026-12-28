/** Fees: shared types and rules. Pure (no server imports). */

/** Payments before this are in the revenue Google Sheet. Migration 0024 enforces the same date. */
export const FEES_START = "2027-01-01";

export const PAYMENT_METHODS = [
  { value: "upi", label: "UPI" },
  { value: "cash", label: "Cash" },
  { value: "bank_transfer", label: "Bank transfer" },
] as const;

export const FEE_KINDS = [
  { value: "registration", label: "Registration fee" },
  { value: "monthly", label: "A month's fee (paid ahead)" },
  { value: "other", label: "Something else" },
] as const;

export interface FeePayment {
  id: string;
  amount: number;
  method: string | null;
  paid_on: string | null;
  /** Already handed over for the Google Sheet, so it can't be undone. */
  locked: boolean;
}

export interface FeeRow {
  id: string;
  student_id: string;
  student_name: string;
  title: string;
  amount: number;
  due_date: string | null;
  payments: FeePayment[];
}

export interface PlanRow {
  student_id: string;
  student_name: string;
  grade: number;
  plan: { monthly_amount: number; due_day: number; starts_on: string; is_active: boolean } | null;
}

export type FeeState = "paid" | "late" | "due" | "upcoming";

/** Works in paise so part payments never leave a rounding error behind. */
export function feeLeft(fee: Pick<FeeRow, "amount" | "payments">): number {
  const paid = fee.payments.reduce((sum, p) => sum + Math.round(p.amount * 100), 0);
  return Math.max(0, Math.round(fee.amount * 100) - paid) / 100;
}

export function feeState(fee: Pick<FeeRow, "amount" | "payments" | "due_date">, today: string): FeeState {
  if (feeLeft(fee) === 0) return "paid";
  if (!fee.due_date) return "due";
  if (fee.due_date < today) return "late";
  return fee.due_date.slice(0, 7) === today.slice(0, 7) ? "due" : "upcoming";
}

export const FEE_STATE_META: Record<FeeState, { label: string; color: string; bg: string }> = {
  late: { label: "Late", color: "#e8a090", bg: "rgba(220,80,60,0.14)" },
  due: { label: "Due", color: "#f4c430", bg: "rgba(244,196,48,0.14)" },
  upcoming: { label: "Upcoming", color: "#7fc3e8", bg: "rgba(74,158,202,0.16)" },
  paid: { label: "Paid", color: "#7dc98f", bg: "rgba(125,201,143,0.16)" },
};

export function rupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 })}`;
}
