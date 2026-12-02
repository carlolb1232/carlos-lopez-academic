-- Reviewed incremental migration. Apply through a database-owner session.
-- Does not change academic content or existing users.
begin;
drop policy if exists "Public read publications" on public.publications;
create policy "Public read publications" on public.publications
  for select using (status is distinct from 'Borrador' or public.is_admin());

-- Users cannot seed arbitrary like counts on a newly created reply.
create or replace function public.guard_reply_counters()
returns trigger language plpgsql set search_path = public as $$
begin
  if not public.is_admin() then new.likes := 0; end if;
  return new;
end;
$$;
drop trigger if exists reply_initial_counter_guard on public.forum_replies;
create trigger reply_initial_counter_guard before insert on public.forum_replies
  for each row execute function public.guard_reply_counters();
commit;
