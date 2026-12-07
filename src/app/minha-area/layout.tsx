import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { RastrearCompras, type CompraRecente } from "@/components/rastrear-compras";
import { ConviteRedes } from "@/components/siga-redes";

const tresDiasAtras = () => new Date(Date.now() - 3 * 86_400_000).toISOString();

// Toda página da área do aluno confere as compras aprovadas dos últimos
// 3 dias, para a conversão sair mesmo quando a pessoa não ficou na tela do PIX.
export default async function MinhaAreaLayout({ children }: { children: React.ReactNode }) {
  const supabase = await criarClienteSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let compras: CompraRecente[] = [];
  if (user) {
    const { data } = await supabase
      .from("pedidos")
      .select("id, valor_centavos, produtos(slug, nome)")
      .eq("user_id", user.id)
      .eq("status", "aprovado")
      .gte("atualizado_em", tresDiasAtras());
    compras = (data ?? []).map((p) => ({
      pedidoId: p.id,
      valorCentavos: p.valor_centavos,
      itemId: p.produtos?.slug ?? "produto",
      itemNome: p.produtos?.nome ?? "Produto",
    }));
  }

  // convite para seguir as redes: em destaque logo após a compra ou nos 3 primeiros dias de cadastro
  // eslint-disable-next-line react-hooks/purity -- layout dinâmico da área do aluno: a hora atual é lida a cada acesso
  const contaNova = user ? new Date(user.created_at).getTime() > Date.now() - 3 * 86_400_000 : false;
  const origemRedes = compras.length > 0 ? "pos-compra" : contaNova ? "pos-cadastro" : "minha-area";

  return (
    <>
      {children}
      {compras.length > 0 && <RastrearCompras compras={compras} />}
      {user && <ConviteRedes origem={origemRedes} destaque={origemRedes !== "minha-area"} />}
    </>
  );
}
