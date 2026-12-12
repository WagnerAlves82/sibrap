import { BotaoGoogle, DivisorOuEmail } from "@/components/botao-google";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { caminhoSeguro, veioDeCurso } from "@/lib/auth-redirect";
import { FormCadastro } from "./FormCadastro";

export const metadata: Metadata = { title: "Criar conta grátis", alternates: { canonical: "/cadastro" } };

export default async function CadastroPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; utm_source?: string }>;
}) {
  const { next: nextParam, utm_source } = await searchParams;
  const next = caminhoSeguro(nextParam, "");
  const paraCurso = veioDeCurso(next);

  // já logado (ex.: veio do botão de uma página em cache): segue direto para o destino
  const {
    data: { user },
  } = await (await criarClienteSupabaseServer()).auth.getUser();
  if (user) redirect(next || "/minha-area");

  // nome do curso de onde a pessoa veio (antes o texto citava sempre Informática, mesmo vindo de um curso pago)
  const slugCurso = paraCurso ? next.split("?")[0].split("/")[3] : "";
  const { data: curso } = slugCurso
    ? await criarClienteSupabaseAdmin().from("cursos").select("nome").eq("slug", slugCurso).maybeSingle()
    : { data: null };

  return (
    <AuthShell
      titulo="Crie sua conta grátis"
      subtitulo={
        paraCurso
          ? curso?.nome
            ? `Cadastre-se para acessar o curso ${curso.nome}.`
            : "Cadastre-se para acessar o seu curso."
          : "Responda 10 questões de amostra (5 de Português + 5 de Matemática) no estilo da banca Cesgranrio e receba a apostila grátis."
      }
    >
      <BotaoGoogle next={next || "/minha-area"} rotulo="Cadastrar com Google" />
      <DivisorOuEmail />
      <FormCadastro next={next} utmSource={utm_source ?? ""} />
    </AuthShell>
  );
}
