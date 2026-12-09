"use server";

import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { dentroDoLimite, hash, identificarCliente, MSG_MUITAS_TENTATIVAS } from "@/lib/limite";
import { montarLinkRecuperacao, VALIDADE_MIN } from "@/lib/recuperacao-senha";
import { enviarLinkNovaSenha } from "@/lib/resend";

export type EstadoEsqueci = { erro?: string; enviado?: boolean } | null;

export async function solicitarRedefinicao(
  _anterior: EstadoEsqueci,
  formData: FormData
): Promise<EstadoEsqueci> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || !email.includes("@") || email.length > 200) {
    return { erro: "Digite o e-mail da sua conta." };
  }

  const okOrigem = await dentroDoLimite(`esqueci:ip:${await identificarCliente()}`, 8, 3600);
  const okConta = await dentroDoLimite(`esqueci:conta:${hash(email)}`, 3, 3600);
  if (!okOrigem || !okConta) return { erro: MSG_MUITAS_TENTATIVAS };

  // O e-mail sai pelo site (não pelo Supabase) com um link que abre em qualquer aparelho.
  // Qualquer resultado responde igual, pra ninguém descobrir quais e-mails têm conta.
  try {
    const admin = criarClienteSupabaseAdmin();
    const { data, error } = await admin.auth.admin.generateLink({ type: "recovery", email });
    const tokenHash = data?.properties?.hashed_token;
    if (!error && tokenHash && data.user) {
      const provs = ((data.user.app_metadata?.providers as string[] | undefined) ?? []).map(String);
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sibrap.tec.br";
      const meta = (data.user.user_metadata ?? {}) as { nome?: string; full_name?: string };
      await enviarLinkNovaSenha({
        email,
        nome: meta.nome ?? meta.full_name ?? null,
        url: montarLinkRecuperacao(siteUrl, tokenHash),
        usaGoogle: provs.includes("google"),
        temSenha: provs.includes("email"),
        validadeMin: VALIDADE_MIN,
      });
    }
  } catch {
    // silencioso: mesma resposta para todos
  }

  return { enviado: true };
}
