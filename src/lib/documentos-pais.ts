// País e documento do certificado (06/12/2026). Brasil usa CPF; os demais, um documento oficial.

export const PAISES_CERTIFICADO: { codigo: string; nome: string }[] = [
  { codigo: "BR", nome: "Brasil" },
  { codigo: "PT", nome: "Portugal" },
  { codigo: "AO", nome: "Angola" },
  { codigo: "MZ", nome: "Moçambique" },
  { codigo: "CV", nome: "Cabo Verde" },
  { codigo: "GW", nome: "Guiné-Bissau" },
  { codigo: "ST", nome: "São Tomé e Príncipe" },
  { codigo: "TL", nome: "Timor-Leste" },
  { codigo: "GQ", nome: "Guiné Equatorial" },
  { codigo: "MO", nome: "Macau" },
  { codigo: "US", nome: "Estados Unidos" },
  { codigo: "JP", nome: "Japão" },
  { codigo: "GB", nome: "Reino Unido" },
  { codigo: "ES", nome: "Espanha" },
  { codigo: "FR", nome: "França" },
  { codigo: "IT", nome: "Itália" },
  { codigo: "DE", nome: "Alemanha" },
  { codigo: "CH", nome: "Suíça" },
  { codigo: "PY", nome: "Paraguai" },
  { codigo: "AR", nome: "Argentina" },
  { codigo: "UY", nome: "Uruguai" },
  { codigo: "BO", nome: "Bolívia" },
  { codigo: "ZZ", nome: "Outro país" },
];

export const TIPOS_DOCUMENTO = [
  "Bilhete de Identidade",
  "Cartão de Cidadão",
  "NIF",
  "NUIT",
  "Passaporte",
  "Cartão de residência",
  "Outro documento oficial",
] as const;

export function nomePais(codigo: string | null | undefined): string {
  if (!codigo) return "";
  return PAISES_CERTIFICADO.find((p) => p.codigo === codigo)?.nome ?? codigo;
}

export function normalizarDocumento(valor: string): string {
  return valor.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
}

/** Texto do documento para certificado e validação: "CPF 123.***.***-45" ou "Passaporte ****1234 (Angola)". */
export function rotuloDocumento(c: {
  cpf_mascarado?: string | null;
  pais?: string | null;
  doc_tipo?: string | null;
  doc_mascarado?: string | null;
}): string | null {
  if (c.cpf_mascarado) return `CPF ${c.cpf_mascarado}`;
  if (c.doc_tipo && c.doc_mascarado) {
    const pais = c.pais && c.pais !== "ZZ" ? ` (${nomePais(c.pais)})` : "";
    return `${c.doc_tipo} ${c.doc_mascarado}${pais}`;
  }
  return null;
}
