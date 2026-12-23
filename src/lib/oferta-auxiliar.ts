// Oferta de campanha do Instagram/Facebook (Wagner, 22/12/2026): o curso Auxiliar Administrativo é gratuito e a
// certificação é opcional. Quem entra pela página do anúncio e escolhe se certificar paga a certificação de 40 h
// e ganha a de Informática Básica com IA (60 h). O preço só aparece na página do certificado, depois do curso;
// a página do anúncio não mostra valor. No site normal nada muda (20/30/40 h).
// No banco: tabela ofertas_alunos (quem entrou pela oferta) e o produto abaixo, com os 2 certificados no combo.

export const OFERTA_AUXILIAR = {
  chave: "auxiliar-bonus-informatica",
  caminho: "/oferta/auxiliar-administrativo",
  entrada: "/minha-area/oferta/auxiliar-administrativo",
  cursoSlug: "auxiliar-administrativo",
  bonusSlug: "informatica-basica-ia",
  bonusNome: "Informática Básica com Inteligência Artificial",
  bonusHoras: 60,
  produtoSlug: "certificado-auxiliar-administrativo-bonus-informatica",
} as const;
