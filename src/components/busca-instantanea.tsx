"use client";

// Busca do cabeçalho com resultados enquanto digita (Wagner, 17/12/2026): a pessoa digita
// "assistente administrativa" em qualquer página (inclusive a home) e já vê o curso, com foto,
// para clicar. Enter abre o primeiro resultado; "Ver todos" leva para /busca.
// O índice (cursos + apostilas) vem de /api/busca, em cache, e só é baixado ao focar a busca.

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { buscarNoIndice, type ItemBusca } from "@/lib/busca";

let indiceCache: Promise<ItemBusca[]> | null = null;
function carregarIndice(): Promise<ItemBusca[]> {
  indiceCache ??= fetch("/api/busca")
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => {
      indiceCache = null;
      return [];
    });
  return indiceCache;
}

export function BuscaInstantanea({ className = "", placeholder }: { className?: string; placeholder: string }) {
  const router = useRouter();
  const idLista = useId();
  const caixa = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [indice, setIndice] = useState<ItemBusca[] | null>(null);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);

  const resultados = indice ? buscarNoIndice(indice, q, 8) : [];
  const digitou = q.trim().length >= 2;
  const mostrar = aberto && digitou;

  useEffect(() => {
    const fora = (e: MouseEvent) => {
      if (caixa.current && !caixa.current.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener("mousedown", fora);
    return () => document.removeEventListener("mousedown", fora);
  }, []);

  const preparar = () => {
    setAberto(true);
    if (!indice) carregarIndice().then(setIndice);
  };

  const ir = (href: string) => {
    setAberto(false);
    router.push(href);
  };

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const termo = q.trim();
    if (!termo) return;
    const escolhido = resultados[ativo];
    ir(escolhido ? escolhido.href : `/busca?q=${encodeURIComponent(termo)}`);
  };

  const teclas = (e: React.KeyboardEvent) => {
    if (!mostrar || !resultados.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAtivo((a) => (a + 1) % resultados.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAtivo((a) => (a - 1 + resultados.length) % resultados.length);
    } else if (e.key === "Escape") {
      setAberto(false);
    }
  };

  return (
    <div ref={caixa} className={`relative ${className}`}>
      <form action="/busca" method="get" role="search" onSubmit={enviar}>
        <label className="relative block">
          <span className="sr-only">Buscar cursos, apostilas e notícias</span>
          <svg aria-hidden width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setAtivo(0);
              preparar();
            }}
            onFocus={preparar}
            onKeyDown={teclas}
            placeholder={placeholder}
            enterKeyHint="search"
            autoComplete="off"
            role="combobox"
            aria-expanded={mostrar}
            aria-controls={idLista}
            aria-autocomplete="list"
            className="w-full rounded-full border border-[#D7DEE6] bg-[#F6F8FB] py-2.5 pl-10 pr-4 text-[14.5px] font-normal text-[#14213A] shadow-[inset_0_1px_2px_rgba(11,42,74,0.05)] transition-[border-color,box-shadow,background-color] placeholder:text-[#7A8A99] focus:border-brand focus:bg-white focus:shadow-[0_0_0_3px_rgba(1,73,175,0.12)] focus:outline-none md:py-2 md:text-[13px]"
          />
        </label>
      </form>

      {mostrar && (
        <div
          id={idLista}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-[70vh] overflow-y-auto border border-[#D7DEE6] bg-white text-left shadow-[0_24px_50px_-20px_rgba(11,42,74,0.45)]"
        >
          {!indice && <p className="px-4 py-3 text-[13.5px] text-[#516278]">Procurando…</p>}
          {indice && resultados.length === 0 && (
            <p className="px-4 py-3 text-[13.5px] text-[#516278]">
              Nada encontrado para “{q.trim()}”. Tente outra palavra, como o nome da profissão.
            </p>
          )}
          {resultados.map((r, i) => (
            <Link
              key={r.href}
              href={r.href}
              role="option"
              aria-selected={i === ativo}
              onMouseEnter={() => setAtivo(i)}
              onClick={() => setAberto(false)}
              className={`flex items-center gap-3 border-b border-[#EEF2F6] px-3 py-2.5 ${i === ativo ? "bg-[#EEF4FC]" : "bg-white"}`}
            >
              <span className="relative h-11 w-16 shrink-0 overflow-hidden bg-[#E6EEF7]">
                {r.foto && <Image src={r.foto} alt="" fill sizes="64px" className={r.tipo === "apostila" ? "object-contain" : "object-cover"} />}
              </span>
              <span className="min-w-0">
                <span className="block font-data text-[10.5px] font-semibold uppercase tracking-wide text-accent-2">
                  {r.tipo === "curso" ? "Curso" : "Apostila"}
                </span>
                <span className="block truncate text-[14px] font-bold text-[#14213A]">{r.titulo}</span>
                <span className="block truncate text-[12.5px] text-[#516278]">{r.sub}</span>
              </span>
            </Link>
          ))}
          <Link
            href={`/busca?q=${encodeURIComponent(q.trim())}`}
            onClick={() => setAberto(false)}
            className="block px-4 py-2.5 text-[13px] font-bold text-brand hover:underline"
          >
            Ver todos os resultados, inclusive notícias →
          </Link>
        </div>
      )}
    </div>
  );
}
