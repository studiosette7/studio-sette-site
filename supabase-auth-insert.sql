-- ============================================================
-- Permite que usuários logados (o CRM/prospecção) criem leads.
-- Rode no SQL Editor do Supabase. Idempotente.
-- ============================================================
drop policy if exists "auth insere lead" on public.leads;
create policy "auth insere lead"
  on public.leads for insert
  to authenticated
  with check (true);
