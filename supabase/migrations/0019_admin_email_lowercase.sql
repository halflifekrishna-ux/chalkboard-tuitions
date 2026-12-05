-- Admin emails are stored lowercase, always.
-- Supabase Auth stores emails lowercase, and the page guard (src/lib/os/auth.ts)
-- and the mobile API match admins by exact email until auth_user_id is bound.
-- A seeded row with a capital letter ("Sreejith...") passed login (ilike) but
-- failed the guard, bouncing a valid super admin back to /admin/login.
update public.admins set email = lower(trim(email)) where email <> lower(trim(email));

create or replace function public.admins_lowercase_email()
returns trigger language plpgsql set search_path = public as $$
begin
  new.email := lower(trim(new.email));
  return new;
end $$;

drop trigger if exists trg_admins_lowercase_email on public.admins;
create trigger trg_admins_lowercase_email
  before insert or update of email on public.admins
  for each row execute function public.admins_lowercase_email();
