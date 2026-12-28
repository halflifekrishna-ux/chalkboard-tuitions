-- Migration 0023: get_system_stats() can only be called by signed-in users.
-- Already applied to production as system_stats_signed_in_only. Safe to run again.
-- The function already refused anyone who is not an active admin; this removes public access as well.

revoke execute on function public.get_system_stats() from public, anon;
grant execute on function public.get_system_stats() to authenticated;
