// Índice leve da busca instantânea do cabeçalho: cursos ativos + apostilas publicadas.
// Igual para todos e sem cookies: a Vercel guarda em cache e refaz no máximo a cada 1 h.
import { NextResponse } from "next/server";
import { criarClienteSupabasePublico } from "@/lib/supabase-publico";
import { listarApostilasPublicadas, imagemDeVitrine } from "@/lib/apostilas";
import { FOTO_CURSO_PADRAO, FOTOS_POR_CURSO } from "@/lib/cursos-fotos";
import { textoDaApostila, textoDoCurso, type ItemBusca } from "@/lib/busca";

export const revalidate = 3600;

export async function GET() {
  const supabase = criarClienteSupabasePublico();
  const [{ data: cursos }, apostilas] = await Promise.all([
    supabase.from("cursos").select("slug, nome, descricao, carga_horaria_horas, categoria").eq("ativo", true).order("criado_em"),
    listarApostilasPublicadas(supabase),
  ]);
  const itens: ItemBusca[] = [
    ...(cursos ?? []).map((c) => ({
      tipo: "curso" as const,
      titulo: c.nome,
      sub: `Curso online · ${c.carga_horaria_horas} h${c.categoria ? ` · ${c.categoria}` : ""}`,
      href: `/cursos/${c.slug}`,
      foto: FOTOS_POR_CURSO[c.slug] ?? FOTO_CURSO_PADRAO,
      texto: textoDoCurso(c),
    })),
    ...apostilas.map((a) => ({
      tipo: "apostila" as const,
      titulo: `Apostila ${a.orgao}`,
      sub: `${a.cargo} · ${a.cidade ? `${a.cidade}/` : ""}${a.uf}`,
      href: `/apostilas/${a.slug}`,
      foto: imagemDeVitrine(a)?.url ?? null,
      texto: textoDaApostila(a),
    })),
  ];
  return NextResponse.json(itens, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
