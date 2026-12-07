-- Cliques nos convites para seguir as redes sociais (07/12/2026), por dia, rede e origem.
create table if not exists cliques_redes (
  dia date not null default (now() at time zone 'America/Sao_Paulo')::date,
  rede text not null,
  origem text not null,
  total integer not null default 0,
  primary key (dia, rede, origem)
);
alter table cliques_redes enable row level security;

create or replace function registrar_clique_rede(p_rede text, p_origem text)
returns void language sql security definer set search_path = public as $$
  insert into cliques_redes (dia, rede, origem, total)
  values ((now() at time zone 'America/Sao_Paulo')::date, p_rede, p_origem, 1)
  on conflict (dia, rede, origem) do update set total = cliques_redes.total + 1;
$$;
revoke all on function registrar_clique_rede(text, text) from public, anon, authenticated;
grant execute on function registrar_clique_rede(text, text) to service_role;
