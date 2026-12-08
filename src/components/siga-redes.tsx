"use client";

// Convites para seguir o SIBRAP no Facebook e no Instagram (07/12/2026).
// - IconesRedes: ícones simples (rodapé do site).
// - BotoesRedes: os dois botões, para usar dentro de outros blocos (certificado etc.).
// - ConviteRedes: cartão flutuante na área do aluno; some de vez depois do clique e por 14 dias ao fechar.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CHAMADA_REDES, REDES, linkRede, type Rede } from "@/lib/redes-sociais";

export function IconeRede({ rede, className = "h-4 w-4" }: { rede: Rede; className?: string }) {
  return rede === "facebook" ? (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

const CHAVE = "sibrap-redes";
const marcarSeguiu = () => {
  try {
    localStorage.setItem(CHAVE, "seguiu");
  } catch {}
};

export function IconesRedes({ origem, className = "" }: { origem: string; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {(Object.keys(REDES) as Rede[]).map((r) => (
        <a
          key={r}
          href={linkRede(r, origem)}
          target="_blank"
          rel="noopener"
          onClick={marcarSeguiu}
          aria-label={`SIBRAP no ${REDES[r].nome}`}
          className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/80 transition-colors hover:bg-white hover:text-[#0B2A4A]"
        >
          <IconeRede rede={r} />
        </a>
      ))}
    </div>
  );
}

export function BotoesRedes({ origem, className = "" }: { origem: string; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2 ${className}`}>
      {(Object.keys(REDES) as Rede[]).map((r) => (
        <a
          key={r}
          href={linkRede(r, origem)}
          target="_blank"
          rel="noopener"
          onClick={marcarSeguiu}
          style={{ backgroundColor: REDES[r].cor }}
          className="flex items-center justify-center gap-2 px-3 py-2.5 text-[14px] font-bold text-white transition hover:brightness-110"
        >
          <IconeRede rede={r} />
          {r === "facebook" ? "Curtir" : "Seguir"}
        </a>
      ))}
    </div>
  );
}

// momento: convite de uma ocasião certa (início do curso, aprovação na prova). Aparece UMA vez por momento,
// mesmo que o aluno tenha fechado o convite geral há menos de 14 dias; só some de vez para quem já seguiu (08/12/2026).
export function ConviteRedes({
  origem,
  destaque = false,
  momento,
  titulo,
}: {
  origem: string;
  destaque?: boolean;
  momento?: string;
  titulo?: string;
}) {
  const [visivel, setVisivel] = useState(false);
  const caminho = usePathname();
  // nas aulas e na prova quem convida é o convite de momento; o geral não aparece por cima
  const ocultoAqui = !momento && /\/(aula|prova)(\/|$)/.test(caminho ?? "");
  const chaveMomento = momento ? `${CHAVE}-m:${momento}` : null;

  useEffect(() => {
    if (ocultoAqui) return;
    let estado: string | null = null;
    let jaViuMomento = false;
    try {
      estado = localStorage.getItem(CHAVE);
      if (chaveMomento) jaViuMomento = localStorage.getItem(chaveMomento) !== null;
    } catch {}
    if (estado === "seguiu") return;
    if (chaveMomento) {
      if (jaViuMomento) return;
    } else if (estado?.startsWith("fechou:") && Date.now() - Number(estado.slice(7)) < 14 * 86_400_000) return;
    const t = setTimeout(() => setVisivel(true), destaque ? 1500 : 4000);
    return () => clearTimeout(t);
  }, [destaque, chaveMomento, ocultoAqui]);

  if (!visivel) return null;
  const fechar = () => {
    try {
      localStorage.setItem(CHAVE, `fechou:${Date.now()}`);
      if (chaveMomento) localStorage.setItem(chaveMomento, "1");
    } catch {}
    setVisivel(false);
  };

  return (
    <aside
      aria-label="Siga o SIBRAP nas redes sociais"
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          try {
            if (chaveMomento) localStorage.setItem(chaveMomento, "1");
          } catch {}
          setTimeout(() => setVisivel(false), 400);
        }
      }}
      className="fixed bottom-4 left-3 right-20 z-40 border border-[#D7DEE6] border-t-4 border-t-[#B9862A] bg-white p-4 shadow-[0_20px_40px_-18px_rgba(11,42,74,0.45)] sm:right-auto sm:w-[340px]"
    >
      <button type="button" onClick={fechar} aria-label="Fechar" className="float-right -mr-1 -mt-1 h-7 w-7 text-[#93A0AF] hover:text-[#516278]">
        ✕
      </button>
      <p className="font-display text-[15.5px] font-extrabold leading-snug text-[#14213A]">
        {titulo ?? (destaque ? "Bem-vindo ao SIBRAP! Siga a gente" : "Siga o SIBRAP nas redes")}
      </p>
      <p className="mt-1 text-[13px] leading-snug text-[#516278]">{CHAMADA_REDES}</p>
      <BotoesRedes
        origem={origem}
        className="mt-3"
      />
    </aside>
  );
}
