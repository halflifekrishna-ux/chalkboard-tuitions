-- Migration 0025: attendance from Telegram ("all here", "all here except 4").
-- Called by HQ's Telegram bot (bin/spell.py) for teachers who were given a one-time code.
--
-- Without p_batch: the classes that have started on that day. With p_batch: marks everyone on its register
-- present except p_absent, and returns counts. Neither ever returns a name.
-- p_absent holds student numbers: the end of the admission number (CB-2026-004 is 4), or all of it (2026004).
-- Late and excused marks already made in the OS are kept. No message goes to parents from here.
-- Same token check as hq_sync(). Idempotent. Run after 0024.

create or replace function public.hq_attendance(p_token text, p_at timestamptz, p_batch uuid default null, p_absent bigint[] default '{}')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_local timestamp := p_at at time zone 'Asia/Kolkata';
  v_day date := v_local::date;
  v_classes jsonb;
  v_class public.batches%rowtype;
  v_session uuid;
  v_ids uuid[];
  v_away uuid[] := '{}';
  v_hits uuid[];
  v_unknown bigint[] := '{}';
  v_here int; v_gone int;
  k bigint;
begin
  if p_token is null or encode(sha256(convert_to(p_token, 'UTF8')), 'hex') <> '2f4c47a29e2dbbf2f43e54d3715a866b4397aadf49bcbfeb9e67e7d5f8be9ad0' then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_at is null or p_at < now() - interval '2 days' or p_at > now() + interval '10 minutes' then
    return jsonb_build_object('error', 'too_old');
  end if;
  if exists (select 1 from public.holidays where holiday_date = v_day) then
    return jsonb_build_object('error', 'holiday');
  end if;

  select coalesce(jsonb_agg(jsonb_build_object('id', b.id, 'grade', b.grade, 'start', to_char(b.start_time, 'HH24:MI'),
           'one_to_one', b.session_category::text = 'individual_attention', 'done', coalesce(s.status::text = 'completed', false))
           order by b.start_time, b.grade), '[]')
    into v_classes
  from public.batches b
  left join public.sessions s on s.batch_id = b.id and s.session_date = v_day and s.start_time = b.start_time
  where b.status::text = 'active' and b.deleted_at is null and lower(to_char(v_day, 'dy')) = any (b.days::text[])
    and b.start_time <= v_local::time + interval '15 minutes'
    and coalesce(s.status::text, '') not in ('cancelled', 'holiday', 'rescheduled');

  if p_batch is null then return jsonb_build_object('classes', v_classes); end if;
  if not v_classes @> jsonb_build_array(jsonb_build_object('id', p_batch)) then
    return jsonb_build_object('error', 'not_today');
  end if;

  select * into v_class from public.batches where id = p_batch for update;
  select coalesce(array_agg(s.id), '{}') into v_ids from public.students s
  where s.deleted_at is null and s.status::text not in ('dropped', 'transferred', 'graduated', 'alumni', 'archived')
    and case when v_class.session_category::text = 'individual_attention' then s.id = v_class.student_id
        else exists (select 1 from public.batch_students x where x.batch_id = p_batch and x.student_id = s.id) end;
  if cardinality(v_ids) = 0 then return jsonb_build_object('error', 'nobody'); end if;

  foreach k in array coalesce(p_absent, '{}') loop
    select coalesce(array_agg(s.id), '{}') into v_hits
    from public.students s, lateral (select coalesce(s.admission_number, s.student_code) as code) c
    where s.id = any (v_ids) and (substring(c.code from '\d+$')::bigint = k or regexp_replace(c.code, '\D', '', 'g')::bigint = k);
    if cardinality(v_hits) = 1 then v_away := v_away || v_hits; else v_unknown := v_unknown || k; end if;
  end loop;
  if cardinality(v_unknown) > 0 then return jsonb_build_object('error', 'unknown', 'numbers', to_jsonb(v_unknown)); end if;

  insert into public.sessions (batch_id, session_date, start_time, end_time, session_category, student_id, status, completed_at)
  values (p_batch, v_day, v_class.start_time, v_class.end_time, v_class.session_category, v_class.student_id, 'completed', now())
  on conflict (batch_id, session_date, start_time) where batch_id is not null
    do update set status = 'completed', completed_at = coalesce(public.sessions.completed_at, now())
  returning id into v_session;

  with old as (
    select student_id, status from public.attendance where session_id = v_session
  ), want as (
    select i.id, case when i.id = any (v_away) then 'absent'
      when o.status::text in ('late', 'excused') then o.status::text else 'present' end as mark, o.status as was
    from unnest(v_ids) i(id) left join old o on o.student_id = i.id
  ), saved as (
    insert into public.attendance (session_id, student_id, status, marked_at)
    select v_session, w.id, w.mark::public.attendance_status, now() from want w where w.was is null or w.was::text <> w.mark
    on conflict (session_id, student_id) do update set status = excluded.status, marked_at = excluded.marked_at, marked_by = null
    returning id, student_id, status
  ), logged as (
    insert into public.attendance_logs (attendance_id, old_status, new_status)
    select s.id, w.was, s.status from saved s join want w on w.id = s.student_id
  ), noted as (
    insert into public.activity_logs (student_id, entity_type, entity_id, action, summary)
    select s.student_id, 'attendance', v_session, 'marked_' || s.status::text, 'Marked ' || s.status::text || ' from Telegram, ' || v_class.name
    from saved s
  )
  select count(*) filter (where mark <> 'absent'), count(*) filter (where mark = 'absent') into v_here, v_gone from want;

  insert into public.activity_logs (entity_type, entity_id, action, summary)
  values ('attendance', v_session, 'session_completed', v_class.name || ' marked from Telegram: ' || v_here || ' here, ' || v_gone || ' absent');
  return jsonb_build_object('grade', v_class.grade, 'start', to_char(v_class.start_time, 'HH24:MI'),
    'one_to_one', v_class.session_category::text = 'individual_attention', 'here', v_here, 'absent', v_gone);
end $$;

revoke all on function public.hq_attendance(text, timestamptz, uuid, bigint[]) from public, authenticated;
grant execute on function public.hq_attendance(text, timestamptz, uuid, bigint[]) to anon;

insert into public.schema_migrations (version) values ('0025_attendance_spell') on conflict (version) do nothing;
