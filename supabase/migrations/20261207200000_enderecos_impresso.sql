-- Confirmação de endereço do certificado impresso por link (07/12/2026): o aluno que pagou o impresso
-- informa/confirma o endereço sem login e antes de emitir. Uma linha por pedido, com token aleatório
-- gravado pelo script de envio. Só o service role acessa (RLS ligada, sem políticas).
create table if not exists enderecos_impresso (
  token text primary key,
  pedido_id uuid references pedidos(id) on delete set null,
  user_id uuid references auth.users(id) on delete cascade,
  email text not null,
  curso_nome text not null,
  nome text,
  cep text,
  logradouro text,
  numero text,
  complemento text,
  bairro text,
  cidade text,
  uf text,
  telefone text,
  confirmado_em timestamptz,
  criado_em timestamptz not null default now()
);
alter table enderecos_impresso enable row level security;
