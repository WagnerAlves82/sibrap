-- Registro das isenções sociais de certificado (CadÚnico, RANI etc.), pedido do Wagner em 17/12/2026.
-- Serve de histórico e de prova do compromisso social do SIBRAP (relatórios para parcerias com o poder público).
-- Só a service role lê e grava (RLS ligada, sem políticas). Preenchido automaticamente quando um certificado
-- é emitido com forma = 'gratuito_cadunico'; o tipo de comprovante pode ser corrigido à mão (ex.: 'rani').

create table if not exists public.isencoes_sociais (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  curso_id uuid not null references public.cursos(id),
  certificado_id uuid unique references public.certificados(id) on delete set null,
  tipo_comprovante text not null default 'cadunico'
    check (tipo_comprovante in ('cadunico', 'rani', 'outro')),
  nome_completo text,
  carga_horaria_horas integer,
  valor_isento_centavos integer,
  uf text,
  cidade text,
  pais text,
  aprovado_por text,
  aprovado_em timestamptz,
  emitido_em timestamptz,
  observacao text,
  criado_em timestamptz not null default now()
);

create index if not exists isencoes_sociais_emitido_idx on public.isencoes_sociais (emitido_em);
create index if not exists isencoes_sociais_curso_idx on public.isencoes_sociais (curso_id);

alter table public.isencoes_sociais enable row level security;
revoke all on public.isencoes_sociais from anon, authenticated;

comment on table public.isencoes_sociais is
  'Isenções sociais de certificado (CadÚnico, RANI). Histórico e relatório de impacto social do SIBRAP. Só service role.';

-- grava a isenção quando o certificado gratuito por isenção é emitido
create or replace function public.registrar_isencao_social()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_slug text;
  v_preco integer;
  v_comp record;
  v_meta jsonb;
begin
  if new.forma <> 'gratuito_cadunico' then
    return new;
  end if;

  select slug into v_slug from cursos where id = new.curso_id;
  select preco_centavos into v_preco from produtos where slug = 'certificado-' || v_slug;

  select analisado_em, observacao into v_comp
    from comprovantes_cadunico
   where user_id = new.user_id and status = 'aprovado'
     and (curso_id = new.curso_id or curso_id is null)
   order by analisado_em desc nulls last
   limit 1;

  select raw_user_meta_data -> 'origem_marketing' into v_meta from auth.users where id = new.user_id;

  insert into isencoes_sociais (user_id, curso_id, certificado_id, nome_completo, carga_horaria_horas,
    valor_isento_centavos, uf, cidade, pais, aprovado_em, emitido_em, observacao)
  values (new.user_id, new.curso_id, new.id, new.nome_completo, new.carga_horaria_horas,
    v_preco, v_meta ->> 'uf', v_meta ->> 'cidade', coalesce(new.pais, v_meta ->> 'pais'),
    v_comp.analisado_em, new.emitido_em, v_comp.observacao)
  on conflict (certificado_id) do nothing;

  return new;
end;
$$;

revoke all on function public.registrar_isencao_social() from public, anon, authenticated;

drop trigger if exists certificados_registrar_isencao on public.certificados;
create trigger certificados_registrar_isencao
  after insert on public.certificados
  for each row execute function public.registrar_isencao_social();

-- histórico: certificados já emitidos por isenção
insert into public.isencoes_sociais (user_id, curso_id, certificado_id, nome_completo, carga_horaria_horas,
  valor_isento_centavos, uf, cidade, pais, aprovado_em, emitido_em, aprovado_por, observacao)
select ce.user_id, ce.curso_id, ce.id, ce.nome_completo, ce.carga_horaria_horas,
  (select p.preco_centavos from produtos p where p.slug = 'certificado-' || c.slug),
  u.raw_user_meta_data -> 'origem_marketing' ->> 'uf',
  u.raw_user_meta_data -> 'origem_marketing' ->> 'cidade',
  coalesce(ce.pais, u.raw_user_meta_data -> 'origem_marketing' ->> 'pais'),
  (select max(x.analisado_em) from comprovantes_cadunico x where x.user_id = ce.user_id and x.status = 'aprovado'),
  ce.emitido_em, 'Wagner', 'Importado do histórico em 17/12/2026'
from certificados ce
join cursos c on c.id = ce.curso_id
join auth.users u on u.id = ce.user_id
where ce.forma = 'gratuito_cadunico'
on conflict (certificado_id) do nothing;

-- relatório agregado (sem dados pessoais) para apresentações e parcerias
create or replace view public.relatorio_isencoes_sociais
with (security_invoker = true) as
select date_trunc('month', i.emitido_em)::date as mes,
       i.tipo_comprovante,
       coalesce(i.uf, 'não informado') as uf,
       count(*) as pessoas,
       sum(i.carga_horaria_horas) as horas_certificadas,
       sum(i.valor_isento_centavos) / 100.0 as valor_isento_reais
from public.isencoes_sociais i
group by 1, 2, 3;

revoke all on public.relatorio_isencoes_sociais from anon, authenticated;
