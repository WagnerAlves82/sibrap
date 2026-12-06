"use client";

import { nomeProprio } from "@/lib/nome-proprio";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/alert";
import { EscolherPagamento } from "@/components/escolher-pagamento";
import type { DadosCartaoCompra } from "@/components/cartao-transparente";
import { CLASSE_INPUT } from "@/components/auth-shell";
import { formatarCpf } from "@/lib/cpf";
import { PAISES_CERTIFICADO, TIPOS_DOCUMENTO } from "@/lib/documentos-pais";
import {
  conferirCupomCertificadoAction,
  cupomPessoalCertificadoAction,
  criarPagamentoCertificadoAction,
  emitirCertificadoAction,
  enviarComprovanteAction,
  type EstadoComprovante,
  type EstadoEmissao,
} from "./actions";

const BOTAO =
  "w-full rounded-lg bg-accent px-5 py-3 text-[15px] font-bold text-accent-ink transition-colors hover:brightness-105 disabled:opacity-60";

// Reduz fotos de celular (muitas passam de 4 MB) antes de enviar
async function comprimirImagem(arquivo: File): Promise<File> {
  const bitmap = await createImageBitmap(arquivo);
  const escala = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  const ctx = canvas.getContext("2d");
  if (!ctx) return arquivo;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.8));
  if (!blob) return arquivo;
  return new File([blob], arquivo.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
}

export function FormComprovante() {
  const [estado, action, pending] = useActionState<EstadoComprovante, FormData>(
    enviarComprovanteAction,
    null
  );
  const [preparando, setPreparando] = useState(false);

  async function aoEnviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("arquivo") as HTMLInputElement;
    let arquivo = input.files?.[0];
    if (!arquivo) return;
    setPreparando(true);
    try {
      if (arquivo.type.startsWith("image/")) arquivo = await comprimirImagem(arquivo);
    } catch {
      // segue com o arquivo original
    }
    setPreparando(false);
    const dados = new FormData();
    dados.set("arquivo", arquivo);
    startTransition(() => action(dados));
  }

  if (estado?.ok) {
    return (
      <Alert variant="sucesso" claro className="text-sm">
        Comprovante enviado! Nossa equipe vai conferir e o resultado aparece
        aqui nesta página.
      </Alert>
    );
  }

  return (
    <form onSubmit={aoEnviar} className="flex flex-col gap-3">
      <label htmlFor="arquivo" className="text-[13.5px] font-semibold text-[#14213A]">
        Comprovante de inscrição no CadÚnico (PDF, JPG ou PNG)
      </label>
      <input
        id="arquivo"
        name="arquivo"
        type="file"
        accept="application/pdf,image/jpeg,image/png"
        required
        className="block w-full text-[13.5px] text-[#516278] file:mr-3 file:rounded-lg file:border-0 file:bg-brand file:px-4 file:py-2.5 file:text-[13.5px] file:font-bold file:text-white hover:file:brightness-110"
      />
      <button type="submit" disabled={pending || preparando} className={BOTAO}>
        {preparando ? "Preparando arquivo..." : pending ? "Enviando..." : "Enviar comprovante"}
      </button>
      {estado?.erro && (
        <p role="alert" className="text-sm text-[#B3261E]">
          {estado.erro}
        </p>
      )}
      <p className="text-[12px] leading-relaxed text-[#93A0AF]">
        Usamos o documento apenas para confirmar sua inscrição e o apagamos
        assim que a análise termina.
      </p>
    </form>
  );
}

export function PagamentoCertificado({
  cursoSlug,
  formato = "online",
  cartao = null,
  valorCentavos,
  produtoSlug,
  rotulo = "Comprar certificado",
}: {
  cursoSlug: string;
  formato?: "online" | "impresso";
  cartao?: DadosCartaoCompra | null;
  valorCentavos: number;
  produtoSlug?: string;
  rotulo?: string;
}) {
  const router = useRouter();
  const [cupomAberto, setCupomAberto] = useState(false);
  const [codigo, setCodigo] = useState("");
  const [cupom, setCupom] = useState<{ codigo: string; valorCentavos: number; soPix?: boolean } | null>(null);
  const [erroCupom, setErroCupom] = useState("");
  const [conferindo, setConferindo] = useState(false);
  const valor = cupom?.valorCentavos ?? valorCentavos;
  const real = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  // desconto pessoal: se houver cupom ligado ao e-mail do aluno, ele já aparece aplicado
  useEffect(() => {
    let ativo = true;
    cupomPessoalCertificadoAction(cursoSlug, formato, produtoSlug).then((r) => {
      if (ativo && r) setCupom((atual) => atual ?? r);
    });
    return () => {
      ativo = false;
    };
  }, [cursoSlug, formato, produtoSlug]);

  async function aplicarCupom() {
    setConferindo(true);
    setErroCupom("");
    const r = await conferirCupomCertificadoAction(cursoSlug, formato, produtoSlug, codigo);
    setConferindo(false);
    if ("erro" in r) {
      setCupom(null);
      setErroCupom(r.erro);
    } else setCupom(r);
  }

  return (
    <div>
      {cupom ? (
        <p className="mb-2 border border-[#A9D7CC] bg-[#EAF6F2] px-3 py-2 text-[13.5px] text-[#0B5A4D]">
          Cupom <strong className="uppercase">{cupom.codigo}</strong> aplicado: de <s>{real(valorCentavos)}</s> por{" "}
          <strong>{real(cupom.valorCentavos)}</strong>{cupom.soPix ? " no PIX" : ""}.{" "}
          <button type="button" onClick={() => setCupom(null)} className="underline">
            Remover
          </button>
        </p>
      ) : cupomAberto ? (
        <div className="mb-2">
          <div className="flex gap-2">
            <input
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && codigo.trim() && void aplicarCupom()}
              placeholder="Digite o cupom"
              maxLength={40}
              autoCapitalize="characters"
              className="min-w-0 flex-1 border border-[#C5CFDA] bg-white px-3 py-2 text-[14px] uppercase text-[#14213A] focus:border-brand focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void aplicarCupom()}
              disabled={conferindo || !codigo.trim()}
              className="bg-brand px-4 text-[13.5px] font-bold text-white disabled:opacity-50"
            >
              {conferindo ? "..." : "Aplicar"}
            </button>
          </div>
          {erroCupom && <p className="mt-1 text-[12.5px] text-[#B42318]">{erroCupom}</p>}
        </div>
      ) : (
        <button type="button" onClick={() => setCupomAberto(true)} className="mb-2 text-[13px] font-bold text-brand underline">
          Tenho um cupom de desconto
        </button>
      )}
      <EscolherPagamento
        key={cupom?.codigo ?? "sem-cupom"}
        valorCentavos={valor}
        valorCartaoCentavos={cupom?.soPix ? valorCentavos : undefined}
        rotuloComprar={cupom ? `${rotulo} por ${real(valor)}${cupom.soPix ? " no PIX" : ""}` : rotulo}
        criarPix={() => criarPagamentoCertificadoAction(cursoSlug, formato, produtoSlug, cupom?.codigo)}
        conversaoAds
        cartao={cartao ? { ...cartao, cupom: cupom?.soPix ? undefined : cupom?.codigo } : cartao}
        aoAprovar={() => router.refresh()}
      />
    </div>
  );
}

export type OpcaoCarga = {
  slug: string;
  horas: number;
  precoCentavos: number;
  rotulo: string;
  detalhe?: string;
  cartao: DadosCartaoCompra | null;
};

// Escolha da carga horária do certificado (ou do upgrade) antes de pagar; o curso é o mesmo para todos.
export function EscolherCarga({
  cursoSlug,
  opcoes,
  rotuloComprar,
  inicial,
}: {
  cursoSlug: string;
  opcoes: OpcaoCarga[];
  rotuloComprar: string;
  inicial?: string;
}) {
  const [escolhida, setEscolhida] = useState(
    opcoes.some((o) => o.slug === inicial) ? inicial : opcoes[opcoes.length - 1]?.slug,
  );
  const opcao = opcoes.find((o) => o.slug === escolhida) ?? opcoes[0];
  if (!opcao) return null;
  return (
    <div className="flex flex-col gap-3">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-[13.5px] font-semibold text-[#14213A]">Carga horária no certificado</legend>
        {opcoes.map((o) => (
          <label
            key={o.slug}
            className={`flex cursor-pointer items-center gap-3 border-2 px-4 py-3 ${o.slug === opcao.slug ? "border-brand bg-[#F6F9FC]" : "border-[#D7DEE6] bg-white hover:border-brand"}`}
          >
            <input type="radio" name="carga" value={o.slug} checked={o.slug === opcao.slug} onChange={() => setEscolhida(o.slug)} className="accent-brand" />
            <span className="flex-1">
              <span className="block text-[15.5px] font-bold text-[#14213A]">{o.rotulo}</span>
              {o.detalhe && <span className="block text-[12.5px] text-[#516278]">{o.detalhe}</span>}
            </span>
            <span className="font-data text-[16px] font-semibold text-[#14213A]">
              {(o.precoCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </span>
          </label>
        ))}
      </fieldset>
      <PagamentoCertificado
        key={opcao.slug}
        cursoSlug={cursoSlug}
        produtoSlug={opcao.slug}
        valorCentavos={opcao.precoCentavos}
        cartao={opcao.cartao}
        rotulo={rotuloComprar}
      />
    </div>
  );
}

// Só dígitos, formatado como 00000-000.
function formatarCep(valor: string): string {
  const digitos = valor.replace(/\D/g, "").slice(0, 8);
  return digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos;
}

export function FormEmitir({
  cursoId,
  nomeSugerido,
  formato = "online",
}: {
  cursoId: string;
  nomeSugerido: string;
  formato?: "online" | "impresso";
}) {
  const [estado, action, pending] = useActionState<EstadoEmissao, FormData>(
    emitirCertificadoAction,
    null
  );
  const [cpf, setCpf] = useState("");
  const [cep, setCep] = useState("");
  const [pais, setPais] = useState("BR");
  const brasil = pais === "BR";

  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="curso_id" value={cursoId} />
      <input type="hidden" name="formato" value={formato} />
      <label htmlFor="nome" className="text-[13.5px] font-semibold text-[#14213A]">
        Seu nome completo, como deve aparecer no certificado
      </label>
      <input
        id="nome"
        name="nome"
        type="text"
        defaultValue={nomeProprio(nomeSugerido)}
        onBlur={(e) => {
          e.currentTarget.value = nomeProprio(e.currentTarget.value);
        }}
        required
        minLength={5}
        autoComplete="name"
        className={CLASSE_INPUT}
      />
      <label htmlFor="pais" className="text-[13.5px] font-semibold text-[#14213A]">
        País onde você mora
      </label>
      <select
        id="pais"
        name="pais"
        value={pais}
        onChange={(e) => setPais(e.target.value)}
        className={CLASSE_INPUT}
      >
        {PAISES_CERTIFICADO.map((p) => (
          <option key={p.codigo} value={p.codigo}>
            {p.nome}
          </option>
        ))}
      </select>
      {brasil ? (
        <>
          <label htmlFor="cpf" className="text-[13.5px] font-semibold text-[#14213A]">
            Seu CPF
          </label>
          <input
            id="cpf"
            name="cpf"
            type="text"
            inputMode="numeric"
            value={cpf}
            onChange={(e) => setCpf(formatarCpf(e.target.value))}
            placeholder="000.000.000-00"
            required
            minLength={14}
            maxLength={14}
            autoComplete="off"
            className={CLASSE_INPUT}
          />
        </>
      ) : (
        <>
          <label htmlFor="doc_tipo" className="text-[13.5px] font-semibold text-[#14213A]">
            Documento oficial
          </label>
          <select id="doc_tipo" name="doc_tipo" required defaultValue="" className={CLASSE_INPUT}>
            <option value="" disabled>
              Escolha o tipo de documento
            </option>
            {TIPOS_DOCUMENTO.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            id="doc_numero"
            name="doc_numero"
            type="text"
            placeholder="Número do documento"
            required
            minLength={4}
            maxLength={24}
            autoComplete="off"
            className={CLASSE_INPUT}
          />
        </>
      )}

      {formato === "impresso" && (
        <>
          <p className="mt-2 text-[13.5px] font-semibold text-[#14213A]">
            Endereço de entrega
          </p>
          <div className="grid grid-cols-2 gap-3">
            <input
              name="cep"
              type="text"
              inputMode="numeric"
              value={cep}
              onChange={(e) => setCep(formatarCep(e.target.value))}
              placeholder="CEP"
              required
              minLength={9}
              maxLength={9}
              className={CLASSE_INPUT}
            />
            <input name="telefone" type="tel" placeholder="Telefone p/ contato" required className={CLASSE_INPUT} />
          </div>
          <input name="logradouro" type="text" placeholder="Rua / Avenida" required className={CLASSE_INPUT} />
          <div className="grid grid-cols-2 gap-3">
            <input name="numero" type="text" placeholder="Número" required className={CLASSE_INPUT} />
            <input name="complemento" type="text" placeholder="Complemento (opcional)" className={CLASSE_INPUT} />
          </div>
          <input name="bairro" type="text" placeholder="Bairro" required className={CLASSE_INPUT} />
          <div className="grid grid-cols-[1fr_90px] gap-3">
            <input name="cidade" type="text" placeholder="Cidade" required className={CLASSE_INPUT} />
            <input name="uf" type="text" placeholder="UF" required maxLength={2} className={CLASSE_INPUT} />
          </div>
        </>
      )}

      <p className="text-[12px] text-[#93A0AF]">
        Usamos o {brasil ? "CPF" : "documento"} só para identificação no certificado — ele aparece parcialmente oculto na
        versão pública.
        Confira com atenção: depois de emitido, o certificado não pode ser alterado.
      </p>
      <label className="flex items-start gap-3 border border-[#D7DEE6] bg-[#F7F9FC] p-3 text-[13.5px] leading-snug text-[#14213A]">
        <input type="checkbox" name="aceite" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#0B2A4A]" />
        <span>
          Declaro que meus dados estão corretos e <strong>assino eletronicamente</strong> este certificado (assinatura eletrônica simples,
          Lei 14.063/2020). A data e a hora ficam registradas e podem ser conferidas na validação.
        </span>
      </label>
      <button type="submit" disabled={pending} className={BOTAO}>
        {pending ? "Emitindo..." : "Emitir meu certificado"}
      </button>
      {estado?.erro && (
        <p role="alert" className="text-sm text-[#B3261E]">
          {estado.erro}
        </p>
      )}
    </form>
  );
}
