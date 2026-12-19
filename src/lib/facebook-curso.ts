// src/lib/facebook-curso.ts
//
// Texto do post de divulgação de um CURSO na Página do Facebook (sem preço: regra do Wagner, 09/12/2026).
// O rodízio (a cada 3 matérias, 1 curso sorteado, sem repetir até todos saírem) fica em /api/social/facebook.

export type CursoFacebook = {
  id: string;
  slug: string;
  nome: string;
  subtitulo: string | null;
  carga_horaria_horas: number;
  categoria: string | null;
  certificado_gratuito: boolean | null;
};

const TAGS_CATEGORIA: Record<string, string[]> = {
  "Administração e escritório": ["#Administração", "#Escritório"],
  "Atendimento e comunicação": ["#Atendimento", "#Comunicação"],
  "Beleza e estética": ["#Beleza", "#Estética"],
  "Construção e manutenção": ["#ConstruçãoCivil", "#Manutenção"],
  Educação: ["#Educação", "#Professores"],
  "Educação: formação inicial e continuada": ["#FormaçãoContinuada", "#Professores"],
  "Indústria e logística": ["#Indústria", "#Logística"],
  Saúde: ["#Saúde", "#SUS"],
  "Serviços e hotelaria": ["#Serviços", "#Hotelaria"],
  Tecnologia: ["#Tecnologia", "#Informática"],
  "Teologia e capelania": ["#Capelania", "#Teologia"],
};

export function montarTextoCurso(c: CursoFacebook, pago: boolean, link: string): string {
  const horas = `${c.carga_horaria_horas} horas`;
  const oferta = pago
    ? `Curso 100% online, ${horas}, com certificado incluso.`
    : c.certificado_gratuito
      ? `Curso 100% online e gratuito, ${horas}, com certificado também gratuito.`
      : `Curso 100% online e gratuito, ${horas}. O certificado é opcional e tem QR Code de validação.`;
  const tags = [...(TAGS_CATEGORIA[c.categoria ?? ""] ?? []), pago ? "#CursoOnline" : "#CursoGratuito", "#Qualificação", "#SIBRAP"];
  return [
    `🎓 ${c.nome}`,
    c.subtitulo ? `${c.subtitulo.trim().replace(/\.$/, "")}.` : null,
    oferta,
    "Estude no seu ritmo, pelo celular ou computador.",
    `👉 ${pago ? "Conheça o curso" : "Comece agora"}: ${link}`,
    [...new Set(tags)].join(" "),
  ]
    .filter((p): p is string => !!p)
    .join("\n\n");
}
