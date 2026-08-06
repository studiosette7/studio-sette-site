-- ============================================================
-- STUDIO SETTE — Setup do banco de leads (rodar no SQL Editor do Supabase)
-- ============================================================

-- 1) Tabela de leads
create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  empresa    text not null,
  dono       text not null,
  nicho      text not null,
  instagram  text,
  site       text,
  interesse  text not null,
  assunto    text,                       -- de qual botão/CTA o lead veio
  status     text not null default 'novo', -- novo | contatado | negociando | fechado | perdido
  notas      text
);

-- Índices úteis pro CRM
create index if not exists leads_status_idx     on public.leads (status);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- 2) Row Level Security
alter table public.leads enable row level security;

-- Público (visitante do site, chave anon) só pode INSERIR leads
drop policy if exists "anon insere lead" on public.leads;
create policy "anon insere lead"
  on public.leads for insert
  to anon
  with check (
    status = 'novo'                       -- não deixa o público forjar status
    and char_length(empresa)   between 1 and 120
    and char_length(dono)      between 1 and 120
    and char_length(nicho)     between 1 and 120
    and char_length(interesse) between 1 and 60
    and (instagram is null or char_length(instagram) <= 120)
    and (site      is null or char_length(site)      <= 200)
  );

-- Só usuários logados (o CRM) leem / editam / apagam
drop policy if exists "auth le leads" on public.leads;
create policy "auth le leads"
  on public.leads for select to authenticated using (true);

drop policy if exists "auth atualiza leads" on public.leads;
create policy "auth atualiza leads"
  on public.leads for update to authenticated using (true) with check (true);

drop policy if exists "auth apaga leads" on public.leads;
create policy "auth apaga leads"
  on public.leads for delete to authenticated using (true);
