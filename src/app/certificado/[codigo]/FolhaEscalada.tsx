"use client";

// A folha do certificado é montada sempre no tamanho real de um A4 deitado (297 mm) e reduzida
// inteira para caber na tela (07/12/2026). Antes ela era desenhada direto no tamanho da tela; no celular,
// bordas de 1 px e arredondamentos de fonte ocupavam proporcionalmente mais e o verso passava da moldura.
import { useLayoutEffect, useRef, useState } from "react";

const A4_PX = (297 * 96) / 25.4; // 297 mm em px CSS

export function FolhaEscalada({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(1);

  useLayoutEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const medir = () => setEscala(Math.min(1, el.clientWidth / A4_PX));
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={caixa}
      className={`folha-escala ${className}`}
      style={{ width: "min(100%, 297mm)", aspectRatio: "297 / 210", position: "relative", overflow: "hidden" }}
    >
      <div className="folha-escala-interna" style={{ width: "297mm", transformOrigin: "top left", transform: `scale(${escala})` }}>
        {children}
      </div>
    </div>
  );
}
