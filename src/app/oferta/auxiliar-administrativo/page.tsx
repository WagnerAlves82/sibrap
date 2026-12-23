import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CabecalhoSite, RodapeSite } from "@/components/site-chrome";
import { IconeEmoji } from "@/components/icone-emoji";
import { PAGINA_CURSO } from "@/lib/cursos-pagina";
import { OFERTA_AUXILIAR as O } from "@/lib/oferta-auxiliar";

// Página da campanha do Instagram/Facebook (fora da vitrine, sem preço): o curso é gratuito, a certificação é
// opcional e quem se certifica ganha o certificado de Informática Básica com IA. O valor só aparece no fim do curso.
export const revalidate = 3600;

// cadastro primeiro (quem já tem conta é levado direto); depois a entrada marca a oferta e matricula
const ENTRAR = `/cadastro?next=${encodeURIComponent(O.entrada)}`;
const P = PAGINA_CURSO[O.cursoSlug];
// a oferta é só a carga completa: tira o card das cargas 20/30/40 h da página normal
const GANHOS = (P?.ganhos ?? []).filter((g) => !/certificado/i.test(g.titulo));

export const metadata: Metadata = {
  title: { absolute: "Curso de Auxiliar Administrativo grátis + bônus de Informática | SIBRAP" },
  description:
    "Curso de Auxiliar Administrativo gratuito e 100% online. Certificação opcional: quem se certifica ganha o curso de Informática Básica com IA com certificado incluso.",
  alternates: { canonical: O.caminho },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Curso de Auxiliar Administrativo grátis + bônus de Informática",
    description: "Gratuito e 100% online. Certificou? Ganhe Informática Básica com IA, com certificado incluso.",
    url: O.caminho,
    siteName: "SIBRAP",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/auxiliar-administrativo-foto.jpg", width: 1200, height: 805, alt: "Auxiliar administrativo sorrindo no escritório" }],
  },
  // sem preço também na prévia de compartilhamento (o padrão do site cita "a partir de R$ ...")
  twitter: {
    card: "summary_large_image",
    title: "Curso de Auxiliar Administrativo grátis + bônus de Informática",
    description: "Gratuito e 100% online. Certificou? Ganhe Informática Básica com IA, com certificado incluso.",
    images: ["/auxiliar-administrativo-foto.jpg"],
  },
};

function Botao({ claro = false, children }: { claro?: boolean; children: React.ReactNode }) {
  return (
    <Link
      prefetch={false}
      href={ENTRAR}
      className={`inline-block px-7 py-4 text-[16px] font-bold transition-colors ${
        claro ? "bg-accent text-accent-ink hover:brightness-105" : "bg-brand text-white hover:brightness-110"
      }`}
    >
      {children}
    </Link>
  );
}

const PASSOS = [
  ["bi:person-plus-fill", "Inscreva-se grátis", "Crie sua conta e comece na hora, pelo celular ou computador."],
  ["bi:journal-check", "Estude de verdade", "Aulas, exercícios práticos e prova final. Sem atalhos."],
  ["bi:gift-fill", "Certifique-se, se quiser", "Escolheu se certificar? Você ganha Informática Básica com IA, com certificado."],
] as const;

export default function OfertaAuxiliarPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-body">
      <CabecalhoSite />
      <main className="flex-1">
        {/* topo */}
        <section className="bg-[#0149AF] text-white">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-6 py-12 lg:grid-cols-2 lg:py-16">
            <div>
              <p className="inline-block bg-accent px-3 py-1.5 font-data text-[12.5px] font-bold uppercase tracking-wide text-accent-ink">
                Curso gratuito · certificação opcional
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">Auxiliar Administrativo</h1>
              <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-[#DCE6F5]">
                Documentos, arquivo, financeiro, planilhas e atendimento: o que as vagas de escritório pedem. 100% online,
                no seu ritmo.
              </p>
              <div className="mt-6 border-l-4 border-accent bg-white/10 p-4">
                <p className="font-display text-[17px] font-extrabold">
                  <IconeEmoji emoji="bi:gift-fill" cor="#F5B700" /> Bônus: escolheu se certificar? Você ganha o curso de{" "}
                  {O.bonusNome}, com certificado de {O.bonusHoras} horas incluso.
                </p>
              </div>
              <div className="mt-7">
                <Botao claro>Inscreva-se grátis →</Botao>
              </div>
            </div>
            <Image
              src="/auxiliar-administrativo-foto.jpg"
              alt="Auxiliar administrativo sorrindo no escritório, com notebook, arquivo e calculadora"
              width={1200}
              height={805}
              priority
              className="h-auto w-full"
            />
          </div>
        </section>

        {/* como funciona */}
        <section className="bg-[#F6F8FB] py-14">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="font-display text-3xl font-extrabold text-[#14213A]">Como funciona</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {PASSOS.map(([icone, titulo, texto], i) => (
                <div key={titulo} className="border border-[#D7DEE6] bg-white p-6">
                  <p className="font-data text-[12px] font-semibold uppercase tracking-wide text-[#516278]">Passo {i + 1}</p>
                  <p className="mt-2 font-display text-xl font-extrabold text-[#14213A]">
                    <IconeEmoji emoji={icone} cor="#0149AF" /> {titulo}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#516278]">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* o que aprende */}
        <section className="py-14">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="font-display text-3xl font-extrabold text-[#14213A]">O que você aprende</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {GANHOS.map((g) => (
                <div key={g.titulo} className="border-t-4 border-[#0149AF] bg-[#F6F8FB] p-6">
                  <p className="font-display text-lg font-extrabold text-[#14213A]">{g.titulo}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#516278]">{g.texto}</p>
                </div>
              ))}
            </div>
            {P?.ondeTrabalhar && (
              <p className="mt-7 text-[15px] text-[#516278]">
                <strong className="text-[#14213A]">Onde trabalhar:</strong> {P.ondeTrabalhar.join(" · ")}.
              </p>
            )}
          </div>
        </section>

        {/* bônus */}
        <section className="bg-[#F6F8FB] py-14">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-6 lg:grid-cols-2">
            <Image
              src="/informatica-basica-foto.jpg"
              alt="Aluna sorrindo estudando informática no notebook"
              width={1200}
              height={805}
              className="h-auto w-full"
            />
            <div>
              <p className="font-data text-[12.5px] font-bold uppercase tracking-wide text-[#B9862A]">Bônus para quem se certifica</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#14213A]">{O.bonusNome}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#516278]">
                Ao escolher a certificação de 40 horas do Auxiliar Administrativo, você ganha o curso de informática com o
                certificado de {O.bonusHoras} horas já incluso. É só concluir as aulas e a prova.
              </p>
            </div>
          </div>
        </section>

        {/* estuda de verdade */}
        <section className="py-14">
          <div className="mx-auto max-w-[820px] px-6 text-center">
            <h2 className="font-display text-3xl font-extrabold text-[#14213A]">Aqui você estuda de verdade</h2>
            <p className="mx-auto mt-3 max-w-[620px] text-[16px] leading-relaxed text-[#516278]">
              O certificado só é liberado depois que você conclui todas as aulas e passa na prova final. Ele tem código e QR
              Code de validação: é a prova do que você aprendeu.
            </p>
          </div>
        </section>

        {/* chamada final */}
        <section className="bg-[#0149AF] py-14 text-white">
          <div className="mx-auto max-w-[820px] px-6 text-center">
            <h2 className="font-display text-3xl font-extrabold">Comece hoje, de graça</h2>
            <p className="mt-3 text-[16px] text-[#DCE6F5]">Curso gratuito. Certificação opcional, com o bônus de informática.</p>
            <div className="mt-7">
              <Botao claro>Inscreva-se grátis →</Botao>
            </div>
          </div>
        </section>
      </main>
      <RodapeSite />
    </div>
  );
}
