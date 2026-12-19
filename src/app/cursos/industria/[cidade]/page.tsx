import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabecalhoSite, RodapeSite } from "@/components/site-chrome";
import { Reveal } from "@/components/reveal";
import { FOTOS_POR_CURSO, FOTO_CURSO_PADRAO } from "@/lib/cursos-fotos";
import { FOTOS_HERO_POR_CURSO } from "@/lib/fotos-hero-cursos";

// Landing de anúncios (Google Ads, 11/12/2026): cursos GRATUITOS da indústria por cidade.
// Manaus e Goiânia com a mesma estrutura e o destaque do TBO (decisão do Wagner, 11/12).
// Gancho principal = "gratuito"; certificado opcional, sem preço (regra das vitrines de cursos grátis).
export const revalidate = 86400;
export const dynamicParams = false;

type Curso = { slug: string; nome: string; horas: number; texto: string; certGratis?: boolean };

const CURSOS: Record<string, Curso> = {
  tbo: { slug: "tbo-treinamento-basico-operacional", nome: "TBO – Treinamento Básico Operacional", horas: 40, texto: "Segurança, EPI, qualidade, 5S e rotina de linha de produção: o básico que a fábrica espera do operador." },
  inspetor: { slug: "inspetor-da-qualidade", nome: "Inspetor da Qualidade", horas: 60, texto: "Inspeção, instrumentos de medição, não conformidades e ferramentas da qualidade." },
  pcp: { slug: "planejamento-e-controle-da-producao-pcp", nome: "Planejamento e Controle da Produção (PCP)", horas: 60, texto: "Ordens de produção, capacidade, estoques e indicadores do chão de fábrica." },
  desenho: { slug: "leitura-interpretacao-desenho-tecnico", nome: "Leitura e Interpretação de Desenho Técnico", horas: 20, texto: "Vistas, cotas, escalas e tolerâncias para entender o desenho da peça." },
  s5: { slug: "programa-5s-na-industria", nome: "Programa 5S na Indústria", horas: 20, texto: "Organização, limpeza e padronização do posto de trabalho." },
  estoque: { slug: "estoque-logistica-controle-de-mercadorias", nome: "Estoque, Logística e Controle de Mercadorias", horas: 30, texto: "Recebimento, armazenagem, inventário e expedição." },
  comex: { slug: "assistente-de-servicos-em-comercio-exterior", nome: "Assistente de Serviços em Comércio Exterior", horas: 180, texto: "Importação, exportação, documentos, Incoterms e logística internacional." },
  ecologia: { slug: "ecologia-e-sustentabilidade-na-industria", nome: "Ecologia e Sustentabilidade na Indústria", horas: 20, texto: "Resíduos, água, energia e as práticas ambientais da fábrica.", certGratis: true },
  reciclagem: { slug: "reciclagem-na-industria", nome: "Reciclagem na Indústria", horas: 10, texto: "Separação, coleta seletiva e reaproveitamento de materiais.", certGratis: true },
  saude: { slug: "saude-mental-no-ambiente-de-trabalho", nome: "Saúde Mental no Ambiente de Trabalho", horas: 20, texto: "Estresse, prevenção do adoecimento e convivência na equipe." },
  mecanica: { slug: "mecanica-basica-de-automoveis", nome: "Mecânica Básica de Automóveis", horas: 60, texto: "Motor, freios, suspensão, elétrica e manutenção preventiva." },
  metrologia: { slug: "metrologia-industrial", nome: "Metrologia Industrial", horas: 20, texto: "Paquímetro, micrômetro, relógio comparador, tolerâncias e calibração." },
  epi: { slug: "equipamentos-de-protecao-individual-epi", nome: "Equipamentos de Proteção Individual (EPI)", horas: 20, texto: "NR-6, CA, direitos, deveres e o uso certo de cada proteção." },
  eletricidade: { slug: "eletricidade-basica", nome: "Eletricidade Básica", horas: 30, texto: "Lei de Ohm, circuitos, multímetro, motores e segurança." },
  ginastica: { slug: "ginastica-laboral-e-qualidade-de-vida", nome: "Ginástica Laboral e Qualidade de Vida", horas: 20, texto: "Postura, pausas, LER/DORT e exercícios no trabalho." },
  bombeiro: { slug: "bombeiro-civil-basico", nome: "Bombeiro Civil Básico", horas: 30, texto: "Capacitação inicial: fogo, extintores, abandono de área e primeiros socorros." },
};

type Cidade = {
  nome: string;
  titulo: string;
  descricao: string;
  heroSlug: string;
  chamada: string;
  subtitulo: string;
  destaque: { curso: Curso; titulo: string; texto: string; itens: string[] } | null;
  cursos: Curso[];
};

const CIDADES: Record<string, Cidade> = {
  manaus: {
    nome: "Manaus",
    titulo: "Cursos gratuitos para a indústria em Manaus",
    descricao: "Cursos online gratuitos para trabalhar no Polo Industrial de Manaus: TBO, Inspetor da Qualidade, PCP, 5S, Desenho Técnico e mais. Certificado opcional.",
    heroSlug: "tbo-treinamento-basico-operacional",
    chamada: "Polo Industrial de Manaus",
    subtitulo: "Prepare-se para a fábrica com cursos online e gratuitos: TBO, qualidade, produção e segurança. Estude pelo celular, no seu ritmo.",
    destaque: {
      curso: CURSOS.tbo,
      titulo: "TBO: o primeiro passo para a linha de produção",
      texto: "O Treinamento Básico Operacional é o que as fábricas do Distrito Industrial esperam de quem vai começar como operador. Faça antes da entrevista e chegue sabendo.",
      itens: ["Segurança do trabalho e EPI", "Qualidade e inspeção na linha", "5S e organização do posto", "Rotina, metas e trabalho em equipe"],
    },
    cursos: [CURSOS.inspetor, CURSOS.pcp, CURSOS.desenho, CURSOS.s5, CURSOS.estoque, CURSOS.comex, CURSOS.ecologia, CURSOS.saude],
  },
  // Página única da campanha de Manaus + Goiânia (sem nome de cidade: o anúncio aparece nas duas)
  gratuitos: {
    nome: "todo o Brasil",
    titulo: "Cursos gratuitos para trabalhar na indústria",
    descricao: "Cursos online gratuitos para trabalhar na indústria: TBO, Inspetor da Qualidade, PCP, 5S, Desenho Técnico e mais. Certificado opcional.",
    heroSlug: "tbo-treinamento-basico-operacional",
    chamada: "Indústria e linha de produção",
    subtitulo: "Prepare-se para a fábrica com cursos online e gratuitos: TBO, qualidade, produção e segurança. Estude pelo celular, no seu ritmo.",
    destaque: {
      curso: CURSOS.tbo,
      titulo: "TBO: o primeiro passo para a linha de produção",
      texto: "O Treinamento Básico Operacional é o que as fábricas esperam de quem vai começar como operador. Faça antes da entrevista e chegue sabendo.",
      itens: ["Segurança do trabalho e EPI", "Qualidade e inspeção na linha", "5S e organização do posto", "Rotina, metas e trabalho em equipe"],
    },
    // Lista completa (link do anúncio: #cursos), por isso repete o TBO do destaque
    cursos: [
      CURSOS.tbo, CURSOS.inspetor, CURSOS.estoque, CURSOS.pcp,
      CURSOS.metrologia, CURSOS.desenho, CURSOS.s5, CURSOS.epi,
      CURSOS.eletricidade, CURSOS.mecanica, CURSOS.bombeiro, CURSOS.comex,
      CURSOS.saude, CURSOS.ginastica, CURSOS.ecologia, CURSOS.reciclagem,
    ],
  },
  goiania: {
    nome: "Goiânia",
    titulo: "Cursos gratuitos para a indústria em Goiânia",
    descricao: "Cursos online gratuitos para trabalhar na indústria em Goiânia e região: TBO, Inspetor da Qualidade, PCP, 5S, Desenho Técnico e mais. Certificado opcional.",
    heroSlug: "inspetor-da-qualidade",
    chamada: "Indústria em Goiânia e região",
    subtitulo: "Prepare-se para a fábrica com cursos online e gratuitos: TBO, qualidade, produção e segurança. Estude pelo celular, no seu ritmo.",
    destaque: {
      curso: CURSOS.tbo,
      titulo: "TBO: o primeiro passo para a linha de produção",
      texto: "O Treinamento Básico Operacional é o que as fábricas esperam de quem vai começar como operador. Faça antes da entrevista e chegue sabendo.",
      itens: ["Segurança do trabalho e EPI", "Qualidade e inspeção na linha", "5S e organização do posto", "Rotina, metas e trabalho em equipe"],
    },
    cursos: [CURSOS.inspetor, CURSOS.pcp, CURSOS.desenho, CURSOS.s5, CURSOS.estoque, CURSOS.comex, CURSOS.ecologia, CURSOS.saude],
  },
};

export function generateStaticParams() {
  return Object.keys(CIDADES).map((cidade) => ({ cidade }));
}

export async function generateMetadata({ params }: { params: Promise<{ cidade: string }> }): Promise<Metadata> {
  const { cidade } = await params;
  const c = CIDADES[cidade];
  if (!c) return {};
  const hero = FOTOS_HERO_POR_CURSO[c.heroSlug];
  return {
    title: { absolute: `${c.titulo} | SIBRAP` },
    description: c.descricao,
    alternates: { canonical: `/cursos/industria/${cidade}` },
    openGraph: { title: c.titulo, description: c.descricao, url: `/cursos/industria/${cidade}`, siteName: "SIBRAP", locale: "pt_BR", type: "website", images: hero ? [{ url: hero.src }] : undefined },
  };
}

function CardCurso({ c }: { c: Curso }) {
  return (
    <Link href={`/cursos/${c.slug}`} className="group flex flex-col overflow-hidden border border-[#D7DEE6] border-t-4 border-t-accent bg-white transition hover:border-accent">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
        <Image src={FOTOS_POR_CURSO[c.slug] ?? FOTO_CURSO_PADRAO} alt={c.nome} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw" className="object-cover transition group-hover:scale-[1.03]" />
        <span className="absolute left-0 top-3 bg-accent px-3 py-1 text-[12px] font-extrabold uppercase tracking-wide text-accent-ink">Gratuito</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-data text-[13px] font-semibold text-accent-2">{c.horas} horas · online</p>
        <h3 className="mt-1 font-display text-[18px] font-extrabold leading-snug text-[#14213A]">{c.nome}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-[#516278]">{c.texto}</p>
        <p className="mt-auto pt-4 text-[13.5px] font-semibold text-[#2B3A52]">{c.certGratis ? "✓ Certificado gratuito" : "✓ Certificado opcional"}</p>
        <span className="mt-3 inline-flex font-extrabold text-accent-2">Começar grátis →</span>
      </div>
    </Link>
  );
}

export default async function IndustriaCidadePage({ params }: { params: Promise<{ cidade: string }> }) {
  const { cidade } = await params;
  const c = CIDADES[cidade];
  if (!c) notFound();
  const hero = FOTOS_HERO_POR_CURSO[c.heroSlug];
  const primeiro = c.destaque?.curso ?? c.cursos[0];

  return (
    <div className="flex min-h-screen flex-col bg-surface-2 font-body">
      <CabecalhoSite />
      <main className="flex-1">
        {/* Topo */}
        <section className="overflow-hidden bg-[#0B2A4A] text-white">
          <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-6 py-14 sm:py-16 md:grid-cols-2">
            <Reveal variante="esquerda">
              <p className="inline-block border-l-4 border-accent pl-3 font-display text-[18px] font-extrabold uppercase leading-tight tracking-wide text-accent sm:text-[22px]">
                {c.chamada}
              </p>
              <h1 className="mt-3 max-w-[18ch] font-display text-4xl font-extrabold leading-tight sm:text-5xl">
                Cursos gratuitos para trabalhar na indústria
              </h1>
              <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[#C9D6E5]">{c.subtitulo}</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-white">
                {["100% gratuito", "Online, no celular", "Certificado opcional"].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden className="text-accent">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
              <a href={`/cursos/${primeiro.slug}`} className="btn-pulso brilho mt-7 inline-flex items-center gap-2 bg-accent px-7 py-4 text-[16px] font-extrabold text-accent-ink">
                Começar o {c.destaque ? "TBO" : "curso"} grátis →
              </a>
              <a href="#cursos" className="mt-4 block w-fit font-extrabold text-white underline underline-offset-4">
                Ver todos os cursos ↓
              </a>
            </Reveal>
            {hero && (
              <Reveal variante="direita" delay={150}>
                <Image src={hero.src} alt={hero.alt} width={hero.largura ?? 1376} height={hero.altura ?? 768} priority sizes="(min-width: 768px) 540px, 90vw" className="mx-auto h-auto w-full max-w-[540px] border-2 border-accent" />
              </Reveal>
            )}
          </div>
        </section>

        {/* Destaque TBO (Manaus) */}
        {c.destaque && (
          <section className="bg-white">
            <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-2">
              <Reveal>
                <p className="font-data text-[13px] font-semibold uppercase tracking-wide text-accent-2">Gratuito · {c.destaque.curso.horas} horas</p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#14213A]">{c.destaque.titulo}</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-[#516278]">{c.destaque.texto}</p>
                <ul className="mt-5 flex flex-col gap-3 text-[16px] text-[#2B3A52]">
                  {c.destaque.itens.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden className="font-bold text-accent-2">✓</span>
                      {t}
                    </li>
                  ))}
                </ul>
                <a href={`/cursos/${c.destaque.curso.slug}`} className="mt-7 inline-flex items-center gap-2 bg-accent px-7 py-4 text-[16px] font-extrabold text-accent-ink">
                  Fazer o TBO grátis →
                </a>
              </Reveal>
              <Reveal delay={120}>
                <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-accent">
                  <Image src={FOTOS_POR_CURSO[c.destaque.curso.slug] ?? FOTO_CURSO_PADRAO} alt={c.destaque.curso.nome} fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* Cursos */}
        <section id="cursos" className="mx-auto w-full max-w-[1180px] scroll-mt-16 px-6 py-14">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold text-[#14213A]">
              {c.destaque && !c.cursos.includes(c.destaque.curso) ? "Depois do TBO, vá além" : "Escolha o seu curso gratuito"}
            </h2>
            <p className="mt-3 max-w-[70ch] text-[16px] leading-relaxed text-[#516278]">
              Todos os cursos são gratuitos: aulas, exercícios e prova final. Quem quiser comprovar no currículo pode emitir o certificado, que é opcional.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {c.cursos.map((x) => (
                <CardCurso key={x.slug} c={x} />
              ))}
            </div>
          </Reveal>
        </section>

        {/* Como funciona */}
        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1180px] px-6 py-14">
            <h2 className="font-display text-3xl font-extrabold text-[#14213A]">Como funciona</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                ["1", "Cadastre-se grátis", "Escolha o curso e crie sua conta em menos de um minuto."],
                ["2", "Estude no seu ritmo", "Aulas curtas e interativas, pelo celular ou computador."],
                ["3", "Certificado, se quiser", "Ao concluir, emita o certificado com QR Code de validação para o currículo."],
              ].map(([n, t, d]) => (
                <div key={n} className="border-l-4 border-accent bg-surface-2 p-6">
                  <span className="font-display text-4xl font-extrabold text-accent">{n}</span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#14213A]">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#516278]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="bg-[#0B2A4A] text-white">
          <div className="mx-auto flex w-full max-w-[820px] flex-col items-center px-6 py-14 text-center">
            <h2 className="font-display text-3xl font-extrabold">Comece hoje, sem pagar nada</h2>
            <p className="mt-3 text-[16px] text-[#C9D6E5]">Cursos online e gratuitos para quem quer trabalhar na indústria em {c.nome}.</p>
            <a href={`/cursos/${primeiro.slug}`} className="btn-pulso brilho mt-6 inline-flex items-center gap-2 bg-accent px-8 py-4 text-[17px] font-extrabold text-accent-ink">
              Começar grátis →
            </a>
          </div>
        </section>
      </main>
      <RodapeSite />
    </div>
  );
}
