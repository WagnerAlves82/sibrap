// Conversão de compra do Google Ads (conta 111-923-3215, ação "Compra de apostila").
// A tag base (gtag.js) é carregada no layout; aqui só enviamos o evento de compra,
// com o id do pedido para o Google não contar a mesma venda duas vezes.
export const GOOGLE_ADS_ID = "AW-369139107";
const COMPRA_APOSTILA = `${GOOGLE_ADS_ID}/MafuCL_HhZ8dEKO7grAB`;
// Conversão PRINCIPAL desde 17/12/2026: "Cadastro no site" (criação de conta, e-mail ou Google)
const CADASTRO = `${GOOGLE_ADS_ID}/0R-0CL3Pw84dEKO7grAB`;

type JanelaGtag = Window & { gtag?: (...args: unknown[]) => void; oaiq?: (...args: unknown[]) => void };

// Pedidos cuja conversão já saiu deste navegador (a tela do PIX e o
// rastreador da área do aluno podem ver a mesma compra).
const chave = (pedidoId: string) => `sibrap_conv_${pedidoId}`;

export function compraJaRegistrada(pedidoId: string): boolean {
  try {
    return localStorage.getItem(chave(pedidoId)) === "1";
  } catch {
    return false;
  }
}

export function gadsCompra({ valor, pedidoId }: { valor: number; pedidoId: string }) {
  const { gtag, oaiq } = window as JanelaGtag;
  if ((!gtag && !oaiq) || compraJaRegistrada(pedidoId)) return;
  // ChatGPT Ads (OpenAI): event_id evita contar a mesma venda duas vezes
  oaiq?.("measure", "order_created", { type: "contents", amount: valor, currency: "BRL" }, { event_id: pedidoId });
  gtag?.("event", "conversion", {
    send_to: COMPRA_APOSTILA,
    value: valor,
    currency: "BRL",
    transaction_id: pedidoId,
  });
  try {
    localStorage.setItem(chave(pedidoId), "1");
  } catch {
    // sem armazenamento: o Google ainda descarta a repetição pelo transaction_id
  }
}

// Cadastro novo (conta criada agora neste navegador). Uma vez por navegador.
export function gadsCadastro() {
  const { gtag } = window as JanelaGtag;
  if (!gtag) return;
  try {
    if (localStorage.getItem("sibrap_conv_cadastro") === "1") return;
    localStorage.setItem("sibrap_conv_cadastro", "1");
  } catch {
    // sem armazenamento: envia mesmo assim (a ação conta "Uma" por clique)
  }
  gtag("event", "conversion", { send_to: CADASTRO });
}
