import type { Metadata } from "next";
import Link from "next/link";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { CabecalhoSite, RodapeSite } from "@/components/site-chrome";
import { CardApostila } from "@/components/card-apostila";
import { CardPost } from "@/components/card-post";
import { listarApostilasPublicadas } from "@/lib/apostilas";
import { listarPostsVitrine } from "@/lib/blog";
import { casaComTermos, casaFlexivel, pontuar, termosDaBusca, textoDaApostila, textoDoCurso, textoDoPost } from "@/lib/busca";
import Image from "next/image";
import { FOTO_CURSO_PADRAO, FOTOS_POR_CURSO } from "@/lib/cursos-fotos";

export const metadata: Metadata = {
  title: "Buscar no SIBRAP",
  robots: { index: false },
};

const SUGESTOES = ["assistente administrativo", "Excel", "eletricista", "cuidador", "apostila Curitiba", "técnico de enfermagem Amapá"];

export default async function BuscaPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const busca = q.trim().slice(0, 80);
  const termos = termosDaBusca(busca);

  const supabase = await criarClienteSupabaseServer();
  const [{ data: cursos }, apostilas, posts, { data: userData }] = await Promise.all([
    supabase.from("cursos").select("slug, nome, descricao, carga_horaria_horas, categoria").eq("ativo", true),
    listarApostilasPublicadas(supabase),
    listarPostsVitrine(supabase),
    supabase.auth.getUser(),
  ]);

  const apostilasAchadas = termos.length ? apostilas.filter((a) => casaComTermos(textoDaApostila(a), termos)) : [];
  const postsAchados = termos.length ? posts.filter((p) => casaComTermos(textoDoPost(p), termos)).slice(0, 24) : [];
  const cursosAchados = termos.length
    ? (cursos ?? []).filter((c) => casaFlexivel(textoDoCurso(c), termos)).sort((a, b) => pontuar(b.nome, termos) - pontuar(a.nome, termos))
    : [];
  const nada = termos.length > 0 && cursosAchados.length === 0 && apostilasAchadas.length === 0 && postsAchados.length === 0;

  return (
    <div className="flex min-h-screen flex-col bg-white font-body">
      <CabecalhoSite logado={!!userData.user} semBusca />
      <main className="flex-1 bg-[#F6F8FB] py-10 sm:py-12">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <h1 className="font-display text-[1.8rem] font-extrabold text-[#14213A] sm:text-[2.3rem]">Buscar</h1>
          <form action="/busca" method="get" role="search" className="mt-4 flex max-w-[640px] gap-2">
            <input
              type="search"
              name="q"
              defaultValue={busca}
              autoFocus={!busca}
              placeholder="Ex.: assistente administrativo, Excel, apostila Curitiba"
              aria-label="Buscar cursos, apostilas e notícias"
              className="min-w-0 flex-1 rounded-lg border border-[#D7DEE6] bg-white px-4 py-3 text-[15px] text-[#14213A] focus:border-brand focus:outline-none"
            />
            <button type="submit" className="rounded-lg bg-brand px-5 py-3 text-[15px] font-bold text-white hover:brightness-125">
              Buscar
            </button>
          </form>

          {!termos.length && (
            <div className="mt-6">
              <p className="text-[14px] text-[#516278]">Digite poucas palavras: o nome do curso, a profissão, o órgão ou a cidade. Por exemplo:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGESTOES.map((s) => (
                  <Link
                    key={s}
                    href={`/busca?q=${encodeURIComponent(s)}`}
                    className="rounded-full border border-[#D7DEE6] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#33465E] hover:border-brand hover:text-brand"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {nada && (
            <p className="mt-8 rounded-xl border border-dashed border-[#C4CEDA] bg-white px-6 py-10 text-center text-[15px] text-[#516278]">
              Não achamos nada para “{busca}”. Tente menos palavras, só a cidade ou o cargo, ou veja{" "}
              <Link href="/apostilas" className="font-semibold text-brand underline underline-offset-4">
                todas as apostilas
              </Link>{" "}
              e as{" "}
              <Link href="/noticias" className="font-semibold text-brand underline underline-offset-4">
                notícias
              </Link>
              .
            </p>
          )}

          {cursosAchados.length > 0 && (
            <section className="mt-8" aria-label="Cursos encontrados">
              <h2 className="font-display text-[1.3rem] font-extrabold text-[#14213A]">
                Cursos <span className="font-data text-[14px] font-semibold text-[#516278]">({cursosAchados.length})</span>
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {cursosAchados.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/cursos/${c.slug}`}
                    className="group flex flex-col overflow-hidden border border-[#D7DEE6] bg-white transition-shadow hover:shadow-[0_20px_45px_-24px_rgba(11,42,74,0.35)]"
                  >
                    <span className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image src={FOTOS_POR_CURSO[c.slug] ?? FOTO_CURSO_PADRAO} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                    </span>
                    <span className="flex flex-1 flex-col p-4">
                      <span className="font-data text-[11px] font-semibold uppercase tracking-wide text-accent-2">
                        {c.categoria ?? "Curso"} · {c.carga_horaria_horas} h
                      </span>
                      <span className="mt-1 font-display text-[17px] font-extrabold text-[#14213A]">{c.nome}</span>
                      <span className="mt-auto pt-3 text-[14px] font-bold text-brand">Ver o curso →</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {apostilasAchadas.length > 0 && (
            <section className="mt-8" aria-label="Apostilas encontradas">
              <h2 className="font-display text-[1.3rem] font-extrabold text-[#14213A]">
                Apostilas <span className="font-data text-[14px] font-semibold text-[#516278]">({apostilasAchadas.length})</span>
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {apostilasAchadas.map((a) => (
                  <CardApostila key={a.id} apostila={a} />
                ))}
              </div>
            </section>
          )}

          {postsAchados.length > 0 && (
            <section className="mt-10" aria-label="Notícias encontradas">
              <h2 className="font-display text-[1.3rem] font-extrabold text-[#14213A]">
                Notícias <span className="font-data text-[14px] font-semibold text-[#516278]">({postsAchados.length})</span>
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {postsAchados.map((p) => (
                  <CardPost key={p.id} post={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <RodapeSite />
    </div>
  );
}
