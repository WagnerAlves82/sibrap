// Copy de venda de cada curso (página /cursos/<slug>). Textos curtos: no máximo 3 linhas por item.
// Sem promessas de emprego. Salário só nos cursos profissionalizantes, com fonte oficial (campo salario).

export type PaginaCurso = {
  paraQuem: string[];
  /** Objetivo do curso em uma frase curta (até 3 linhas), exibido antes de "Para quem é" */
  objetivo?: string;
  /** "Para que serve": o que a pessoa passa a saber fazer na prática */
  paraQueServe?: string[];
  /** Perfil do egresso: o profissional que o curso forma (até 6 itens curtos), exibido abaixo do objetivo */
  perfilEgresso?: string[];
  ganhos: { titulo: string; texto: string }[];
  ondeTrabalhar?: string[];
  /** Faixa salarial inicial (cursos profissionalizantes), sempre com a fonte */
  salario?: { faixa: string; fonte: string; rotulo?: string };
  /** Ocupação na Classificação Brasileira de Ocupações (cursos profissionalizantes), com o código oficial */
  cbo?: { codigo: string; titulo: string; familia: string; texto: string };
  destaques?: string[];
  faq?: [string, string][];
  /** Preço promocional: valor "de" (centavos, riscado) e selo da campanha. O preço "por" é o do produto curso-<slug>. */
  promocao?: { deCentavos: number; selo: string };
  /** ID do vídeo de apresentação no YouTube (até 90 s), exibido logo abaixo do topo da página */
  video?: string;
};

export const PAGINA_CURSO: Record<string, PaginaCurso> = {
  // Curso pago R$ 58,20 (Wagner, 08/12/2026). CBO e salários conferidos no Portal Salário/Novo CAGED (11/2025 a 10/2026).
  // Nome = título da CBO 9113-05 (Wagner, 08/12). Sem prometer "habilitação" nem emprego: curso livre que prepara para a seleção.
  "aprendiz-de-mecanica-de-manutencao": {
    video: "jet5iNnbqVo",
    objetivo: "Preparar você para conquistar a primeira vaga de aprendiz na mecânica industrial: medir, ler desenho, montar e entender as máquinas com segurança.",
    paraQuem: [
      "Jovens de 14 a 24 anos que querem o chão de fábrica técnico, e não só produção, estoque ou escritório",
      "Quem vai disputar vaga de jovem aprendiz em indústria ou no SENAI",
      "Aprendizes da produção e da logística que querem migrar para a manutenção",
      "Quem gosta de entender como as máquinas funcionam por dentro",
    ],
    paraQueServe: [
      "Ler desenho técnico e fazer as contas da oficina, em milímetro e em polegada",
      "Medir em centésimos com paquímetro, micrômetro e relógio comparador",
      "Reconhecer rolamentos, chavetas, polias e engrenagens e montar com método",
      "Entender usinagem, cavaco, gabaritos e soldagem, e o que o aprendiz pode fazer",
    ],
    ganhos: [
      { titulo: "Profissão reconhecida", texto: "Aprendiz de mecânica de manutenção é ocupação da CBO (9113-05), com carreira até técnico em mecânica." },
      { titulo: "Pronto para a seleção", texto: "Matemática, desenho e raciocínio mecânico, os temas que mais caem no seletivo de aprendiz da indústria." },
      { titulo: "Técnico de verdade", texto: "Metrologia, elementos de máquinas, ajustagem, usinagem e gabaritos, numa linguagem direta." },
      { titulo: "Certificado de 40 horas", texto: "Com QR Code de validação, para anexar ao currículo e levar à entrevista." },
    ],
    ondeTrabalhar: ["Metalúrgicas", "Indústria automotiva e autopeças", "Alimentos e bebidas", "Embalagens", "Usinagem e ferramentarias", "Papel, celulose e mineração", "Manutenção industrial terceirizada"],
    salario: {
      rotulo: "Quanto ganha a profissão",
      faixa: "R$ 2.392 a R$ 3.184",
      fonte: "Da média de auxiliar de mecânico (CBO 9111-20) à média de mecânico de manutenção de máquinas (CBO 9113-05), com carteira assinada (Novo CAGED, nov/2025 a out/2026). O aprendiz recebe pelo contrato de aprendizagem.",
    },
    cbo: {
      codigo: "9113-05",
      titulo: "Aprendiz de mecânica de manutenção",
      familia: "Mecânicos de manutenção de máquinas industriais",
      texto: "A função está na Classificação Brasileira de Ocupações do Ministério do Trabalho. O curso prepara você para os processos seletivos dessa função e das vagas de auxiliar de mecânico.",
    },
    destaques: [
      "Simulador de paquímetro: leia a medida como na bancada",
      "Monte a sequência certa de desmontagem de um mancal",
      "Fotos reais de cavaco, gabaritos, rolamentos e ferramentas",
      "Em cada módulo: o que o aprendiz menor de 18 pode e não pode fazer",
    ],
    faq: [
      ["O curso me habilita para a função?", "A profissão não exige registro em conselho: as empresas contratam pela seleção. O curso prepara você para ela e dá o certificado de 40 horas para o currículo."],
      ["Ele substitui o programa de aprendizagem?", "Não. É um curso livre de preparação. O programa de aprendizagem é feito pela empresa com o SENAI ou outra entidade, depois da contratação."],
      ["Tenho menos de 18 anos. Posso fazer?", "Sim, a partir dos 14. O curso mostra como cada tarefa é feita e quais são permitidas antes dos 18, como manda a lei."],
      ["Quanto ganha um aprendiz?", "O aprendiz recebe pelo menos o salário mínimo por hora, proporcional à jornada. A faixa da página é dos profissionais contratados, o próximo degrau."],
      ["Que curso fazer depois?", "Leitura e Interpretação de Desenho Técnico, que aprofunda o desenho do Módulo 2 e cai nas seleções da indústria. De bônus, o Programa 5S na Indústria, com certificado gratuito."],
    ],
  },
  // Curso gratuito (10/12/2026): certificado opcional de 60 h. Público: dono de carro, auxiliar de mecânico e MEI.
  "mecanica-basica-de-automoveis": {
    video: "oayFdAsrCMo",
    objetivo: "Ensinar a manutenção do dia a dia do automóvel, sem tirar motor nem câmbio, para você cuidar do seu carro, conseguir a primeira vaga numa oficina ou abrir a sua como MEI.",
    paraQuem: [
      "Quem quer parar de depender do mecânico para tudo e entender o próprio carro",
      "Quem quer a primeira vaga de auxiliar de mecânico, troca de óleo ou centro automotivo",
      "Quem já faz pequenos serviços e quer abrir uma pequena oficina como MEI",
      "Motoristas de aplicativo e frotistas que precisam do carro sempre rodando",
    ],
    paraQueServe: [
      "Entender as luzes do painel e ler códigos de falha com o scanner OBD2",
      "Fazer a troca de óleo e filtros com o óleo certo e o torque certo",
      "Inspecionar e trocar pastilhas, testar suspensão, ler pneus e calibrar o TPMS",
      "Reconhecer correia dentada vencida e sinais de junta do cabeçote, e saber quando levar ao especialista",
    ],
    ganhos: [
      { titulo: "Economia no seu carro", texto: "Faça você o que é simples e chegue à oficina sabendo o que pedir e quanto vale." },
      { titulo: "Primeira vaga na mecânica", texto: "Mecânico de automóveis é ocupação da CBO (9144-05), com carreira de auxiliar até chefe de oficina." },
      { titulo: "Sua oficina como MEI", texto: "Ocupação de mecânico de veículos independente, hora técnica, ordem de serviço e clientes que voltam." },
      { titulo: "Certificado de 60 horas", texto: "Opcional, com QR Code de validação e a apostila em PDF de bônus." },
    ],
    ondeTrabalhar: ["Oficinas mecânicas", "Centros automotivos e troca de óleo", "Concessionárias", "Autopeças com serviço", "Frotas de empresas e transportadoras", "Locadoras de veículos", "Oficina própria (MEI)"],
    salario: {
      rotulo: "Quanto ganha um mecânico de automóveis",
      faixa: "R$ 2.220 a R$ 3.166",
      fonte: "Da média nacional ao teto de referência do mecânico de manutenção de automóveis (CBO 9144-05), com carteira assinada, segundo o Portal Salário com dados do Novo CAGED (2025–2026). O auxiliar começa perto do piso; na oficina própria, a renda depende da hora técnica e da clientela.",
    },
    cbo: {
      codigo: "9144-05",
      titulo: "Mecânico de manutenção de automóveis",
      familia: "Mecânicos de manutenção de veículos automotores",
      texto: "A função, incluindo o auxiliar de mecânico, está na Classificação Brasileira de Ocupações. Para trabalhar por conta própria, o MEI tem a ocupação de mecânico de veículos independente.",
    },
    destaques: [
      "Simulador de scanner: interprete o código de falha como na oficina",
      "Fotos reais de pastilha gasta, correia trincada e óleo contaminado",
      "Em cada aula: \"faço eu ou levo à oficina?\"",
      "Aula de MEI: hora técnica, ordem de serviço e clientes que voltam",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. Só o certificado é opcional, para quem quiser comprovar as 60 horas."],
      ["Preciso ter carro ou ferramentas?", "Não para estudar. Para praticar, ajuda ter acesso a um carro; o curso indica um kit básico de ferramentas e o que fazer com segurança."],
      ["O curso me habilita como mecânico?", "A profissão não exige registro em conselho: oficinas contratam pela prática e pela seleção. O curso dá a base técnica e o certificado de curso livre para o currículo."],
      ["Vou aprender a abrir motor ou câmbio?", "Não. O foco é tudo o que se faz sem retirar motor nem câmbio, que é a maior parte do dia a dia de uma oficina. O curso mostra o que é de especialista."],
      ["Posso abrir uma oficina como MEI?", "Sim. Existe a ocupação de mecânico de veículos independente no MEI. A última aula e a apostila mostram o passo a passo, os custos e os cuidados com alvará e descarte de óleo."],
    ],
  },
  // Curso grátis de 40 h (11/12/2026), 7 módulos / 32 aulas; certificado opcional (preço só na emissão)
  // Cursos grátis de 80 h, formação inicial e continuada (12/12/2026), 8 módulos × 5 aulas; certificado opcional (preço só na emissão)
  "metodologia-do-ensino-de-geografia": {
    objetivo: "Ensinar Geografia como a BNCC pede: com raciocínio geográfico, mapas, estudo do meio e problemas reais do lugar onde os alunos vivem, do 1º ano ao Ensino Médio.",
    paraQueServe: [
      "Planejar aulas a partir das unidades temáticas e habilidades da BNCC",
      "Ensinar cartografia escolar, de mapas mentais a Google Earth e mapas táteis",
      "Usar problemas, projetos, estudo do meio e júri simulado nas aulas",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores de Geografia e de Ciências Humanas",
      "Pedagogos que ensinam Geografia nos anos iniciais",
      "Estudantes de licenciatura em Geografia e Pedagogia",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "BNCC na prática", texto: "Competências, unidades temáticas e habilidades viradas em aula." },
      { titulo: "60 aulas interativas", texto: "Mapas, casos, simulações e exercícios em cada aula." },
      { titulo: "Inclusão de verdade", texto: "Mapas táteis, DUA, Leis 10.639 e 11.645 na Geografia." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Monte a sequência maquete, planta e mapa",
      "Planeje um estudo do meio no entorno da escola",
      "Use dados do IBGE, INPE e MapBiomas em aula",
      "Construa rubricas para mapas e relatórios de campo",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
      ["Preciso ser formado em Geografia?", "Não. O curso serve para licenciandos, pedagogos e professores de outras áreas que lecionam Geografia."],
      ["Ajuda em concurso?", "BNCC, cartografia escolar, conceitos geográficos e avaliação aparecem com frequência nas provas de professor de Geografia."],
    ],
  },
  "metodologia-do-ensino-de-historia": {
    objetivo: "Ensinar História como a BNCC pede: com fontes, problemas e pensamento histórico, dando voz a indígenas, africanos, mulheres e trabalhadores, do 1º ano ao Ensino Médio.",
    paraQueServe: [
      "Planejar aulas com a atitude historiadora e as habilidades da BNCC",
      "Trabalhar fontes, história oral, imagens e acervos digitais",
      "Aplicar as Leis 10.639 e 11.645 o ano inteiro, sem estereótipos",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores de História e de Ciências Humanas",
      "Pedagogos que ensinam História nos anos iniciais",
      "Estudantes de licenciatura em História e Pedagogia",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "BNCC na prática", texto: "Competências e habilidades viradas em aulas com fontes." },
      { titulo: "60 aulas interativas", texto: "Fontes, casos, linhas do tempo e exercícios em cada aula." },
      { titulo: "Temas sensíveis", texto: "Escravidão, ditadura e Holocausto com método e acolhimento." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Planeje uma aula-oficina com fontes reais",
      "Monte um projeto de história oral do bairro",
      "Use Hemeroteca, Brasiliana e Slave Voyages em aula",
      "Construa rubricas para análise de fontes",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
      ["Preciso ser formado em História?", "Não. O curso serve para licenciandos, pedagogos e professores de outras áreas que lecionam História."],
      ["Ajuda em concurso?", "BNCC, Leis 10.639 e 11.645, trabalho com fontes e avaliação aparecem com frequência nas provas de professor de História."],
    ],
  },
  "metodologia-do-ensino-de-biologia-e-ciencias": {
    objetivo: "Ensinar Ciências e Biologia como a BNCC pede: com investigação, experimentos possíveis em qualquer escola e letramento científico, do 1º ano ao Ensino Médio.",
    paraQueServe: [
      "Planejar sequências investigativas a partir das unidades temáticas da BNCC",
      "Fazer experimentos de baixo custo, mesmo sem laboratório",
      "Ensinar célula, genética, evolução e ecologia corrigindo concepções erradas",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores de Ciências e Biologia",
      "Pedagogos que ensinam Ciências nos anos iniciais",
      "Estudantes de licenciatura em Ciências Biológicas e Pedagogia",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Ensino por investigação", texto: "Sequências investigativas e três momentos pedagógicos." },
      { titulo: "60 aulas interativas", texto: "Experimentos, simulações, casos e exercícios em cada aula." },
      { titulo: "Ciência contra a desinformação", texto: "Vacinas, clima e evolução com evidências e respeito." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Monte uma caixa de Ciências com materiais simples",
      "Planeje uma sequência de ensino investigativo completa",
      "Use simulações PhET e dados do INPE e do INMET",
      "Construa rubricas para relatórios de experimentos",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
      ["Minha escola não tem laboratório. Serve para mim?", "Sim. O curso traz dezenas de experimentos com materiais de baixo custo e atividades no pátio, na horta e na cozinha."],
      ["Ajuda em concurso?", "BNCC, ensino por investigação, concepções alternativas e avaliação aparecem com frequência nas provas de professor de Ciências e Biologia."],
    ],
  },
  "metodologia-do-ensino-de-informatica-e-computacao": {
    objetivo: "Ensinar Computação como pedem a BNCC e as normas de Computação na Educação Básica, com ou sem laboratório, da Educação Infantil ao Ensino Médio.",
    paraQueServe: [
      "Planejar aulas nos três eixos: pensamento computacional, mundo digital e cultura digital",
      "Ensinar programação com Scratch, Python e robótica, e também sem computador",
      "Trabalhar IA, cidadania digital e segurança com os alunos",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores de Informática, Computação e Tecnologia",
      "Pedagogos e professores que vão assumir aulas de educação digital",
      "Estudantes de licenciatura em Computação e Pedagogia",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Computação desplugada", texto: "Dezenas de atividades para escolas sem computador." },
      { titulo: "60 aulas interativas", texto: "Simuladores, casos e exercícios em cada aula." },
      { titulo: "IA na escola", texto: "Uso pedagógico, prompts, ética e privacidade." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Conheça a Resolução CNE/CEB 1/2022 e a Lei 14.533/2023",
      "Planeje um projeto de jogo do protótipo à apresentação",
      "Organize rotação por estações com poucos computadores",
      "Construa rubricas para projetos de programação",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Preciso saber programar?", "Não. O curso começa do zero, com atividades desplugadas, e chega a Scratch, Python e robótica passo a passo."],
      ["Minha escola não tem laboratório. Serve para mim?", "Sim. Há um módulo inteiro e várias atividades de Computação desplugada e com celular, conforme a Lei 15.100/2025."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
    ],
  },
  "metodologia-do-ensino-de-artes": {
    objetivo: "Ensinar Arte como a BNCC pede: artes visuais, música, teatro e dança com criação, leitura de obras e contexto, da Educação Infantil ao Ensino Médio.",
    paraQueServe: [
      "Planejar aulas nas quatro linguagens com as seis dimensões da BNCC",
      "Aplicar a Abordagem Triangular: fazer, ler e contextualizar",
      "Trabalhar arte afro-brasileira, indígena e popular o ano todo",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores de Arte",
      "Pedagogos que ensinam Arte nos anos iniciais",
      "Estudantes de licenciatura em Artes e Pedagogia",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Quatro linguagens", texto: "Artes visuais, música, teatro e dança com atividades prontas." },
      { titulo: "60 aulas interativas", texto: "Casos, simulações e exercícios em cada aula." },
      { titulo: "Materiais de baixo custo", texto: "Sucata, tintas naturais e instrumentos feitos em sala." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Jogos teatrais de Spolin e o Teatro-Fórum de Boal",
      "Dança com os fatores do movimento de Laban",
      "Leitura de obras de Tarsila, Rosana Paulino e Jaider Esbell",
      "Rubricas que avaliam aprendizagem, não talento",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Sou formado em uma só linguagem. Serve para mim?", "Sim. O curso apresenta as quatro linguagens do zero, com atividades que qualquer professor consegue aplicar."],
      ["Minha escola não tem sala de Arte. E agora?", "O curso traz um módulo inteiro de recursos de baixo custo e uso dos espaços da escola: pátio, corredores e muros."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
    ],
  },
  "educacao-infantil-e-anos-iniciais": {
    objetivo: "Entender como a criança aprende da creche ao 1º ano e ensinar com segurança: desenvolvimento, pré-escola, BNCC, letramento e alfabetização.",
    paraQueServe: [
      "Aplicar Piaget, Vygotsky e Wallon no dia a dia da turma",
      "Planejar com os campos de experiências e as habilidades da BNCC",
      "Fazer sondagem de escrita e intervir em cada nível da psicogênese",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores e auxiliares da educação infantil",
      "Professores dos anos iniciais e alfabetizadores",
      "Estudantes de Pedagogia e licenciaturas",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Da creche ao 1º ano", texto: "Infância, pré-escola e anos iniciais num só percurso." },
      { titulo: "60 aulas interativas", texto: "Casos de sala, roteiros para a turma e exercícios em cada aula." },
      { titulo: "Alfabetização na prática", texto: "Letramento, sondagem, níveis da escrita e consciência fonológica." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Zona de desenvolvimento proximal aplicada ao planejamento",
      "Seis direitos e cinco campos de experiências da BNCC",
      "Psicogênese da língua escrita com exemplos reais de sondagem",
      "Jogos de rimas, sílabas e sons para alfabetizar brincando",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Serve para quem trabalha em creche?", "Sim. Metade do curso trata de bebês e crianças pequenas: desenvolvimento, cuidado, brincadeira, rotina e pré-escola."],
      ["Ajuda a alfabetizar no 1º ano?", "Sim. Há quatro módulos sobre letramento, sistema de escrita, sondagem, níveis da psicogênese, consciência fonológica, leitura e produção de textos."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
    ],
  },
  "atendimento-educacional-especializado-aee": {
    objetivo: "Atuar no AEE com segurança: legislação, sala de recursos, estudo de caso, plano de AEE e recursos para cada público da educação especial.",
    paraQueServe: [
      "Elaborar estudo de caso e plano de AEE sem depender de laudo",
      "Usar braille, Libras, comunicação alternativa e tecnologia assistiva",
      "Apoiar alunos com deficiência, TEA e altas habilidades na sala comum",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Professores da Sala de Recursos Multifuncionais",
      "Professores da sala comum com alunos da educação especial",
      "Estudantes de Pedagogia e licenciaturas",
      "Quem vai prestar concurso ou processo seletivo para educação especial",
    ],
    ganhos: [
      { titulo: "Do conceito à prática", texto: "Legislação, sala de recursos, plano de AEE e trabalho em rede." },
      { titulo: "60 aulas interativas", texto: "Casos reais, roteiros para o AEE e exercícios em cada aula." },
      { titulo: "Todos os públicos", texto: "Deficiências, surdez, cegueira, TEA, altas habilidades e múltipla." },
      { titulo: "Certificado de até 180 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "LBI, Decreto 7.611 e Resolução CNE/CEB 4/2009 explicados",
      "Modelo de estudo de caso e de plano de AEE",
      "Braille, sorobã, Libras e comunicação alternativa na prática",
      "Desenho Universal para a Aprendizagem e avaliação inclusiva",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar a carga horária."],
      ["Preciso já trabalhar no AEE?", "Não. O curso parte do zero e serve também para professores da sala comum e estudantes de licenciatura."],
      ["O curso ensina braille e Libras?", "Apresenta os fundamentos do braille, do sorobã e da Libras e como usá-los no AEE. Para fluência, recomendamos cursos específicos, como o nosso Libras para Iniciantes."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
    ],
  },
  "metodologias-ativas-de-aprendizagem": {
    objetivo: "Tornar suas aulas mais participativas e eficazes, com metodologias ativas que funcionam na escola real: turmas grandes, pouca tecnologia e muito conteúdo para dar.",
    paraQueServe: [
      "Planejar aulas com sala invertida, problemas, projetos e rotação por estações",
      "Usar instrução por pares, jigsaw e aprendizagem em equipes",
      "Avaliar com rubricas, autoavaliação e avaliação formativa",
      "Comprovar formação inicial e continuada com certificado de 80 h",
    ],
    paraQuem: [
      "Estudantes de licenciatura e pedagogia",
      "Professores da Educação Infantil ao Ensino Médio, EJA e ensino técnico",
      "Coordenadores pedagógicos e formadores",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Pronto para usar", texto: "Cada metodologia com passo a passo e exemplo de aula." },
      { titulo: "Escola real", texto: "Versões sem internet e estratégias para turmas de 40 alunos." },
      { titulo: "Baseado em evidências", texto: "O que as pesquisas mostram e os mitos que não se sustentam." },
      { titulo: "Certificado de 80 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Planeje uma aula invertida de 50 minutos",
      "Monte uma rotação por estações sem tecnologia",
      "Construa uma rubrica analítica para projetos",
      "Projeto final: uma unidade didática completa",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 80 horas."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
      ["Minha escola não tem internet. Serve para mim?", "Sim. O curso mostra versões de cada metodologia com papel, jogos e materiais simples."],
      ["Ajuda em concurso?", "Metodologias ativas, avaliação formativa e BNCC aparecem com frequência nas provas de conhecimentos pedagógicos."],
    ],
  },
  "alfabetizacao-matematica": {
    objetivo: "Entender como a criança constrói o número e o cálculo e saber o que fazer em sala para que toda a turma aprenda Matemática com sentido, da Educação Infantil ao 5º ano.",
    paraQueServe: [
      "Ensinar número, sistema de numeração e operações com compreensão",
      "Usar jogos, material dourado e literatura infantil com intenção",
      "Diagnosticar a turma e planejar intervenções",
      "Comprovar formação inicial e continuada com certificado de 80 h",
    ],
    paraQuem: [
      "Estudantes de Pedagogia e licenciaturas",
      "Professores da Educação Infantil e dos anos iniciais",
      "Coordenadores e professores de reforço",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Como a criança pensa", texto: "Piaget, Kamii, Vergnaud, Lerner e Sadovsky explicados com exemplos." },
      { titulo: "Atividades prontas", texto: "Jogos, materiais e sequências para levar para a sala." },
      { titulo: "Alinhado à BNCC", texto: "As cinco unidades temáticas, com habilidades por ano." },
      { titulo: "Certificado de 80 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Interprete erros reais na escrita dos números",
      "Classifique problemas pelos significados das operações",
      "Roteiro de entrevista diagnóstica para o 1º e o 2º ano",
      "Discalculia, ansiedade matemática e a Lei 14.254/2021",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 80 horas."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação inicial e continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
      ["Serve para a Educação Infantil?", "Sim. Há aulas sobre a Matemática nos campos de experiência, com atividades para creche e pré-escola."],
      ["Preciso saber muita Matemática?", "Não. O curso parte do básico e mostra como a criança aprende, o que também ajuda quem tem receio da disciplina."],
    ],
  },
  "psicologia-da-aprendizagem": {
    objetivo: "Entender como as pessoas aprendem e transformar as grandes teorias da psicologia em decisões concretas de sala de aula: planejar, intervir, avaliar e lidar com o erro.",
    paraQueServe: [
      "Reconhecer as concepções inatista, ambientalista e interacionista na prática",
      "Aplicar Ausubel, Piaget, Vygotsky, Ferreiro e Wallon no planejamento",
      "Fortalecer autoestima, resiliência e motivação dos alunos",
      "Se preparar para questões de concursos e seleções de professores",
    ],
    paraQuem: [
      "Estudantes de licenciatura e pedagogia",
      "Professores que querem atualizar a base teórica",
      "Coordenadores, monitores e demais profissionais da educação",
      "Quem vai prestar concurso ou processo seletivo para o magistério",
    ],
    ganhos: [
      { titulo: "Teoria com prática", texto: "Cada aula termina com uma aplicação para a sala de aula." },
      { titulo: "Os autores que caem", texto: "Skinner, Ausubel, Piaget, Vygotsky, Ferreiro, Wallon, Gardner e Freire." },
      { titulo: "Plano de aula integrado", texto: "Um modelo que junta desafio, mediação, afeto e avaliação." },
      { titulo: "Certificado de 40 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Simulador: localize a zona de desenvolvimento proximal de uma aluna",
      "Classifique hipóteses de escrita como na sondagem de alfabetização",
      "Reforço, punição e extinção em situações reais de sala",
      "Tabelas comparativas para revisar antes da prova de concurso",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 40 horas."],
      ["Serve como formação continuada?", "Sim. É um curso livre de formação continuada, com carga horária e conteúdo programático no certificado. Cada rede ou edital define o que aceita."],
      ["Preciso já ser professor?", "Não. O curso serve tanto para quem está na licenciatura quanto para quem já está em sala."],
      ["Ajuda em concurso?", "Os autores e conceitos do curso aparecem com frequência nas provas de conhecimentos pedagógicos."],
    ],
  },
  // 2º curso da área de Saúde (14/12/2026): grátis, 40 h, 6 módulos × 5 aulas; certificado opcional (preço só na emissão)
  "saude-de-migrantes-e-refugiados-no-sus": {
    objetivo: "Preparar você para acolher e cuidar de migrantes e refugiados no SUS com segurança, respeito à cultura e conhecimento dos direitos de cada pessoa.",
    paraQueServe: [
      "Conhecer a Lei de Migração e a Lei do Refúgio e orientar sobre documentos",
      "Atender sem barreiras: idioma, xenofobia e exigências indevidas",
      "Cuidar da saúde física e mental de cada membro da família",
      "Identificar tráfico de pessoas e violência e acionar a rede de proteção",
    ],
    paraQuem: [
      "Profissionais de UBS, ACS e equipes de enfermagem",
      "Assistentes sociais e equipes de CRAS e CREAS",
      "Voluntários de ONGs, igrejas e abrigos",
      "Estudantes da saúde e da assistência social",
    ],
    ganhos: [
      { titulo: "Direitos na ponta da língua", texto: "Leis 13.445 e 9.474 explicadas com casos do dia a dia da UBS." },
      { titulo: "Comunicação intercultural", texto: "Intérpretes, mediadores, teach-back e o modelo LEARN." },
      { titulo: "Saúde física e mental", texto: "Vacinação sem comprovante, doenças transmissíveis, trauma e luto migratório." },
      { titulo: "Certificado de 40 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Classifique refugiado, solicitante e imigrante em casos reais",
      "Monte o percurso de quem chega pela Operação Acolhida",
      "Reconheça sinais de tráfico de pessoas no atendimento",
      "Estudos de caso com famílias venezuelana, haitiana e afegã",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 40 horas."],
      ["Preciso trabalhar na saúde?", "Não. O curso serve para quem atua na saúde, na assistência social, em ONGs ou igrejas, e para estudantes."],
      ["O curso ensina a fazer o pedido de refúgio?", "Ele explica como funciona o pedido e para onde orientar a pessoa. A solicitação em si é feita junto à Polícia Federal e ao CONARE, com apoio da Defensoria Pública da União."],
      ["Serve como formação continuada?", "Sim. É um curso livre, com carga horária e conteúdo programático no certificado. Cada instituição define o que aceita."],
    ],
  },
  // 1º curso da área de Saúde (14/12/2026): grátis, 40 h, 6 módulos × 5 aulas; certificado opcional (preço só na emissão)
  "atencao-primaria-a-saude": {
    objetivo: "Entender, de ponta a ponta, como funciona a Atenção Primária no SUS e se preparar para trabalhar numa UBS ou passar no concurso da saúde do seu município.",
    paraQueServe: [
      "Dominar as leis do SUS e a PNAB, que caem em quase todo edital da saúde",
      "Atuar no território: cadastro, visita domiciliar e mapa de riscos",
      "Acompanhar gestantes, crianças, idosos, hipertensos e diabéticos",
      "Registrar corretamente no e-SUS APS e notificar agravos",
    ],
    paraQuem: [
      "Agentes comunitários de saúde e de combate às endemias",
      "Técnicos e auxiliares de enfermagem e recepção de UBS",
      "Estudantes de cursos técnicos e de graduação da saúde",
      "Quem vai prestar concurso para ACS, ACE ou técnico de enfermagem",
    ],
    ganhos: [
      { titulo: "Legislação que cai", texto: "Leis 8.080, 8.142, 11.350, PNAB e Decreto 7.508 com links oficiais." },
      { titulo: "Prática da UBS", texto: "Acolhimento, visita domiciliar, sala de vacina e biossegurança." },
      { titulo: "Ciclos de vida", texto: "Puericultura, pré-natal, saúde do homem, do adolescente e do idoso." },
      { titulo: "Certificado de 40 horas", texto: "Opcional, com QR Code de validação e conteúdo programático." },
    ],
    destaques: [
      "Classifique a demanda espontânea por risco, como no acolhimento da UBS",
      "Monte o passo a passo da visita domiciliar e da vacinação",
      "Reconheça sinais de alarme da dengue e do pé diabético",
      "Revisão final com os números e pegadinhas de concurso",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 40 horas."],
      ["Serve para o concurso de ACS?", "O curso cobre os temas mais cobrados em editais de ACS, ACE e técnico de enfermagem: SUS, PNAB, atribuições, território, vigilância e ciclos de vida."],
      ["Preciso trabalhar na saúde?", "Não. A linguagem é simples e serve tanto para quem já atua numa UBS quanto para quem está começando."],
      ["Substitui o curso técnico ou a formação inicial do ACS?", "Não. É um curso livre de atualização e preparação; a formação exigida por lei para cada cargo é definida no edital."],
    ],
  },
  // Curso grátis de 180 h (11/12/2026), 10 módulos × 5 aulas; certificado opcional (preço só na emissão)
  "cuidado-e-desenvolvimento-na-educacao-infantil": {
    objetivo: "Preparar você para cuidar de crianças com segurança e afeto: acompanhar o crescimento e o desenvolvimento, proteger contra violências e acidentes, cuidar da saúde no dia a dia e brincar com intenção.",
    paraQueServe: [
      "Acompanhar marcos do desenvolvimento e orientar as famílias",
      "Reconhecer sinais de violência e acionar a rede de proteção",
      "Agir em engasgo, queda, febre, convulsão e alergia",
      "Planejar brincadeiras e jogos para cada faixa etária",
    ],
    paraQuem: [
      "Auxiliares de creche, monitores e cuidadores de crianças",
      "Babás e quem cuida de crianças em casa",
      "Estudantes e quem quer trabalhar em creches e escolas",
      "Pais, mães e familiares que querem cuidar melhor",
    ],
    ganhos: [
      { titulo: "Primeiros socorros", texto: "Engasgo de bebê e criança, quedas, queimaduras e convulsão, conforme a Lei Lucas." },
      { titulo: "Proteção da criança", texto: "Sinais de violência, como acolher e o dever de comunicar ao Conselho Tutelar." },
      { titulo: "Saúde no dia a dia", texto: "Vacinas, febre, doenças comuns, alergias e cuidados com remédios." },
      { titulo: "Certificado de 180 horas", texto: "Opcional, com QR Code de validação, para o currículo e processos seletivos." },
    ],
    ondeTrabalhar: ["Creches e escolas de educação infantil", "Escolas de ensino fundamental", "Espaços de recreação e brinquedotecas", "Projetos sociais e de contraturno", "Casas de família", "Hotéis e eventos com espaço kids"],
    destaques: [
      "Jogos em todas as aulas: triagem, associação, ordenação e escolhas",
      "Simuladores: IMC, idade corrigida do prematuro e peso da mochila",
      "Plano de emergência e plano individual de cuidados prontos para adaptar",
      "Brincadeiras tradicionais e cooperativas para cada idade",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 180 horas."],
      ["Preciso ter experiência?", "Não. O curso começa do básico e vai até as situações do dia a dia de quem cuida de crianças."],
      ["O curso substitui o treinamento prático de primeiros socorros?", "Não. Ele traz as noções e os passos corretos; para praticar as manobras, recomendamos também um treinamento presencial com bombeiros, SAMU ou instituição habilitada."],
      ["Serve para trabalhar em creche?", "Sim. O curso é uma capacitação profissional livre para quem cuida de crianças. Cada rede de ensino ou processo seletivo define as suas exigências."],
      ["Quanto tempo tenho para terminar?", "Você estuda no seu ritmo, pelo celular ou computador, e faz a prova final quando concluir as aulas."],
    ],
  },
  // Curso grátis de 180 h (11/12/2026), sem vídeo; certificado opcional (preço só na emissão)
  "assistente-de-servicos-em-comercio-exterior": {
    objetivo: "Preparar você para trabalhar como assistente de comércio exterior e logística: entender pedidos, custos, frete, documentos, tributos, Incoterms e o caminho da mercadoria do fornecedor ao cliente, no Brasil e no exterior.",
    paraQuem: [
      "Estudantes do ensino médio e da EJA que querem uma profissão com futuro",
      "Quem cursa ou pensa em cursar comércio exterior, logística ou administração",
      "Quem busca a primeira vaga ou uma recolocação em importadoras, exportadoras e agentes de carga",
      "Quem já trabalha em logística e quer entender a parte internacional",
    ],
    paraQueServe: [
      "Calcular frete, peso cubado, custo de estoque e o custo de uma importação",
      "Aplicar os Incoterms 2020 e saber onde o risco passa ao comprador",
      "Reconhecer DU-E, DUIMP, fatura comercial, packing list, BL e AWB",
      "Escolher modal, porto e rota, e acompanhar um processo do pedido ao desembaraço",
    ],
    ganhos: [
      { titulo: "Carreira reconhecida", texto: "Auxiliar de serviços de importação e exportação é ocupação da CBO (4110-45), com trilha até analista." },
      { titulo: "Simuladores de cálculo", texto: "27 simuladores: frete, cubagem, tributos, demurrage, lote econômico e preço FOB/CIF." },
      { titulo: "Do porto à legislação", texto: "Siscomex, regimes aduaneiros, contratos, tributos e direitos do trabalho em linguagem simples." },
      { titulo: "Certificado de 180 horas", texto: "Opcional, com QR Code de validação, para o currículo e horas complementares." },
    ],
    ondeTrabalhar: ["Indústrias exportadoras e importadoras", "Comissárias de despacho aduaneiro", "Agentes de carga (freight forwarders)", "Trading companies", "Operadores logísticos e transportadoras", "Terminais portuários e portos secos", "Centros de distribuição"],
    salario: {
      rotulo: "Quanto ganha quem trabalha com comércio exterior",
      faixa: "R$ 2.161 a R$ 5.105",
      fonte: "Do piso do auxiliar de serviços de importação e exportação (CBO 4110-45, média de R$ 2.381) à média do analista de exportação e importação (CBO 3543-05), passando pelo agente de comércio exterior (CBO 3421-05, média de R$ 3.681), com carteira assinada, segundo o Portal Salário com dados do Novo CAGED (2025–2026).",
    },
    cbo: {
      codigo: "4110-45",
      titulo: "Auxiliar de serviços de importação e exportação",
      familia: "Agentes, assistentes e auxiliares administrativos",
      texto: "A função de assistente de comércio exterior está na Classificação Brasileira de Ocupações. Com experiência e formação, a carreira segue para agente de comércio exterior (3421-05), técnico (3513-10) e analista de exportação e importação (3543-05).",
    },
    destaques: [
      "27 simuladores de cálculo: frete, cubagem, tributos e Incoterms",
      "Jogos rápidos em todas as aulas: triagem, associação e ordenação",
      "Portos, fronteiras e rotas do Brasil para o mundo",
      "Inglês e espanhol para e-mails do dia a dia",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 180 horas."],
      ["Preciso saber inglês?", "Não para fazer o curso. As siglas e os termos em inglês são explicados, e há modelos de e-mail em inglês e espanhol. Para a carreira, estudar um idioma é um grande diferencial."],
      ["Serve para estudante de comércio exterior?", "Sim. O curso cobre logística, custos, transportes, legislação e logística internacional, e o certificado de 180 horas pode ser usado como atividade complementar, conforme as regras da sua instituição."],
      ["Preciso de experiência?", "Não. O curso começa do zero, com exemplos do dia a dia, e vai até as operações de importação e exportação."],
      ["Quanto tempo tenho para terminar?", "Você estuda no seu ritmo, pelo celular ou computador, e faz a prova final quando concluir as aulas."],
    ],
  },
  // Curso grátis de 180 h (11/12/2026), 10 módulos × 5 aulas; certificado opcional (preço só na emissão)
  "transtorno-do-espectro-autista-tea": {
    objetivo: "Preparar você para apoiar pessoas autistas na escola, em casa e na comunidade: entender o TEA, comunicar-se bem, prevenir crises, adaptar atividades e conhecer direitos e limites do seu papel.",
    paraQueServe: [
      "Reconhecer características, níveis de suporte e sinais de sobrecarga",
      "Usar rotina visual, comunicação alternativa e histórias sociais",
      "Adaptar atividades e participar da construção do PEI",
      "Orientar famílias sobre direitos, Ciptea e rede de apoio",
    ],
    paraQuem: [
      "Professores, auxiliares de sala e profissionais de apoio escolar",
      "Cuidadores e acompanhantes de pessoas autistas",
      "Familiares que querem entender e apoiar melhor",
      "Estudantes e quem quer trabalhar com educação inclusiva",
    ],
    ganhos: [
      { titulo: "Do conceito à prática", texto: "DSM-5-TR, CID-11 e níveis de suporte explicados com casos reais do dia a dia." },
      { titulo: "Crises e comportamento", texto: "Registro ABC, meltdown e shutdown, autorregulação e ajustes sensoriais." },
      { titulo: "Leis com link oficial", texto: "Lei Berenice Piana, LBI, Lei Romeo Mion e Decreto 8.368/2014 em linguagem simples." },
      { titulo: "Certificado de 180 horas", texto: "Opcional, com QR Code de validação, para o currículo e a formação continuada." },
    ],
    ondeTrabalhar: ["Escolas públicas e particulares", "Creches e educação infantil", "Clínicas multiprofissionais", "Associações e ONGs", "Atendimento domiciliar", "Projetos sociais e de contraturno"],
    destaques: [
      "Jogos em todas as aulas: triagem, associação, ordenação e escolhas",
      "Modelos de rotina visual, prancha de comunicação e plano de crise",
      "Estudos de caso com família, escola e rede de apoio",
      "Linguagem respeitosa e baseada em evidências",
    ],
    faq: [
      ["O curso é gratuito mesmo?", "Sim. Todas as aulas, exercícios e a prova são gratuitos. O certificado é opcional, para quem quiser comprovar as 180 horas."],
      ["Preciso ter experiência com autismo?", "Não. O curso começa do básico e vai até as práticas do dia a dia, com exemplos de escola, casa e comunidade."],
      ["Serve para trabalhar como profissional de apoio?", "O curso é uma capacitação profissional livre. Cada rede de ensino ou concurso define as suas exigências; o certificado de 180 horas comprova a sua formação continuada."],
      ["O curso é atualizado?", "Sim. Segue o DSM-5-TR, a CID-11, as publicações da OMS e do Ministério da Saúde e a legislação brasileira em vigor, com links para o texto oficial."],
      ["Quanto tempo tenho para terminar?", "Você estuda no seu ritmo, pelo celular ou computador, e faz a prova final quando concluir as aulas."],
    ],
  },
  // Pitch aprovado pelo Wagner (25/11/2026): termos suaves, sem nomear os sites; suporte é serviço à parte
  "seguranca-digital-na-pratica": {
    paraQuem: [
      "Quem liga o computador e vê sites impróprios abrindo sozinhos",
      "Quem tem medo de abrir o notebook na frente da família, dos clientes ou na igreja",
      "Quem já rodou antivírus, reinstalou o Chrome e o site voltou",
      "Quem preza pela família e pelos seus valores e quer o computador de casa protegido",
    ],
    ganhos: [
      { titulo: "Não é culpa sua", texto: "Você entende o vírus que abre os sites sozinho e por que o endereço muda a cada vez." },
      { titulo: "Análise forense na prática", texto: "Ache a linha escondida com Gerenciador de Tarefas, Autoruns e registro do Windows, com prints reais." },
      { titulo: "Remova sem formatar", texto: "Backup, remoção segura e varredura com ferramentas gratuitas e oficiais, sem perder arquivos." },
      { titulo: "Família protegida", texto: "Filtros gratuitos, hábitos e checklist para isso não voltar. Certificado de 20 h incluso." },
    ],
    destaques: [
      "Prints reais da limpeza, tela por tela",
      "A pegadinha que engana quase todo mundo no Gerenciador de Tarefas",
      "Chrome limpo: extensões falsas, notificações e página inicial",
      "Suporte Especializado opcional, por acesso remoto (pago à parte)",
    ],
    faq: [
      ["Preciso saber informática?", "Não. Se você usa o Windows, consegue: cada passo tem o print da tela e o que clicar."],
      ["Vou perder meus arquivos?", "Não. O curso ensina a remover o vírus sem formatar e mostra como fazer uma cópia de segurança antes."],
      ["E se eu não conseguir sozinho?", "Existe o Suporte Especializado (R$ 89,90): fazemos a limpeza com você por acesso remoto. É um serviço extra e opcional, pago à parte, que não está incluso no curso."],
      ["Funciona no Mac ou no celular?", "Não. O curso é para computadores com Windows 10 ou 11."],
    ],
  },
  // Pitch revisado (Wagner, 25/11/2026): KPI em destaque, menos técnico, sensação de conhecimento moderno
  "dashboards-power-bi": {
    paraQuem: [
      "Quem quer aprender dashboards e KPIs, habilidades valorizadas em vagas de escritório, gestão e análise",
      "Quem ainda monta relatório em planilha e quer apresentar resultados com cara de empresa grande",
      "Gestores, coordenadores e professores que precisam acompanhar metas",
      "Quem nunca usou Power BI: começa do zero, direto no navegador",
    ],
    ganhos: [
      { titulo: "Dashboards que impressionam", texto: "Transforme planilhas em painéis interativos que qualquer pessoa entende em segundos." },
      { titulo: "KPIs que guiam decisões", texto: "Escolha e crie seus próprios indicadores-chave, com meta e sinal verde, amarelo e vermelho." },
      { titulo: "Decidir com dados", texto: "O jeito como as empresas modernas acompanham vendas, pessoas, dinheiro e resultados." },
      { titulo: "Projetos para o currículo", texto: "Três dashboards completos (vendas, RH e financeiro, educação) para mostrar o que você sabe fazer." },
    ],
    destaques: [
      "Instrutor certificado Microsoft em Power BI",
      "Como criar seus próprios KPIs, do zero",
      "Tela por tela, sem instalar nada",
      "Bases prontas para praticar desde a primeira aula",
    ],
    faq: [
      ["O que é KPI?", "É o indicador-chave de desempenho: o número que mostra se você está chegando à sua meta, como vendas do mês ou frequência dos alunos. No curso você aprende a escolher, criar e acompanhar os seus."],
      ["Preciso saber Excel ou programação?", "Não. O curso começa do zero e mostra cada passo com a tela e o porquê."],
      ["Preciso instalar o Power BI?", "Não. As aulas usam o Power BI no navegador. Se preferir, o Power BI Desktop é gratuito para Windows e tem os mesmos caminhos."],
      ["Uso meu Gmail para entrar?", "O Power BI online pede conta de trabalho ou de estudante. Com conta pessoal, use o Power BI Desktop, que é gratuito."],
      ["O curso é gratuito?", "Sim. O certificado é opcional, de 40 ou 60 horas, com QR Code de validação."],
    ],
  },
  "operador-de-caixa": {
    paraQuem: [
      "Quem procura o primeiro emprego no comércio",
      "Quem quer vaga em supermercado, farmácia, loja ou padaria",
      "Quem já trabalha no caixa e quer certificado para crescer",
      "Quem vai disputar as vagas de fim de ano",
    ],
    ganhos: [
      { titulo: "Troco sem erro", texto: "O método da contagem para frente e o jeito certo de receber, conferir e entregar." },
      { titulo: "Cartão e PIX seguros", texto: "Maquininha, recusa com discrição e o golpe do comprovante falso de PIX." },
      { titulo: "Cliente e lei do seu lado", texto: "Preço divergente, atendimento prioritário, venda a menores e notas falsas." },
      { titulo: "Abertura ao fechamento", texto: "Fundo de troco, sangria e fechamento sem diferença no fim do turno." },
    ],
    destaques: [
      "Exercícios de troco com valores reais",
      "Situações do dia a dia para decidir: libera ou não libera",
      "As leis que aparecem no caixa, explicadas sem juridiquês",
      "Dicas para o currículo e para crescer no varejo",
    ],
    faq: [
      ["Preciso ter experiência?", "Não. O curso começa do zero e mostra a rotina completa do caixa, passo a passo."],
      ["O curso é gratuito?", "Sim. O certificado é opcional, de 20 ou 40 horas, com QR Code de validação."],
      ["Serve para qualquer tipo de loja?", "Sim. Supermercado, farmácia, loja de roupas, padaria, posto e restaurante seguem a mesma base."],
    ],
    video: "Pb3vIBj3zuQ",
  },
  "registro-de-marca-inpi": {
    paraQuem: [
      "MEI e pequenas empresas que querem registrar a própria marca",
      "Quem vai abrir um negócio e quer proteger o nome antes de investir",
      "Quem recebeu orçamento de R$ 800 a R$ 2.000 para registrar e quer fazer sozinho",
      "Artesãos, prestadores de serviço e lojas virtuais",
    ],
    ganhos: [
      { titulo: "Tela por tela no e-INPI", texto: "Cadastro, GRU com desconto de MEI, formulário do e-Marcas e protocolo, no registro real de uma marca." },
      { titulo: "Classificador de classes", texto: "Digite o seu negócio e veja a classe principal e o que buscar na lista do INPI." },
      { titulo: "Depois do protocolo", texto: "RPI, oposição, exigência, concessão e renovação, com os prazos que não podem ser perdidos." },
      { titulo: "Certificado de 20 horas", texto: "Com QR Code de validação, incluso no valor do curso." },
    ],
    destaques: [
      "Busca de marcas parecidas antes de pagar a taxa",
      "Nominativa ou mista: qual protege mais o seu caso",
      "Checklist da imagem do logotipo e Classificação de Viena",
      "Modelo de notificação para quem copiar a sua marca",
    ],
    faq: [
      ["Preciso de advogado ou despachante?", "Não. A lei permite que o próprio titular faça o pedido no INPI, e o curso mostra cada tela. Para casos complexos, como oposição de empresa grande, vale consultar um profissional."],
      ["As taxas do INPI estão incluídas?", "Não. As taxas (GRU) são pagas à União, direto ao INPI. MEI, ME e pessoa física têm redução de até 60%, e o curso mostra como pedir."],
      ["E se eu travar no pedido?", "Você pode tirar dúvidas com o professor. Se mesmo assim não conseguir, existe o Suporte Especializado (R$ 59,90): fazemos o pedido com você por acesso remoto, em até 24 horas corridas."],
      ["O curso garante o registro?", "Não. Quem decide é o INPI. O curso ensina a escolher um nome registrável, a classe certa e a preencher o pedido sem erros, o que aumenta muito as chances."],
    ],
  },
  "agente-de-portaria": {
    video: "fc2JnU9UlV4",
    paraQuem: [
      "Quem quer a primeira vaga em portaria, controle de acesso ou recepção",
      "Porteiros que querem se atualizar com tecnologia e legislação",
      "Quem vai prestar processo seletivo de empresa terceirizada ou condomínio",
      "Zeladores, folguistas e recepcionistas que cobrem a portaria",
    ],
    ganhos: [
      { titulo: "Segurança para agir", texto: "Você aprende o procedimento certo para visitantes, encomendas, prestadores, golpes e emergências, sem improvisar." },
      { titulo: "Currículo mais forte", texto: "Certificado de 60 horas com QR Code, que o recrutador confere em segundos." },
      { titulo: "Lei a seu favor", texto: "Escala 12x36, desvio de função, LGPD e o que o Código Penal diz sobre a rotina da portaria." },
      { titulo: "Pronto para a tecnologia", texto: "CFTV, biometria, QR Code, tags e portaria remota: o que os condomínios já usam." },
    ],
    ondeTrabalhar: ["Condomínios residenciais", "Prédios comerciais", "Hospitais e clínicas", "Escolas e universidades", "Shoppings", "Indústrias", "Órgãos públicos", "Hotéis e clubes", "Centrais de portaria remota", "Empresas terceirizadas"],
    destaques: [
      "Simulador de sistema de portaria para cadastrar visitantes e veículos",
      "Desafios “libera ou barra?” com situações reais de golpe",
      "Vídeo de comunicação por rádio com o alfabeto fonético da OTAN",
      "Cards de lei com link para o texto oficial no Planalto",
      "Caça ao erro no livro de ocorrências",
    ],
    faq: [
      ["Qual a carga horária do certificado?", "60 horas, a carga completa do curso, com QR Code de validação. Quem já emitiu o de 20 horas pode atualizar para 60 pagando só a diferença."],
      ["Este curso me forma vigilante?", "Não. Vigilante é outra profissão, com curso de formação em escola autorizada e registro na Polícia Federal. Este curso prepara para portaria e controle de acesso."],
    ],
  },
  camareira: {
    paraQuem: [
      "Quem quer a primeira vaga em hotel, pousada, resort ou motel",
      "Quem já faz faxina e quer entrar na hotelaria com carteira assinada",
      "Camareiras que querem crescer para supervisora ou governanta",
      "Donos e equipes de pousadas e casas de temporada",
    ],
    ganhos: [
      { titulo: "O padrão dos hotéis", texto: "Sequência de arrumação, cama com canto de envelope e banheiro impecável, do jeito que a governança cobra." },
      { titulo: "Pronta para o teste prático", texto: "Você chega à seleção sabendo arrumar, limpar, repor e inspecionar o quarto sem esquecer nada." },
      { titulo: "Segurança e saúde", texto: "Produtos sem misturas perigosas, EPI, ergonomia e o que fazer com sangue, seringas e objetos achados." },
      { titulo: "Certificado do seu jeito", texto: "Escolha 20, 40 ou 60 horas, com QR Code, e aumente depois pagando a diferença." },
    ],
    ondeTrabalhar: ["Hotéis e redes hoteleiras", "Pousadas", "Resorts", "Hotéis-fazenda", "Motéis", "Hostels", "Apart-hotéis e flats", "Navios de cruzeiro", "Casas de temporada", "Hospitais e clínicas (hotelaria hospitalar)"],
    destaques: [
      "Infográfico da profissão e relatório de governança com as siglas dos quartos",
      "Simuladores de ordem de manutenção, minibar, achados e perdidos e liberação de quarto",
      "Desafios “entrar ou não entrar?” e “trocar ou manter o enxoval?”",
      "Caça ao erro na arrumação, no banheiro e no relatório de inspeção",
      "Cards de lei com link para o Planalto: Lei Geral do Turismo, ECA, Código Civil e NRs",
    ],
    faq: [
      ["Posso escolher a carga horária do certificado?", "Sim. Você estuda o curso completo e, na hora de emitir, escolhe o certificado de 20, 40 ou 60 horas. Dá para aumentar depois, pagando só a diferença."],
      ["Preciso ter experiência?", "Não. O curso parte do zero e prepara para o teste prático das seleções: arrumar a cama, limpar o banheiro e inspecionar o quarto no padrão."],
    ],
  },
  "atendente-de-call-center": {
    paraQuem: [
      "Quem busca o primeiro emprego com carteira assinada",
      "Quem vai participar de processo seletivo em central de atendimento",
      "Atendentes que querem crescer para retenção, qualidade ou supervisão",
      "Quem atende clientes por telefone, chat ou WhatsApp em qualquer empresa",
    ],
    ganhos: [
      { titulo: "Porta de entrada no mercado", texto: "Centrais de atendimento contratam o ano todo e treinam quem chega com boa base." },
      { titulo: "Pronto para a simulação", texto: "Abertura, sondagem, registro, reclamação e encerramento treinados na prática." },
      { titulo: "Vendas e metas sem mistério", texto: "Venda consultiva, objeções e os indicadores TMA, FCR e NPS explicados." },
      { titulo: "Certificado do seu jeito", texto: "Escolha 20, 30 ou 40 horas, com QR Code, e aumente depois pagando a diferença." },
    ],
    ondeTrabalhar: ["Bancos e financeiras", "Operadoras de telefonia e internet", "Varejo e e-commerce", "Planos de saúde e clínicas", "Seguradoras", "Escolas e cursos", "Empresas de tecnologia", "Centrais de atendimento terceirizadas"],
    destaques: [
      "Simulador de CRM para registrar atendimentos",
      "Desafios “ativo ou receptivo?”, “resolvo ou escalo?” e “boa resposta à objeção?”",
      "Caça ao erro numa transcrição de atendimento",
      "Cards com as regras do SAC, o Código de Defesa do Consumidor, a LGPD e a NR-17",
    ],
    faq: [
      ["Posso escolher a carga horária do certificado?", "Sim. O curso completo é aberto a todos e, na hora de emitir, você escolhe o certificado de 20, 30 ou 40 horas. Dá para aumentar depois, pagando só a diferença."],
      ["Preciso ter experiência?", "Não. O curso parte do zero e prepara para as etapas mais comuns dos processos seletivos: teste de digitação e português, dinâmica e simulação de atendimento."],
    ],
  },
  "auxiliar-administrativo": {
    paraQuem: [
      "Quem busca o primeiro emprego em escritório",
      "Quem vai prestar concurso de auxiliar ou assistente administrativo",
      "Quem já trabalha no administrativo e quer organizar melhor a rotina",
      "Donos de pequenos negócios que cuidam da própria papelada",
    ],
    ganhos: [
      { titulo: "O que as vagas pedem", texto: "Documentos, arquivo, financeiro, departamento pessoal, planilhas e atendimento, do jeito que as empresas cobram." },
      { titulo: "Base para concursos", texto: "Redação oficial, arquivologia, ética no serviço público e LGPD, temas frequentes nas provas de prefeituras." },
      { titulo: "Prática de verdade", texto: "Simuladores de recado e de contas a pagar, fluxo de caixa, conciliação bancária e fórmulas de planilha." },
      { titulo: "Certificado do seu jeito", texto: "Escolha 20, 30 ou 40 horas, com QR Code de validação, e aumente depois pagando a diferença." },
    ],
    ondeTrabalhar: ["Escritórios em geral", "Contabilidades", "Clínicas e hospitais", "Escolas", "Comércio e indústria", "Prefeituras e câmaras", "Imobiliárias", "Condomínios e administradoras"],
    destaques: [
      "Simuladores: recado telefônico, lançamento de conta a pagar e planilha",
      "Caça ao erro num ofício oficial",
      "Cards de lei com link para a Constituição, a CLT e a LGPD no Planalto",
      "Tabelas práticas: fluxo de caixa, conciliação, férias e pronomes de tratamento",
    ],
    faq: [
      ["Posso escolher a carga horária do certificado?", "Sim. O curso completo é aberto a todos e, na hora de emitir, você escolhe o certificado de 20, 30 ou 40 horas. Dá para aumentar depois, pagando só a diferença."],
      ["O curso ajuda em concurso público?", "Ajuda na parte de noções de administração: redação oficial, arquivologia, atendimento, ética, LGPD e departamento pessoal, temas comuns nos editais de auxiliar e assistente administrativo."],
    ],
  },
  "atendimento-ao-cliente": {
    paraQuem: [
      "Quem quer trabalhar em loja, recepção, telemarketing ou balcão",
      "Quem já atende e quer lidar melhor com reclamações",
      "Vendedores que querem fidelizar clientes",
      "Pequenos empreendedores que atendem pelo WhatsApp",
    ],
    ganhos: [
      { titulo: "Atendimento que fideliza", texto: "Técnicas para entender o cliente, resolver o problema e fazê-lo voltar." },
      { titulo: "Calma nas reclamações", texto: "Como conduzir clientes irritados sem levar para o lado pessoal." },
      { titulo: "Todos os canais", texto: "Presencial, telefone, WhatsApp e redes sociais, cada um com a sua etiqueta." },
      { titulo: "Certificado do seu jeito", texto: "Escolha 20, 30 ou 40 horas, com QR Code, e aumente depois pagando a diferença." },
    ],
    ondeTrabalhar: ["Lojas e supermercados", "Recepções", "Call centers", "Clínicas", "Bancos e lotéricas", "Hotéis e restaurantes"],
    destaques: [
      "Simuladores de agendamento por telefone e de troca no balcão",
      "Desafios “ajuda ou atrapalha?” com frases reais de atendimento",
      "Caça ao erro numa mensagem de desculpas",
      "Roteiros prontos: ligação, reclamação e entrevista (método STAR)",
    ],
    faq: [
      ["Posso escolher a carga horária do certificado?", "Sim. O curso completo é aberto a todos e, na hora de emitir, você escolhe o certificado de 20, 30 ou 40 horas. Dá para aumentar depois, pagando só a diferença."],
    ],
  },
  "estoque-logistica-controle-de-mercadorias": {
    paraQuem: [
      "Quem quer vaga de auxiliar de estoque, almoxarife ou conferente",
      "Quem trabalha em loja e cuida da reposição",
      "Quem quer entrar na área de logística",
      "Pequenos comerciantes que perdem dinheiro com estoque parado",
    ],
    ganhos: [
      { titulo: "Controle sem perdas", texto: "Entrada, saída, inventário e as técnicas que evitam falta e excesso de mercadoria." },
      { titulo: "Linguagem do mercado", texto: "PEPS, curva ABC, giro de estoque e nota fiscal, os termos que caem na entrevista." },
      { titulo: "Área que contrata", texto: "Comércio, indústria e e-commerce precisam de quem organize mercadorias com precisão." },
      { titulo: "Certificado com QR Code", texto: "Comprovação que o recrutador confere na hora." },
    ],
    ondeTrabalhar: ["Supermercados e atacados", "Centros de distribuição", "Indústrias", "E-commerce", "Lojas de varejo", "Farmácias"],
  },
  "informatica-basica-ia": {
    video: "0403QSWWpj0",
    paraQuem: [
      "Quem quer perder o medo do computador",
      "Quem precisa de informática básica no currículo",
      "Quem quer usar a inteligência artificial no trabalho e nos estudos",
      "Quem vai prestar concurso com prova de informática",
    ],
    ganhos: [
      { titulo: "Do zero ao uso no trabalho", texto: "Computador, pastas, internet, e-mail, gov.br, Word, Excel e PowerPoint, passo a passo." },
      { titulo: "Inteligência artificial", texto: "Como usar o Copilot e outras IAs para escrever, resumir e organizar, com segurança." },
      { titulo: "Segurança digital", texto: "Senhas, golpes e cuidados para não cair em armadilhas na internet." },
      { titulo: "Certificado do seu jeito", texto: "Escolha 20, 40 ou 60 horas, com QR Code, e aumente depois pagando a diferença." },
    ],
    destaques: [
      "Simuladores de Word e Excel: formatação, fórmulas e orçamento",
      "Desafios “golpe ou verdadeiro?” e “site oficial ou falso?”",
      "Caça ao erro num currículo",
      "Prompts prontos para usar a IA no trabalho",
    ],
    faq: [
      ["Posso escolher a carga horária do certificado?", "Sim. O curso completo é aberto a todos e, na hora de emitir, você escolhe o certificado de 20, 40 ou 60 horas. Dá para aumentar depois, pagando só a diferença."],
    ],
  },
  "conserto-e-manutencao-de-celulares": {
    paraQuem: [
      "Quem quer uma renda extra consertando celulares",
      "Quem quer abrir a própria assistência técnica",
      "Vendedores de loja de celular que querem oferecer serviço",
      "Curiosos que querem entender o aparelho por dentro",
    ],
    ganhos: [
      { titulo: "Profissão com demanda", texto: "Todo mundo tem celular, e tela, bateria e conector são consertos que aparecem todo dia." },
      { titulo: "Do diagnóstico à troca", texto: "Bancada, multímetro, fonte, diagnóstico e as trocas de tela, bateria e conector." },
      { titulo: "Negócio próprio", texto: "Orçamento, garantia e atendimento para trabalhar por conta própria." },
      { titulo: "Certificado incluso", texto: "Certificado com QR Code para mostrar aos clientes." },
    ],
  },
  "ingles-basico-atendimento-ao-publico": {
    paraQuem: [
      "Quem atende turistas em hotel, restaurante, loja ou transporte",
      "Recepcionistas e vendedores que precisam do básico em inglês",
      "Quem quer começar o inglês pelo vocabulário do trabalho",
      "Quem vai trabalhar em eventos e cidades turísticas",
    ],
    ganhos: [
      { titulo: "Inglês para usar amanhã", texto: "Frases prontas para receber, orientar, vender e resolver problemas com estrangeiros." },
      { titulo: "Ouça e repita", texto: "Áudio de cada frase e diálogos de atendimento para treinar a pronúncia." },
      { titulo: "Fale e seja corrigido", texto: "Ditados e exercícios de fala com o microfone: o navegador confere sua pronúncia." },
      { titulo: "Certificado com QR Code", texto: "Inglês para atendimento comprovado no currículo." },
    ],
    ondeTrabalhar: ["Hotéis e pousadas", "Restaurantes e bares", "Lojas", "Aeroportos e rodoviárias", "Agências de turismo", "Eventos"],
    destaques: [
      "Áudio em cada frase, com opção de ouvir devagar",
      "Ditados: ouça e escreva, com correção palavra por palavra",
      "Fale em inglês: o navegador confere a sua pronúncia",
      "Diálogos de atendimento e jogos de ordenar frases",
    ],
  },
  "eletricista-residencial-basico": {
    paraQuem: [
      "Quem nunca mexeu com elétrica e quer começar na profissão",
      "Quem já faz pequenos reparos e quer um certificado para mostrar",
      "Ajudantes de obra e de manutenção que querem subir de função",
      "Quem quer atender casas e comércios por conta própria",
    ],
    ganhos: [
      { titulo: "Curso completo", texto: "16 aulas no celular ou no computador, da Lei de Ohm ao quadro de distribuição, com segurança em primeiro lugar." },
      { titulo: "Apostila prática em PDF", texto: "O passo a passo dos serviços, os diagramas e os checklists de segurança, para consultar no trabalho." },
      { titulo: "Certificado de 40 horas", texto: "Com QR Code de validação e o nome do instrutor, técnico em eletrotécnica com registro no CRT." },
      { titulo: "Pronto para o primeiro serviço", texto: "Tomadas, interruptores, three-way, ponto de luz e diagnóstico de defeitos comuns." },
    ],
    ondeTrabalhar: ["Construtoras e obras", "Empresas de instalação elétrica", "Manutenção predial", "Condomínios", "Hotéis e hospitais", "Shoppings e lojas", "Indústrias", "Por conta própria"],
    salario: {
      faixa: "R$ 2.100 a R$ 2.700",
      fonte: "Do piso de eletricista auxiliar à média de eletricista de instalações, com carteira assinada (Novo CAGED 2026). Varia conforme a cidade e a experiência.",
    },
    destaques: [
      "Jogos de ligação: acione os interruptores e veja a corrente acender a lâmpada",
      "Ligue os fios nos bornes da tomada, do interruptor e do quadro, e teste",
      "Three-way e four-way funcionando na tela, passo a passo",
      "Simuladores de multímetro, de dimensionamento e de diagnóstico de defeitos",
      "11 diagramas de ligação para consultar sempre que precisar",
    ],
    faq: [
      ["O curso vem com apostila?", "Sim. A apostila prática em PDF vem junto com o certificado e você baixa na área do aluno. Traz o passo a passo dos serviços, os diagramas de ligação e os checklists de segurança."],
      ["Quem é o instrutor?", "O curso tem como instrutor um técnico em eletrotécnica com registro no CRT (Conselho Regional dos Técnicos Industriais). O nome dele aparece no certificado."],
      ["Este curso substitui a NR-10?", "Não. É um curso de entrada na profissão. O treinamento de segurança da NR-10 é outro curso, exigido de quem trabalha com eletricidade em empresas, e a aula final mostra como seguir."],
      ["Depois do curso já posso trabalhar?", "Sim. Você conclui sabendo fazer os serviços básicos com segurança e pode buscar vaga ou atender clientes. Serviços maiores vêm com a prática e novas qualificações."],
    ],
  },
  "automacao-residencial-inteligente": {
    paraQuem: [
      "Quem gosta de tecnologia e quer trabalhar com casas inteligentes",
      "Eletricistas e técnicos que querem oferecer um serviço a mais",
      "Vendedores de lojas de eletrônicos e material elétrico",
      "Quem quer automatizar a própria casa com segurança e economia",
    ],
    ganhos: [
      { titulo: "Curso completo", texto: "16 aulas: protocolos, dispositivos, pareamento, aplicativos, Alexa, centrais, cenas e rotinas." },
      { titulo: "Apostila prática em PDF", texto: "Fichas passo a passo de vistoria, pareamento, rotinas e entrega ao cliente." },
      { titulo: "Certificado de 60 horas", texto: "Com QR Code de validação e o nome do instrutor, técnico em eletrotécnica com registro no CRT." },
      { titulo: "Projeto final", texto: "Você monta o projeto completo de uma casa inteligente, com orçamento." },
    ],
    ondeTrabalhar: ["Empresas de automação", "Segurança eletrônica", "Lojas de casa inteligente", "Lojas de material elétrico", "Construtoras de alto padrão", "Por conta própria"],
    salario: {
      faixa: "R$ 1.500 a R$ 2.600",
      fonte: "Estimativa de sites de vagas para técnico instalador; ainda não há dado oficial só desta função. Serviços por projeto podem render mais.",
    },
    destaques: [
      "Simuladores de rede, pareamento e diagnóstico de falhas",
      "Monte rotinas QUANDO, SE, ENTÃO e cenas de iluminação",
      "Jogo de demonstração da ligação do relé inteligente",
      "Projeto final de uma casa inteligente com orçamento",
    ],
    faq: [
      ["O curso vem com apostila?", "Sim. A apostila prática em PDF vem junto com o certificado: você baixa na área do aluno, com as fichas passo a passo de cada tarefa."],
      ["Preciso saber elétrica?", "Não. O curso começa pelo que não exige obra (lâmpadas, tomadas, sensores, Alexa). As ligações em 127/220 V são mostradas como demonstração e ficam com o eletricista."],
      ["Quais marcas o curso usa?", "As explicações valem para qualquer marca e usam como referência a documentação pública de fabricantes conhecidos e do Home Assistant."],
    ],
  },
  "bombeiro-hidraulico": {
    paraQuem: [
      "Quem nunca trabalhou na área e quer começar na profissão",
      "Quem já faz pequenos reparos e quer um certificado para mostrar",
      "Ajudantes de obra e de manutenção que querem subir de função",
      "Quem quer atender casas e comércios por conta própria",
    ],
    ganhos: [
      { titulo: "Curso completo", texto: "16 aulas: hidráulica básica, tubos e conexões, água fria e quente, ralos, louças, metais e vazamentos." },
      { titulo: "Apostila prática em PDF", texto: "Fichas passo a passo de soldas, testes, reparos, vaso, chuveiro, desentupimento e vazamentos." },
      { titulo: "Certificado de 80 horas", texto: "Com QR Code de validação, para mostrar no currículo e aos clientes." },
      { titulo: "Pronto para o primeiro serviço", texto: "Os reparos mais pedidos do dia a dia, com método e segurança." },
    ],
    ondeTrabalhar: ["Construtoras e obras", "Manutenção predial", "Condomínios", "Hotéis e hospitais", "Indústrias", "Lojas de material de construção", "Por conta própria"],
    salario: {
      faixa: "R$ 2.400 a R$ 2.800",
      fonte: "Do piso à média de encanador / bombeiro hidráulico, com carteira assinada (Novo CAGED 2026). Varia conforme a cidade e a experiência.",
    },
    destaques: [
      "Simuladores de pressão, hidrômetro, declividade e orçamento",
      "Diagnósticos de caixa acoplada, entupimento e vazamento oculto",
      "Passo a passo de solda de PVC, veda-rosca e teste de estanqueidade",
      "Diagramas de caixa-d'água, sifão, aquecimento solar e banheiro",
    ],
    faq: [
      ["O curso vem com apostila?", "Sim. A apostila prática em PDF vem junto com o certificado: você baixa na área do aluno, com 11 fichas passo a passo dos serviços mais comuns."],
      ["Preciso ter experiência?", "Não. O curso começa do zero, com linguagem simples, e você estuda no celular ou no computador."],
      ["Depois do curso já posso trabalhar?", "Sim. Você conclui sabendo fazer os serviços básicos com segurança e pode buscar vaga ou atender clientes. Serviços maiores vêm com a prática e novas qualificações."],
    ],
  },
  "libras-iniciante": {
    paraQuem: [
      "Quem atende o público e quer se comunicar com pessoas surdas",
      "Professores, profissionais da saúde e servidores públicos",
      "Familiares e amigos de pessoas surdas",
      "Quem quer começar a estudar Libras",
    ],
    ganhos: [
      { titulo: "Atendimento inclusivo", texto: "Saudações, apresentações e as frases mais usadas no atendimento." },
      { titulo: "Cultura surda", texto: "Como a comunidade surda se comunica e o que evitar ao conversar." },
      { titulo: "Sinais em vídeo", texto: "Cada sinal com link para ver o movimento no dicionário em vídeo." },
      { titulo: "Certificado com QR Code", texto: "Um diferencial no currículo de quem atende o público." },
    ],
  },
  // Formação continuada (05/12/2026): cursos práticos para licenciandos e professores sem experiência em sala
  neuropedagogia: {
    objetivo: "Ensinar, na prática, como o cérebro aprende e como transformar isso em aulas que funcionam no dia a dia: rotinas, gamificação, jogos e avaliação que ajuda a aprender.",
    paraQueServe: [
      "Planejar aulas curtas e ativas, respeitando atenção, memória e emoção",
      "Usar gamificação, jogos e desafios com objetivo claro, não só para distrair",
      "Lidar com turma agitada, dificuldades de aprendizagem e alunos desmotivados",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Estudantes de licenciatura que vão entrar em sala de aula",
      "Professores recém-formados que ainda têm pouca experiência",
      "Pedagogos, monitores e auxiliares que querem aulas mais práticas",
      "Quem vai prestar concurso ou prova de títulos na Educação",
    ],
    ganhos: [
      { titulo: "Ciência aplicada", texto: "Atenção, memória, emoção e sono explicados com exemplos reais de sala." },
      { titulo: "Metodologias ativas", texto: "Gamificação, jogos, aprendizagem por desafios e trabalho em grupo." },
      { titulo: "Pronto para usar", texto: "Roteiros de aula, rotinas e modelos para aplicar já na próxima semana." },
      { titulo: "Certificado com QR Code", texto: "90 h ou 180 h, com conferência online pela escola ou banca." },
    ],
  },
  "alfabetizacao-e-letramento": {
    objetivo: "Mostrar, passo a passo, como ensinar a ler e escrever de verdade: diagnosticar a turma, planejar a rotina e usar jogos, contação de histórias e sequências didáticas.",
    paraQueServe: [
      "Fazer a sondagem e saber em que fase de escrita cada criança está",
      "Montar rotina de alfabetização com leitura, escrita e consciência fonológica",
      "Usar contação de histórias, jogos de palavras e projetos de leitura",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Estudantes de licenciatura, principalmente de Pedagogia e Letras",
      "Professores recém-formados que vão assumir turma de 1º ou 2º ano",
      "Auxiliares e monitores que apoiam crianças em alfabetização",
      "Quem vai prestar concurso ou prova de títulos na Educação",
    ],
    ganhos: [
      { titulo: "Do diagnóstico à aula", texto: "Sondagem, hipóteses de escrita e como agrupar a turma por necessidade." },
      { titulo: "Métodos na prática", texto: "Fônico, global e misto, com quando usar cada um, sem disputa de teoria." },
      { titulo: "Histórias e jogos", texto: "Contação de histórias, bingo de letras, rimas e sequências didáticas." },
      { titulo: "Certificado com QR Code", texto: "90 h ou 180 h, com conferência online pela escola ou banca." },
    ],
  },
  "educacao-inclusiva": {
    objetivo: "Preparar você para incluir de verdade, todos os dias: adaptar a aula, usar o DUA e a tecnologia assistiva e trabalhar junto com o AEE e a família.",
    paraQueServe: [
      "Adaptar atividades e avaliações sem empobrecer o conteúdo",
      "Planejar com o DUA para que a aula funcione para a turma inteira",
      "Usar jogos, histórias sociais, comunicação alternativa e tecnologia assistiva",
      "Comprovar formação inicial e continuada com certificado de até 180 h",
    ],
    paraQuem: [
      "Estudantes de licenciatura que vão receber alunos com deficiência",
      "Professores recém-formados que se sentem inseguros com a inclusão",
      "Auxiliares, mediadores e profissionais de apoio escolar",
      "Quem vai prestar concurso ou prova de títulos na Educação",
    ],
    ganhos: [
      { titulo: "Lei sem complicação", texto: "LBI, PNEEPEI e o papel do AEE explicados com o que muda na sua sala." },
      { titulo: "TEA, TDAH e mais", texto: "Estratégias práticas para cada necessidade, com casos reais de sala." },
      { titulo: "Aula para todos", texto: "DUA, adaptações, histórias sociais e comunicação alternativa na prática." },
      { titulo: "Certificado com QR Code", texto: "90 h ou 180 h, com conferência online pela escola ou banca." },
    ],
  },
  "leitura-interpretacao-desenho-tecnico": {
    objetivo: "Ensinar você a ler e interpretar desenhos técnicos mecânicos para fabricar, montar e inspecionar peças sem depender de ninguém.",
    paraQueServe: [
      "Entender vistas, cortes, cotas, escalas e tipos de linha",
      "Conferir medidas, tolerâncias e acabamento antes de produzir",
      "Ler desenhos de conjunto e listas de materiais",
      "Comprovar qualificação com certificado de 20 h",
    ],
    paraQuem: [
      "Operadores de máquina, torneiros, fresadores e montadores",
      "Quem quer entrar na indústria metalmecânica",
      "Auxiliares de qualidade, PCP e compras técnicas",
      "Estudantes de cursos técnicos e de engenharia",
    ],
    ganhos: [
      { titulo: "Normas ABNT na prática", texto: "Folhas, legendas, linhas, vistas e cotagem como a fábrica usa." },
      { titulo: "Do desenho à peça", texto: "Exercícios com peças reais, cortes, seções e tolerâncias." },
      { titulo: "Leitura de conjunto", texto: "Montagens, lista de materiais e notas de acabamento." },
      { titulo: "Certificado com QR Code", texto: "20 h, com conferência online pela empresa." },
    ],
  },
  "metrologia-industrial": {
    objetivo: "Ensinar você a medir peças com a exatidão que a indústria exige e a decidir, com segurança, se cada peça está conforme.",
    paraQueServe: [
      "Ler paquímetro, micrômetro e relógio comparador sem erro",
      "Interpretar tolerâncias, rugosidade e desvios de forma",
      "Entender calibração, rastreabilidade e controle de instrumentos",
      "Comprovar qualificação com certificado de 20 h",
    ],
    paraQuem: [
      "Operadores de máquina, torneiros, fresadores e montadores",
      "Auxiliares e inspetores da qualidade",
      "Quem quer entrar na indústria metalmecânica",
      "Estudantes de cursos técnicos e de engenharia",
    ],
    ganhos: [
      { titulo: "Leitura na prática", texto: "Simuladores de leitura de nônio, micrômetro e relógio." },
      { titulo: "Da bancada à CMM", texto: "Blocos-padrão, calibradores, rugosímetro e máquinas de medir." },
      { titulo: "Qualidade de verdade", texto: "Incerteza, calibração, R&R e CEP como a ISO 9001 pede." },
      { titulo: "Certificado com QR Code", texto: "20 h, com conferência online pela empresa." },
    ],
  },
  "eletricidade-basica": {
    objetivo: "Dar a você uma base sólida de eletricidade para entender, medir e diagnosticar circuitos com segurança.",
    paraQueServe: [
      "Calcular tensão, corrente, resistência, potência e consumo",
      "Usar multímetro e alicate amperímetro com segurança",
      "Entender rede trifásica, proteção, motores e aterramento",
      "Comprovar qualificação com certificado de 30 h",
    ],
    paraQuem: [
      "Quem quer começar na elétrica, manutenção ou automação",
      "Operadores e auxiliares de manutenção industrial",
      "Estudantes de cursos técnicos de eletrotécnica e mecatrônica",
      "Quem vai fazer NR-10, comandos elétricos ou energia solar",
    ],
    ganhos: [
      { titulo: "Teoria que se aplica", texto: "Lei de Ohm, Kirchhoff e potência com casos reais." },
      { titulo: "Medição e diagnóstico", texto: "Multímetro, alicate, megômetro e roteiro de defeitos." },
      { titulo: "Segurança em primeiro lugar", texto: "Choque elétrico, DR, aterramento e desenergização da NR-10." },
      { titulo: "Certificado com QR Code", texto: "30 h, com conferência online pela empresa." },
    ],
  },
  "bombeiro-civil-basico": {
    objetivo: "Mostrar como é a profissão de bombeiro civil para você decidir se quer seguir a carreira. É uma capacitação inicial, que não substitui o curso de formação profissionalizante.",
    paraQueServe: [
      "Conhecer a Lei do Bombeiro Civil, a rotina e os direitos da profissão",
      "Entender o fogo, as classes de incêndio e os extintores",
      "Aprender o abandono de área e os primeiros socorros básicos",
      "Chegar ao curso de formação com uma base sólida",
    ],
    paraQuem: [
      "Quem pensa em ser bombeiro civil e quer conhecer a área antes",
      "Brigadistas e funcionários de shoppings, condomínios e indústrias",
      "Porteiros, vigilantes e profissionais de segurança patrimonial",
      "Quem quer saber agir numa emergência em casa ou no trabalho",
    ],
    ganhos: [
      { titulo: "Visão real da profissão", texto: "Lei 11.901, rotina, riscos e o caminho até o emprego." },
      { titulo: "Fogo e equipamentos", texto: "Tetraedro, classes, extintores, hidrantes e alarmes." },
      { titulo: "Primeiros socorros", texto: "RCP e DEA, engasgo, hemorragias, queimaduras e AVC." },
      { titulo: "Próximo passo claro", texto: "Como escolher um curso de formação credenciado (NBR 14608)." },
    ],
  },
  "programa-5s-na-industria": {
    objetivo: "Mostrar como implantar e manter o 5S no posto de trabalho para ganhar organização, segurança e produtividade.",
    paraQueServe: [
      "Separar, organizar e limpar o posto com método",
      "Criar padrões visuais, quadro de sombra e plano de limpeza",
      "Fazer auditorias 5S e planos de ação com PDCA",
      "Ter certificado opcional de 20 h com QR Code",
    ],
    paraQuem: [
      "Operadores, auxiliares de produção e almoxarifes",
      "Líderes e supervisores que vão implantar o 5S",
      "Membros de comitês de qualidade e da CIPA",
      "Quem busca o primeiro emprego na indústria",
    ],
    ganhos: [
      { titulo: "Os 5 sensos na prática", texto: "Etiqueta vermelha, gestão visual e posto padrão." },
      { titulo: "Segurança junto", texto: "Ligação do 5S com as NR-12, 17, 23 e 26." },
      { titulo: "Auditoria e PDCA", texto: "Checklist, pontuação, indicadores e plano de ação." },
      { titulo: "Certificado opcional", texto: "Estude grátis; passou na prova, emite o certificado de 20 h com QR Code." },
    ],
  },
  "saude-mental-no-ambiente-de-trabalho": {
    objetivo: "Ajudar você a reconhecer riscos psicossociais, cuidar de si e da equipe e saber quando e onde buscar apoio.",
    paraQueServe: [
      "Identificar sinais de estresse, ansiedade, depressão e burnout",
      "Entender os riscos psicossociais da NR-1 e o combate ao assédio",
      "Acolher um colega e encaminhar à rede de apoio",
      "Comprovar formação com certificado de 20 h",
    ],
    paraQuem: [
      "Trabalhadores da indústria, do comércio e de serviços",
      "Líderes e supervisores de equipe",
      "Membros da CIPA, do SESMT e do RH",
      "Quem quer cuidar melhor da própria saúde mental",
    ],
    ganhos: [
      { titulo: "NR-1 sem complicação", texto: "O que a empresa deve fazer com os riscos psicossociais." },
      { titulo: "Autocuidado real", texto: "Sono, turnos, pausas, limites e finanças no dia a dia." },
      { titulo: "Cuidar da equipe", texto: "Como abordar um colega e primeiros cuidados psicológicos." },
      { titulo: "Certificado com QR Code", texto: "20 h, com conferência online pela empresa." },
    ],
  },
  "inspetor-da-qualidade": {
    objetivo: "Preparar você para atuar como inspetor da qualidade: medir, inspecionar, registrar e tratar não conformidades com segurança.",
    paraQueServe: [
      "Usar paquímetro, micrômetro, relógio comparador e calibradores",
      "Aplicar planos de inspeção, amostragem por NQA e CEP",
      "Registrar RNC e usar 8D, MASP e ferramentas da qualidade",
      "Comprovar qualificação com certificado de 60 h",
    ],
    paraQuem: [
      "Quem quer trabalhar como inspetor ou auxiliar de qualidade",
      "Operadores que fazem autocontrole na máquina",
      "Profissionais de almoxarifado e recebimento de materiais",
      "Estudantes de cursos técnicos em mecânica e produção",
    ],
    ganhos: [
      { titulo: "Metrologia na mão", texto: "Leitura de instrumentos, calibração e erros de medição." },
      { titulo: "Inspeção e amostragem", texto: "Primeira peça, recebimento, NQA e cartas de controle." },
      { titulo: "Solução de problemas", texto: "RNC, Ishikawa, Pareto, 8D, MASP e ISO 9001." },
      { titulo: "Certificado com QR Code", texto: "60 h, com conferência online pela empresa." },
    ],
  },
  "planejamento-e-controle-da-producao-pcp": {
    objetivo: "Ensinar você a planejar e controlar a produção: prever a demanda, programar a fábrica, controlar estoques e medir resultados.",
    paraQueServe: [
      "Fazer previsão de demanda, plano mestre e MRP",
      "Calcular capacidade, achar gargalos e sequenciar ordens",
      "Controlar estoques com curva ABC, ponto de pedido e giro",
      "Comprovar qualificação com certificado de 60 h",
    ],
    paraQuem: [
      "Quem quer trabalhar como auxiliar ou analista de PCP",
      "Líderes de produção e supervisores",
      "Profissionais de almoxarifado, compras e logística",
      "Estudantes de administração, logística e engenharia",
    ],
    ganhos: [
      { titulo: "Cálculos com exemplos", texto: "Média móvel, MRP, capacidade, OEE e takt time, passo a passo." },
      { titulo: "Programação da fábrica", texto: "Gantt, regras de prioridade e regra de Johnson." },
      { titulo: "Lean na prática", texto: "Kanban, puxar a produção e troca rápida (SMED)." },
      { titulo: "Certificado com QR Code", texto: "60 h, com conferência online pela empresa." },
    ],
  },
  "ginastica-laboral-e-qualidade-de-vida": {
    objetivo: "Ensinar a praticar a ginástica laboral com segurança e a cuidar do corpo e da mente dentro e fora do trabalho.",
    paraQueServe: [
      "Prevenir dores e LER/DORT com alongamentos e pausas certas",
      "Ajustar o posto de trabalho e levantar cargas sem se machucar",
      "Apoiar um programa de ginástica laboral na empresa",
      "Ter certificado opcional de 20 h com QR Code",
    ],
    paraQuem: [
      "Quem trabalha sentado, em pé ou com movimentos repetitivos",
      "Membros da CIPA, RH e líderes de equipe",
      "Multiplicadores de ginástica laboral nas empresas",
      "Quem quer mais qualidade de vida no dia a dia",
    ],
    ganhos: [
      { titulo: "Exercícios prontos", texto: "Sequências de aquecimento, alongamento e relaxamento para cada setor." },
      { titulo: "Ergonomia na prática", texto: "Postura, cargas, pausas e rodízio conforme a NR-17." },
      { titulo: "Saúde completa", texto: "Atividade física, sono, alimentação e estresse." },
      { titulo: "Certificado opcional", texto: "Estude grátis; passou na prova, emite o certificado de 20 h com QR Code." },
    ],
  },
  "equipamentos-de-protecao-individual-epi": {
    objetivo: "Ensinar a escolher, usar, inspecionar e conservar os EPIs conforme a NR-6, entendendo direitos, deveres e os riscos de cada função.",
    paraQueServe: [
      "Saber qual EPI usar para cada risco e conferir o CA",
      "Conhecer direitos e deveres de empresa e trabalhador",
      "Usar certo protetor auricular, respirador, luvas e cinturão",
      "Ter certificado opcional de 20 h com QR Code",
    ],
    paraQuem: [
      "Trabalhadores da indústria, construção, saúde, limpeza e campo",
      "Quem vai começar no primeiro emprego",
      "Membros da CIPA, almoxarifes e líderes de equipe",
      "Estudantes de técnico em segurança do trabalho",
    ],
    ganhos: [
      { titulo: "NR-6 na prática", texto: "CA, ficha de EPI, troca, treinamento e fiscalização do uso." },
      { titulo: "Do capacete ao cinturão", texto: "Cabeça, olhos, ouvidos, respiração, mãos, pés, corpo e altura." },
      { titulo: "Direitos garantidos", texto: "CLT, insalubridade, PPP e o que fazer se o EPI não serve." },
      { titulo: "Certificado opcional", texto: "Estude grátis; passou na prova, emite o certificado de 20 h com QR Code." },
    ],
  },
  "ecologia-e-sustentabilidade-na-industria": {
    objetivo: "Mostrar como a indústria afeta e depende da natureza e o que fazer no dia a dia para produzir poluindo e gastando menos.",
    paraQueServe: [
      "Calcular pegada de carbono e economia de energia e de água",
      "Classificar, armazenar e destinar resíduos conforme a lei",
      "Agir certo em vazamentos e emergências ambientais",
      "Ganhar certificação gratuita de 20 h",
    ],
    paraQuem: [
      "Trabalhadores da indústria de qualquer setor",
      "Membros da CIPA, do SESMT e de comitês ambientais",
      "Quem quer trabalhar com meio ambiente ou ESG",
      "Estudantes de cursos técnicos em meio ambiente e segurança",
    ],
    ganhos: [
      { titulo: "Ecologia aplicada", texto: "Ecossistemas, ciclos e clima ligados à rotina da fábrica." },
      { titulo: "Lei e licenças", texto: "PNRS, crimes ambientais, licenciamento e ISO 14001." },
      { titulo: "Contas que convencem", texto: "Energia, água, carbono e reciclagem com cálculos simples." },
      { titulo: "Certificação gratuita", texto: "Passou na prova final, o certificado de 20 h sai sem custo." },
    ],
  },
  "reciclagem-na-industria": {
    objetivo: "Ensinar você a separar, armazenar e vender recicláveis e a montar um programa de reciclagem que dá resultado na fábrica.",
    paraQueServe: [
      "Identificar plásticos, metais, papéis e vidros",
      "Evitar contaminação e destinar resíduos especiais",
      "Operar a prensa com segurança e controlar a venda",
      "Ganhar certificação gratuita de 10 h",
    ],
    paraQuem: [
      "Auxiliares de produção, limpeza e almoxarifado",
      "Operadores de centrais de resíduos e cooperativas",
      "Líderes e membros de comitês ambientais e da CIPA",
      "Quem quer começar a trabalhar com reciclagem",
    ],
    ganhos: [
      { titulo: "Separação certa", texto: "Símbolos dos plásticos, teste do ímã e cores da coleta." },
      { titulo: "Resíduo que vira receita", texto: "Contas de aterro × venda e controle dos fardos." },
      { titulo: "Logística reversa", texto: "Óleo, pilhas, pneus, lâmpadas e eletrônicos no destino certo." },
      { titulo: "Certificação gratuita", texto: "Passou na prova final, o certificado de 10 h sai sem custo." },
    ],
  },
  // Projeto pedagógico (06/12/2026): producao-apostilas/cursos/alongamento-unhas/PROJETO-PEDAGOGICO.md
  "alongamento-de-unhas": {
    video: "Cgmu_kXIqzo",
    // 06/12/2026 (Wagner): Unhas segue no preço de Black Friday (R$ 89,60); "de" = preço cheio do Cílios
    promocao: { deCentavos: 13460, selo: "Preço de Black Friday" },
    objetivo: "Curso preparatório com os fundamentos da profissão: fazer alongamento de unhas bonito, resistente e seguro, seguindo as normas sanitárias, com prática guiada e explicações passo a passo.",
    paraQueServe: [
      "Dominar fibra de vidro, gel moldado, tips e polygel",
      "Evitar descolamento, quebra e alergia",
      "Fazer manutenção e remoção sem danificar a unha",
      "Calcular o preço e conquistar clientes fiéis",
    ],
    perfilEgresso: [
      "Avalia a cliente com a ficha de saúde (anamnese) e sabe quando não atender",
      "Trabalha com instrumentos esterilizados, EPI e produtos regularizados",
      "Aplica as quatro técnicas com preparação e arquitetura corretas",
      "Faz manutenção e remoção sem lesionar a unha natural",
      "Pode atuar como assistente ou nail designer em estúdios de beleza e estética, ou por conta própria como MEI",
    ],
    paraQuem: [
      "Quem nunca trabalhou com beleza e quer começar uma profissão",
      "Manicures e nail designers que querem certificado de treinamento válido em todo o Brasil",
      "Manicures que querem oferecer alongamento",
      "Quem busca renda extra com agenda própria",
    ],
    ganhos: [
      { titulo: "Técnica passo a passo", texto: "Preparação, arquitetura da unha, ápice e acabamento." },
      { titulo: "Biossegurança", texto: "Esterilização, ficha de saúde da cliente (anamnese) e quando não atender." },
      { titulo: "Negócio", texto: "Preço, agenda, fotos que vendem e formalização." },
      { titulo: "E-book + certificado", texto: "E-book ilustrado de 42 páginas para a bancada e certificado de 40 h com QR Code." },
    ],
    faq: [
      ["O que vem junto com o curso?", "Todas as aulas online, o e-book ilustrado de 42 páginas em PDF (passo a passo, situações da bancada, plano de treino e fichas para imprimir) e o certificado de 40 h com QR Code."],
      ["O curso é profissionalizante?", "É um curso preparatório com os fundamentos da profissão e prática guiada por fotos, explicações e exercícios. Ele prepara para atuar como assistente ou nail designer, mas não substitui curso técnico nem a prática supervisionada em estúdio."],
      ["O certificado vale em todo o Brasil?", "Sim. É certificado de curso livre de qualificação profissional (Lei 9.394/1996 e Decreto 5.154/2004), com QR Code. Não é diploma técnico e não gera registro em conselho, pois a atividade não tem conselho profissional."],
      ["Já sou manicure. O curso serve para mim?", "Serve para aprender as técnicas de alongamento, revisar biossegurança, normas sanitárias, CDC e LGPD e comprovar o treinamento com certificado."],
    ],
  },
  // Projeto pedagógico (06/12/2026): producao-apostilas/cursos/extensao-cilios/PROJETO-PEDAGOGICO.md
  "extensao-de-cilios": {
    video: "39r8KAMm-0A",
    // 06/12/2026 (Wagner): Promoção de Natal só no PIX (R$ 89,60); cartão R$ 134,60 (produto curso-extensao-de-cilios-cartao)
    promocao: { deCentavos: 13460, selo: "Promoção de Natal" },
    // 14/12/2026 (Wagner): teste de SEO, textos da página voltaram à 1ª versão (a das 2 vendas de 06/12)
    objetivo: "Ensinar você, do zero, a aplicar extensão de cílios com técnica e segurança para os olhos, e a fazer disso a sua profissão.",
    paraQueServe: [
      "Aplicar fio a fio, volume brasileiro, russo e híbrido",
      "Escolher fios e fazer o mapping de cada olhar",
      "Prevenir reações e cuidar da segurança ocular",
      "Cobrar certo e fidelizar com a manutenção",
    ],
    paraQuem: [
      "Quem quer começar na área da beleza",
      "Maquiadoras e designers de sobrancelha",
      "Quem busca renda extra com agenda própria",
      "Profissionais que querem formalizar como MEI",
    ],
    ganhos: [
      { titulo: "Técnicas completas", texto: "Isolamento, colagem, leques e efeitos boneca, gatinho e esquilo." },
      { titulo: "Segurança da cliente", texto: "Anamnese, teste de sensibilidade, adesivo e remoção." },
      { titulo: "Negócio", texto: "Tabela por técnica, política de atendimento e fotos." },
      { titulo: "Certificado incluso", texto: "Certificado de 40 h com QR Code, sem custo extra." },
    ],
  },
  "auxiliar-de-creche": {
    objetivo: "Preparar você para cuidar e educar bebês e crianças pequenas ao lado do professor, com segurança e de acordo com a lei.",
    paraQueServe: [
      "Conduzir rotina, troca de fraldas, banheiro e sono seguro",
      "Cuidar do berçário e apoiar as atividades do professor",
      "Agir em engasgo, quedas e outras emergências",
      "Estudar ECA, LDB e BNCC para concursos",
    ],
    paraQuem: [
      "Candidatos a auxiliar de creche e berçarista",
      "Quem quer trabalhar em creches e pré-escolas",
      "Babás e cuidadores de crianças pequenas",
      "Mães, pais e avós que querem cuidar melhor",
    ],
    ganhos: [
      { titulo: "Cuidado no dia a dia", texto: "Troca, alimentação, sono e adaptação passo a passo." },
      { titulo: "Berçário", texto: "Mamadeira, vínculo, registro e segurança dos bebês." },
      { titulo: "Primeiros socorros", texto: "Engasgo, convulsão, queimaduras e a Lei Lucas." },
      { titulo: "Certificado opcional", texto: "Estude grátis e emita o certificado de 20 h ou 40 h." },
    ],
  },
  "monitor-escolar": {
    objetivo: "Preparar você para acompanhar alunos com segurança no transporte, no portão, no recreio, no refeitório e nos passeios.",
    paraQueServe: [
      "Conduzir embarque, trajeto e desembarque do ônibus escolar",
      "Organizar entrada, saída, recreio e refeitório",
      "Mediar conflitos, prevenir bullying e incluir",
      "Agir em emergências e evacuações",
    ],
    paraQuem: [
      "Candidatos a monitor escolar e de transporte",
      "Inspetores e agentes de apoio escolar",
      "Cuidadores e profissionais de apoio à inclusão",
      "Quem quer trabalhar em escolas",
    ],
    ganhos: [
      { titulo: "Transporte escolar", texto: "Regras do CTB, cinto, calçada e conferência do veículo." },
      { titulo: "Rotina da escola", texto: "Portão, corredores, recreio, refeitório e passeios." },
      { titulo: "Convivência", texto: "Mediação de conflitos, bullying, inclusão e adolescentes." },
      { titulo: "Certificado opcional", texto: "Estude grátis e emita o certificado de 20 h ou 40 h." },
    ],
  },


  "teologia-para-capelania-crista": {
    objetivo: "Preparar você para levar consolo, escuta e a Palavra de Deus a quem sofre em hospitais, presídios, escolas e empresas.",
    paraQueServe: [
      "Atuar como capelão voluntário com base na lei",
      "Aconselhar com a Bíblia, com 1 ou 2 versículos certos",
      "Acolher na doença, no luto, nos vícios e na desilusão",
      "Explicar perdão, arrependimento e salvação em Cristo",
    ],
    paraQuem: [
      "Membros de igreja que visitam hospitais e presídios",
      "Líderes, pastores e obreiros",
      "Voluntários de capelania em todo o mundo lusófono",
      "Quem quer servir pessoas em crise",
    ],
    ganhos: [
      { titulo: "Leis da capelania", texto: "Constituição, Lei 9.982/2000, LEP, ECA e leis de Portugal." },
      { titulo: "Doutrina de Jesus", texto: "Pecado, cruz, arrependimento, fé, perdão e esperança." },
      { titulo: "Crises pessoais", texto: "Doença, luto, vícios, desilusão e falta de ânimo." },
      { titulo: "Certificação gratuita", texto: "Certificado de 20 h grátis, com documento de qualquer país." },
    ],
  },

  "instalador-de-drywall": {
    objetivo: "Preparar você para montar paredes, forros e acabamentos em drywall com técnica, segurança e cara de profissional.",
    paraQueServe: [
      "Montar paredes e divisórias no prumo",
      "Instalar forros nivelados com iluminação embutida",
      "Tratar juntas para pintura sem fissura",
      "Calcular material e orçar o serviço",
    ],
    paraQuem: [
      "Quem quer entrar na construção civil",
      "Pedreiros, pintores e ajudantes de obra",
      "Gesseiros que querem dominar o drywall",
      "Quem faz reformas por conta própria",
    ],
    ganhos: [
      { titulo: "Paredes e forros", texto: "Guias, montantes, pendurais, chapas ST, RU e RF." },
      { titulo: "Acabamento", texto: "Fitas, massas, lixamento e preparo para pintura." },
      { titulo: "Detalhes que valorizam", texto: "Sancas, nichos, quinas e reforços para cargas." },
      { titulo: "Certificado opcional", texto: "Estude grátis e emita o certificado de 40 h." },
    ],
  },
};
