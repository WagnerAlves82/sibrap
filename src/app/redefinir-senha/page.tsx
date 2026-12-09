import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { Alert } from "@/components/alert";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { linkRecuperacaoValido } from "@/lib/recuperacao-senha";
import { FormRedefinir } from "./FormRedefinir";

export const metadata: Metadata = { title: "Criar nova senha", robots: { index: false } };

export default async function RedefinirSenhaPage({
  searchParams,
}: {
  searchParams: Promise<{ th?: string; e?: string; s?: string; aviso?: string }>;
}) {
  // Link novo (08/12/2026): token + prazo + assinatura na URL; abre em qualquer aparelho.
  // O token só é gasto ao salvar a senha.
  const sp = await searchParams;
  const link = { th: sp.th, e: sp.e, s: sp.s };
  if (sp.th) {
    if (linkRecuperacaoValido(link)) {
      return (
        <AuthShell titulo="Crie sua nova senha" subtitulo="Escolha uma senha que só você saiba.">
          <FormRedefinir link={link} />
        </AuthShell>
      );
    }
    return <LinkExpirado />;
  }

  // links antigos (sessão aberta pelo /auth/confirmar ou /auth/callback)
  const supabase = await criarClienteSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return <LinkExpirado />;

  return (
    <AuthShell titulo="Crie sua nova senha" subtitulo="Escolha uma senha que só você saiba.">
      {sp.aviso === "email" && (
        <Alert variant="aviso" claro className="mb-4 text-sm">
          A senha não pode conter o seu e-mail. Escolha outra.
        </Alert>
      )}
      <FormRedefinir />
    </AuthShell>
  );
}

function LinkExpirado() {
    return (
      <AuthShell titulo="Link expirado" subtitulo="Esse link não vale mais.">
        <Alert variant="aviso" claro className="text-sm">
          Por segurança, os links de recuperação expiram e só podem ser usados
          uma vez. Peça um novo para continuar.
        </Alert>
        <Link
          href="/esqueci-senha"
          className="mt-5 block w-full rounded-lg bg-accent px-5 py-3.5 text-center text-[15px] font-bold text-accent-ink transition-colors hover:brightness-105"
        >
          Pedir novo link
        </Link>
      </AuthShell>
    );
}
