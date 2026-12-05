import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { CabecalhoSite } from "@/components/site-chrome";

export const metadata: Metadata = { title: "Meus pedidos", robots: { index: false } };

type Linha = { id: string; criado_em: string; valor_centavos: number; produtos: { nome: string } | null };

// Meus pedidos (05/12/2026): compras aprovadas, com comprovante e nota fiscal.
export default async function PedidosPage() {
  const supabase = await criarClienteSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=%2Fminha-area%2Fpedidos");

  const sb = supabase as unknown as SupabaseClient;
  const [{ data: pedidos }, { data: notas }] = await Promise.all([
    sb.from("pedidos").select("id, criado_em, valor_centavos, produtos(nome)").eq("user_id", user.id).eq("status", "aprovado").gt("valor_centavos", 0).order("criado_em", { ascending: false }),
    sb.from("notas_fiscais").select("pedido_id, status, numero, pdf_url").eq("user_id", user.id),
  ]);
  const nota = new Map((notas ?? []).map((n) => [n.pedido_id as string, n]));
  const lista = (pedidos ?? []) as unknown as Linha[];
  const reais = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="flex min-h-screen flex-col bg-surface-2 font-body">
      <CabecalhoSite aluno logado />
      <main className="mx-auto w-full max-w-[900px] flex-1 px-6 py-10">
        <h1 className="font-display text-3xl font-extrabold text-[#14213A]">Meus pedidos</h1>
        <p className="mb-8 mt-1 text-[15px] text-[#516278]">Comprovantes e notas fiscais das suas compras.</p>
        {lista.length === 0 ? (
          <p className="text-[#516278]">Você ainda não tem compras.</p>
        ) : (
          <ul className="divide-y divide-[#D7DEE6] border border-[#D7DEE6] bg-white">
            {lista.map((p) => {
              const n = nota.get(p.id);
              return (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <div className="font-semibold text-[#14213A]">{p.produtos?.nome ?? "Pedido"}</div>
                    <div className="text-sm text-[#516278]">
                      {new Date(p.criado_em).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })} · {reais(p.valor_centavos)} ·{" "}
                      {n?.status === "emitida" ? `NFS-e nº ${n.numero}` : "nota fiscal em emissão"}
                    </div>
                  </div>
                  <Link href={`/minha-area/pedidos/${p.id}`} className="border border-[#D7DEE6] px-4 py-2 text-sm font-semibold text-[#14213A] no-underline hover:border-[#B9862A]">
                    Ver comprovante
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
