import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { EMISSOR } from "@/lib/emissor";
import { formaDePagamento } from "@/lib/entrega";
import { BotaoImprimir } from "./BotaoImprimir";

export const metadata: Metadata = { title: "Comprovante de compra", robots: { index: false } };

type Pedido = {
  id: string;
  criado_em: string;
  atualizado_em: string;
  valor_centavos: number;
  cupom: string | null;
  gateway_charge_id: string | null;
  produtos: { nome: string; preco_centavos: number } | null;
};
type Nota = { status: string; numero: string | null; chave_acesso: string | null; pdf_url: string | null };

// Comprovante no estilo cupom (05/12/2026). Imprimir/salvar em PDF pelo navegador.
export default async function ComprovantePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await criarClienteSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/minha-area/pedidos/${id}`)}`);

  const sb = supabase as unknown as SupabaseClient;
  const { data: pedido } = await sb
    .from("pedidos")
    .select("id, criado_em, atualizado_em, valor_centavos, cupom, gateway_charge_id, produtos(nome, preco_centavos)")
    .eq("id", id)
    .eq("user_id", user.id)
    .eq("status", "aprovado")
    .maybeSingle();
  if (!pedido) notFound();
  const p = pedido as unknown as Pedido;
  const { data: notaDb } = await sb.from("notas_fiscais").select("status, numero, chave_acesso, pdf_url").eq("pedido_id", id).maybeSingle();
  const nota = notaDb as Nota | null;

  const reais = (c: number) => (c / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  const cheio = p.produtos?.preco_centavos ?? p.valor_centavos;
  const desconto = Math.max(0, cheio - p.valor_centavos);
  const quando = new Date(p.atualizado_em).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "medium" });
  const nome = (user.user_metadata as { nome?: string } | undefined)?.nome ?? user.email;
  const Linha = ({ a, b, forte }: { a: string; b: string; forte?: boolean }) => (
    <div className={`flex justify-between gap-4 ${forte ? "font-bold" : ""}`}>
      <span>{a}</span>
      <span className="text-right">{b}</span>
    </div>
  );
  const Corte = () => <hr className="my-3 border-0 border-t border-dashed border-zinc-400" />;

  return (
    <div className="min-h-screen bg-surface-2 px-4 py-10 font-body print:bg-white print:py-0">
      <div className="mx-auto max-w-[400px]">
        <div className="mb-4 flex items-center justify-between print:hidden">
          <Link href="/minha-area/pedidos" className="text-sm text-[#516278] underline">
            ← Meus pedidos
          </Link>
          <BotaoImprimir />
        </div>
        <div className="border border-[#D7DEE6] bg-white px-6 py-7 font-mono text-[13px] leading-[19px] text-zinc-900 print:border-0">
          <div className="text-center">
            <strong>{EMISSOR.nome.toUpperCase()}</strong>
            <br />
            CNPJ: {EMISSOR.cnpj}
            <br />
            sibrap.tec.br
          </div>
          <Corte />
          <div className="text-center">
            <strong>COMPROVANTE DE COMPRA</strong>
            <br />
            Pedido nº {p.id.slice(0, 8).toUpperCase()}
          </div>
          <Corte />
          <Linha a="DESCRIÇÃO" b="VALOR" />
          <Linha a={p.produtos?.nome ?? "Serviço educacional"} b={reais(cheio)} />
          {desconto > 0 && <Linha a={`Desconto${p.cupom ? " (cupom)" : ""}`} b={`-${reais(desconto)}`} />}
          <Corte />
          <Linha a="TOTAL R$" b={reais(p.valor_centavos)} forte />
          <Linha a="Forma de pagamento" b={formaDePagamento(p.gateway_charge_id)} />
          <Linha a="Pago em" b={quando} />
          <Corte />
          <div>Cliente: {nome}</div>
          <Corte />
          <div className="text-center">
            <strong>NOTA FISCAL DE SERVIÇO (NFS-e)</strong>
            <br />
            {nota?.status === "emitida" ? (
              <>
                NFS-e nº {nota.numero}
                {nota.chave_acesso && (
                  <>
                    <br />
                    <span className="break-all">Chave: {nota.chave_acesso}</span>
                  </>
                )}
                {nota.pdf_url && (
                  <>
                    <br />
                    <a href={nota.pdf_url} target="_blank" rel="noopener" className="text-[#0B2A4A] underline">
                      Baixar PDF da NFS-e
                    </a>
                  </>
                )}
              </>
            ) : nota?.status === "cancelada" ? (
              "Nota cancelada"
            ) : (
              "Em emissão. Você recebe por e-mail."
            )}
          </div>
          <Corte />
          <div className="text-center text-[11.5px]">
            Este comprovante não substitui a nota fiscal.
            <br />
            Valide certificados em sibrap.tec.br/validar
          </div>
        </div>
      </div>
    </div>
  );
}
