// Busca do site: sem acento, sem diferença entre maiúsculas e minúsculas, e todas as palavras digitadas
// precisam aparecer (ex.: "apostila curitiba" acha a apostila de Curitiba).

export const UF_NOMES: Record<string, string> = {
  AC: "Acre", AL: "Alagoas", AP: "Amapá", AM: "Amazonas", BA: "Bahia", CE: "Ceará", DF: "Distrito Federal",
  ES: "Espírito Santo", GO: "Goiás", MA: "Maranhão", MT: "Mato Grosso", MS: "Mato Grosso do Sul", MG: "Minas Gerais",
  PA: "Pará", PB: "Paraíba", PR: "Paraná", PE: "Pernambuco", PI: "Piauí", RJ: "Rio de Janeiro", RN: "Rio Grande do Norte",
  RS: "Rio Grande do Sul", RO: "Rondônia", RR: "Roraima", SC: "Santa Catarina", SP: "São Paulo", SE: "Sergipe", TO: "Tocantins",
};

export function normalizar(t: string): string {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Palavras da busca (sem acento); palavras genéricas como "de" e "do" não contam. */
export function termosDaBusca(q: string): string[] {
  return normalizar(q)
    .split(/[^a-z0-9]+/)
    .filter((p) => p.length > 1 && !["de", "do", "da", "dos", "das", "em", "no", "na", "para", "por", "com"].includes(p));
}

/** Verdadeiro se todos os termos aparecem no texto (já normalizado ou não). */
export function casaComTermos(texto: string, termos: string[]): boolean {
  if (termos.length === 0) return true;
  const base = normalizar(texto);
  return termos.every((t) => base.includes(t));
}

export function textoDaApostila(a: { titulo: string; orgao: string; cargo: string; cidade: string | null; banca: string | null; uf: string; categoria: string }): string {
  return `${a.titulo} ${a.orgao} ${a.cargo} ${a.cidade ?? ""} ${a.banca ?? ""} ${a.uf} ${UF_NOMES[a.uf] ?? ""} ${a.categoria} apostila`;
}

export function textoDoPost(p: { titulo: string; resumo: string | null; categoria: string; uf: string | null; regiao?: string | null }): string {
  return `${p.titulo} ${p.resumo ?? ""} ${p.categoria} ${p.uf ?? ""} ${p.uf ? UF_NOMES[p.uf] ?? "" : ""} ${p.regiao ?? ""}`;
}

// ---- Busca instantânea (cabeçalho) e cursos na /busca (Wagner, 17/12/2026) ----
// Tolera feminino/masculino e plural: "assistente administrativa" acha "Assistente Administrativo",
// "cuidadora" acha "Cuidador", "eletricistas" acha "Eletricista". Também aceita a palavra pela metade
// enquanto a pessoa digita ("admin" já acha).

/** Raiz simples de uma palavra já normalizada (sem acento, minúscula). */
export function raiz(p: string): string {
  if (p.length <= 4) return p;
  return p
    .replace(/(oes|aes|ais|eis)$/, "")
    .replace(/(as|os|es)$/, "")
    .replace(/[aos]$/, "")
    .replace(/(dora|dor)$/, "dor");
}

/** Verdadeiro se cada termo casa com o começo de alguma palavra do texto (comparando as raízes). */
export function casaFlexivel(texto: string, termos: string[]): boolean {
  if (!termos.length) return false;
  const palavras = normalizar(texto).split(/[^a-z0-9]+/).filter(Boolean);
  const raizes = palavras.map(raiz);
  const casa = (t: string) => {
    const r = raiz(t);
    return palavras.some((p, i) => p.startsWith(t) || raizes[i].startsWith(r) || (raizes[i].length >= 5 && raizes[i].length >= r.length - 2 && r.startsWith(raizes[i])));
  };
  return termos.every((t) => casa(t) || (SINONIMOS[t] ?? []).some(casa));
}

// Como as pessoas procuram x como o curso se chama.
const SINONIMOS: Record<string, string[]> = {
  porteiro: ["portaria"], porteira: ["portaria"], vigia: ["portaria"], vigilante: ["portaria"], zelador: ["portaria", "condominios"],
  autismo: ["autista", "tea"], autista: ["tea"],
  jovem: ["aprendiz", "adolescentes"], aprendiz: ["aprendiz"],
  adm: ["administrativo", "administracao"], administracao: ["administrativo"],
  computador: ["informatica"], computacao: ["informatica"], ti: ["informatica"],
  pedreiro: ["drywall", "construcao"], gesseiro: ["drywall"], encanador: ["hidraulico"],
  secretaria: ["secretariado"], secretario: ["secretariado"],
  rh: ["recursos", "humanos"], dp: ["departamento", "pessoal"],
  manicure: ["unhas"], unhas: ["unhas"], cilios: ["cilios"], lash: ["cilios"],
  camareiro: ["camareira"], caixa: ["caixa"], creche: ["creche"], baba: ["creche", "infantil"],
};

/** Pontuação para ordenar: casar no nome vale mais que na descrição; nome que começa com o termo, mais ainda. */
export function pontuar(nome: string, termos: string[]): number {
  const n = normalizar(nome);
  let p = 0;
  if (casaFlexivel(nome, termos)) p += 10;
  if (termos[0] && n.startsWith(termos[0])) p += 5;
  return p;
}

export type ItemBusca = {
  tipo: "curso" | "apostila";
  titulo: string;
  sub: string; // linha de apoio (categoria e horas / órgão e UF)
  href: string;
  foto: string | null;
  texto: string; // onde a busca procura (nome, categoria, descrição…)
};

export function textoDoCurso(c: { nome: string; categoria: string | null; descricao: string | null; carga_horaria_horas: number }): string {
  return `${c.nome} ${c.categoria ?? ""} ${c.descricao ?? ""} curso ${c.carga_horaria_horas} horas`;
}

/** Filtra e ordena os itens do índice para o que foi digitado. */
export function buscarNoIndice(itens: ItemBusca[], q: string, limite = 8): ItemBusca[] {
  const termos = termosDaBusca(q);
  if (!termos.length) return [];
  return itens
    .filter((i) => casaFlexivel(i.texto, termos))
    .map((i) => ({ i, p: pontuar(i.titulo, termos) + (i.tipo === "curso" ? 1 : 0) }))
    .sort((a, b) => b.p - a.p)
    .slice(0, limite)
    .map((x) => x.i);
}
