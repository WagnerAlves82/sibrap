"use server";

import { redirect } from "next/navigation";
import { criarClienteSupabaseServer } from "@/lib/supabase-server";
import { validarSenha } from "@/lib/senha";
import { linkRecuperacaoValido } from "@/lib/recuperacao-senha";

export type EstadoRedefinir = { erro: string } | null;

export async function redefinirSenha(
  _anterior: EstadoRedefinir,
  formData: FormData
): Promise<EstadoRedefinir> {
  const senha = String(formData.get("senha") ?? "");
  const confirmacao = String(formData.get("confirmacao") ?? "");

  if (senha !== confirmacao) return { erro: "As duas senhas não são iguais." };

  const supabase = await criarClienteSupabaseServer();

  // Link novo: confere assinatura e prazo e só então gasta o token (uso único),
  // o que abre a sessão neste navegador, seja qual for o aparelho.
  const link = {
    th: String(formData.get("th") ?? ""),
    e: String(formData.get("e") ?? ""),
    s: String(formData.get("s") ?? ""),
  };
  if (link.th) {
    if (!linkRecuperacaoValido(link)) {
      return { erro: "O link expirou. Peça um novo link em \"Esqueci minha senha\"." };
    }
    // valida a senha antes de gastar o token, para um erro de digitação não queimar o link
    const erroPrevio = validarSenha(senha);
    if (erroPrevio) return { erro: erroPrevio };
    const { data: dadosToken, error: erroToken } = await supabase.auth.verifyOtp({ type: "recovery", token_hash: link.th });
    if (erroToken || !dadosToken.user) {
      return { erro: "Esse link já foi usado ou expirou. Peça um novo em \"Esqueci minha senha\"." };
    }
    // token gasto e sessão aberta: se só faltar a regra do e-mail, segue na página sem o link
    if (validarSenha(senha, dadosToken.user.email ?? "")) redirect("/redefinir-senha?aviso=email");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const erroSenha = validarSenha(senha, user?.email ?? "");
  if (erroSenha) return { erro: erroSenha };
  if (!user) {
    return { erro: "O link expirou. Peça um novo link em \"Esqueci minha senha\"." };
  }

  const { error } = await supabase.auth.updateUser({ password: senha });
  if (error) {
    return {
      erro:
        error.code === "same_password"
          ? "Escolha uma senha diferente da anterior."
          : "Não deu pra trocar a senha agora. Tenta de novo em instantes.",
    };
  }

  redirect("/minha-area");
}
