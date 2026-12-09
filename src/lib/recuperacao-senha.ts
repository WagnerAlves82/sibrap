// src/lib/recuperacao-senha.ts
//
// Link de "criar nova senha" que funciona em QUALQUER aparelho (08/12/2026).
// O fluxo antigo (resetPasswordForEmail + PKCE) só abria no mesmo navegador que
// pediu o link; quem pedia no notebook e abria o e-mail no celular via "link expirado".
//
// Agora o token de recuperação é gerado pela chave de serviço (generateLink) e vai
// no link junto com o prazo e uma assinatura HMAC:
//   - uso único: o token do Supabase é consumido no verifyOtp, só quando a pessoa
//     SALVA a nova senha (abrir o link não gasta; leitores de link do e-mail não o queimam);
//   - validade curta: 60 min, conferidos pela assinatura (e o Supabase também expira o token);
//   - a assinatura impede trocar o prazo ou montar link com token de outra origem.

import crypto from "node:crypto";

export const VALIDADE_MIN = 60;

function chave(): string {
  const base = process.env.ADMIN_SESSION_SECRET ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!base) throw new Error("segredo do link de senha ausente");
  return crypto.createHmac("sha256", base).update("sibrap:recuperacao-senha:v1").digest("hex");
}

function assinatura(tokenHash: string, expira: number): string {
  return crypto.createHmac("sha256", chave()).update(`${tokenHash}.${expira}`).digest("base64url");
}

export function montarLinkRecuperacao(siteUrl: string, tokenHash: string): string {
  const expira = Math.floor(Date.now() / 1000) + VALIDADE_MIN * 60;
  const p = new URLSearchParams({ th: tokenHash, e: String(expira), s: assinatura(tokenHash, expira) });
  return `${siteUrl}/redefinir-senha?${p.toString()}`;
}

export type LinkRecuperacao = { th: string; e: string; s: string };

/** Confere assinatura e prazo (não consome o token). */
export function linkRecuperacaoValido(l: Partial<LinkRecuperacao>): l is LinkRecuperacao {
  if (!l.th || !l.e || !l.s || !/^\d+$/.test(l.e) || l.th.length > 200) return false;
  const expira = Number(l.e);
  if (expira < Date.now() / 1000) return false;
  const esperado = Buffer.from(assinatura(l.th, expira));
  const recebido = Buffer.from(l.s);
  return esperado.length === recebido.length && crypto.timingSafeEqual(esperado, recebido);
}
