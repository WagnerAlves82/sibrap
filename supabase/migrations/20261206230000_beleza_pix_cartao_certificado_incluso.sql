-- Extensão de Cílios: R$ 89,60 no PIX (promoção de Natal) e R$ 134,60 no cartão (produto próprio).
update produtos set preco_centavos = 8960 where slug = 'curso-extensao-de-cilios';

insert into produtos (nome, slug, tipo, ativo, curso_id, preco_centavos)
select 'Curso — Extensão de Cílios (cartão)', 'curso-extensao-de-cilios-cartao', tipo, true, curso_id, 13460
from produtos where slug = 'curso-extensao-de-cilios'
on conflict (slug) do update set preco_centavos = 13460, ativo = true;

-- Certificado online incluso na compra dos cursos de beleza (faltava o item do combo).
insert into produto_combo_itens (produto_combo_id, produto_item_id)
select c.id, i.id from produtos c join produtos i on i.slug = 'certificado-extensao-de-cilios'
where c.slug in ('curso-extensao-de-cilios', 'curso-extensao-de-cilios-cartao')
  and not exists (select 1 from produto_combo_itens x where x.produto_combo_id = c.id and x.produto_item_id = i.id);
insert into produto_combo_itens (produto_combo_id, produto_item_id)
select c.id, i.id from produtos c join produtos i on i.slug = 'certificado-alongamento-de-unhas'
where c.slug = 'curso-alongamento-de-unhas'
  and not exists (select 1 from produto_combo_itens x where x.produto_combo_id = c.id and x.produto_item_id = i.id);

-- Quem já comprou recebe o certificado incluso.
insert into acessos (user_id, produto_id, pedido_id)
select a.user_id, i.id, a.pedido_id
from acessos a
join produtos c on c.id = a.produto_id and c.slug in ('curso-extensao-de-cilios', 'curso-alongamento-de-unhas')
join produtos i on i.slug = 'certificado-' || substr(c.slug, 7)
on conflict (user_id, produto_id) do nothing;
