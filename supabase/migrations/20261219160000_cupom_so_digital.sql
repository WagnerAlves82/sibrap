-- Cupom de certificado vale só para o certificado DIGITAL (Wagner, 19/12/2026): o impresso tem custo de envio.
create or replace function public.percentual_cupom(p_cupom text, p_produto uuid)
returns numeric
language plpgsql
stable security definer
set search_path to 'public'
as $function$
declare v_pct numeric; v_escopo text; v_email text;
begin
  select percentual, escopo, email into v_pct, v_escopo, v_email from cupons
  where codigo = lower(trim(p_cupom)) and ativo
    and (valido_ate is null or valido_ate >= (now() at time zone 'America/Sao_Paulo')::date);
  if v_pct is null then raise exception 'Cupom inválido ou expirado'; end if;
  if v_email is not null and auth.uid() is not null
     and not exists (select 1 from auth.users where id = auth.uid() and lower(email) = lower(v_email)) then
    raise exception 'Cupom inválido ou expirado';
  end if;
  if v_escopo = 'certificados' then
    if not exists (select 1 from produtos where id = p_produto and slug like 'certificado-%' and slug not like 'certificado-impresso-%') then
      raise exception 'Este cupom vale só para o certificado digital';
    end if;
  elsif not cupom_vale_para_produto(p_produto) then
    raise exception 'Este cupom vale só para apostilas';
  end if;
  return v_pct;
end $function$;
