import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CabecalhoSite, RodapeSite } from "@/components/site-chrome";
import { Reveal } from "@/components/reveal";
import { FOTOS_POR_CURSO, FOTO_CURSO_PADRAO } from "@/lib/cursos-fotos";
import { FOTOS_HERO_POR_CURSO } from "@/lib/fotos-hero-cursos";

// Landing de anúncios (Google Ads, 11/12/2026): cursos de Educação Especial/Inclusiva de 180 h.
// Sem citar cidade nem edital (o Wagner pediu só "este é o curso"): segmentação fica no anúncio.
// Gancho: gratuito + 180 h + válido em todo o Brasil. Certificado opcional, sem preço.
// Nunca prometer aceitação em seletivo: cada edital define o que aceita (ver FAQ).
export const revalidate = 86400;

const CAMINHO = "/cursos/educacao-especial-180-horas";
const TITULO = "Curso de Educação Especial e Inclusiva de 180 horas";
const DESCRICAO =
  "Cursos gratuitos de formação continuada em Educação Inclusiva e TEA, com 180 horas e certificado opcional válido em todo o Brasil. 100% online.";
const HERO = FOTOS_HERO_POR_CURSO["educacao-inclusiva"];

type Curso = { slug: string; nome: string; texto: string; itens: string[] };

const PRINCIPAIS: Curso[] = [
  {
    slug: "educacao-inclusiva",
    nome: "Educação Inclusiva",
    texto: "Formação continuada para incluir estudantes com deficiência, TEA e altas habilidades na escola comum, com AEE, adaptações e legislação.",
    itens: ["Fundamentos e legislação da inclusão", "Atendimento Educacional Especializado (AEE)", "Deficiências, TEA e altas habilidades", "Adaptação curricular e avaliação"],
  },
  {
    slug: "transtorno-do-espectro-autista-tea",
    nome: "Transtorno do Espectro Autista (TEA) – Formação e Práticas de Inclusão",
    texto: "Do diagnóstico às práticas em sala: comunicação, comportamento, rotina, comunicação alternativa e o trabalho com as famílias.",
    itens: ["Características e níveis de suporte", "Comunicação alternativa e aumentativa", "Manejo de crises e rotina", "Direitos: Lei 12.764 e Lei Brasileira de Inclusão"],
  },
];

const OUTROS = [
  { slug: "neuropedagogia", nome: "Neuropedagogia: Neurociência Aplicada à Educação" },
  { slug: "alfabetizacao-e-letramento", nome: "Alfabetização e Letramento" },
];

const PERGUNTAS = [
  { p: "O curso é gratuito mesmo?", r: "Sim. Aulas, exercícios e prova final são gratuitos. O certificado é opcional, para quem quiser comprovar as 180 horas." },
  { p: "O certificado tem 180 horas?", r: "Sim. Ao concluir o curso, o certificado sai com 180 horas, conteúdo programático no verso, QR Code e código de validação." },
  { p: "O certificado vale em todo o Brasil?", r: "Sim. É um certificado de curso livre de formação continuada (Lei 9.394/1996), válido em todo o território nacional." },
  { p: "Serve para processo seletivo ou contratação?", r: "Muitos editais pedem curso de formação continuada em Educação Especial ou Inclusiva com carga mínima de 180 horas. Cada edital define o que aceita: confira as regras do seu antes de se inscrever." },
  { p: "É uma pós-graduação?", r: "Não. É um curso livre de formação continuada, diferente de especialização lato sensu." },
  { p: "Quanto tempo tenho para concluir?", r: "Você estuda no seu ritmo, pelo celular ou computador, e faz a prova final quando concluir as aulas." },
];

export const metadata: Metadata = {
  title: { absolute: `${TITULO} | SIBRAP` },
  description: DESCRICAO,
  alternates: { canonical: CAMINHO },
  openGraph: { title: TITULO, description: DESCRICAO, url: CAMINHO, siteName: "SIBRAP", locale: "pt_BR", type: "website", images: HERO ? [{ url: HERO.src }] : undefined },
};

export default function EducacaoEspecial180Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PERGUNTAS.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
  };
  return (
    <div className="flex min-h-screen flex-col bg-surface-2 font-body">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CabecalhoSite />
      <main className="flex-1">
        {/* Topo */}
        <section className="overflow-hidden bg-[#0B2A4A] text-white">
          <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-6 py-14 sm:py-16 md:grid-cols-2">
            <Reveal variante="esquerda">
              <p className="inline-block border-l-4 border-accent pl-3 font-display text-[18px] font-extrabold uppercase leading-tight tracking-wide text-accent sm:text-[22px]">
                Formação continuada · 180 horas
              </p>
              <h1 className="mt-3 max-w-[20ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">
                Curso de Educação Especial e Inclusiva de 180 horas
              </h1>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[#C9D6E5]">
                Gratuito, 100% online e com certificado opcional de 180 horas, válido em todo o Brasil.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-white">
                {["Curso gratuito", "180 horas", "Válido em todo o Brasil"].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden className="text-accent">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
              <a href="/cursos/educacao-inclusiva" className="btn-pulso brilho mt-7 inline-flex items-center gap-2 bg-accent px-7 py-4 text-[16px] font-extrabold text-accent-ink">
                Começar grátis →
              </a>
            </Reveal>
            {HERO && (
              <Reveal variante="direita" delay={150}>
                <Image src={HERO.src} alt={HERO.alt} width={HERO.largura ?? 1376} height={HERO.altura ?? 768} priority sizes="(min-width: 768px) 540px, 90vw" className="mx-auto h-auto w-full max-w-[540px] border-2 border-accent" />
              </Reveal>
            )}
          </div>
        </section>

        {/* Os cursos */}
        <section className="mx-auto w-full max-w-[1180px] px-6 py-14">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold text-[#14213A]">Escolha o seu curso de 180 horas</h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PRINCIPAIS.map((c) => (
                <article key={c.slug} className="flex flex-col overflow-hidden border border-[#D7DEE6] border-t-4 border-t-accent bg-white">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                    <Image src={FOTOS_POR_CURSO[c.slug] ?? FOTO_CURSO_PADRAO} alt={c.nome} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
                    <span className="absolute left-0 top-3 bg-accent px-3 py-1 text-[12px] font-extrabold uppercase tracking-wide text-accent-ink">Gratuito · 180 h</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-extrabold leading-snug text-[#14213A]">{c.nome}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-[#516278]">{c.texto}</p>
                    <ul className="mt-4 flex flex-col gap-2 text-[15px] text-[#2B3A52]">
                      {c.itens.map((t) => (
                        <li key={t} className="flex gap-3">
                          <span aria-hidden className="font-bold text-accent-2">✓</span>
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/cursos/${c.slug}`} className="mt-6 inline-flex w-fit items-center gap-2 bg-accent px-6 py-3 text-[15px] font-extrabold text-accent-ink">
                      Começar grátis →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Certificado */}
        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-10 px-6 py-14 md:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold text-[#14213A]">Certificado de 180 horas, se você quiser</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#516278]">
                Estude de graça. Ao concluir, emita o certificado de curso livre de formação continuada para comprovar a sua formação.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="border-l-4 border-accent bg-surface-2 p-6">
                <ul className="flex flex-col gap-2 text-[15.5px] text-[#2B3A52]">
                  {["Carga horária de 180 horas", "Conteúdo programático no verso", "QR Code e código de validação", "Válido em todo o território nacional"].map((t) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden className="font-bold text-accent-2">✓</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Outros 180 h */}
        <section className="mx-auto w-full max-w-[1180px] px-6 py-12">
          <h2 className="font-display text-2xl font-extrabold text-[#14213A]">Outros cursos de formação continuada de 180 horas</h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {OUTROS.map((c) => (
              <Link key={c.slug} href={`/cursos/${c.slug}`} className="flex items-center justify-between gap-3 border border-[#D7DEE6] bg-white p-5 font-display text-[17px] font-bold text-[#14213A] hover:border-accent">
                {c.nome}
                <span className="shrink-0 font-data text-[13px] text-accent-2">Grátis · 180 h →</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Perguntas */}
        <section className="mx-auto w-full max-w-[820px] px-6 py-12">
          <h2 className="font-display text-3xl font-extrabold text-[#14213A]">Perguntas frequentes</h2>
          <div className="mt-6 flex flex-col gap-3">
            {PERGUNTAS.map((q) => (
              <details key={q.p} className="border border-[#D7DEE6] bg-white p-5">
                <summary className="cursor-pointer font-display text-[17px] font-bold text-[#14213A]">{q.p}</summary>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#516278]">{q.r}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Chamada final */}
        <section className="bg-[#0B2A4A] text-white">
          <div className="mx-auto flex w-full max-w-[820px] flex-col items-center px-6 py-14 text-center">
            <h2 className="font-display text-3xl font-extrabold">Comece hoje, sem pagar nada</h2>
            <p className="mt-3 text-[16px] text-[#C9D6E5]">Educação Inclusiva · 180 horas · válido em todo o Brasil</p>
            <a href="/cursos/educacao-inclusiva" className="btn-pulso brilho mt-6 inline-flex items-center gap-2 bg-accent px-8 py-4 text-[17px] font-extrabold text-accent-ink">
              Começar grátis →
            </a>
          </div>
        </section>
      </main>
      <RodapeSite />
    </div>
  );
}
