-- Oferta de campanha (Wagner, 22/12/2026): Auxiliar Administrativo grátis; quem chega pela página do anúncio
-- (/oferta/auxiliar-administrativo) e escolhe se certificar paga R$ 49,90 pelo certificado de 40 h e ganha o
-- certificado de Informática Básica com IA (60 h). O preço só aparece na página do certificado, depois do curso.
-- O site normal continua com 20/30/40 h a R$ 29,90/34,90/39,90.

-- quem entrou pela oferta (marcado no servidor, ao clicar no botão da página do anúncio)
create table if not exists public.ofertas_alunos (
  user_id uuid not null references auth.users(id) on delete cascade,
  oferta text not null check (oferta ~ '^[a-z0-9-]{3,60}$'),
  criado_em timestamptz not null default now(),
  primary key (user_id, oferta)
);
alter table public.ofertas_alunos enable row level security;
drop policy if exists "aluno ve as proprias ofertas" on public.ofertas_alunos;
create policy "aluno ve as proprias ofertas" on public.ofertas_alunos for select to authenticated using (user_id = (select auth.uid()));

-- produto da oferta: certificado_horas nulo para não entrar na lista de cargas do site normal
insert into public.produtos (nome, slug, descricao, preco_centavos, inclui_apostila, inclui_simulado, ativo, tipo, curso_id)
select 'Certificado Auxiliar Administrativo – 40 horas + bônus Informática Básica com IA',
       'certificado-auxiliar-administrativo-bonus-informatica',
       'Certificado de 40 horas do curso Auxiliar Administrativo, com o certificado de 60 horas do curso Informática Básica com Inteligência Artificial de presente (emitido ao concluir esse curso).',
       4990, false, false, true, 'curso', c.id
from public.cursos c where c.slug = 'auxiliar-administrativo'
on conflict (slug) do update set preco_centavos = excluded.preco_centavos, descricao = excluded.descricao, nome = excluded.nome, ativo = true;

-- ao aprovar, conceder_acesso_apos_pagamento libera os dois certificados (carga completa)
insert into public.produto_combo_itens (produto_combo_id, produto_item_id)
select o.id, item.id
from public.produtos o
join public.produtos item on item.slug in ('certificado-auxiliar-administrativo', 'certificado-informatica-basica-ia')
where o.slug = 'certificado-auxiliar-administrativo-bonus-informatica'
  and not exists (select 1 from public.produto_combo_itens x where x.produto_combo_id = o.id and x.produto_item_id = item.id);
