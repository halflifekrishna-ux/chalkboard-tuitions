-- Migration 0022: two more totals from hq_sync(). Already applied to production as hq_sync_funnel_totals.
--   tuitions_source_status: tuitions leads by source and status.
--   tuitions_overdue_followups: open tuitions leads whose next action date has passed (India time).
-- Replaces the function from 0021; everything else is unchanged, and its permissions are kept. Counts only.

create or replace function public.hq_sync(p_token text, p_leads jsonb default '[]'::jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  l jsonb;
  v_key text;
  v_link public.hq_lead_links%rowtype;
  v_id uuid;
  v_added int := 0;
begin
  if p_token is null or encode(sha256(convert_to(p_token, 'UTF8')), 'hex') <> '2f4c47a29e2dbbf2f43e54d3715a866b4397aadf49bcbfeb9e67e7d5f8be9ad0' then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if jsonb_typeof(p_leads) <> 'array' or jsonb_array_length(p_leads) > 200 then
    raise exception 'bad leads';
  end if;

  for l in select value from jsonb_array_elements(p_leads) loop
    v_key := lower(left(l->>'key', 200));
    continue when coalesce(v_key, '') = '';
    select * into v_link from public.hq_lead_links where hq_key = v_key;
    if not found then
      insert into public.crm_leads (vertical, status, full_name, phone, email, organisation, source, notes,
                                    last_contacted_at, last_reply_at)
      values ('studio', 'contacted', left(coalesce(nullif(l->>'name', ''), l->>'organisation', v_key), 120), 'Email only',
              left(l->>'email', 200), left(l->>'organisation', 200), 'other', 'Added by HQ. Email replies are handled there.',
              (l->>'last_contacted_at')::timestamptz, (l->>'last_reply_at')::timestamptz)
      returning id into v_id;
      insert into public.hq_lead_links (hq_key, lead_id, hq_stage) values (v_key, v_id, l->>'stage');
      insert into public.crm_lead_events (lead_id, action, to_status, note)
      values (v_id, 'created', 'contacted', left('Synced from HQ. Stage: ' || coalesce(l->>'stage', 'replied'), 300));
      v_added := v_added + 1;
    elsif v_link.lead_id is not null then
      update public.crm_leads
         set last_contacted_at = greatest(last_contacted_at, (l->>'last_contacted_at')::timestamptz),
             last_reply_at = greatest(last_reply_at, (l->>'last_reply_at')::timestamptz)
       where id = v_link.lead_id and deleted_at is null
         and (last_contacted_at is distinct from greatest(last_contacted_at, (l->>'last_contacted_at')::timestamptz)
           or last_reply_at is distinct from greatest(last_reply_at, (l->>'last_reply_at')::timestamptz));
      if v_link.hq_stage is distinct from (l->>'stage') then
        insert into public.crm_lead_events (lead_id, action, note)
        values (v_link.lead_id, 'note', left('HQ stage: ' || coalesce(l->>'stage', '-'), 300));
      end if;
      update public.hq_lead_links set hq_stage = l->>'stage', synced_at = now() where hq_key = v_key;
    end if;
  end loop;

  return jsonb_build_object(
    'at', now(),
    'added', v_added,
    'students', (select coalesce(jsonb_object_agg(k, n), '{}') from (select status::text k, count(*) n from public.students where deleted_at is null group by 1) x),
    'combined_class_batches', (select count(*) from public.batches where deleted_at is null and status = 'active' and session_category = 'combined_class'),
    'combined_class_seats', (select coalesce(sum(capacity), 0) from public.batches where deleted_at is null and status = 'active' and session_category = 'combined_class'),
    'combined_class_seated', (select count(*) from public.batch_students bs join public.batches b on b.id = bs.batch_id join public.students s on s.id = bs.student_id
        where b.deleted_at is null and b.status = 'active' and b.session_category = 'combined_class' and s.deleted_at is null and s.status in ('active', 'trial')),
    'individual_batches', (select count(*) from public.batches where deleted_at is null and status = 'active' and session_category = 'individual_attention'),
    'tuitions_leads', (select coalesce(jsonb_object_agg(k, n), '{}') from (select status::text k, count(*) n from public.crm_leads where deleted_at is null and vertical = 'tuitions' group by 1) x),
    'tuitions_source_status', (select coalesce(jsonb_object_agg(source, by_status), '{}') from (select source, jsonb_object_agg(k, n) by_status
        from (select source, status::text k, count(*) n from public.crm_leads where deleted_at is null and vertical = 'tuitions' group by 1, 2) x group by source) y),
    'tuitions_overdue_followups', (select count(*) from public.crm_leads where deleted_at is null and vertical = 'tuitions'
        and status not in ('converted', 'lost', 'rejected') and next_action_at < (now() at time zone 'Asia/Kolkata')::date),
    'tuitions_leads_latest', (select max(created_at)::date from public.crm_leads where deleted_at is null and vertical = 'tuitions'),
    'website_enquiries', (select count(*) from public.leads),
    'fee_records', (select count(*) from public.fees where deleted_at is null),
    'payments_total', (select coalesce(sum(amount), 0) from public.payments),
    'studio_leads', (select count(*) from public.crm_leads where deleted_at is null and vertical = 'studio'),
    'hq_leads', (select coalesce(jsonb_object_agg(k.hq_key, case when c.id is null or c.deleted_at is not null then 'deleted' else c.status::text end), '{}')
        from public.hq_lead_links k left join public.crm_leads c on c.id = k.lead_id)
  );
end
$$;
