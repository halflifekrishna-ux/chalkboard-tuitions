-- Migration 0026: Admins can use the Fees page too, alongside Super Admin and Reception.
-- Every fees policy and function from 0024 checks this one function. Matches fees.manage in src/lib/os/permissions.ts.
-- Idempotent. Run after 0024.

create or replace function public.can_manage_fees()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(public.current_admin_role()::text in ('super_admin', 'admin', 'reception'), false);
$$;

insert into public.schema_migrations (version) values ('0026_admin_fees') on conflict (version) do nothing;
