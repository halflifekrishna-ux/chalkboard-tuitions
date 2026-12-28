import { requireCapability } from "@/lib/os/auth";
import { createServerSupabase } from "@/lib/os/supabase-server";
import { getFeatureFlags } from "@/lib/os/flags";
import { todayIST } from "@/lib/os/enrolment";
import { feeLeft, feeState, rupees, type FeeRow, type PlanRow } from "@/lib/os/fees";
import { ComingSoon } from "@/components/admin/ComingSoon";
import { AddCharge, FeeList, PlanList } from "@/components/admin/FeesManager";

export const dynamic = "force-dynamic";

function Tile({ label, value, note, warn }: { label: string; value: string; note?: string; warn?: boolean }) {
  return (
    <div className="rounded-2xl p-4" style={{ background: "rgba(22,45,36,0.7)", border: "1px solid rgba(201,162,39,0.15)" }}>
      <p className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>{label}</p>
      <p className="font-playfair text-xl sm:text-2xl font-bold mt-1" style={{ color: warn ? "#e8a090" : "#f5f0e8" }}>{value}</p>
      {note && <p className="text-xs mt-1" style={{ color: "rgba(245,240,232,0.55)" }}>{note}</p>}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-sm font-bold mb-3" style={{ color: "#f5f0e8" }}>{title}</h2>
      {children}
    </section>
  );
}

export default async function FeesPage() {
  await requireCapability("fees.manage");
  if (!(await getFeatureFlags()).fees) {
    return <ComingSoon title="Fees" note="Monthly fees, payments and who still has to pay. Turn on Fees in the Developer panel to use it." />;
  }

  const supabase = createServerSupabase();
  const today = todayIST();
  const month = today.slice(0, 7);

  // This month's charges have to exist before they can be listed.
  const { error: setupError } = await supabase.rpc("ensure_month_fees");
  const [fees, plans, students] = await Promise.all([
    supabase.from("fees")
      .select("id, student_id, title, amount, due_date, student:students(full_name), payments(id, amount, method, paid_on, sheet_claimed_at)")
      .is("deleted_at", null).not("status", "in", "(cancelled,waived)")
      .order("due_date").limit(1000),
    supabase.from("fee_plans").select("student_id, monthly_amount, due_day, starts_on, is_active"),
    supabase.from("students").select("id, full_name, grade").eq("status", "active").is("deleted_at", null).order("full_name"),
  ]);

  const failed = setupError ?? fees.error ?? plans.error ?? students.error;
  if (failed) {
    console.error("[chalkboard-os] fees page:", failed.message);
    return (
      <p role="alert" className="text-sm rounded-2xl p-4" style={{ background: "rgba(220,80,60,0.14)", color: "#e8a090" }}>
        Couldn&apos;t load fees. Refresh the page to try again.
      </p>
    );
  }

  const rows: FeeRow[] = (fees.data ?? []).map((f) => ({
    id: f.id,
    student_id: f.student_id,
    student_name: (f.student as unknown as { full_name: string } | null)?.full_name ?? "Student",
    title: f.title,
    amount: Number(f.amount),
    due_date: f.due_date,
    payments: (f.payments ?? []).map((p) => ({
      id: p.id, amount: Number(p.amount), method: p.method, paid_on: p.paid_on, locked: !!p.sheet_claimed_at,
    })),
  }));

  const open = rows.filter((f) => feeState(f, today) !== "paid");
  const late = open.filter((f) => feeState(f, today) === "late");
  const total = (list: FeeRow[]) => list.reduce((sum, f) => sum + feeLeft(f), 0);
  const inMonth = (f: FeeRow) => f.payments.some((p) => p.paid_on?.startsWith(month));
  const received = rows.flatMap((f) => f.payments).filter((p) => p.paid_on?.startsWith(month)).reduce((sum, p) => sum + p.amount, 0);
  const paid = rows.filter((f) => feeState(f, today) === "paid" && inMonth(f));

  const planByStudent = new Map((plans.data ?? []).map((p) => [p.student_id, p]));
  const planRows: PlanRow[] = (students.data ?? []).map((s) => {
    const p = planByStudent.get(s.id);
    return {
      student_id: s.id, student_name: s.full_name, grade: s.grade,
      plan: p ? { monthly_amount: Number(p.monthly_amount), due_day: p.due_day, starts_on: p.starts_on, is_active: p.is_active } : null,
    };
  });

  return (
    <div className="space-y-7 max-w-2xl">
      <header>
        <h1 className="font-playfair text-2xl sm:text-3xl font-bold" style={{ color: "#f5f0e8" }}>Fees</h1>
        <p className="text-sm mt-1" style={{ color: "rgba(245,240,232,0.55)" }}>
          Record every payment here. It is copied to the Google Sheet once a day, without names.
        </p>
      </header>

      <div className="grid grid-cols-3 gap-3">
        <Tile label="Received this month" value={rupees(received)} />
        <Tile label="Still to pay" value={rupees(total(open))} note={`${open.length} fee${open.length === 1 ? "" : "s"}`} />
        <Tile label="Late" value={rupees(total(late))} note={`${late.length} fee${late.length === 1 ? "" : "s"}`} warn={late.length > 0} />
      </div>

      <Section title="Still to pay">
        <FeeList fees={open} today={today} empty="Nobody owes anything right now." />
      </Section>
      <Section title="Paid this month">
        <FeeList fees={paid} today={today} empty="No fee has been fully paid this month yet." />
      </Section>
      <Section title="Monthly fee for each student">
        <PlanList rows={planRows} month={month} />
      </Section>
      <Section title="Add a one-off fee">
        <AddCharge students={planRows.map((p) => ({ id: p.student_id, name: p.student_name }))} today={today} />
      </Section>
    </div>
  );
}
