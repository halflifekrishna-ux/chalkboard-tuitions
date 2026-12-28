-- Migration 0027: every warm Studio lead has a next step and a date.
-- HQ works them out (bin/os_sync.py) and sends them with hq_sync(). They land in crm_leads.next_action / next_action_at,
-- which the Leads page already shows. A step someone changes in the OS is left alone until that lead writes again.
-- New in the reply: studio_next (organisation, step, date) for HQ's daily message. No personal names.
-- Replaces the function from 0022; everything else is unchanged, and its permissions are kept. Run after 0022.

alter table public.hq_lead_links add column if not exists next_action text;       -- what HQ last wrote
alter table public.hq_lead_links add column if not exists next_action_at date;
alter table public.hq_lead_links add column if not exists reply_at timestamptz;   -- the lead's last message when it did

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
  v_next text;
  v_next_at date;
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
    v_next := nullif(left(l->>'next_action', 200), '');
    v_next_at := (l->>'next_action_at')::date;
    select * into v_link from public.hq_lead_links where hq_key = v_key;
    if not found then
      insert into public.crm_leads (vertical, status, full_name, phone, email, organisation, source, notes,
                                    last_contacted_at, last_reply_at, next_action, next_action_at)
      values ('studio', 'contacted', left(coalesce(nullif(l->>'name', ''), l->>'organisation', v_key), 120), 'Email only',
              left(l->>'email', 200), left(l->>'organisation', 200), 'other', 'Added by HQ. Email replies are handled there.',
              (l->>'last_contacted_at')::timestamptz, (l->>'last_reply_at')::timestamptz, v_next, v_next_at)
      returning id into v_id;
      insert into public.hq_lead_links (hq_key, lead_id, hq_stage, next_action, next_action_at, reply_at)
      values (v_key, v_id, l->>'stage', v_next, v_next_at, (l->>'last_reply_at')::timestamptz);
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
      -- The next step: HQ's, unless someone changed it in the OS. A new message from the lead hands it back to HQ.
      if l ? 'next_action' then
        update public.crm_leads c
           set next_action = v_next, next_action_at = v_next_at
         where c.id = v_link.lead_id and c.deleted_at is null and c.status not in ('converted', 'lost', 'rejected')
           and (c.next_action is null
             or (c.next_action is not distinct from v_link.next_action and c.next_action_at is not distinct from v_link.next_action_at)
             or (l->>'last_reply_at')::timestamptz > coalesce(v_link.reply_at, '-infinity'))
           and (c.next_action is distinct from v_next or c.next_action_at is distinct from v_next_at);
        update public.hq_lead_links k set next_action = v_next, next_action_at = v_next_at, reply_at = (l->>'last_reply_at')::timestamptz
         where k.hq_key = v_key and exists (select 1 from public.crm_leads c where c.id = v_link.lead_id
           and c.next_action is not distinct from v_next and c.next_action_at is not distinct from v_next_at);
      end if;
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
    'studio_next', (select coalesce(jsonb_agg(jsonb_build_object('organisation', coalesce(nullif(organisation, ''), 'A Studio lead'),
          'next_action', next_action, 'next_action_at', next_action_at) order by next_action_at nulls first), '[]')
        from public.crm_leads where deleted_at is null and vertical = 'studio' and status not in ('converted', 'lost', 'rejected', 'pending_approval')),
    'hq_leads', (select coalesce(jsonb_object_agg(k.hq_key, case when c.id is null or c.deleted_at is not null then 'deleted' else c.status::text end), '{}')
        from public.hq_lead_links k left join public.crm_leads c on c.id = k.lead_id)
  );
end
$$;

insert into public.schema_migrations (version) values ('0027_lead_next_steps') on conflict (version) do nothing;
