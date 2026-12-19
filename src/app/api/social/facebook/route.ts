// src/app/api/social/facebook/route.ts
//
// POST (chamado pelo GitHub Actions, ver .github/workflows/facebook-posts.yml):
// escolhe a matéria publicada MAIS RECENTE ainda não divulgada e publica
// na Página do Facebook. Respeita o teto diário (padrão: 6 por dia, no
// horário de Brasília) — cada chamada publica no máximo 1 matéria.
//
// Importância = peso da esfera (nacional > economia mista > estadual >
// prefeituras) + destaque + ajuste manual do admin; empate = a mais nova.
// A cada 3 matérias sai 1 CURSO sorteado, com foto 1:1 (19/12/2026; antes era apostila). O curso só
// repete depois que todos os cursos ativos saíram (tabela facebook_cursos, coluna ciclo).
// Exige "Authorization: Bearer <SOCIAL_SECRET>". Com ?dry=1 só mostra o que
// seria publicado, sem postar nem gravar nada.

import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { pontuacaoDivulgacao, resumoAutomatico, rotuloEsfera, type PostRow } from "@/lib/blog";
import type { SupabaseClient } from "@supabase/supabase-js";
import { montarTextoCurso, type CursoFacebook } from "@/lib/facebook-curso";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sibrap.tec.br";
const API = `https://graph.facebook.com/${process.env.FACEBOOK_GRAPH_VERSION ?? "v26.0"}`;
const JANELA_DIAS = 7; // não divulga matéria velha
const MATERIAS_POR_CURSO = 3; // a cada 3 matérias, 1 post de curso
const CURSOS_SEM_MATERIA_POR_DIA = 2; // sem matéria nova, até 2 posts de curso no dia
const INTERVALO_CURSO_SEM_MATERIA_H = 4;

function autorizado(request: NextRequest): boolean {
  const recebido = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const segredo = process.env.SOCIAL_SECRET;
  if (!recebido || !segredo || segredo.length < 32) return false;
  const a = Buffer.from(recebido);
  const b = Buffer.from(segredo);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Início do dia em Brasília (UTC-3, sem horário de verão) em UTC.
function inicioDoDiaBrasilia(): Date {
  const brt = new Date(Date.now() - 3 * 3600e3);
  brt.setUTCHours(0, 0, 0, 0);
  return new Date(brt.getTime() + 3 * 3600e3);
}

function montarTexto(post: PostRow): string {
  const resumo = (post.resumo || resumoAutomatico(post.conteudo, 260)).trim();
  const esfera = rotuloEsfera(post.esfera);
  const padrao = ["#ConcursoPúblico", post.uf ? `#Concursos${post.uf}` : null, esfera === "Prefeituras" ? "#Prefeitura" : null, "#SIBRAP"];
  // hashtags próprias da matéria (órgão, cidade, ano...) vêm primeiro; as padrão completam até 8
  const proprias = (post.hashtags ?? []).map((t) => t.trim()).filter((t) => /^#\S+$/.test(t));
  const tags = [...new Set([...proprias, ...padrao.filter((t): t is string => !!t)])].slice(0, 8).join(" ");
  const utm = (alvo: string) => `${siteUrl}${alvo}?utm_source=facebook&utm_medium=organico&utm_campaign=${post.slug}`;
  // chamada para a venda: apostila do próprio concurso, se existir; senão a vitrine de apostilas
  const apostila = post.apostilas_slugs?.[0];
  const cta = apostila
    ? `📘 Apostila completa para este concurso, com questões e simulado: ${utm(`/apostilas/${apostila}`)}`
    : `📘 Apostilas para concursos municipais, com questões e simulado: ${utm("/apostilas")}`;
  return `📢 ${post.seo_titulo || post.titulo}

${resumo}

Edital, prazos e passo a passo na matéria 👇

${cta}

${tags}`;
}

type Admin = ReturnType<typeof criarClienteSupabaseAdmin>;

// facebook_cursos ainda não está nos tipos gerados do banco
const solto = (admin: Admin) => admin as unknown as SupabaseClient;

// Sorteia um curso que ainda não saiu no ciclo atual e posta com a foto quadrada.
async function postarCurso(
  admin: Admin,
  { dry, pageId, token, slug }: { dry: boolean; pageId?: string; token?: string; slug?: string }
): Promise<NextResponse | null> {
  const db = solto(admin);
  const [{ data: cursos, error: e1 }, { data: ultimos, error: e2 }] = await Promise.all([
    db.from("cursos").select("id, slug, nome, subtitulo, carga_horaria_horas, categoria, certificado_gratuito").eq("ativo", true).returns<CursoFacebook[]>(),
    db.from("facebook_cursos").select("curso_id, ciclo").order("ciclo", { ascending: false }).order("postado_em", { ascending: false }).limit(1),
  ]);
  if (e1 || e2) return NextResponse.json({ ok: false, erro: (e1 ?? e2)!.message }, { status: 500 });
  if (!cursos?.length) return null;

  let ciclo = (ultimos?.[0]?.ciclo as number | undefined) ?? 1;
  const { data: feitos, error: e3 } = await db.from("facebook_cursos").select("curso_id").eq("ciclo", ciclo);
  if (e3) return NextResponse.json({ ok: false, erro: e3.message }, { status: 500 });
  const jaSaiu = new Set((feitos ?? []).map((f) => f.curso_id as string));
  let candidatos = cursos.filter((c) => !jaSaiu.has(c.id));
  if (!candidatos.length) {
    // todos saíram: começa outra volta, sem repetir em seguida o último postado
    ciclo += 1;
    candidatos = cursos.filter((c) => c.id !== ultimos?.[0]?.curso_id);
    if (!candidatos.length) candidatos = cursos;
  }
  // `slug` (parâmetro ?curso=) escolhe um curso em vez de sortear, mas só se ele ainda não saiu na volta atual
  const curso = slug ? candidatos.find((c) => c.slug === slug) : candidatos[crypto.randomInt(candidatos.length)];
  if (!curso) return NextResponse.json({ ok: false, erro: `curso não encontrado ou já postado neste ciclo: ${slug}` }, { status: 404 });

  const { data: pago } = await admin.from("produtos").select("slug").eq("slug", `curso-${curso.slug}`).eq("ativo", true).maybeSingle();
  const link = `${siteUrl}/cursos/${curso.slug}?utm_source=facebook&utm_medium=organico&utm_campaign=curso-${curso.slug}`;
  const message = montarTextoCurso(curso, !!pago, link);
  const foto = `https://www.sibrap.tec.br/og/curso-quadrado/${curso.slug}`;
  const temFoto = await fetch(foto, { signal: AbortSignal.timeout(15000) })
    .then((r) => r.ok && (r.headers.get("content-type") ?? "").startsWith("image/jpeg"))
    .catch(() => false);

  if (dry) {
    return NextResponse.json({ ok: true, dry: true, tipo: "curso", curso: curso.slug, ciclo, faltam_no_ciclo: candidatos.length, foto: temFoto ? foto : null, message });
  }
  // o post de curso é sempre com a foto 1:1: sem ela, não posta
  if (!temFoto) return NextResponse.json({ ok: false, erro: `sem foto quadrada: ${curso.slug}` }, { status: 502 });

  // reserva antes de postar (unique curso+ciclo evita duplicar se duas execuções se cruzarem)
  const reserva = await db.from("facebook_cursos").insert({ curso_id: curso.id, ciclo }).select("id").single();
  if (reserva.error) return NextResponse.json({ ok: true, publicado: false, motivo: "curso já reservado por outra execução" });

  const resposta = await fetch(`${API}/${pageId}/photos`, {
    method: "POST",
    body: new URLSearchParams({ url: foto, caption: message, access_token: token! }),
    signal: AbortSignal.timeout(30000),
  }).catch(() => null);
  const json = ((await resposta?.json().catch(() => ({}))) ?? {}) as { id?: string; post_id?: string; error?: { message?: string } };
  const id = json.post_id ?? json.id;
  if (!resposta?.ok || !id) {
    await db.from("facebook_cursos").delete().eq("id", reserva.data.id);
    return NextResponse.json({ ok: false, erro: json.error?.message ?? `HTTP ${resposta?.status ?? "sem resposta"}` }, { status: 502 });
  }
  await db.from("facebook_cursos").update({ facebook_post_id: id }).eq("id", reserva.data.id);
  return NextResponse.json({ ok: true, publicado: true, tipo: "curso", curso: curso.slug, ciclo, facebook_id: id });
}

export async function POST(request: NextRequest) {
  if (!autorizado(request)) return NextResponse.json({ erro: "não autorizado" }, { status: 401 });

  const dry = request.nextUrl.searchParams.get("dry") === "1";
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const token = process.env.FACEBOOK_PAGE_TOKEN;
  if (!dry && (!pageId || !token)) {
    return NextResponse.json({ erro: "FACEBOOK_PAGE_ID/FACEBOOK_PAGE_TOKEN não configurados" }, { status: 500 });
  }

  const limiteDia = Math.max(1, Number(process.env.FACEBOOK_MAX_POR_DIA) || 6);
  const admin = criarClienteSupabaseAdmin();

  const inicioDia = inicioDoDiaBrasilia().toISOString();
  const [{ count: materiasHoje }, { count: cursosHoje }] = await Promise.all([
    admin.from("posts").select("id", { count: "exact", head: true }).gte("facebook_postado_em", inicioDia),
    solto(admin).from("facebook_cursos").select("id", { count: "exact", head: true }).gte("postado_em", inicioDia),
  ]);
  if ((materiasHoje ?? 0) + (cursosHoje ?? 0) >= limiteDia) {
    return NextResponse.json({ ok: true, publicado: false, motivo: `teto diário (${limiteDia}) atingido` });
  }

  // ?curso=<slug>: divulga esse curso agora, sem esperar a vez
  const forcado = request.nextUrl.searchParams.get("curso");
  if (forcado) {
    const vez = await postarCurso(admin, { dry, pageId, token, slug: forcado });
    if (vez) return vez;
  }

  // Rodízio: depois de MATERIAS_POR_CURSO matérias postadas desde o último post de curso, é a vez de um curso.
  const { data: ultimoCurso } = await solto(admin)
    .from("facebook_cursos")
    .select("postado_em")
    .order("postado_em", { ascending: false })
    .limit(1)
    .maybeSingle<{ postado_em: string }>();
  let consultaMaterias = admin.from("posts").select("id", { count: "exact", head: true }).not("facebook_postado_em", "is", null);
  if (ultimoCurso) consultaMaterias = consultaMaterias.gt("facebook_postado_em", ultimoCurso.postado_em);
  const { count: materiasDesdeCurso } = await consultaMaterias;

  if ((materiasDesdeCurso ?? 0) >= MATERIAS_POR_CURSO) {
    const vez = await postarCurso(admin, { dry, pageId, token });
    if (vez) return vez;
    // sem curso disponível: segue com matéria
  }

  const desde = new Date(Date.now() - JANELA_DIAS * 86400e3).toISOString();
  const { data } = await admin
    .from("posts")
    .select("*")
    .eq("status", "publicada")
    .is("facebook_postado_em", null)
    .gte("publicado_em", desde)
    .order("publicado_em", { ascending: false })
    .limit(100);

  // regra: sempre a matéria MAIS ATUAL; a pontuação (esfera/destaque/importância) só desempata
  const escolhido = (data ?? []).sort(
    (a, b) => (b.publicado_em ?? "").localeCompare(a.publicado_em ?? "") || pontuacaoDivulgacao(b) - pontuacaoDivulgacao(a)
  )[0];
  if (!escolhido) {
    // Sem matéria nova (fim de semana, blog sem publicar): o dia não fica sem post, entra um curso
    // — no máximo 2 por dia e com 4 h de intervalo, para não virar spam.
    const ultima = ultimoCurso ? new Date(ultimoCurso.postado_em).getTime() : 0;
    const passouIntervalo = Date.now() - ultima >= INTERVALO_CURSO_SEM_MATERIA_H * 3600e3;
    if ((cursosHoje ?? 0) < CURSOS_SEM_MATERIA_POR_DIA && passouIntervalo) {
      const vez = await postarCurso(admin, { dry, pageId, token });
      if (vez) return vez;
    }
    return NextResponse.json({ ok: true, publicado: false, motivo: "nada pendente" });
  }

  const link = `${siteUrl}/noticias/${escolhido.slug}?utm_source=facebook&utm_medium=organico&utm_campaign=${escolhido.slug}`;
  const message = montarTexto(escolhido);
  if (dry) return NextResponse.json({ ok: true, dry: true, post: escolhido.slug, pontos: pontuacaoDivulgacao(escolhido), message, link });

  // reserva a matéria antes de postar (evita duplicar se duas execuções se cruzarem)
  const reservada = await admin
    .from("posts")
    .update({ facebook_postado_em: new Date().toISOString() })
    .eq("id", escolhido.id)
    .is("facebook_postado_em", null)
    .select("id");
  if (!reservada.data?.length) return NextResponse.json({ ok: true, publicado: false, motivo: "já reservada por outra execução" });

  const corpo = new URLSearchParams({ message, link, access_token: token! });
  const resposta = await fetch(`${API}/${pageId}/feed`, { method: "POST", body: corpo, signal: AbortSignal.timeout(30000) });
  const json = (await resposta.json().catch(() => ({}))) as { id?: string; error?: { message?: string } };

  if (!resposta.ok || !json.id) {
    await admin.from("posts").update({ facebook_postado_em: null }).eq("id", escolhido.id);
    return NextResponse.json({ ok: false, erro: json.error?.message ?? `HTTP ${resposta.status}` }, { status: 502 });
  }

  await admin.from("posts").update({ facebook_post_id: json.id }).eq("id", escolhido.id);
  return NextResponse.json({ ok: true, publicado: true, post: escolhido.slug, facebook_id: json.id });
}
