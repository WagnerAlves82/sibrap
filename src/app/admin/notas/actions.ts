"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ADMIN_COOKIE_NAME } from "@/lib/admin-auth";
import { sessaoAdminValida } from "@/lib/admin-sessao";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { enviarNotaEmitida } from "@/lib/resend";

async function exigirAdmin() {
  const cookieStore = await cookies();
  if (!(await sessaoAdminValida(cookieStore.get(ADMIN_COOKIE_NAME)?.value))) throw new Error("Não autorizado");
}

const texto = (f: FormData, k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max) || null;

// Registra uma NFS-e emitida fora do sistema (Emissor Nacional / prefeitura) e avisa o aluno por e-mail.
export async function registrarNotaEmitida(form: FormData) {
  await exigirAdmin();
  const id = texto(form, "id");
  const numero = texto(form, "numero", 40);
  if (!id || !numero) return;
  const pdf = texto(form, "pdf_url", 1000);
  const admin = criarClienteSupabaseAdmin() as unknown as SupabaseClient;
  const { data: nota } = await admin
    .from("notas_fiscais")
    .update({
      status: "emitida",
      numero,
      chave_acesso: texto(form, "chave_acesso", 80),
      pdf_url: pdf && /^https:\/\//.test(pdf) ? pdf : null,
      tomador_documento: texto(form, "tomador_documento", 20),
      erro: null,
      emitida_em: new Date().toISOString(),
    })
    .eq("id", id)
    .select("pedido_id, tomador_email, tomador_nome, numero, pdf_url, valor_centavos, discriminacao")
    .maybeSingle();
  if (nota?.tomador_email && form.get("avisar") === "on") {
    await enviarNotaEmitida({
      email: nota.tomador_email,
      nome: nota.tomador_nome,
      numero: nota.numero,
      pdfUrl: nota.pdf_url,
      item: nota.discriminacao ?? "Serviço educacional",
      valorCentavos: nota.valor_centavos,
      pedidoId: nota.pedido_id,
    }).catch((e) => console.error("Aviso de NFS-e não enviado:", e));
  }
  revalidatePath("/admin/notas");
}

export async function mudarStatusNota(form: FormData) {
  await exigirAdmin();
  const id = texto(form, "id");
  const status = texto(form, "status", 20);
  if (!id || !status || !["pendente", "erro", "cancelada"].includes(status)) return;
  const admin = criarClienteSupabaseAdmin() as unknown as SupabaseClient;
  await admin.from("notas_fiscais").update({ status, erro: texto(form, "erro", 500) }).eq("id", id);
  revalidatePath("/admin/notas");
}
