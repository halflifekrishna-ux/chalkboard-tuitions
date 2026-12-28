-- Migration 0021: HQ sync. Already applied to production (26 Dec 2026, recorded there as 20261226143701_hq_sync).
-- Safe to run again. One function, called once a day by HQ (bin/os_sync.py).
--   OS -> HQ: totals only. No student, parent or tuitions-lead names, phones or addresses are returned.
--   HQ -> OS: Studio leads who wrote back to us. Added once; after that HQ only refreshes dates and adds a note
--   when its stage changes. Status, owner and edits made in the OS are never overwritten; deleted leads stay deleted.
-- The caller needs a random token kept in HQ's Keychain; only its SHA-256 is stored here.

create table if not exists public.hq_lead_links (
  hq_key text primary key,
  lead_id uuid references public.crm_leads(id) on delete set null,
  hq_stage text,
  synced_at timestamptz not null default now()
);
create index if not exists hq_lead_links_lead_id_idx on public.hq_lead_links (lead_id);
alter table public.hq_lead_links enable row level security;
revoke all on public.hq_lead_links from anon, authenticated;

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
revoke all on function public.hq_sync(text, jsonb) from public, authenticated;
grant execute on function public.hq_sync(text, jsonb) to anon;
