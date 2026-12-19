-- Rodízio de cursos no Facebook (Wagner, 19/12/2026): um curso sorteado por vez, sem repetir
-- até todos os cursos ativos terem saído. Cada volta completa é um "ciclo".
create table if not exists public.facebook_cursos (
  id bigint generated always as identity primary key,
  curso_id uuid not null references public.cursos(id) on delete cascade,
  ciclo integer not null default 1,
  postado_em timestamptz not null default now(),
  facebook_post_id text,
  unique (curso_id, ciclo)
);
create index if not exists facebook_cursos_postado_em on public.facebook_cursos (postado_em desc);
alter table public.facebook_cursos enable row level security; -- sem políticas: só o servidor lê e grava
revoke all on public.facebook_cursos from anon, authenticated;
