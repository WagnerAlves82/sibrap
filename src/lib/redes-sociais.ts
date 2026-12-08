// Redes sociais do SIBRAP (07/12/2026). Os links do site e dos e-mails passam por /r/<rede>?o=<origem>,
// que conta o clique (tabela cliques_redes) e redireciona — assim dá para ver qual ponto traz mais seguidores.
export const REDES = {
  facebook: { nome: "Facebook", url: "https://www.facebook.com/sibrapcursos", arroba: "sibrapcursos", cor: "#1877F2" },
  instagram: { nome: "Instagram", url: "https://www.instagram.com/sibrapconcursos/", arroba: "@sibrapconcursos", cor: "#C13584" },
} as const;

export type Rede = keyof typeof REDES;

export const URLS_REDES = Object.values(REDES).map((r) => r.url);

/** Link rastreado (relativo) para usar no site. */
export const linkRede = (rede: Rede, origem: string) => `/r/${rede}?o=${encodeURIComponent(origem)}`;

/** Motivo para seguir, em uma linha (mesmo texto no site e nos e-mails). */
export const CHAMADA_REDES = "Profissões em alta, cursos novos e concursos abertos, de graça, no seu feed.";
