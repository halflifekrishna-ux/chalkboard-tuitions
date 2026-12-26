-- Migration 0020: aggregate-only tuition funnel for HQ reporting.
-- PROPOSAL, not applied. Needs Krishna's approval before it runs anywhere.
-- Returns counts only: no names, phones, emails, notes, ids or addresses.
-- Not callable by anon/authenticated; only the NOLOGIN role hq_reporter, whose
-- login credential is created separately, after approval. No service-role key,
-- no table grants. Idempotent.
do $$ begin
  create role hq_reporter nologin;
exception when duplicate_object then null; end $$;

create or replace function public.hq_tuition_funnel()
returns jsonb language sql stable security definer set search_path = public as $$
  with l as (
    select status::text as status, source, next_action_at, created_at
    from public.crm_leads
    where vertical = 'tuitions' and deleted_at is null
  )
  select jsonb_build_object(
    'at', now(),
    'tuitions_leads', coalesce((select jsonb_object_agg(status, n)
       from (select status, count(*) n from l group by status) s), '{}'::jsonb),
    'tuitions_source_status', coalesce((select jsonb_object_agg(source, by_status)
       from (select source, jsonb_object_agg(status, n) by_status
             from (select source, status, count(*) n from l group by source, status) a
             group by source) b), '{}'::jsonb),
    -- overdue = open lead whose recorded next_action_at has passed
    'tuitions_overdue_followups', (select count(*) from l
       where status in ('assigned','contacted','follow_up') and next_action_at < current_date),
    'tuitions_leads_latest', (select max(created_at)::date from l)
    -- missed demos: no demo date field exists in OS; deliberately omitted
    -- collected revenue: left to the existing payments sync until periods reconcile
  );
$$;

revoke all on function public.hq_tuition_funnel() from public, anon, authenticated;
grant execute on function public.hq_tuition_funnel() to hq_reporter;
