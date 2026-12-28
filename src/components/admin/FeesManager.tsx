"use client";

import { useState, type FormEvent } from "react";
import { addCharge, cancelCharge, recordPayment, savePlan, undoPayment } from "@/app/admin/(portal)/fees/actions";
import { Feedback, useAction } from "@/components/admin/ActionFeedback";
import { formatDay } from "@/lib/os/enrolment";
import { FEE_KINDS, FEE_STATE_META, FEES_START, PAYMENT_METHODS, feeLeft, feeState, rupees, type FeeRow, type PlanRow } from "@/lib/os/fees";

const card = { background: "rgba(22,45,36,0.7)", border: "1px solid rgba(201,162,39,0.15)" };
const muted = { color: "rgba(245,240,232,0.55)" };
const chalk = { color: "#f5f0e8" };
const field = { background: "rgba(245,240,232,0.08)", color: "#f5f0e8" };
const inputClass = "w-full rounded-xl px-3 py-2.5 text-sm outline-none border-0 focus:ring-2 focus:ring-[#c9a227]";
const primaryClass = "rounded-xl px-4 py-2.5 font-bold text-sm active:scale-[0.98] disabled:opacity-60";
const primary = { background: "#c9a227", color: "#162d24" };
const quietClass = "rounded-xl px-3 py-2.5 font-semibold text-sm disabled:opacity-60";
const quiet = { background: "rgba(245,240,232,0.08)", color: "#f5f0e8" };

const text = (data: FormData, name: string) => String(data.get(name) ?? "");

function Label({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="block text-xs font-semibold mb-1.5" style={muted}>{label}</span>
      {children}
    </label>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl p-6 text-center text-sm" style={{ ...card, ...muted }}>{children}</p>;
}

function PaymentForm({ fee, today, onDone }: { fee: FeeRow; today: string; onDone: () => void }) {
  const { run, pending, error } = useAction(recordPayment, { onSuccess: onDone });
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    void run({
      fee_id: fee.id, amount: text(d, "amount"), method: text(d, "method") as "upi", paid_on: text(d, "paid_on"), reference: text(d, "reference"),
    });
  };
  return (
    <form onSubmit={submit} className="mt-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <Label label="Amount received (₹)">
          <input name="amount" type="number" inputMode="decimal" step="0.01" min="0.01" max={feeLeft(fee)} required defaultValue={feeLeft(fee)} className={inputClass} style={field} />
        </Label>
        <Label label="Date received">
          <input name="paid_on" type="date" required min={FEES_START} max={today} defaultValue={today} className={inputClass} style={field} />
        </Label>
        <Label label="Paid by">
          <select name="method" defaultValue="upi" className={inputClass} style={field}>
            {PAYMENT_METHODS.map((m) => <option key={m.value} value={m.value} className="text-gray-900">{m.label}</option>)}
          </select>
        </Label>
        <Label label="Reference (optional)">
          <input name="reference" maxLength={100} className={inputClass} style={field} />
        </Label>
      </div>
      <Feedback error={error} />
      <div className="flex gap-2">
        <button type="submit" disabled={pending} className={primaryClass} style={primary}>{pending ? "Saving…" : "Save payment"}</button>
        <button type="button" onClick={onDone} disabled={pending} className={quietClass} style={quiet}>Close</button>
      </div>
    </form>
  );
}

/** Two taps, because a wrong one changes the money. */
function TwoTap({ label, confirm, busy, onConfirm }: { label: string; confirm: string; busy: boolean; onConfirm: () => void }) {
  const [asked, setAsked] = useState(false);
  return (
    <button
      type="button" disabled={busy} onClick={() => (asked ? onConfirm() : setAsked(true))} onBlur={() => setAsked(false)}
      className="py-2 text-xs font-semibold underline underline-offset-2 disabled:opacity-60" style={{ color: asked ? "#e8a090" : "rgba(245,240,232,0.7)" }}
    >
      {busy ? "Working…" : asked ? confirm : label}
    </button>
  );
}

function FeeItem({ fee, today }: { fee: FeeRow; today: string }) {
  const [paying, setPaying] = useState(false);
  const undo = useAction(undoPayment);
  const cancel = useAction(cancelCharge);
  const state = feeState(fee, today);
  const meta = FEE_STATE_META[state];
  const left = feeLeft(fee);

  return (
    <li className="rounded-2xl p-4" style={card}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold break-words" style={chalk}>{fee.student_name}</p>
          <p className="text-xs mt-0.5" style={muted}>{fee.title} · due {formatDay(fee.due_date)}</p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-sm font-bold" style={chalk}>{rupees(left || fee.amount)}</p>
          {left > 0 && left < fee.amount && <p className="text-xs" style={muted}>left of {rupees(fee.amount)}</p>}
          <span className="inline-block mt-1 text-xs font-bold rounded-md px-2 py-0.5" style={{ background: meta.bg, color: meta.color }}>{meta.label}</span>
        </div>
      </div>

      {fee.payments.length > 0 && (
        <ul className="mt-3 space-y-1">
          {fee.payments.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-3 text-xs" style={muted}>
              <span>{rupees(p.amount)} by {PAYMENT_METHODS.find((m) => m.value === p.method)?.label ?? "other"} on {formatDay(p.paid_on)}</span>
              {p.locked ? <span>Sent to sheet</span> : <TwoTap label="Undo" confirm="Tap again to undo" busy={undo.pending} onConfirm={() => void undo.run(p.id)} />}
            </li>
          ))}
        </ul>
      )}
      <Feedback error={undo.error ?? cancel.error} className="mt-3" />

      {left > 0 && (paying ? (
        <PaymentForm fee={fee} today={today} onDone={() => setPaying(false)} />
      ) : (
        <div className="mt-3 flex items-center gap-4">
          <button type="button" onClick={() => setPaying(true)} className={primaryClass} style={primary}>Mark as paid</button>
          {!fee.payments.length && <TwoTap label="Cancel this fee" confirm="Tap again to cancel it" busy={cancel.pending} onConfirm={() => void cancel.run(fee.id)} />}
        </div>
      ))}
    </li>
  );
}

export function FeeList({ fees, today, empty }: { fees: FeeRow[]; today: string; empty: string }) {
  if (!fees.length) return <Empty>{empty}</Empty>;
  return <ul className="space-y-2.5">{fees.map((f) => <FeeItem key={f.id} fee={f} today={today} />)}</ul>;
}

function PlanItem({ row, month }: { row: PlanRow; month: string }) {
  const [editing, setEditing] = useState(false);
  const { run, pending, error } = useAction(savePlan, { onSuccess: () => setEditing(false) });
  const live = row.plan?.is_active ? row.plan : null;
  const firstMonth = FEES_START.slice(0, 7);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    void run({
      student_id: row.student_id, monthly_amount: text(d, "monthly_amount"), due_day: text(d, "due_day"), first_month: text(d, "first_month"), is_active: true,
    });
  };
  const stop = () => row.plan && void run({
    student_id: row.student_id, monthly_amount: row.plan.monthly_amount, due_day: row.plan.due_day, first_month: row.plan.starts_on.slice(0, 7), is_active: false,
  });

  return (
    <li className="rounded-2xl p-4" style={card}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold break-words" style={chalk}>{row.student_name}</p>
          <p className="text-xs mt-0.5" style={live ? muted : { color: "#f4c430" }}>
            Grade {row.grade} · {live ? `${rupees(live.monthly_amount)} a month, due on day ${live.due_day}` : "No monthly fee set"}
          </p>
        </div>
        {!editing && (
          <button type="button" onClick={() => setEditing(true)} className={quietClass} style={quiet} aria-label={`${live ? "Change" : "Set"} monthly fee for ${row.student_name}`}>
            {live ? "Change" : "Set fee"}
          </button>
        )}
      </div>
      {editing && (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Label label="Monthly fee (₹)">
              <input name="monthly_amount" type="number" inputMode="decimal" step="0.01" min="1" required defaultValue={row.plan?.monthly_amount} className={inputClass} style={field} />
            </Label>
            <Label label="Due day (1 to 28)">
              <input name="due_day" type="number" inputMode="numeric" min="1" max="28" required defaultValue={row.plan?.due_day ?? 5} className={inputClass} style={field} />
            </Label>
            <Label label="First month">
              <input name="first_month" type="month" min={firstMonth} required defaultValue={row.plan?.starts_on.slice(0, 7) ?? (month > firstMonth ? month : firstMonth)} className={inputClass} style={field} />
            </Label>
          </div>
          <Feedback error={error} />
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" disabled={pending} className={primaryClass} style={primary}>{pending ? "Saving…" : "Save"}</button>
            <button type="button" onClick={() => setEditing(false)} disabled={pending} className={quietClass} style={quiet}>Close</button>
            {live && <span className="ml-2"><TwoTap label="Stop monthly fee" confirm="Tap again to stop it" busy={pending} onConfirm={stop} /></span>}
          </div>
        </form>
      )}
    </li>
  );
}

export function PlanList({ rows, month }: { rows: PlanRow[]; month: string }) {
  if (!rows.length) return <Empty>No active students yet.</Empty>;
  return <ul className="space-y-2.5">{rows.map((r) => <PlanItem key={r.student_id} row={r} month={month} />)}</ul>;
}

export function AddCharge({ students, today }: { students: { id: string; name: string }[]; today: string }) {
  const [kind, setKind] = useState<string>("registration");
  const [round, setRound] = useState(0); // a new key empties the form after saving
  const { run, pending, error, message } = useAction(addCharge, { onSuccess: () => { setKind("registration"); setRound((n) => n + 1); } });
  if (!students.length) return <Empty>Add a student first.</Empty>;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    void run({
      student_id: text(d, "student_id"), kind: text(d, "kind") as "other", title: text(d, "title"), amount: text(d, "amount"), due_date: text(d, "due_date"),
    });
  };
  return (
    <form key={round} onSubmit={submit} className="rounded-2xl p-4 space-y-3" style={card}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Label label="Student">
          <select name="student_id" required defaultValue="" className={inputClass} style={field}>
            <option value="" disabled className="text-gray-900">Choose a student</option>
            {students.map((s) => <option key={s.id} value={s.id} className="text-gray-900">{s.name}</option>)}
          </select>
        </Label>
        <Label label="What it's for">
          <select name="kind" value={kind} onChange={(e) => setKind(e.target.value)} className={inputClass} style={field}>
            {FEE_KINDS.map((k) => <option key={k.value} value={k.value} className="text-gray-900">{k.label}</option>)}
          </select>
        </Label>
        {kind === "other" && (
          <Label label="Name of the fee">
            <input name="title" required maxLength={80} placeholder="e.g. Books" className={inputClass} style={field} />
          </Label>
        )}
        <Label label="Amount (₹)">
          <input name="amount" type="number" inputMode="decimal" step="0.01" min="1" required className={inputClass} style={field} />
        </Label>
        <Label label={kind === "monthly" ? "Due date in that month" : "Due date"}>
          <input name="due_date" type="date" required defaultValue={today} className={inputClass} style={field} />
        </Label>
      </div>
      <Feedback error={error} message={message} />
      <button type="submit" disabled={pending} className={primaryClass} style={primary}>{pending ? "Adding…" : "Add fee"}</button>
    </form>
  );
}
