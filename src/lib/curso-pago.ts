// src/lib/curso-pago.ts
//
// Um curso é PAGO quando existe produto ativo 'curso-<slug>' ligado a ele
// (os demais são gratuitos; só o certificado é pago). A matrícula em curso
// pago é travada no banco (trigger matriculas_exigir_compra) e liberada ao
// aprovar o pagamento (trigger acessos_matricular_curso), já com o
// certificado online incluso.

import type { SupabaseClient } from "@supabase/supabase-js";

// preco_cartao_centavos: quando existe o produto 'curso-<slug>-cartao' (PIX promocional e cartão com preço cheio)
export type ProdutoCurso = { id: string; slug: string; nome: string; preco_centavos: number; preco_cartao_centavos: number | null };

export async function produtoDoCursoPago(supabase: SupabaseClient, cursoSlug: string): Promise<ProdutoCurso | null> {
  const { data } = await supabase
    .from("produtos")
    .select("id, slug, nome, preco_centavos")
    .in("slug", [`curso-${cursoSlug}`, `curso-${cursoSlug}-cartao`])
    .eq("ativo", true);
  const pix = (data ?? []).find((p) => p.slug === `curso-${cursoSlug}`);
  if (!pix) return null;
  const cartao = (data ?? []).find((p) => p.slug === `curso-${cursoSlug}-cartao`);
  return { ...pix, preco_cartao_centavos: cartao && cartao.preco_centavos !== pix.preco_centavos ? cartao.preco_centavos : null } as ProdutoCurso;
}

export function formatarReais(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Texto das parcelas: com preço de cartão próprio, "R$ 134,60 no cartão (3x de R$ 44,87)". */
export function textoCartaoCurso(p: ProdutoCurso, parcela: (c: number) => string): string {
  return p.preco_cartao_centavos ? `${formatarReais(p.preco_cartao_centavos)} no cartão (${parcela(p.preco_cartao_centavos)})` : parcela(p.preco_centavos);
}
