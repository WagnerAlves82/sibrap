import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { OFERTA_AUXILIAR } from "@/lib/oferta-auxiliar";

// Entrada da oferta do anúncio: exige conta, marca o aluno na oferta, matricula no curso (gratuito) e leva às aulas.
export default async function EntradaOfertaAuxiliarPage() {
  const supabase = await criarClienteSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/cadastro?next=${encodeURIComponent(OFERTA_AUXILIAR.entrada)}`);

  await Promise.all([
    (criarClienteSupabaseAdmin() as unknown as SupabaseClient)
      .from("ofertas_alunos")
      .upsert({ user_id: user.id, oferta: OFERTA_AUXILIAR.chave }, { onConflict: "user_id,oferta", ignoreDuplicates: true }),
    supabase.rpc("matricular_curso", { p_curso_slug: OFERTA_AUXILIAR.cursoSlug }),
  ]);
  redirect(`/minha-area/cursos/${OFERTA_AUXILIAR.cursoSlug}`);
}
