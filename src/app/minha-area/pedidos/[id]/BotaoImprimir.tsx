"use client";

export function BotaoImprimir() {
  return (
    <button type="button" onClick={() => window.print()} className="bg-[#B9862A] px-4 py-2 text-sm font-bold text-[#231703]">
      Imprimir / salvar PDF
    </button>
  );
}
