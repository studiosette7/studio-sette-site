-- ============================================================
-- STUDIO SETTE — corrige as policies de RLS da tabela leads
-- Rode no SQL Editor do Supabase. É idempotente (pode rodar de novo).
-- ============================================================

-- Garante RLS ligada
alter table public.leads enable row level security;

-- Público (chave anon) só pode INSERIR leads como 'novo'
drop policy if exists "anon insere lead" on public.leads;
create policy "anon insere lead"
  on public.leads for insert
  to anon
  with check (
    status = 'novo'
    and char_length(empresa)   between 1 and 120
    and char_length(dono)      between 1 and 120
    and char_length(nicho)     between 1 and 120
    and char_length(interesse) between 1 and 60
    and (instagram is null or char_length(instagram) <= 120)
    and (site      is null or char_length(site)      <= 200)
  );

-- Usuários logados (o CRM) leem / editam / apagam
drop policy if exists "auth le leads" on public.leads;
create policy "auth le leads"
  on public.leads for select to authenticated using (true);

drop policy if exists "auth atualiza leads" on public.leads;
create policy "auth atualiza leads"
  on public.leads for update to authenticated using (true) with check (true);

drop policy if exists "auth apaga leads" on public.leads;
create policy "auth apaga leads"
  on public.leads for delete to authenticated using (true);
