-- ═══════════════════════════════════════════════════════════════════════════
-- CHALKBOARD OS — Migration 0024: Fees
--
--   1. Who may see fees: Super Admin and Reception only. Until now the rules let
--      any signed-in staff member, teachers included, read fees and payments.
--   2. A monthly fee and due day per student (fee_plans)
--   3. Monthly charges made from those plans, once per student per month
--   4. Payments, part payments and undo, through functions that keep status right
--   5. hq_fees(): totals and nameless receipts for HQ, which copies receipts to
--      the revenue Google Sheet
--
-- Payments dated before 1 Jan 2027 are refused: those are already in the sheet.
-- Idempotent. Run after 0023.
-- ═══════════════════════════════════════════════════════════════════════════

-- ── Tables ──────────────────────────────────────────────────────────────────
create table if not exists public.fee_plans (
  student_id      uuid primary key references public.students (id) on delete cascade,
  monthly_amount  numeric(10,2) not null check (monthly_amount > 0),
  due_day         smallint not null check (due_day between 1 and 28),
  starts_on       date not null check (extract(day from starts_on) = 1),
  is_active       boolean not null default true,
  updated_by      uuid references public.admins (id),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
drop trigger if exists trg_fee_plans_updated_at on public.fee_plans;
create trigger trg_fee_plans_updated_at before update on public.fee_plans
for each row execute function public.set_updated_at();

alter table public.fees add column if not exists kind text not null default 'other';
alter table public.fees drop constraint if exists fees_kind_check;
alter table public.fees add constraint fees_kind_check check (kind in ('monthly', 'registration', 'other'));
create unique index if not exists idx_fees_one_monthly on public.fees (student_id, period_start)
  where kind = 'monthly' and deleted_at is null;

alter table public.payments add column if not exists paid_on date;
alter table public.payments add column if not exists sheet_claimed_at timestamptz; -- handed to HQ, so no longer undoable
alter table public.payments add column if not exists sheet_receipt text;           -- receipt number in the sheet
create index if not exists idx_payments_fee on public.payments (fee_id);

-- ── Access ──────────────────────────────────────────────────────────────────
create or replace function public.can_manage_fees()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_admin_role()::text in ('super_admin', 'reception'), false);
$$;

alter table public.fee_plans enable row level security;
drop policy if exists admin_all on public.fees;
drop policy if exists admin_all on public.payments;
drop policy if exists fees_read on public.fees;
drop policy if exists payments_read on public.payments;
drop policy if exists fee_plans_read on public.fee_plans;
create policy fees_read      on public.fees      for select to authenticated using (public.can_manage_fees());
create policy payments_read  on public.payments  for select to authenticated using (public.can_manage_fees());
create policy fee_plans_read on public.fee_plans for select to authenticated using (public.can_manage_fees());
-- No write policies: every change goes through the functions below.
revoke all on public.fees, public.payments, public.fee_plans from anon;
revoke insert, update, delete, truncate on public.fees, public.payments, public.fee_plans from authenticated;
grant select on public.fees, public.payments, public.fee_plans to authenticated;

-- ── Internal helpers (not callable from outside) ────────────────────────────
create or replace function public.make_month_fees()
returns void language plpgsql security definer set search_path = '' as $$
declare m date := date_trunc('month', now() at time zone 'Asia/Kolkata')::date;
begin
  insert into public.fees (student_id, kind, title, amount, due_date, period_start, period_end)
  select p.student_id, 'monthly', 'Monthly fee ' || to_char(m, 'FMMonth YYYY'), p.monthly_amount,
         m + (p.due_day - 1), m, (m + interval '1 month - 1 day')::date
  from public.fee_plans p join public.students s on s.id = p.student_id
  where p.is_active and p.starts_on <= m and s.status::text = 'active' and s.deleted_at is null
  on conflict (student_id, period_start) where kind = 'monthly' and deleted_at is null do nothing;
end $$;

create or replace function public.refresh_fee_status(p_fee uuid)
returns void language sql security definer set search_path = '' as $$
  update public.fees f set status = (case
      when x.paid >= f.amount then 'paid' when x.paid > 0 then 'partially_paid' else 'due' end)::public.fee_status
  from (select coalesce(sum(amount), 0) paid from public.payments where fee_id = p_fee) x
  where f.id = p_fee;
$$;

-- ── Called by the Fees page ─────────────────────────────────────────────────
create or replace function public.ensure_month_fees()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.can_manage_fees() then raise exception 'You can''t manage fees.' using errcode = '42501'; end if;
  perform public.make_month_fees();
end $$;

-- A new amount or due day also corrects this month's charge if nothing has been paid on it.
create or replace function public.save_fee_plan(p_student uuid, p_amount numeric, p_due_day int, p_starts_on date, p_active boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare m date := date_trunc('month', now() at time zone 'Asia/Kolkata')::date;
begin
  if not public.can_manage_fees() then raise exception 'You can''t manage fees.' using errcode = '42501'; end if;
  insert into public.fee_plans (student_id, monthly_amount, due_day, starts_on, is_active, updated_by)
  values (p_student, p_amount, p_due_day, date_trunc('month', p_starts_on)::date, p_active, public.current_admin_id())
  on conflict (student_id) do update set monthly_amount = excluded.monthly_amount, due_day = excluded.due_day,
    starts_on = excluded.starts_on, is_active = excluded.is_active, updated_by = excluded.updated_by;
  if p_active then
    update public.fees f set amount = p_amount, due_date = m + (p_due_day - 1)
    where f.student_id = p_student and f.kind = 'monthly' and f.period_start = m and f.deleted_at is null and f.status = 'due'
      and not exists (select 1 from public.payments where fee_id = f.id);
    perform public.make_month_fees();
  end if;
end $$;

-- Registration, anything one-off, or a month paid ahead (the month comes from the due date).
create or replace function public.add_fee(p_student uuid, p_kind text, p_title text, p_amount numeric, p_due date)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid; m date := date_trunc('month', p_due)::date;
begin
  if not public.can_manage_fees() then raise exception 'You can''t manage fees.' using errcode = '42501'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Enter an amount above zero.'; end if;
  if p_due is null then raise exception 'Choose a due date.'; end if;
  insert into public.fees (student_id, kind, title, amount, due_date, period_start, period_end)
  values (p_student, p_kind,
    case p_kind when 'monthly' then 'Monthly fee ' || to_char(m, 'FMMonth YYYY') when 'registration' then 'Registration fee'
      else coalesce(nullif(trim(p_title), ''), 'Other fee') end,
    p_amount, p_due, case when p_kind = 'monthly' then m end, case when p_kind = 'monthly' then (m + interval '1 month - 1 day')::date end)
  returning id into v_id;
  return v_id;
exception when unique_violation then raise exception 'This student already has a monthly fee for that month.';
end $$;

create or replace function public.record_fee_payment(p_fee uuid, p_amount numeric, p_method text, p_paid_on date, p_reference text)
returns void language plpgsql security definer set search_path = '' as $$
declare f public.fees%rowtype; v_left numeric;
begin
  if not public.can_manage_fees() then raise exception 'You can''t manage fees.' using errcode = '42501'; end if;
  select * into f from public.fees where id = p_fee and deleted_at is null for update;
  if not found or f.status in ('cancelled', 'waived') then raise exception 'This fee is no longer open.'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Enter an amount above zero.'; end if;
  if p_method is null or p_method not in ('upi', 'cash', 'bank_transfer') then raise exception 'Choose how it was paid.'; end if;
  if p_paid_on is null or p_paid_on > (now() at time zone 'Asia/Kolkata')::date then raise exception 'The payment date can''t be in the future.'; end if;
  if p_paid_on < date '2027-01-01' then raise exception 'Payments before 1 January 2027 belong in the Google Sheet, not here.'; end if;
  select f.amount - coalesce(sum(amount), 0) into v_left from public.payments where fee_id = p_fee;
  if p_amount > v_left then raise exception 'Only ₹% is left on this fee.', trim_scale(v_left); end if;
  insert into public.payments (fee_id, amount, method, reference, received_by, paid_on)
  values (p_fee, p_amount, p_method, nullif(trim(p_reference), ''), public.current_admin_id(), p_paid_on);
  perform public.refresh_fee_status(p_fee);
end $$;

create or replace function public.undo_fee_payment(p_payment uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare p public.payments%rowtype;
begin
  if not public.can_manage_fees() then raise exception 'You can''t manage fees.' using errcode = '42501'; end if;
  select * into p from public.payments where id = p_payment for update;
  if not found then raise exception 'That payment is already gone.'; end if;
  if p.sheet_claimed_at is not null then raise exception 'This payment has already gone to the Google Sheet, so it can''t be undone here.'; end if;
  delete from public.payments where id = p_payment;
  perform public.refresh_fee_status(p.fee_id);
end $$;

create or replace function public.cancel_fee(p_fee uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.can_manage_fees() then raise exception 'You can''t manage fees.' using errcode = '42501'; end if;
  perform 1 from public.fees where id = p_fee for update;
  if exists (select 1 from public.payments where fee_id = p_fee) then raise exception 'Money has been paid on this fee, so it can''t be cancelled.'; end if;
  update public.fees set status = 'cancelled' where id = p_fee;
end $$;

-- ── Called by HQ (bin/fee_sync.py) ──────────────────────────────────────────
-- Same token as hq_sync(). Returns totals, plus receipts still missing from the sheet: id, date, amount, purpose.
-- Never a name. A receipt keeps coming back until HQ confirms its number in p_done. New payments wait an hour, so a
-- mistake can be undone first. p_claim false = look only.
create or replace function public.hq_fees(p_token text, p_done jsonb default '[]'::jsonb, p_claim boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  d date := (now() at time zone 'Asia/Kolkata')::date;
  m date := date_trunc('month', now() at time zone 'Asia/Kolkata')::date;
begin
  if p_token is null or encode(sha256(convert_to(p_token, 'UTF8')), 'hex') <> '2f4c47a29e2dbbf2f43e54d3715a866b4397aadf49bcbfeb9e67e7d5f8be9ad0' then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_claim then
    perform public.make_month_fees();
    update public.payments p set sheet_receipt = x->>'receipt'
      from jsonb_array_elements(p_done) x
      where p.id = (x->>'id')::uuid and p.sheet_claimed_at is not null and p.sheet_receipt is null;
    update public.payments set sheet_claimed_at = now()
      where sheet_claimed_at is null and paid_on is not null and created_at < now() - interval '1 hour';
  end if;
  return (
    with open_fees as (
      select f.due_date, f.amount - coalesce((select sum(amount) from public.payments where fee_id = f.id), 0) as due_left
      from public.fees f where f.deleted_at is null and f.status in ('due', 'partially_paid', 'overdue'))
    select jsonb_build_object(
      'at', now(),
      'students_with_plan', (select count(*) from public.fee_plans p join public.students s on s.id = p.student_id
          where p.is_active and s.status::text = 'active' and s.deleted_at is null),
      'active_students_without_plan', (select count(*) from public.students s where s.status::text = 'active' and s.deleted_at is null
          and not exists (select 1 from public.fee_plans p where p.student_id = s.id and p.is_active)),
      'received_this_month', (select coalesce(sum(amount), 0) from public.payments where paid_on >= m),
      'still_to_pay', (select coalesce(sum(due_left), 0) from open_fees),
      'overdue_amount', (select coalesce(sum(due_left), 0) from open_fees where due_date < d),
      'overdue_count', (select count(*) from open_fees where due_date < d),
      'receipts', (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'date', p.paid_on, 'amount', p.amount,
          'purpose', case f.kind when 'monthly' then 'Monthly fee' when 'registration' then 'Reg Fee' else 'Other fee' end)
          order by p.paid_on, p.created_at), '[]')
        from public.payments p join public.fees f on f.id = p.fee_id
        where p.sheet_claimed_at is not null and p.sheet_receipt is null)));
end $$;

-- ── Who may call what ───────────────────────────────────────────────────────
revoke all on function public.make_month_fees(), public.refresh_fee_status(uuid) from public, anon, authenticated;
revoke all on function public.can_manage_fees(), public.ensure_month_fees(), public.save_fee_plan(uuid, numeric, int, date, boolean),
  public.add_fee(uuid, text, text, numeric, date), public.record_fee_payment(uuid, numeric, text, date, text),
  public.undo_fee_payment(uuid), public.cancel_fee(uuid) from public, anon;
grant execute on function public.can_manage_fees(), public.ensure_month_fees(), public.save_fee_plan(uuid, numeric, int, date, boolean),
  public.add_fee(uuid, text, text, numeric, date), public.record_fee_payment(uuid, numeric, text, date, text),
  public.undo_fee_payment(uuid), public.cancel_fee(uuid) to authenticated;
revoke all on function public.hq_fees(text, jsonb, boolean) from public, authenticated;
grant execute on function public.hq_fees(text, jsonb, boolean) to anon;

insert into public.schema_migrations (version) values ('0024_fees') on conflict (version) do nothing;
