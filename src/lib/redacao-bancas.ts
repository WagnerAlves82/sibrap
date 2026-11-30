// src/lib/redacao-bancas.ts
//
// Grade de correção e temas de cada apostila com redação, e contagem de linhas.
// Sem dependência de servidor: usado pela tela do editor e pelo corretor.

export const CARACTERES_POR_LINHA = 68; // média de uma linha manuscrita na folha de redação
export const MIN_LINHAS_CORRECAO = 7;
export const MAX_SUGESTOES_POR_REDACAO = 25;
export const MAX_CARACTERES = 4500;

export type Criterio = { nome: string; max: number; descricao: string };
export type Banca = {
  nome: string;
  linhasMin: number;
  linhasMax: number;
  criterios: Criterio[];
  temas: string[];
  /** "discursiva": resposta técnica a uma questão (não é redação dissertativo-argumentativa) */
  tipo?: "redacao" | "discursiva";
  /** orientação extra ao corretor sobre o que a banca espera */
  orientacao?: string;
};

const TEMAS_SEGURANCA = [
  "Os desafios da segurança pública nas grandes cidades brasileiras",
  "A relação entre polícia e comunidade na prevenção da violência",
  "O uso de câmeras corporais por policiais: transparência e proteção",
  "Violência contra a mulher: como ampliar a proteção às vítimas",
  "Golpes digitais e o crescimento dos crimes pela internet",
  "A influência das redes sociais na disseminação de notícias falsas",
  "Juventude, educação e prevenção da criminalidade",
  "Trânsito seguro: responsabilidade do Estado e do cidadão",
];
const TEMAS_ADMINISTRACAO = [
  "A transformação digital dos serviços públicos e o atendimento ao cidadão",
  "Ética e transparência na administração pública",
  "Os desafios do atendimento ao público com qualidade e cordialidade",
  "Inclusão digital como condição para o acesso a direitos",
  "Desenvolvimento sustentável na Amazônia: emprego e preservação",
  "A importância do concurso público para a eficiência do Estado",
  "Saúde mental no ambiente de trabalho",
  "O papel da educação na redução das desigualdades regionais",
];

/** Grade por apostila (slug). A soma dos máximos é a nota máxima da prova. */
export const BANCAS: Record<string, Banca> = {
  "pmsp-soldado": {
    nome: "Vunesp",
    linhasMin: 20,
    linhasMax: 30,
    temas: TEMAS_SEGURANCA,
    criterios: [
      { nome: "Tema e gênero", max: 10, descricao: "Desenvolve o tema proposto em texto dissertativo-argumentativo, sem fuga ou tangência." },
      { nome: "Estrutura e coerência", max: 10, descricao: "Introdução, desenvolvimento e conclusão; progressão das ideias; argumentos consistentes." },
      { nome: "Coesão", max: 10, descricao: "Uso de conectivos, retomadas e paragrafação que ligam as ideias." },
      { nome: "Norma-padrão", max: 10, descricao: "Ortografia, acentuação, pontuação, concordância, regência e crase." },
    ],
  },
  "pmsc-soldado": {
    nome: "Instituto AOCP",
    linhasMin: 20,
    linhasMax: 30,
    temas: TEMAS_SEGURANCA,
    criterios: [
      { nome: "Aspectos macroestruturais", max: 12, descricao: "Adequação ao tema e ao gênero dissertativo, argumentação, coerência e estrutura dos parágrafos." },
      { nome: "Aspectos microestruturais", max: 8, descricao: "Norma-padrão: ortografia, acentuação, pontuação, concordância, regência, crase e coesão." },
    ],
  },
  "sead-ap-assistente-administrativo": {
    nome: "IDCAP",
    linhasMin: 20,
    linhasMax: 30,
    temas: TEMAS_ADMINISTRACAO,
    criterios: [
      { nome: "Conteúdo e argumentação", max: 10, descricao: "Pertinência ao tema, consistência e repertório dos argumentos." },
      { nome: "Estrutura e coesão", max: 10, descricao: "Organização em parágrafos, progressão e articulação das ideias." },
      { nome: "Norma-padrão", max: 10, descricao: "Ortografia, acentuação, pontuação, concordância, regência e crase." },
    ],
  },
  // Preparação SEDUC-SP Educação Física (FGV, Edital 01/2026): 2 questões discursivas de até 20 linhas, 10 pontos cada
  // (Capítulo 11, item 5, do edital). Cada correção avalia UMA resposta, valendo até 10.
  "seduc-sp-educacao-fisica": {
    nome: "FGV — Discursiva SEDUC-SP",
    tipo: "discursiva",
    linhasMin: 10,
    linhasMax: 20,
    orientacao:
      "É a Prova Discursiva do concurso de Professor de Educação Física da SEDUC-SP (FGV): uma resposta técnica de até 20 linhas a uma questão sobre conteúdo de Educação Física, o Currículo Paulista/BNCC e o ensino desse conteúdo. Não exija estrutura de redação dissertativo-argumentativa. Valorize: resposta direta ao comando, conceitos corretos e precisos, uso do vocabulário do currículo (unidades temáticas, habilidades, dimensões de conhecimento, competências específicas, práticas corporais, cultura corporal de movimento) e uma proposta didática concreta (estratégia, inclusão de todos, avaliação com evidências). Resposta com 5 linhas ou menos, fora do tema ou que só copia o enunciado vale zero na banca: avise o candidato.",
    temas: [
      "Explique a lógica interna dos esportes de invasão e proponha uma estratégia para ensiná-la no 6º ano, favorecendo a compreensão tática e a participação de todos.",
      "Diferencie atividade física, exercício físico e comportamento sedentário e descreva como abordar o estilo de vida ativo sem culpabilizar os estudantes.",
      "Discuta a diferença entre o esporte da escola e o esporte na escola e indique como ensinar esportes evitando a seletividade.",
      "Explique o que são práticas corporais de aventura e proponha uma aula segura sobre o tema, considerando os impactos ambientais.",
      "Caracterize a Ginástica para Todos e descreva uma proposta de composição coreográfica coletiva no Ensino Médio.",
      "Relacione atividade física e prevenção das doenças crônicas não transmissíveis, considerando os determinantes sociais da saúde.",
      "Analise a influência da mídia nos padrões de beleza e de desempenho e proponha uma intervenção pedagógica sobre o tema.",
      "Explique a diferença entre luta e briga e proponha o ensino de lutas do Brasil com segurança e contextualização cultural.",
      "Discuta como as danças urbanas podem ser trabalhadas na escola enfrentando estereótipos de gênero.",
      "Explique como incluir estudantes com deficiência nas aulas de Educação Física, com base na Lei Brasileira de Inclusão e no Desenho Universal para a Aprendizagem.",
    ],
    criterios: [
      { nome: "Pertinência e adequação ao tema", max: 2, descricao: "Responde exatamente ao que foi pedido, cumprindo todas as tarefas do comando, sem fuga ou tangência." },
      { nome: "Domínio do conteúdo e do Currículo Paulista", max: 4, descricao: "Conceitos de Educação Física corretos, precisos e articulados ao Currículo Paulista/BNCC." },
      { nome: "Fundamentação metodológica e didática", max: 2, descricao: "Mostra como ensinar: estratégias, organização da aula, inclusão e avaliação da aprendizagem." },
      { nome: "Organização, coerência e coesão", max: 1, descricao: "Texto organizado, com progressão lógica e conectivos adequados." },
      { nome: "Norma-padrão", max: 1, descricao: "Ortografia, acentuação, pontuação, concordância e regência." },
    ],
  },
};

export function bancaDa(slug: string | null | undefined): Banca {
  return (slug && BANCAS[slug]) || BANCAS["pmsp-soldado"];
}

export function contarLinhas(texto: string): number {
  return texto
    .split(/\n/)
    .reduce((n, p) => n + (p.trim() ? Math.max(1, Math.ceil(p.trim().length / CARACTERES_POR_LINHA)) : 0), 0);
}
