import Image from "next/image";
import Link from "next/link";
import { SeloAbed } from "@/components/selo-abed";
import { AcessoConta } from "@/components/acesso-conta";
import { BotaoPreferenciasCookies } from "@/components/cookies-consentimento";
import { EMISSOR } from "@/lib/emissor";
import { FaixaBlackFriday } from "@/components/black-friday";
import { MenuCursos } from "@/components/menu-cursos";
import { BotaoSair } from "@/components/botao-sair";
import { LinkSoDeslogado } from "@/components/link-so-deslogado";
import { IconesRedes } from "@/components/siga-redes";
import { BarraAluno } from "@/components/barra-aluno";

type PropsCabecalho = { logado?: boolean; next?: string; semLinks?: boolean; semBusca?: boolean };

/**
 * `aluno`: páginas da Minha área. Com login, mostram a barra do aluno (atalhos, foto, sem busca)
 * em vez da barra do site (Wagner, 21/11/2026).
 */
export function CabecalhoSite({ semFaixaBlackFriday, aluno, ...props }: PropsCabecalho & { semFaixaBlackFriday?: boolean; aluno?: boolean }) {
  return (
    <>
      {!semFaixaBlackFriday && !aluno && <FaixaBlackFriday />}
      {aluno && props.logado ? <BarraAluno /> : <CabecalhoBase {...props} />}
    </>
  );
}

const PLACEHOLDER_BUSCA = "Busque: PM SP, Excel, eletricista…";

function FormBusca({ className = "" }: { className?: string }) {
  return (
    <form action="/busca" method="get" role="search" className={className}>
      <label className="relative block">
        <span className="sr-only">Buscar apostilas, cursos e notícias</span>
        <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          name="q"
          placeholder={PLACEHOLDER_BUSCA}
          enterKeyHint="search"
          className="w-full rounded-full border border-[#D7DEE6] bg-[#F6F8FB] py-2.5 pl-10 pr-4 text-[14.5px] font-normal text-[#14213A] shadow-[inset_0_1px_2px_rgba(11,42,74,0.05)] transition-[border-color,box-shadow,background-color] placeholder:text-[#7A8A99] focus:border-brand focus:bg-white focus:shadow-[0_0_0_3px_rgba(1,73,175,0.12)] focus:outline-none md:py-2 md:text-[13px]"
        />
      </label>
    </form>
  );
}

function CabecalhoBase({ logado, next, semLinks, semBusca }: PropsCabecalho) {
  const itemNav = "px-1.5 py-2 sm:px-2 text-[#33465E] transition-colors hover:text-brand";
  return (
    <header className="border-b-[3px] border-accent bg-white">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6">
        <MenuCursos />
        <Link href="/" aria-label="SIBRAP — página inicial" className="shrink-0">
          <Image
            src="/logo-sibrap.png"
            alt="SIBRAP — Sistema Brasileiro de Aprendizagem Profissional"
            width={707}
            height={154}
            priority
            className="h-7 w-auto min-[400px]:h-9 sm:h-12"
          />
        </Link>

        {/* home (sem links): busca na mesma linha no computador, para não aumentar o cabeçalho acima do hero de tela cheia */}
        {!semBusca && semLinks && <FormBusca className="mx-2 hidden min-w-0 max-w-[460px] flex-1 md:block" />}

        <nav className="ml-auto flex min-w-0 items-center gap-0 text-[13px] font-semibold whitespace-nowrap sm:gap-3 sm:text-sm">
          {!semLinks && (
            <>
              {/* logado não vê "Apostilas" na barra (espaço à toa); o link continua no menu lateral */}
              {logado === undefined ? (
                <LinkSoDeslogado href="/apostilas" className={`hidden sm:inline ${itemNav}`}>
                  Apostilas
                </LinkSoDeslogado>
              ) : (
                !logado && (
                  <Link href="/apostilas" className={`hidden sm:inline ${itemNav}`}>
                    Apostilas
                  </Link>
                )
              )}
              <Link href="/noticias" className={`hidden md:inline ${itemNav}`}>
                Notícias
              </Link>
              <Link href="/cursos" className={`hidden md:inline ${itemNav}`}>
                Cursos
              </Link>
              <Link href="/profissoes" className={`hidden lg:inline ${itemNav}`}>
                Profissões
              </Link>
              <Link href="/curriculo" className={`hidden lg:inline ${itemNav}`}>
                Currículo
              </Link>
              <Link href="/validar" className={`hidden lg:inline ${itemNav}`}>
                Validar certificado
              </Link>
            </>
          )}
          {logado === undefined ? (
            <AcessoConta next={next} />
          ) : (
            <>
              <Link
                href={logado ? "/minha-area" : next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
                className="ml-1 whitespace-nowrap bg-brand px-3 py-2 text-white transition-colors hover:brightness-125 sm:px-4"
              >
                {logado ? "Minha Área" : "Área do aluno"}
              </Link>
              {logado && <BotaoSair />}
            </>
          )}
        </nav>
      </div>
      {/* busca numa linha só dela, de ponta a ponta (Wagner, 21/11/2026): no celular sempre; no computador fora da home */}
      {!semBusca && (
        <div className={`mx-auto max-w-[1180px] px-3 pb-2.5 sm:px-6 ${semLinks ? "md:hidden" : ""}`}>
          <FormBusca />
        </div>
      )}
    </header>
  );
}

export function RodapeSite() {
  const linkRodape = "text-white/70 transition-colors hover:text-white";

  return (
    <footer className="relative overflow-hidden border-t-[3px] border-accent bg-gradient-to-br from-brand to-brand-deep text-white">
      <Image
        src="/logo.png"
        alt=""
        aria-hidden
        width={520}
        height={520}
        className="pointer-events-none absolute -right-16 -bottom-20 h-[280px] w-[280px] opacity-[0.07] sm:h-[360px] sm:w-[360px]"
      />

      <div className="relative mx-auto max-w-[1180px] px-6 py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1.4fr_1fr_1fr_1fr] sm:gap-10">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="" aria-hidden width={40} height={40} className="h-9 w-9 rounded-full" />
              <p className="font-display text-xl font-extrabold tracking-tight text-white">SIBRAP</p>
            </div>
            <p className="mt-2 text-[12.5px] text-white/55">Sistema Brasileiro de Aprendizagem Profissional</p>
            <p className="mt-4 max-w-[36ch] text-[13px] leading-relaxed text-white/70">
              Apostilas e cursos gratuitos pra quem estuda pra concurso público — direto ao ponto do edital.
            </p>
            <p className="mt-5 font-data text-[11px] font-semibold uppercase tracking-wide text-white/55">Siga o SIBRAP</p>
            <IconesRedes origem="rodape-site" className="mt-2" />
            <p className="mt-5 font-data text-[11px] font-semibold uppercase tracking-wide text-white/55">Siga o SIBRAP</p>
            <IconesRedes origem="rodape-site" className="mt-2" />
          </div>

          <div>
            <p className="flex items-center gap-1.5 font-data text-[11px] font-semibold uppercase tracking-wide text-accent">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              Estudar
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
              <li>
                <Link href="/apostilas" className={linkRodape}>
                  Apostilas
                </Link>
              </li>
              <li>
                <Link href="/noticias" className={linkRodape}>
                  Notícias
                </Link>
              </li>
              <li>
                <Link href="/cursos" className={linkRodape}>
                  Cursos
                </Link>
              </li>
              <li>
                <Link href="/profissoes" className={linkRodape}>
                  Profissões
                </Link>
              </li>
              <li>
                <Link href="/empresas" className={linkRodape}>
                  Para empresas
                </Link>
              </li>
              <li>
                <Link href="/curriculo" className={linkRodape}>
                  Gerador de currículo
                </Link>
              </li>
              <li>
                <Link href="/validar" className={linkRodape}>
                  Validar certificado
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="flex items-center gap-1.5 font-data text-[11px] font-semibold uppercase tracking-wide text-accent-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-2" />
              Institucional
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-[13.5px]">
              <li>
                <Link href="/login" className={linkRodape}>
                  Entrar
                </Link>
              </li>
              <li>
                <Link href="/sobre" className={linkRodape}>
                  Sobre o SIBRAP
                </Link>
              </li>
              <li>
                <Link href="/contato" className={linkRodape}>
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/termos" className={linkRodape}>
                  Termos de uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className={linkRodape}>
                  Privacidade
                </Link>
              </li>
              <li>
                <BotaoPreferenciasCookies className={linkRodape} />
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <div className="inline-flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-data text-[11px] font-semibold uppercase tracking-wide text-white/55">Selo</p>
              <div className="inline-flex rounded-lg bg-white px-3.5 py-3">
                <SeloAbed altura={40} fonteLegenda="9.5px" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {EMISSOR.nome} · CNPJ {EMISSOR.cnpj}
          </p>
        </div>
      </div>
    </footer>
  );
}
