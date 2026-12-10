// Apostila prática (manual em PDF) dos cursos profissionalizantes.
// O arquivo fica no bucket privado de PDFs (o mesmo das apostilas pagas); só quem está matriculado baixa,
// pela rota /minha-area/cursos/<slug>/apostila, que gera um link assinado de 2 minutos.
// inclusoNoCurso: cursos pagos (produto 'curso-<slug>'), o material vem com a compra do curso; rotulo: texto do botão.
export const APOSTILA_DO_CURSO: Record<string, { caminho: string; arquivo: string; inclusoNoCurso?: boolean; rotulo?: string }> = {
  "extensao-de-cilios": {
    caminho: "cursos/extensao-de-cilios/ebook.pdf",
    arquivo: "SIBRAP-Ebook-Extensao-de-Cilios.pdf",
    inclusoNoCurso: true,
    rotulo: "Baixar o e-book ilustrado (PDF)",
  },
  "alongamento-de-unhas": {
    caminho: "cursos/alongamento-de-unhas/ebook.pdf",
    arquivo: "SIBRAP-Ebook-Alongamento-de-Unhas.pdf",
    inclusoNoCurso: true,
    rotulo: "Baixar o e-book ilustrado (PDF)",
  },
  "eletricista-residencial-basico": {
    caminho: "cursos/eletricista-residencial-basico/apostila-pratica.pdf",
    arquivo: "SIBRAP-Apostila-Pratica-Eletricista-Residencial.pdf",
  },
  "automacao-residencial-inteligente": {
    caminho: "cursos/automacao-residencial-inteligente/apostila-pratica.pdf",
    arquivo: "SIBRAP-Apostila-Pratica-Automacao-Residencial.pdf",
  },
  "bombeiro-hidraulico": {
    caminho: "cursos/bombeiro-hidraulico/apostila-pratica.pdf",
    arquivo: "SIBRAP-Apostila-Pratica-Bombeiro-Hidraulico.pdf",
  },
  "mecanica-basica-de-automoveis": {
    caminho: "cursos/mecanica-basica-de-automoveis/apostila.pdf",
    arquivo: "SIBRAP-Apostila-Mecanica-Basica-de-Automoveis.pdf",
    rotulo: "Baixar a apostila ilustrada (PDF)",
  },
};

// Desde 17/11/2026 os cursos profissionalizantes são gratuitos: a apostila vai junto com o certificado pago
// (qualquer produto 'certificado-<slug>…' liberado ao aluno, inclusive pela Formação Inicial para Eletricista).
// Recebe o cliente do usuário logado (RLS: acessos só do próprio aluno).
export async function temApostilaDoCurso(
  supabase: { from: (t: string) => any },
  cursoId: string,
  cursoSlug: string
): Promise<boolean> {
  const { data } = await supabase
    .from("acessos")
    .select("id, produtos!inner(slug, curso_id)")
    .eq("produtos.curso_id", cursoId)
    .like("produtos.slug", `certificado-${cursoSlug}%`)
    .limit(1);
  if ((data?.length ?? 0) > 0) return true;
  if (!APOSTILA_DO_CURSO[cursoSlug]?.inclusoNoCurso) return false;
  const { data: curso } = await supabase
    .from("acessos")
    .select("id, produtos!inner(slug, curso_id)")
    .eq("produtos.curso_id", cursoId)
    .in("produtos.slug", [`curso-${cursoSlug}`, `curso-${cursoSlug}-cartao`])
    .limit(1);
  return (curso?.length ?? 0) > 0;
}
