import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ADMIN_COOKIE_NAME } from "@/lib/admin-auth";
import { sessaoAdminValida } from "@/lib/admin-sessao";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { mudarStatusNota, registrarNotaEmitida } from "./actions";

export const dynamic = "force-dynamic";

type Nota = {
  id: string;
  pedido_id: string;
  status: string;
  valor_centavos: number;
  discriminacao: string | null;
  tomador_tipo: string;
  tomador_documento: string | null;
  tomador_nome: string | null;
  tomador_email: string | null;
  numero: string | null;
  chave_acesso: string | null;
  pdf_url: string | null;
  erro: string | null;
  criado_em: string;
};

const STATUS = [
  { valor: "pendente", rotulo: "A emitir", cor: "bg-amber-100 text-amber-900" },
  { valor: "erro", rotulo: "Com erro", cor: "bg-red-100 text-red-800" },
  { valor: "emitida", rotulo: "Emitidas", cor: "bg-emerald-100 text-emerald-900" },
  { valor: "cancelada", rotulo: "Canceladas", cor: "bg-zinc-200 text-zinc-700" },
];
// Estimativa para acompanhar o caixa (Lucro Presumido, serviços). O valor real é o do contador.
const ALIQUOTA_ESTIMADA = 0.1433; // ISS 3% + PIS 0,65% + Cofins 3% + IRPJ 4,8% + CSLL 2,88%

// Notas fiscais de serviço (05/12/2026). Fase 1: a nota é emitida no Emissor Nacional/prefeitura
// e registrada aqui (número, chave, PDF); o aluno recebe por e-mail. Fase 2: emissão automática pela API.
export default async function AdminNotasPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const cookieStore = await cookies();
  if (!(await sessaoAdminValida(cookieStore.get(ADMIN_COOKIE_NAME)?.value))) redirect("/admin/login");
  const { status } = await searchParams;
  const filtro = STATUS.some((s) => s.valor === status) ? status! : "pendente";

  const admin = criarClienteSupabaseAdmin() as unknown as SupabaseClient;
  const inicioMes = new Date(new Date().toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" }).slice(0, 7) + "-01T00:00:00-03:00").toISOString();
  const [{ data, error }, { data: mes }] = await Promise.all([
    admin.from("notas_fiscais").select("*").eq("status", filtro).order("criado_em", { ascending: filtro === "pendente" }).limit(300),
    admin.from("notas_fiscais").select("status, valor_centavos").gte("criado_em", inicioMes),
  ]);
  const lista = (data ?? []) as Nota[];
  const doMes = (mes ?? []) as { status: string; valor_centavos: number }[];
  const conta = (s: string) => doMes.filter((n) => n.status === s).length;
  const faturado = doMes.filter((n) => n.status !== "cancelada").reduce((t, n) => t + n.valor_centavos, 0);
  const reais = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const quando = (d: string) => new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
  const campo = "border border-zinc-300 px-2 py-1.5 text-sm";

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/admin" className="text-sm text-zinc-500 underline hover:text-zinc-700">
          ← Painel
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-zinc-900">Notas fiscais (NFS-e)</h1>
        <p className="mb-5 text-sm text-zinc-500">
          Cada venda aprovada entra aqui como &quot;A emitir&quot;. Emita no Emissor Nacional (gov.br/nfse) e registre o número: o aluno recebe a nota por e-mail.
        </p>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            [String(conta("pendente")), "A emitir no mês"],
            [String(conta("emitida")), "Emitidas no mês"],
            [reais(faturado), "Faturamento do mês"],
            [`≈ ${reais(Math.round(faturado * ALIQUOTA_ESTIMADA))}`, "Impostos estimados (≈14%)"],
          ].map(([v, r]) => (
            <div key={r} className="border border-zinc-200 bg-white px-4 py-3">
              <div className="text-xl font-bold text-zinc-900">{v}</div>
              <div className="text-xs text-zinc-500">{r}</div>
            </div>
          ))}
        </div>

        <nav className="mb-6 flex flex-wrap gap-2 text-sm">
          {STATUS.map((s) => (
            <Link
              key={s.valor}
              href={`/admin/notas?status=${s.valor}`}
              className={`border px-3 py-1.5 ${filtro === s.valor ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 bg-white text-zinc-700"}`}
            >
              {s.rotulo}
            </Link>
          ))}
        </nav>

        {error && <p className="bg-red-50 p-4 text-sm text-red-700">Erro ao carregar: {error.message}</p>}
        {!error && lista.length === 0 && <p className="text-sm text-zinc-500">Nenhuma nota aqui.</p>}

        <div className="flex flex-col gap-3">
          {lista.map((n) => (
            <article key={n.id} className="border border-zinc-200 bg-white p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm">
                  <b className="text-zinc-900">{n.discriminacao}</b> · {reais(n.valor_centavos)}
                  <div className="text-zinc-500">
                    Pedido {n.pedido_id.slice(0, 8).toUpperCase()} · {quando(n.criado_em)} · {n.tomador_nome ?? "sem nome"} · {n.tomador_email}
                    {n.tomador_documento && ` · ${n.tomador_tipo.toUpperCase()} ${n.tomador_documento}`}
                  </div>
                  {n.erro && <div className="mt-1 text-red-700">Erro: {n.erro}</div>}
                </div>
                {n.status === "emitida" && (
                  <div className="text-sm text-emerald-800">
                    NFS-e nº {n.numero}
                    {n.pdf_url && (
                      <>
                        {" "}·{" "}
                        <a href={n.pdf_url} target="_blank" rel="noopener" className="underline">
                          PDF
                        </a>
                      </>
                    )}
                  </div>
                )}
              </div>

              {(n.status === "pendente" || n.status === "erro") && (
                <form action={registrarNotaEmitida} className="mt-3 flex flex-wrap items-center gap-2">
                  <input type="hidden" name="id" value={n.id} />
                  <input name="numero" required placeholder="Nº da NFS-e" className={`${campo} w-28`} />
                  <input name="chave_acesso" placeholder="Chave de acesso" className={`${campo} w-56`} />
                  <input name="pdf_url" placeholder="Link do PDF (https://…)" className={`${campo} w-56`} />
                  <input name="tomador_documento" placeholder="CPF/CNPJ (opcional)" defaultValue={n.tomador_documento ?? ""} className={`${campo} w-40`} />
                  <label className="flex items-center gap-1 text-sm text-zinc-600">
                    <input type="checkbox" name="avisar" defaultChecked /> avisar o aluno
                  </label>
                  <button type="submit" className="bg-zinc-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-zinc-700">
                    Registrar emitida
                  </button>
                </form>
              )}

              <form action={mudarStatusNota} className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <input type="hidden" name="id" value={n.id} />
                <select name="status" defaultValue={n.status === "emitida" ? "cancelada" : n.status} className="border border-zinc-300 bg-white px-2 py-1">
                  <option value="pendente">A emitir</option>
                  <option value="erro">Com erro</option>
                  <option value="cancelada">Cancelada</option>
                </select>
                <input name="erro" placeholder="Motivo (opcional)" defaultValue={n.erro ?? ""} className="border border-zinc-300 px-2 py-1" />
                <button type="submit" className="text-zinc-600 underline hover:text-zinc-900">
                  Mudar status
                </button>
              </form>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
