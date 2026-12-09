/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) só aceita <img> */
// Imagem de compartilhamento das páginas de curso (Facebook/Instagram/WhatsApp), 1200x630 (07/12/2026).
// A foto do topo entra INTEIRA (sem corte, para não cortar rosto) e o resto vira a faixa azul com o nome do curso.
// Cache longo na CDN: a imagem só muda quando a foto ou o nome do curso mudam (use ?v= para forçar).
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { criarClienteSupabasePublico } from "@/lib/supabase-publico";
import { FOTOS_HERO_POR_CURSO, FOTO_HERO_PADRAO } from "@/lib/fotos-hero-cursos";

export const runtime = "nodejs";

const W = 1200;
const H = 630;

async function fonteGoogle(familia: string, peso: number, texto: string) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${familia}:wght@${peso}&text=${encodeURIComponent(texto)}`).then((r) => r.text());
  const m = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
  if (!m) throw new Error(`fonte ${familia} não encontrada`);
  return fetch(m[1]).then((r) => r.arrayBuffer());
}

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = criarClienteSupabasePublico();
  const { data: curso } = await supabase
    .from("cursos")
    .select("nome, carga_horaria_horas, profissionalizante, certificado_gratuito")
    .eq("slug", slug)
    .eq("ativo", true)
    .maybeSingle();
  if (!curso) return new Response("não encontrado", { status: 404 });
  const { data: pago } = await supabase.from("produtos").select("slug").eq("slug", `curso-${slug}`).eq("ativo", true).maybeSingle();

  // arquivos de public/ vêm pela própria URL do site (a função na Vercel não leva a pasta public)
  const origem = new URL(req.url).origin;
  const baixar = async (caminho: string) => Buffer.from(await (await fetch(`${origem}${caminho}`)).arrayBuffer());
  // foto do topo: converte para JPEG (o gerador de imagem não lê WebP)
  const src = (FOTOS_HERO_POR_CURSO[slug] ?? FOTO_HERO_PADRAO).src;
  const bruto = await baixar(src);
  // algumas fotos têm cantos arredondados transparentes: corta 3% das bordas antes de usar
  const meta = await sharp(bruto).metadata();
  const iw = meta.width ?? 1200, ih = meta.height ?? 900;
  const mx = Math.round(iw * 0.03), my = Math.round(ih * 0.03);
  const recorte = { left: mx, top: my, width: iw - 2 * mx, height: ih - 2 * my };
  const fw = Math.min(840, Math.round((H * recorte.width) / recorte.height));
  const jpeg = await sharp(bruto).extract(recorte).resize(fw, H, { fit: "cover", position: "attention" }).jpeg({ quality: 82 }).toBuffer();
  const foto = `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  const logo = `data:image/png;base64,${(await baixar("/logo.png")).toString("base64")}`;

  const tipo = (pago ? "Curso online" : curso.profissionalizante ? "Curso profissionalizante grátis" : "Curso online grátis").toUpperCase();
  const linha2 = `${curso.carga_horaria_horas} horas · ${curso.certificado_gratuito ? "certificado grátis" : "com certificado"}`;
  const painel = W - fw;
  const tam = curso.nome.length > 34 ? (painel < 450 ? 34 : 44) : painel < 450 ? 40 : 52;

  const [archivo, publicSans] = await Promise.all([
    fonteGoogle("Archivo", 800, `${curso.nome}SIBRAP`),
    fonteGoogle("Public+Sans", 600, `${tipo}${linha2}sibrap.tec.brSistema Brasileiro de Aprendizagem Profissional`),
  ]);

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0B2A4A", fontFamily: "Public Sans" }}>
        <img src={foto} alt="" width={fw} height={H} style={{ objectFit: "cover" }} />
        <div style={{ width: painel, height: H, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "44px 40px 40px 40px", borderLeft: "8px solid #B9862A" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logo} alt="" width={52} height={52} style={{ borderRadius: 26, background: "#FFFFFF" }} />
            <span style={{ fontFamily: "Archivo", fontSize: 30, color: "#FFFFFF", letterSpacing: 1 }}>SIBRAP</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span style={{ fontSize: 20, color: "#E3A92B", letterSpacing: 1.5 }}>{tipo}</span>
            <span style={{ fontFamily: "Archivo", fontSize: tam, lineHeight: 1.08, color: "#FFFFFF" }}>{curso.nome}</span>
            <span style={{ fontSize: 22, color: "#B9CBDF" }}>{linha2}</span>
          </div>
          <span style={{ fontSize: 22, color: "#FFFFFF" }}>sibrap.tec.br</span>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Archivo", data: archivo, weight: 800, style: "normal" },
        { name: "Public Sans", data: publicSans, weight: 600, style: "normal" },
      ],
    }
  );
  // WhatsApp não mostra prévia de imagem acima de ~600 KB: o PNG do Satori passa de 1 MB, então vai em JPEG (~100 KB).
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400" },
  });
}
