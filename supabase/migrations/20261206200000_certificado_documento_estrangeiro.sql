-- Certificado para quem conclui em qualquer país (Wagner, 06/12/2026 — curso Teologia para Capelania Cristã).
-- Brasil continua com CPF obrigatório. Outros países: país (ISO-2) + tipo e número de um documento oficial
-- (Bilhete de Identidade, Cartão de Cidadão, NIF, NUIT, passaporte...). Hash dos certificados brasileiros não muda.

alter table public.certificados
  add column if not exists pais text not null default 'BR',
  add column if not exists doc_tipo text,
  add column if not exists doc_numero text;

alter table public.certificados drop constraint if exists certificados_documento_chk;
alter table public.certificados add constraint certificados_documento_chk check (
  pais ~ '^[A-Z]{2}$'
  and (pais = 'BR' or (doc_tipo is not null and doc_numero ~ '^[A-Z0-9]{4,20}$'))
);

-- Hash: para estrangeiros o documento entra no lugar do CPF (CPF nulo → "PAIS:TIPO:NUMERO").
create or replace function public.certificado_documento_hash(p_cpf text, p_pais text, p_tipo text, p_numero text)
 returns text language sql immutable set search_path to 'public'
as $$ select coalesce(p_cpf, case when p_numero is null then null else p_pais || ':' || p_tipo || ':' || p_numero end) $$;

create or replace function public.certificados_preencher_hash()
 returns trigger language plpgsql set search_path to 'public'
as $function$
begin
  new.hash_conferencia := certificado_hash(new.codigo, new.nome_completo,
    certificado_documento_hash(new.cpf, new.pais, new.doc_tipo, new.doc_numero),
    new.curso_id, new.carga_horaria_horas, new.emitido_em);
  return new;
end $function$;

create or replace function public.certificados_aplicar_ajuste()
 returns trigger language plpgsql security definer set search_path to 'public'
as $function$
declare a record; v_etapas boolean; v_carga integer;
begin
  select * into a from certificados_ajustes where user_id = new.user_id and curso_id = new.curso_id;
  if not found then return new; end if;
  if nullif(btrim(coalesce(a.nome_completo, '')), '') is not null then new.nome_completo := btrim(a.nome_completo); end if;
  if a.cpf ~ '^[0-9]{11}$' then new.cpf := a.cpf; end if;
  -- período: qualquer curso; nos cursos por etapas, só no de 60 h e na carga completa (Wagner, 17/11/2026)
  select certificado_por_etapas, carga_horaria_horas into v_etapas, v_carga from cursos where id = new.curso_id;
  if a.data_inicio is not null and a.data_conclusao is not null
     and (not coalesce(v_etapas, false) or new.carga_horaria_horas = v_carga or new.carga_horaria_horas = 60) then
    new.data_inicio := a.data_inicio;
    new.data_conclusao := a.data_conclusao;
  end if;
  new.hash_conferencia := certificado_hash(new.codigo, new.nome_completo,
    certificado_documento_hash(new.cpf, new.pais, new.doc_tipo, new.doc_numero),
    new.curso_id, new.carga_horaria_horas, new.emitido_em);
  return new;
end $function$;

-- Emissão: troca a assinatura (uuid, text, text) por uma com país e documento (padrões mantêm o uso antigo).
drop function if exists public.emitir_certificado(uuid, text, text);
create function public.emitir_certificado(
  p_curso_id uuid, p_nome text, p_cpf text default null,
  p_pais text default 'BR', p_doc_tipo text default null, p_doc_numero text default null)
 returns text
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare
  v_user uuid := auth.uid();
  v_nome text := btrim(coalesce(p_nome, ''));
  v_pais text := upper(btrim(coalesce(nullif(p_pais, ''), 'BR')));
  v_cpf text := regexp_replace(coalesce(p_cpf, ''), '[^0-9]', '', 'g');
  v_tipo text := nullif(btrim(coalesce(p_doc_tipo, '')), '');
  v_doc text := upper(regexp_replace(coalesce(p_doc_numero, ''), '[^A-Za-z0-9]', '', 'g'));
  v_codigo text; v_hex text;
  v_horas integer; v_min integer; v_melhor numeric; v_forma text; v_isencao boolean; v_comprado integer;
  v_etapas boolean; v_liberadas integer; v_menor integer; v_gratuito boolean;
begin
  if v_user is null then raise exception 'Não autenticado'; end if;
  select codigo into v_codigo from certificados where user_id = v_user and curso_id = p_curso_id;
  if v_codigo is not null then return v_codigo; end if;
  if length(v_nome) < 5 or position(' ' in v_nome) = 0 then
    raise exception 'Digite seu nome completo, como deve aparecer no certificado';
  end if;
  if v_pais !~ '^[A-Z]{2}$' then raise exception 'País inválido'; end if;
  if v_pais = 'BR' then
    if v_cpf !~ '^[0-9]{11}$' then raise exception 'CPF inválido'; end if;
    v_tipo := null; v_doc := null;
  else
    v_cpf := null;
    if v_tipo is null or length(v_tipo) > 40 then raise exception 'Escolha o tipo de documento'; end if;
    if v_doc !~ '^[A-Z0-9]{4,20}$' then raise exception 'Número do documento inválido'; end if;
  end if;
  select carga_horaria_horas, nota_minima, permite_isencao_cadunico, certificado_por_etapas, certificado_gratuito
    into v_horas, v_min, v_isencao, v_etapas, v_gratuito from cursos where id = p_curso_id;
  if v_horas is null then raise exception 'Curso não encontrado'; end if;
  if not exists (select 1 from matriculas where user_id = v_user and curso_id = p_curso_id) then
    raise exception 'Você não está matriculado neste curso';
  end if;
  if v_etapas then
    v_liberadas := horas_liberadas_certificado(v_user, p_curso_id);
    if v_liberadas = 0 then
      select min(certificado_horas) into v_menor from produtos
        where curso_id = p_curso_id and certificado_horas is not null and certificado_requer_horas is null;
      raise exception 'Conclua % aulas e o questionário da primeira etapa para emitir o certificado',
        aulas_exigidas_certificado(p_curso_id, coalesce(v_menor, v_horas));
    end if;
  else
    if not curso_pronto_para_prova(v_user, p_curso_id) then
      raise exception 'Conclua todas as aulas antes de emitir o certificado';
    end if;
    select max(nota) into v_melhor from tentativas_quiz
    where user_id = v_user and curso_id = p_curso_id and finalizado_em is not null and etapa_horas is null;
    if v_melhor is null or v_melhor < v_min then
      raise exception 'Você precisa de nota mínima % na prova final', v_min;
    end if;
  end if;
  v_comprado := horas_certificado(v_user, p_curso_id);
  if v_gratuito then
    v_forma := 'gratuito';
    if v_etapas then v_horas := least(v_horas, v_liberadas); end if;
  elsif exists (select 1 from comprovantes_cadunico where user_id = v_user and status = 'aprovado'
             and (curso_id = p_curso_id or (curso_id is null and v_isencao))) then
    v_forma := 'gratuito_cadunico';
    if v_etapas then v_horas := least(v_horas, v_liberadas); end if;
  elsif v_comprado is not null then
    v_forma := 'pago';
    v_horas := least(v_comprado, v_horas);
    if v_etapas then v_horas := least(v_horas, v_liberadas); end if;
  else
    raise exception 'Certificado disponível após o pagamento ou a aprovação da isenção';
  end if;
  v_hex := upper(replace(gen_random_uuid()::text, '-', ''));
  v_codigo := 'SIB-' || substr(v_hex, 1, 4) || '-' || substr(v_hex, 5, 4) || '-' || substr(v_hex, 9, 4);
  insert into certificados (codigo, user_id, curso_id, nome_completo, cpf, pais, doc_tipo, doc_numero, carga_horaria_horas, forma)
  values (v_codigo, v_user, p_curso_id, v_nome, v_cpf, v_pais, v_tipo, v_doc, v_horas, v_forma);
  return v_codigo;
end $function$;

revoke execute on function public.emitir_certificado(uuid, text, text, text, text, text) from public, anon;
grant execute on function public.emitir_certificado(uuid, text, text, text, text, text) to authenticated;

-- Validação pública: além do CPF mascarado, devolve o rótulo e o número mascarado do documento estrangeiro.
drop function if exists public.validar_certificado(text);
create function public.validar_certificado(p_codigo text)
 returns table(nome_completo text, cpf_mascarado text, curso_nome text, curso_slug text, carga_horaria_horas integer,
   emitido_em timestamp with time zone, assinado_aluno_em timestamp with time zone, assinado_instituicao_em timestamp with time zone,
   hash_conferencia text, data_inicio date, data_conclusao date, pais text, doc_tipo text, doc_mascarado text)
 language sql stable security definer set search_path to 'public'
as $function$
  select
    c.nome_completo,
    case when c.cpf is null then null else substr(c.cpf,1,3) || '.***.***-' || substr(c.cpf,10,2) end,
    cu.nome, cu.slug, c.carga_horaria_horas, c.emitido_em,
    c.assinado_aluno_em, c.assinado_instituicao_em, c.hash_conferencia,
    c.data_inicio, c.data_conclusao,
    c.pais, c.doc_tipo,
    case when c.doc_numero is null then null
         else repeat('*', greatest(length(c.doc_numero) - 4, 2)) || right(c.doc_numero, 4) end
  from certificados c join cursos cu on cu.id = c.curso_id
  where c.codigo = upper(btrim(p_codigo));
$function$;
grant execute on function public.validar_certificado(text) to anon, authenticated;
