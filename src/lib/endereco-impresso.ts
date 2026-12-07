import type { SupabaseClient } from "@supabase/supabase-js";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";

// Confirmação de endereço do certificado impresso por link com token (tabela enderecos_impresso, só service role).
const admin = () => criarClienteSupabaseAdmin() as unknown as SupabaseClient;

export type EnderecoImpresso = {
  token: string;
  email: string;
  curso_nome: string;
  nome: string | null;
  cep: string | null;
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string | null;
  uf: string | null;
  telefone: string | null;
  confirmado_em: string | null;
};

export async function buscarEnderecoImpresso(t: string | undefined): Promise<EnderecoImpresso | null> {
  if (!t || !/^[A-Za-z0-9_-]{20,64}$/.test(t)) return null;
  const { data } = await admin().from("enderecos_impresso").select("*").eq("token", t).maybeSingle<EnderecoImpresso>();
  return data ?? null;
}

export async function salvarEnderecoImpresso(
  t: string,
  dados: Pick<EnderecoImpresso, "nome" | "cep" | "logradouro" | "numero" | "complemento" | "bairro" | "cidade" | "uf" | "telefone">
): Promise<boolean> {
  const { error } = await admin().from("enderecos_impresso").update({ ...dados, confirmado_em: new Date().toISOString() }).eq("token", t);
  return !error;
}
