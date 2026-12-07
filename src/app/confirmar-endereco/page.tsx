import type { Metadata } from "next";
import Link from "next/link";
import { CabecalhoSite, RodapeSite } from "@/components/site-chrome";
import { buscarEnderecoImpresso } from "@/lib/endereco-impresso";
import { confirmarEnderecoAction } from "./actions";

// sem border-radius (padrão visual do SIBRAP)
const CLASSE_INPUT =
  "w-full border border-[#C4CEDA] bg-white px-4 py-3 text-[15px] text-[#14213A] outline-none transition-colors placeholder:text-[#93A0AF] focus:border-brand focus:ring-2 focus:ring-brand/15";

export const metadata: Metadata = { title: "Confirmar endereço do certificado impresso", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

// Link enviado por e-mail a quem pagou o certificado impresso: o aluno informa ou corrige o endereço de entrega.
export default async function ConfirmarEnderecoPage({ searchParams }: { searchParams: Promise<{ t?: string; ok?: string; erro?: string }> }) {
  const { t, ok, erro } = await searchParams;
  const reg = await buscarEnderecoImpresso(t);
  const rotulo = "text-[13.5px] font-semibold text-[#14213A]";

  return (
    <div className="flex min-h-screen flex-col bg-surface-2 font-body">
      <CabecalhoSite />
      <main className="mx-auto w-full max-w-[560px] flex-1 px-6 py-14">
        {!reg ? (
          <>
            <h1 className="font-display text-2xl font-extrabold text-[#14213A]">Link inválido</h1>
            <p className="mt-2 text-[15px] text-[#516278]">
              Use o link do e-mail que você recebeu, ou fale com a gente em{" "}
              <Link href="/solicitacao" className="font-bold text-brand underline">Atendimento</Link>.
            </p>
          </>
        ) : ok ? (
          <>
            <h1 className="font-display text-2xl font-extrabold text-[#14213A]">Endereço confirmado!</h1>
            <p className="mt-2 text-[15px] text-[#516278]">
              Obrigado! Seu certificado impresso de <strong>{reg.curso_nome}</strong> será confeccionado e entregue em:
            </p>
            <p className="mt-4 border-l-4 border-[#B9862A] bg-white px-5 py-4 text-[15px] leading-relaxed text-[#14213A]">
              <strong>{reg.nome}</strong>
              <br />
              {reg.logradouro}, {reg.numero}
              {reg.complemento ? ` — ${reg.complemento}` : ""}
              <br />
              {reg.bairro} — {reg.cidade}/{reg.uf}
              <br />
              CEP {reg.cep} · Tel. {reg.telefone}
            </p>
            <p className="mt-4 text-[14px] text-[#516278]">Algo errado? É só preencher de novo pelo mesmo link do e-mail.</p>
          </>
        ) : (
          <>
            <h1 className="font-display text-2xl font-extrabold text-[#14213A]">Confirme o endereço de entrega</h1>
            <p className="mt-2 text-[15px] text-[#516278]">
              Você foi aprovado em <strong>{reg.curso_nome}</strong> e solicitou o certificado impresso, que será confeccionado e entregue na sua
              residência. Preencha o endereço abaixo.
            </p>
            {erro && (
              <p role="alert" className="mt-4 text-sm font-semibold text-[#B3261E]">
                Confira os campos: todos são obrigatórios, menos o complemento, e o CEP deve ter 8 números.
              </p>
            )}
            <form action={confirmarEnderecoAction} className="mt-6 flex flex-col gap-3">
              <input type="hidden" name="t" value={t} />
              <label htmlFor="nome" className={rotulo}>Nome de quem vai receber</label>
              <input id="nome" name="nome" defaultValue={reg.nome ?? ""} required minLength={5} autoComplete="name" className={CLASSE_INPUT} />
              <div className="grid grid-cols-2 gap-3">
                <input name="cep" defaultValue={reg.cep ?? ""} inputMode="numeric" placeholder="CEP" required pattern="\d{5}-?\d{3}" autoComplete="postal-code" className={CLASSE_INPUT} />
                <input name="telefone" type="tel" defaultValue={reg.telefone ?? ""} placeholder="Telefone p/ contato" required autoComplete="tel" className={CLASSE_INPUT} />
              </div>
              <input name="logradouro" defaultValue={reg.logradouro ?? ""} placeholder="Rua / Avenida" required autoComplete="address-line1" className={CLASSE_INPUT} />
              <div className="grid grid-cols-2 gap-3">
                <input name="numero" defaultValue={reg.numero ?? ""} placeholder="Número (ou S/N)" required className={CLASSE_INPUT} />
                <input name="complemento" defaultValue={reg.complemento ?? ""} placeholder="Complemento / referência" className={CLASSE_INPUT} />
              </div>
              <input name="bairro" defaultValue={reg.bairro ?? ""} placeholder="Bairro" required className={CLASSE_INPUT} />
              <div className="grid grid-cols-[1fr_90px] gap-3">
                <input name="cidade" defaultValue={reg.cidade ?? ""} placeholder="Cidade" required autoComplete="address-level2" className={CLASSE_INPUT} />
                <input name="uf" defaultValue={reg.uf ?? ""} placeholder="UF" required minLength={2} maxLength={2} autoComplete="address-level1" className={CLASSE_INPUT} />
              </div>
              <button type="submit" className="mt-2 w-full bg-accent px-5 py-3 text-[15px] font-bold text-accent-ink transition-colors hover:brightness-105">
                Confirmar meu endereço
              </button>
            </form>
          </>
        )}
      </main>
      <RodapeSite />
    </div>
  );
}
