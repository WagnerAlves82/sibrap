// Foto quadrada (1:1, 1080x1080, JPEG) do curso para o post do Facebook (19/12/2026).
// Usa a mesma foto do card; curso novo com foto em FOTOS_POR_CURSO já funciona sem gerar nada à mão.
import sharp from "sharp";
import { FOTOS_POR_CURSO } from "@/lib/cursos-fotos";

export const runtime = "nodejs";

// Cards que não ficam bons no corte quadrado (texto cortado) usam outra foto do próprio curso.
const FOTO_QUADRADA: Record<string, string> = {
  "conserto-e-manutencao-de-celulares": "/cursos/conserto-e-manutencao-de-celulares/tecnico-bancada.webp",
  "reciclagem-na-industria": "/cursos/reciclagem-na-industria/hero.avif",
};

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const src = FOTO_QUADRADA[slug] ?? FOTOS_POR_CURSO[slug];
  if (!src) return new Response("não encontrado", { status: 404 });
  // arquivos de public/ vêm pela própria URL do site (a função na Vercel não leva a pasta public)
  const r = await fetch(new URL(encodeURI(src), new URL(req.url).origin));
  if (!r.ok) return new Response("foto indisponível", { status: 502 });
  const base = sharp(Buffer.from(await r.arrayBuffer())).flatten({ background: "#ffffff" }).resize(1080, 1080, { fit: "cover", position: "centre" });
  // no máximo 150 KB, regra das fotos do site
  let jpg = await base.clone().jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  for (let q = 74; jpg.length > 150_000 && q >= 50; q -= 8) jpg = await base.clone().jpeg({ quality: q, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400" },
  });
}
