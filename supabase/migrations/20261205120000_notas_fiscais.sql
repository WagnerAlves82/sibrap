-- Notas fiscais de serviço (NFS-e) — 05/12/2026.
-- O SIBRAP é ME no Lucro Presumido: toda venda aprovada precisa de NFS-e.
-- Cada pedido aprovado ganha uma linha "pendente" (gatilho abaixo). A emissão
-- (manual pelo painel /admin/notas ou automática pela API, quando ligada)
-- preenche número, chave e PDF e muda o status.

create table if not exists public.notas_fiscais (
  id uuid primary key default gen_random_uuid(),
  pedido_id uuid not null unique references public.pedidos(id) on delete restrict,
  user_id uuid not null,
  status text not null default 'pendente' check (status in ('pendente', 'emitida', 'erro', 'cancelada')),
  valor_centavos integer not null,
  discriminacao text,
  tomador_tipo text not null default 'pf' check (tomador_tipo in ('pf', 'pj')),
  tomador_documento text,
  tomador_nome text,
  tomador_email text,
  numero text,
  chave_acesso text,
  pdf_url text,
  erro text,
  tentativas integer not null default 0,
  emitida_em timestamptz,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index if not exists notas_fiscais_status_idx on public.notas_fiscais (status, criado_em desc);
create index if not exists notas_fiscais_user_idx on public.notas_fiscais (user_id);

alter table public.notas_fiscais enable row level security;

-- o aluno só lê as próprias notas; escrita só pelo servidor (service role)
drop policy if exists "aluno le as proprias notas" on public.notas_fiscais;
create policy "aluno le as proprias notas" on public.notas_fiscais
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.notas_fiscais_tocar() returns trigger
language plpgsql set search_path = public as $$
begin
  new.atualizado_em := now();
  return new;
end $$;

drop trigger if exists notas_fiscais_tocar on public.notas_fiscais;
create trigger notas_fiscais_tocar before update on public.notas_fiscais
  for each row execute function public.notas_fiscais_tocar();

-- pedido aprovado (só vendas com valor; não entram brindes de R$ 0) => nota pendente
create or replace function public.criar_nota_pendente() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_nome text;
  v_email text;
  v_produto text;
begin
  if new.status = 'aprovado' and coalesce(new.valor_centavos, 0) > 0
     and (tg_op = 'INSERT' or old.status is distinct from 'aprovado') then
    select u.email, coalesce(u.raw_user_meta_data->>'nome', u.raw_user_meta_data->>'full_name')
      into v_email, v_nome from auth.users u where u.id = new.user_id;
    select p.nome into v_produto from public.produtos p where p.id = new.produto_id;
    insert into public.notas_fiscais (pedido_id, user_id, valor_centavos, discriminacao, tomador_nome, tomador_email)
    values (new.id, new.user_id, new.valor_centavos, coalesce(v_produto, 'Serviço educacional'), v_nome, v_email)
    on conflict (pedido_id) do nothing;
  end if;
  return new;
end $$;

drop trigger if exists criar_nota_pendente on public.pedidos;
create trigger criar_nota_pendente after insert or update of status on public.pedidos
  for each row execute function public.criar_nota_pendente();

revoke all on function public.criar_nota_pendente() from public, anon, authenticated;
