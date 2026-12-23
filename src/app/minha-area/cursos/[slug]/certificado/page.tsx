import type { Metadata } from "next";
import { BotoesRedes } from "@/components/siga-redes";
import { dataHoraBR, diasParaCertificado, liberacaoCertificado } from "@/lib/certificado-prazo";
import Link from "next/link";
import { IconeEmoji } from "@/components/icone-emoji";
import { notFound, redirect } from "next/navigation";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { CabecalhoSite } from "@/components/site-chrome";
import { Alert } from "@/components/alert";
import { EscolherCarga, FormComprovante, FormEmitir, PagamentoCertificado, type OpcaoCarga } from "./Formularios";
import { PopupParabens } from "./PopupParabens";
import { PopupEtapa } from "./PopupEtapa";
import { PesquisaSatisfacao } from "./PesquisaSatisfacao";
import { dadosCartaoCompra } from "@/lib/cartao-transparente";
import { OFERTA_AUXILIAR } from "@/lib/oferta-auxiliar";
import type { SupabaseClient } from "@supabase/supabase-js";

export const metadata: Metadata = {
  title: "Certificado",
  robots: { index: false },
};

function Item({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-[15px] text-[#14213A]">
      <span
        aria-hidden
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${ok ? "bg-accent-2" : "bg-[#C4CEDA]"}`}
      >
        {ok ? "✓" : ""}
      </span>
      <span className={ok ? "" : "text-[#516278]"}>{children}</span>
    </li>
  );
}

export default async function CertificadoAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await criarClienteSupabaseServer();
  const cursoHref = `/minha-area/cursos/${slug}`;

  const { data: curso } = await supabase
    .from("cursos")
    .select("id, nome, nota_minima, carga_horaria_horas, permite_isencao_cadunico, certificado_por_etapas, profissionalizante, dias_minimos_prova, certificado_gratuito")
    .eq("slug", slug)
    .maybeSingle();
  if (!curso) notFound();

  const [
    { data: userData },
    { data: matricula },
    { data: certificado },
    { data: aulas },
    { data: progresso },
    { data: tentativas },
    { data: comprovante },
    { data: acessos },
    { data: produtoOnline },
    { data: produtoImpresso },
    { data: pesquisa },
    { data: produtosCarga },
    { data: etapaRows },
  ] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from("matriculas").select("curso_id, criado_em").eq("curso_id", curso.id).maybeSingle(),
    supabase.from("certificados").select("codigo, carga_horaria_horas, forma").eq("curso_id", curso.id).maybeSingle(),
    supabase.from("aulas").select("id").eq("curso_id", curso.id),
    supabase.from("progresso_aulas").select("aula_id, concluida_em"),
    supabase
      .from("tentativas_quiz")
      .select("nota")
      .eq("curso_id", curso.id)
      .is("etapa_horas", null)
      .not("finalizado_em", "is", null),
    supabase
      .from("comprovantes_cadunico")
      .select("status, motivo_recusa, curso_id")
      .or(`curso_id.eq.${curso.id},curso_id.is.null`)
      .order("enviado_em", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("acessos")
      .select("produtos!inner(slug, curso_id)")
      .eq("produtos.curso_id", curso.id),
    supabase
      .from("produtos")
      .select("preco_centavos")
      .eq("slug", `certificado-${slug}`)
      .eq("ativo", true)
      .maybeSingle(),
    supabase
      .from("produtos")
      .select("preco_centavos")
      .eq("slug", `certificado-impresso-${slug}`)
      .eq("ativo", true)
      .maybeSingle(),
    supabase.from("pesquisas_satisfacao").select("id").eq("curso_id", curso.id).maybeSingle(),
    // certificados por carga horária (20 h, 30 h…) e upgrades; vazio nos cursos de carga única
    supabase
      .from("produtos")
      .select("slug, preco_centavos, certificado_horas, certificado_requer_horas")
      .eq("curso_id", curso.id)
      .like("slug", `certificado-${slug}-%`)
      .not("certificado_horas", "is", null)
      .eq("ativo", true),
    // certificado por etapas: aulas feitas e carga já liberada (cursos longos)
    curso.certificado_por_etapas ? supabase.rpc("minha_etapa_certificado", { p_curso: curso.id }) : Promise.resolve({ data: null }),
  ]);

  if (!matricula) redirect(cursoHref);

  // oferta da campanha (página do anúncio): certificação de 40 h com o bônus de Informática, só para quem entrou por lá
  const { data: ofertaRow } =
    slug === OFERTA_AUXILIAR.cursoSlug
      ? await (supabase as unknown as SupabaseClient)
          .from("ofertas_alunos")
          .select("oferta")
          .eq("oferta", OFERTA_AUXILIAR.chave)
          .maybeSingle()
      : { data: null };
  const { data: produtoOferta } = ofertaRow
    ? await supabase.from("produtos").select("preco_centavos").eq("slug", OFERTA_AUXILIAR.produtoSlug).eq("ativo", true).maybeSingle()
    : { data: null };
  const naOferta = Boolean(produtoOferta);

  const concluidas = new Set(
    (progresso ?? []).filter((p) => p.concluida_em).map((p) => p.aula_id)
  );
  const totalAulas = aulas?.length ?? 0;
  const aulasOk =
    totalAulas > 0 &&
    (aulas ?? []).every((a) => concluidas.has(a.id));
  const melhorNota = (tentativas ?? []).reduce((m, t) => Math.max(m, Number(t.nota ?? 0)), 0);
  const provaOk = melhorNota >= curso.nota_minima;

  const permiteCadunico = curso.permite_isencao_cadunico;
  // isenção aprovada por e-mail para este curso (desde 18/11/2026) ou a antiga, geral, nos cursos que permitiam
  const cadunicoAprovado =
    comprovante?.status === "aprovado" && (comprovante.curso_id === curso.id || (comprovante.curso_id == null && permiteCadunico));
  const pagoImpresso = (acessos ?? []).some((a) => a.produtos.slug === `certificado-impresso-${slug}`);
  const pagoOnline = (acessos ?? []).some((a) => a.produtos.slug.startsWith(`certificado-${slug}`));
  const pago = pagoOnline || pagoImpresso;
  // curso com certificado gratuito (missão social, 01/12/2026): emite sem pagamento, como a isenção
  const elegivel = cadunicoAprovado || pago || curso.certificado_gratuito;
  // pesquisa de satisfação: aparece ao terminar o curso, mas é opcional (não trava o certificado)
  const pesquisaRespondida = Boolean(pesquisa);
  // por etapas: cada carga libera com a fração proporcional das aulas; a carga completa exige também a prova
  const porEtapas = curso.certificado_por_etapas;
  const etapa = porEtapas ? (etapaRows as { feitas: number; total: number; liberadas: number; compradas: number | null }[] | null)?.[0] : undefined;
  const horasLiberadas = etapa?.liberadas ?? 0;
  const horasCompradas = etapa?.compradas ?? null;
  const aulasPara = (h: number) => (h >= curso.carga_horaria_horas ? totalAulas : Math.ceil((totalAulas * h) / curso.carga_horaria_horas));
  // profissionalizante: só a partir de 5 dias da compra, ou mais nos cursos com ritmo (o banco também confere)
  const diasCert = diasParaCertificado(curso.dias_minimos_prova);
  const liberaEm = curso.profissionalizante && matricula ? liberacaoCertificado(matricula.criado_em, diasCert) : null;
  // eslint-disable-next-line react-hooks/purity -- página dinâmica da área do aluno: a hora atual é lida a cada acesso
  const antesDoPrazo = liberaEm ? liberaEm.getTime() > Date.now() : false;
  const podeEmitir = (porEtapas ? horasLiberadas > 0 && elegivel : aulasOk && provaOk && elegivel) && !antesDoPrazo;
  const formatoEmissao: "online" | "impresso" = pagoImpresso ? "impresso" : "online";
  const precoOnline = produtoOnline
    ? (produtoOnline.preco_centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : "R$ 29,90";
  const precoImpresso = produtoImpresso
    ? (produtoImpresso.preco_centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : "R$ 89,90";
  // cargas à venda: a carga completa é o produto "certificado-<curso>"; as menores e os upgrades têm sufixo
  const reais = (c: number) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const porCarga = (produtosCarga ?? []).filter((p) => !p.certificado_requer_horas);
  const temCargas = porCarga.length > 0 && !!produtoOnline;
  const opcoesCarga: OpcaoCarga[] = temCargas
    ? [
        ...porCarga.map((p) => ({ slug: p.slug, horas: p.certificado_horas!, precoCentavos: p.preco_centavos })),
        { slug: `certificado-${slug}`, horas: curso.carga_horaria_horas, precoCentavos: produtoOnline!.preco_centavos },
      ]
        .sort((a, b) => a.horas - b.horas)
        .map((o) => ({
          ...o,
          rotulo: `Certificado de ${o.horas} horas`,
          detalhe: porEtapas
            ? o.horas >= curso.carga_horaria_horas
              ? `Curso completo (${totalAulas} aulas) + prova final`
              : `Libera com ${aulasPara(o.horas)} aulas concluídas${horasLiberadas >= o.horas ? " · já liberado ✓" : ""}`
            : o.horas === curso.carga_horaria_horas
              ? "Carga horária completa do curso"
              : undefined,
          cartao: dadosCartaoCompra(o.slug, userData.user),
        }))
    : [];
  const horasEmitidas = certificado?.carga_horaria_horas ?? 0;
  const opcoesUpgrade: OpcaoCarga[] =
    certificado?.forma === "pago"
      ? (produtosCarga ?? [])
          .filter((p) => p.certificado_requer_horas === horasEmitidas && p.certificado_horas! > horasEmitidas)
          .sort((a, b) => a.certificado_horas! - b.certificado_horas!)
          .map((p) => ({
            slug: p.slug,
            horas: p.certificado_horas!,
            precoCentavos: p.preco_centavos,
            rotulo: `De ${horasEmitidas} para ${p.certificado_horas} horas`,
            detalhe: "Você paga só a diferença; o código e o QR Code continuam os mesmos",
            cartao: dadosCartaoCompra(p.slug, userData.user),
          }))
      : [];
  const precoAPartir = temCargas ? `a partir de ${reais(Math.min(...opcoesCarga.map((o) => o.precoCentavos)))}` : null;
  const nome = (userData.user?.user_metadata as { nome?: string } | undefined)?.nome ?? "";

  return (
    <div className="flex min-h-screen flex-col bg-surface-2 font-body">
      <CabecalhoSite aluno logado />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-6 py-10">
        <Link prefetch={false} href={cursoHref} className="text-[13px] font-semibold text-brand underline underline-offset-4">
          ← Voltar ao curso
        </Link>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[#14213A]">
          Certificado
        </h1>
        <p className="mt-1 text-[15px] text-[#516278]">{curso.nome}</p>

        {certificado ? (
          <div className="mt-6 rounded-xl border-2 border-accent bg-white p-6">
            <p className="font-display text-xl font-extrabold text-[#14213A]">
              Seu certificado já foi emitido <IconeEmoji emoji="bi:mortarboard-fill" cor="#0149AF" />
            </p>
            <p className="mt-2 text-[15px] text-[#516278]">
              Abra, imprima ou salve em PDF. Qualquer pessoa pode conferir se é
              verdadeiro pelo QR Code.
            </p>
            <Link prefetch={false}
              href={`/certificado/${certificado.codigo}`}
              className="mt-5 inline-block rounded-lg bg-accent px-6 py-3 text-[15px] font-bold text-accent-ink transition-colors hover:brightness-105"
            >
              Ver meu certificado →
            </Link>
            <div className="mt-6 max-w-[420px] border-t border-[#EEF2F6] pt-5">
              <p className="font-display text-[16px] font-extrabold text-[#14213A]">Compartilhe sua conquista</p>
              <p className="mt-1 text-[13.5px] text-[#516278]">
                Poste o certificado e marque o SIBRAP. Siga a gente para ver concursos abertos e novos cursos todo dia.
              </p>
              <BotoesRedes origem="certificado-emitido" className="mt-3" />
            </div>
            {porEtapas && horasCompradas !== null && horasCompradas > horasEmitidas && (
              <p className="mt-4 border border-accent-2 bg-[#E6F4F1] p-3 text-[14px] text-accent-2">
                Você comprou o certificado de {horasCompradas} horas. Ele sobe sozinho, com o mesmo código, quando você
                concluir {aulasPara(horasCompradas)} aulas
                {horasCompradas >= curso.carga_horaria_horas ? " e passar na prova final" : ""} (você está em {etapa?.feitas ?? 0}).
              </p>
            )}
            {opcoesUpgrade.length > 0 && (
              <div className="mt-6 border-t border-[#EEF2F6] pt-5">
                <p className="font-display text-lg font-extrabold text-[#14213A]">
                  Seu certificado tem {horasEmitidas} horas. Quer aumentar?
                </p>
                <p className="mb-4 mt-1 text-[14px] text-[#516278]">
                  {porEtapas
                    ? `Você concluiu ${etapa?.feitas ?? 0} de ${totalAulas} aulas. Pague só a diferença: o certificado sobe na hora se as aulas já estiverem feitas, ou assim que você concluí-las.`
                    : "Você já estudou o curso completo. Pague só a diferença e o certificado é atualizado na hora."}
                </p>
                <EscolherCarga cursoSlug={slug} opcoes={opcoesUpgrade} rotuloComprar="Aumentar carga horária" />
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-5">
            {aulasOk && provaOk && !pesquisaRespondida && <PesquisaSatisfacao cursoId={curso.id} cursoNome={curso.nome} />}
            {aulasOk && provaOk && !elegivel && (
              <PopupParabens precoOnline={naOferta ? reais(produtoOferta!.preco_centavos) : (precoAPartir ?? precoOnline)} precoImpresso={precoImpresso} permiteCadunico={permiteCadunico} />
            )}
            {porEtapas && horasLiberadas > 0 && !elegivel && (
              <PopupEtapa
                horas={horasLiberadas}
                proxima={opcoesCarga.find((o) => o.horas > horasLiberadas)?.horas ?? null}
                cursoHref={cursoHref}
                chave={`${slug}-${horasLiberadas}`}
              />
            )}
            {porEtapas && horasLiberadas > 0 && !elegivel && (
              <Alert variant="sucesso" claro>
                Seu certificado de {horasLiberadas} horas está liberado. Pague abaixo e emita na hora, ou continue estudando para
                liberar mais horas.
              </Alert>
            )}
            {antesDoPrazo && liberaEm && (
              <Alert variant="info" claro>
                O certificado deste curso traz a data de início e a de conclusão e pode ser emitido a partir de{" "}
                {dataHoraBR(liberaEm)} ({diasCert} dias após a compra), depois de concluir as aulas e passar na prova final.
              </Alert>
            )}
            {!podeEmitir && !antesDoPrazo && !(porEtapas && horasLiberadas > 0) && (
              <Alert variant="info" claro>
                {porEtapas
                  ? `Conclua ${aulasPara(opcoesCarga[0]?.horas ?? curso.carga_horaria_horas)} aulas e o questionário da primeira etapa para liberar o certificado de ${opcoesCarga[0]?.horas ?? curso.carga_horaria_horas} horas. Bons estudos!`
                  : "Você precisa concluir todas as etapas para liberar o seu certificado. Bons estudos!"}
              </Alert>
            )}
            {porEtapas && podeEmitir && horasCompradas !== null && horasCompradas > horasLiberadas && (
              <Alert variant="info" claro>
                Você comprou o certificado de {horasCompradas} horas. Já pode emitir agora com {horasLiberadas} horas: ele sobe
                sozinho, com o mesmo código, quando você concluir as próximas etapas.
              </Alert>
            )}
            <section className="rounded-xl border border-[#D7DEE6] bg-white p-6">
              <h2 className="font-display text-lg font-extrabold text-[#14213A]">Requisitos</h2>
              {porEtapas && (
                <div className="mt-3">
                  <p className="text-[14px] text-[#516278]">
                    Certificado por etapas: cada carga horária libera quando você conclui as aulas dela e passa no
                    questionário da etapa. Você está em <strong>{etapa?.feitas ?? 0} de {totalAulas} aulas</strong>.
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {opcoesCarga.map((o) => (
                      <Item key={o.slug} ok={horasLiberadas >= o.horas}>
                        <strong>{o.horas} horas</strong>:{" "}
                        {o.horas >= curso.carga_horaria_horas
                          ? `todas as ${totalAulas} aulas + prova final`
                          : `${aulasPara(o.horas)} aulas + questionário da etapa`}
                        {horasLiberadas >= o.horas ? " · liberado" : ""}
                      </Item>
                    ))}
                  </ul>
                </div>
              )}
              <ul className={`mt-4 flex flex-col gap-3 ${porEtapas ? "hidden" : ""}`}>
                <Item ok={aulasOk}>
                  Concluir todas as aulas ({[...concluidas].length}/{totalAulas})
                  {!aulasOk && (
                    <>
                      {" "}
                      —{" "}
                      <Link prefetch={false} href={cursoHref} className="font-semibold text-brand underline underline-offset-4">
                        ir para as aulas
                      </Link>
                    </>
                  )}
                </Item>
                <Item ok={provaOk}>
                  Passar na prova final com pelo menos {curso.nota_minima}%
                  {provaOk && ` (sua melhor nota: ${melhorNota.toFixed(0)}%)`}
                  {aulasOk && !provaOk && (
                    <>
                      {" "}
                      —{" "}
                      <Link prefetch={false} href={`${cursoHref}/prova`} className="font-semibold text-brand underline underline-offset-4">
                        fazer a prova
                      </Link>
                    </>
                  )}
                </Item>
                <Item ok={elegivel}>
                  {cadunicoAprovado
                    ? "Certificado liberado"
                    : pago
                      ? "Pagamento do certificado confirmado"
                      : permiteCadunico
                        ? "Comprovar inscrição no CadÚnico ou pagar o certificado"
                        : "Pagar o certificado"}
                </Item>
              </ul>
            </section>

            {!elegivel && (
              <section id="certificado-opcoes" className="scroll-mt-20 rounded-xl border border-[#D7DEE6] bg-white p-6">
                <h2 className="font-display text-lg font-extrabold text-[#14213A]">
                  Como obter o certificado
                </h2>
                <p className="mt-1 text-[14px] text-[#516278]">
                  {porEtapas
                    ? "O pagamento pode ser feito a qualquer momento. Cada carga horária libera quando você conclui as aulas e o questionário da etapa; a carga completa exige também a prova final."
                    : "O pagamento pode ser feito a qualquer momento, mas o certificado só é liberado depois que você concluir todas as aulas e passar na prova final."}
                </p>

                <div className={`mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 ${permiteCadunico ? "lg:grid-cols-3" : "lg:max-w-[640px]"}`}>
                  {permiteCadunico && (
                    <div className="rounded-lg border-2 border-accent p-5">
                      <p className="font-data text-xs font-semibold uppercase tracking-wide text-accent">
                        Baixa renda · grátis
                      </p>
                      {comprovante?.status === "pendente" ? (
                        <Alert variant="info" claro className="mt-3 text-sm">
                          Comprovante em análise. Assim que for conferido, o
                          resultado aparece aqui.
                        </Alert>
                      ) : (
                        <div className="mt-3 flex flex-col gap-3">
                          {comprovante?.status === "recusado" && (
                            <Alert variant="erro" claro className="text-sm">
                              Seu último comprovante não foi aceito
                              {comprovante.motivo_recusa ? `: ${comprovante.motivo_recusa}` : "."}{" "}
                              Você pode enviar outro.
                            </Alert>
                          )}
                          <FormComprovante />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="rounded-lg border border-[#D7DEE6] p-5">
                    <p className="font-data text-xs font-semibold uppercase tracking-wide text-[#516278]">
                      Certificado online (PDF)
                    </p>
                    {naOferta ? (
                      <>
                        <p className="mt-2 font-display text-[16px] font-extrabold text-[#14213A]">
                          Certificado de {curso.carga_horaria_horas} horas + bônus
                        </p>
                        <p className="mt-1 font-data text-3xl font-semibold text-[#14213A]">{reais(produtoOferta!.preco_centavos)}</p>
                        <p className="text-[13px] text-[#516278]">PIX ou cartão</p>
                        <p className="mb-4 mt-2 border-l-4 border-accent bg-[#FFF8E1] p-3 text-[13px] leading-relaxed text-[#14213A]">
                          <IconeEmoji emoji="bi:gift-fill" cor="#B9862A" /> <strong>De presente:</strong> o curso{" "}
                          {OFERTA_AUXILIAR.bonusNome} com o certificado de {OFERTA_AUXILIAR.bonusHoras} horas já pago. Ele
                          entra na sua área; é só concluir as aulas e a prova.
                        </p>
                        <PagamentoCertificado
                          cursoSlug={slug}
                          formato="online"
                          produtoSlug={OFERTA_AUXILIAR.produtoSlug}
                          valorCentavos={produtoOferta!.preco_centavos}
                          cartao={dadosCartaoCompra(OFERTA_AUXILIAR.produtoSlug, userData.user)}
                        />
                      </>
                    ) : temCargas ? (
                      <>
                        <p className="mb-4 mt-2 text-[12.5px] leading-relaxed text-accent-2">
                          O curso é o mesmo para todos; você escolhe só a carga horária que sai no certificado. Dá
                          para aumentar depois, pagando a diferença.
                        </p>
                        <EscolherCarga
                          cursoSlug={slug}
                          opcoes={opcoesCarga}
                          rotuloComprar="Comprar certificado"
                          inicial={porEtapas ? [...opcoesCarga].reverse().find((o) => o.horas <= horasLiberadas)?.slug : undefined}
                        />
                      </>
                    ) : (
                      <>
                        <p className="mt-1 font-data text-3xl font-semibold text-[#14213A]">{precoOnline}</p>
                        <p className="text-[13px] text-[#516278]">PIX ou em até 2x</p>
                        <p className="mb-4 mt-2 text-[12.5px] leading-relaxed text-accent-2">
                          Assim que o pagamento for confirmado, seu certificado é liberado na hora e também enviado
                          automaticamente para o seu e-mail.
                        </p>
                        <PagamentoCertificado
                          cursoSlug={slug}
                          formato="online"
                          valorCentavos={produtoOnline?.preco_centavos ?? 2990}
                          cartao={dadosCartaoCompra(`certificado-${slug}`, userData.user)}
                        />
                      </>
                    )}
                  </div>

                  <div className="rounded-lg border border-[#D7DEE6] p-5">
                    <p className="font-data text-xs font-semibold uppercase tracking-wide text-[#516278]">
                      Certificado impresso
                    </p>
                    <p className="mt-1 font-data text-3xl font-semibold text-[#14213A]">{precoImpresso}</p>
                    <p className="text-[13px] text-[#516278]">PIX ou em até 3x</p>
                    <p className="mb-4 mt-2 text-[12.5px] leading-relaxed text-[#516278]">
                      Enviado pelos Correios para o seu endereço, além da versão online. Prazo: 5 a 20 dias úteis
                      (varia conforme os Correios).
                    </p>
                    <PagamentoCertificado
                      cursoSlug={slug}
                      formato="impresso"
                      valorCentavos={produtoImpresso?.preco_centavos ?? 8990}
                      cartao={dadosCartaoCompra(`certificado-impresso-${slug}`, userData.user)}
                    />
                  </div>
                </div>
              </section>
            )}

            <section className="rounded-xl border border-[#D7DEE6] bg-white p-6">
              <h2 className="font-display text-lg font-extrabold text-[#14213A]">
                Emitir certificado
              </h2>
              {podeEmitir ? (
                <div className="mt-4">
                  <FormEmitir cursoId={curso.id} nomeSugerido={nome} formato={formatoEmissao} />
                </div>
              ) : (
                <p className="mt-2 text-[14.5px] text-[#516278]">
                  {porEtapas
                    ? "Disponível quando a primeira etapa estiver liberada e o certificado estiver pago."
                    : "Disponível quando os três requisitos acima estiverem cumpridos."}
                </p>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
