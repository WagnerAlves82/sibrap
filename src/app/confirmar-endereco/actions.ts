"use server";

import { redirect } from "next/navigation";
import { buscarEnderecoImpresso, salvarEnderecoImpresso } from "@/lib/endereco-impresso";
import { enviarAvisoEnderecoImpresso } from "@/lib/resend";

export async function confirmarEnderecoAction(form: FormData) {
  const t = String(form.get("t") ?? "");
  const reg = await buscarEnderecoImpresso(t);
  if (!reg) redirect("/confirmar-endereco");
  const campo = (k: string) => String(form.get(k) ?? "").trim().slice(0, 160);
  const dados = {
    nome: campo("nome"),
    cep: campo("cep"),
    logradouro: campo("logradouro"),
    numero: campo("numero"),
    complemento: campo("complemento") || null,
    bairro: campo("bairro"),
    cidade: campo("cidade"),
    uf: campo("uf").toUpperCase().slice(0, 2),
    telefone: campo("telefone"),
  };
  if (!dados.nome || !/^\d{5}-?\d{3}$/.test(dados.cep) || !dados.logradouro || !dados.numero || !dados.bairro || !dados.cidade || dados.uf.length !== 2 || !dados.telefone) {
    redirect(`/confirmar-endereco?t=${encodeURIComponent(t)}&erro=1`);
  }
  await salvarEnderecoImpresso(t, dados);
  await enviarAvisoEnderecoImpresso({ ...dados, email: reg.email, cursoNome: reg.curso_nome, atualizacao: Boolean(reg.confirmado_em) }).catch(console.error);
  redirect(`/confirmar-endereco?t=${encodeURIComponent(t)}&ok=1`);
}
