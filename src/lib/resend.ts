// src/lib/resend.ts
//
// Envio de e-mail transacional via API do Resend (domínio sibrap.tec.br
// já verificado lá). Chamada direta via fetch — sem SDK, mesmo padrão
// usado pra integração com o Mercado Pago neste projeto.

import { EMISSOR } from "@/lib/emissor";
import { CHAMADA_REDES, REDES } from "@/lib/redes-sociais";

const APOSTILA_URL =
  "https://bdansoccbklggqqnxexn.supabase.co/storage/v1/object/public/apostilas/apostila-conhecimentos-basicos-transpetro-2026.pdf";

const SITE_URL = () => process.env.NEXT_PUBLIC_SITE_URL ?? "https://sibrap.tec.br";

type Resultado = { ok: true } | { ok: false; erro: string };

// Redes sociais nos e-mails (07/12/2026): links rastreados por origem (/r/<rede>?o=...).
const linkRedeEmail = (rede: "facebook" | "instagram", origem: string) => `${SITE_URL()}/r/${rede}?o=${origem}`;

/** Bloco em destaque "Siga o SIBRAP" para e-mails de momento feliz (compra, certificado...). */
export function blocoRedesEmail(origem: string): string {
  const botao = (rede: "facebook" | "instagram", texto: string) =>
    `<td align="center" bgcolor="${REDES[rede].cor}" style="padding:0;"><a href="${linkRedeEmail(rede, origem)}" target="_blank" style="display:inline-block;padding:11px 20px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:18px;font-weight:700;color:#FFFFFF;text-decoration:none;">${texto}</a></td>`;
  return `<tr><td style="padding:4px 30px 26px 30px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="background-color:#F8FAFC;border-left:4px solid #B9862A;padding:16px 18px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:15.5px;line-height:21px;font-weight:800;color:#14213A;">Siga o SIBRAP nas redes</div>
<div style="margin:4px 0 12px 0;font-size:13.5px;line-height:20px;color:#516278;">${CHAMADA_REDES}</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${botao("facebook", "Curtir no Facebook")}<td style="width:8px;"></td>${botao("instagram", "Seguir no Instagram")}</tr></table>
</td></tr></table></td></tr>`;
}

/** Linha discreta com as redes, para o rodapé de qualquer e-mail. */
export function rodapeRedesEmail(origem = "email-rodape"): string {
  return `<a href="${linkRedeEmail("facebook", origem)}" target="_blank" style="color:#516278;text-decoration:underline;">Facebook</a> &middot; <a href="${linkRedeEmail("instagram", origem)}" target="_blank" style="color:#516278;text-decoration:underline;">Instagram ${REDES.instagram.arroba}</a>`;
}

export function esc(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function enviarEmail({
  para,
  assunto,
  html,
  responderPara,
  anexos,
}: {
  para: string;
  assunto: string;
  html: string;
  /** quem recebe a resposta (padrão: o e-mail do dono) */
  responderPara?: string;
  anexos?: { nome: string; conteudoBase64: string }[];
}): Promise<Resultado> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, erro: "RESEND_API_KEY não configurada" };
  }

  const enviar = () => fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: "SIBRAP <apostila@sibrap.tec.br>",
      // o remetente não tem caixa de entrada: as respostas dos clientes vão para o e-mail do dono
      reply_to: responderPara ?? process.env.EMAIL_RESPOSTA ?? "wagnerjuniorsouza@gmail.com",
      to: [para],
      subject: assunto,
      html,
      ...(anexos?.length ? { attachments: anexos.map((a) => ({ filename: a.nome, content: a.conteudoBase64 })) } : {}),
    }),
  });

  // limite de envio (429) ou instabilidade (5xx): espera e tenta de novo, até 3 vezes
  let resposta = await enviar();
  for (let tentativa = 1; tentativa <= 3 && (resposta.status === 429 || resposta.status >= 500); tentativa++) {
    await new Promise((r) => setTimeout(r, 1500 * tentativa));
    resposta = await enviar();
  }

  if (!resposta.ok) {
    const detalhe = await resposta.text();
    // fica registrado nos logs da Vercel (antes a falha era silenciosa)
    console.error(`E-mail não enviado (${assunto}) — Resend ${resposta.status}: ${detalhe}`);
    return { ok: false, erro: `Resend respondeu ${resposta.status}: ${detalhe}` };
  }

  return { ok: true };
}

// Moldura padrão dos e-mails da marca (cabeçalho azul com logo, botão
// dourado, rodapé com CNPJ). Só HTML com tabelas e estilos inline, que é
// o que os programas de e-mail entendem.
function moldura({
  saudacao,
  titulo,
  corpo,
  botao,
  redes,
}: {
  saudacao: string;
  titulo: string;
  corpo: string;
  botao?: { texto: string; url: string };
  /** origem do clique: mostra o bloco "Siga o SIBRAP" em destaque depois do botão */
  redes?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F2F5F8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2F5F8;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid #D7DEE6;border-radius:14px;overflow:hidden;">
<tr><td style="background-color:#0B2A4A;padding:22px 30px;border-bottom:4px solid #B9862A;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="padding-right:14px;vertical-align:middle;"><img src="${SITE_URL()}/logo.png" width="40" height="40" alt="SIBRAP" style="display:block;border:0;border-radius:26px;background-color:#FFFFFF;padding:3px;"></td>
<td style="vertical-align:middle;font-family:Arial,Helvetica,sans-serif;"><div style="font-size:20px;line-height:24px;font-weight:800;letter-spacing:1px;color:#FFFFFF;">SIBRAP</div>
<div style="font-size:10.5px;line-height:14px;letter-spacing:0.6px;text-transform:uppercase;color:#AEC2D8;">Sistema Brasileiro de Aprendizagem Profissional</div></td>
</tr></table></td></tr>
<tr><td style="padding:34px 30px 10px 30px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:14px;line-height:20px;color:#516278;">${saudacao}</div>
<h1 style="margin:8px 0 14px 0;font-size:25px;line-height:31px;font-weight:800;color:#14213A;">${titulo}</h1>
<div style="font-size:15.5px;line-height:24px;color:#3A4A63;">${corpo}</div></td></tr>
${
  botao
    ? `<tr><td align="center" style="padding:14px 30px 26px 30px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="#B9862A" style="border-radius:9px;"><a href="${botao.url}" target="_blank" style="display:inline-block;padding:15px 34px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:20px;font-weight:700;color:#231703;text-decoration:none;border-radius:9px;">${botao.texto}</a></td>
</tr></table></td></tr>`
    : `<tr><td style="height:18px;"></td></tr>`
}
${redes ? blocoRedesEmail(redes) : ""}
<tr><td style="background-color:#F8FAFC;border-top:1px solid #D7DEE6;padding:18px 30px;font-family:Arial,Helvetica,sans-serif;">
<p style="margin:0;font-size:11.5px;line-height:17px;color:#93A0AF;text-align:center;"><strong style="color:#516278;">SIBRAP</strong> &mdash; ${EMISSOR.nome.replace("SIBRAP — ", "")}<br>CNPJ ${EMISSOR.cnpj} &middot; <a href="${SITE_URL()}" target="_blank" style="color:#516278;text-decoration:underline;">${SITE_URL().replace(/^https?:\/\//, "")}</a><br>${rodapeRedesEmail()}</p>
</td></tr>
</table></td></tr></table></body></html>`;
}

export async function enviarApostilaGratisPorEmail({
  email,
  nome,
}: {
  email: string;
  nome?: string | null;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];

  const html = `
    <div style="font-family:'Public Sans',Arial,sans-serif;background:#F2F5F8;padding:32px 16px;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #D7DEE6;">
        <div style="background:#0B2A4A;padding:20px 28px;border-bottom:3px solid #B9862A;">
          <span style="color:#ffffff;font-weight:800;font-size:18px;letter-spacing:0.02em;">SIBRAP</span>
        </div>
        <div style="padding:28px;">
          <p style="font-size:16px;color:#14213A;margin:0 0 16px;">
            ${primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!"}
          </p>
          <p style="font-size:15px;color:#516278;line-height:1.6;margin:0 0 20px;">
            Sua apostila grátis de <strong>Conhecimentos Básicos</strong> (Língua
            Portuguesa e Matemática) para o Concurso Transpetro 2026 já está
            pronta pra baixar.
          </p>
          <div style="text-align:center;margin:28px 0;">
            <a href="${APOSTILA_URL}"
               style="display:inline-block;background:#B9862A;color:#231703;font-weight:700;font-size:15px;padding:14px 28px;border-radius:8px;text-decoration:none;">
              Baixar apostila em PDF
            </a>
          </div>
          <p style="font-size:14px;color:#516278;line-height:1.6;margin:0 0 20px;">
            Enquanto estuda, aproveita e faz seu simulado grátis no site — 5
            questões de Português + 5 de Matemática, no estilo da banca
            Cesgranrio.
          </p>
          <div style="text-align:center;">
            <a href="${SITE_URL()}/minha-area/simulado-gratis"
               style="display:inline-block;background:#0B2A4A;color:#ffffff;font-weight:700;font-size:14px;padding:12px 24px;border-radius:8px;text-decoration:none;">
              Fazer o simulado grátis
            </a>
          </div>
        </div>
        <div style="padding:16px 28px;border-top:1px solid #D7DEE6;">
          <p style="font-size:12px;color:#93A0AF;margin:0;">SIBRAP — sibrap.tec.br &middot; ${rodapeRedesEmail("email-apostila-gratis")}</p>
        </div>
      </div>
    </div>
  `;

  return enviarEmail({ para: email, assunto: "Sua apostila grátis chegou 📘", html });
}

// Aviso ao aluno quando o comprovante do CadÚnico é analisado no admin.
export async function enviarResultadoComprovante({
  email,
  nome,
  aprovado,
  motivo,
}: {
  email: string;
  nome?: string | null;
  aprovado: boolean;
  motivo?: string | null;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const saudacao = primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!";
  const url = `${SITE_URL()}/minha-area`;

  if (aprovado) {
    return enviarEmail({
      para: email,
      assunto: "Comprovante aprovado: seu certificado é gratuito",
      html: moldura({
        saudacao,
        titulo: "Comprovante aprovado",
        corpo: `<p style="margin:0 0 12px 0;">Conferimos o seu comprovante do CadÚnico e ele foi <strong>aprovado</strong>. Isso significa que o certificado dos cursos livres do SIBRAP é <strong>gratuito</strong> para você.</p>
<p style="margin:0;">Continue os estudos: ao concluir as aulas e passar na prova final, é só emitir o seu certificado na sua área.</p>`,
        botao: { texto: "Ir para minha área &rarr;", url },
      }),
    });
  }

  return enviarEmail({
    para: email,
    assunto: "Não conseguimos aprovar seu comprovante do CadÚnico",
    html: moldura({
      saudacao,
      titulo: "Precisamos de um novo comprovante",
      corpo: `<p style="margin:0 0 12px 0;">Analisamos o comprovante que você enviou, mas não conseguimos aprová-lo${motivo ? `. Motivo informado pela nossa equipe: <strong>${esc(motivo)}</strong>` : ""}.</p>
<p style="margin:0 0 12px 0;">Você pode enviar outro documento sem custo: entre na sua área, abra o curso e vá em <strong>Certificado</strong>.</p>
<p style="margin:0;">Dica: envie o arquivo inteiro e legível (foto nítida ou PDF), com o seu nome e o número do NIS visíveis.</p>`,
      botao: { texto: "Enviar novo comprovante &rarr;", url },
    }),
  });
}

// E-mail enviado assim que o PIX é confirmado. Não leva o arquivo nem
// senha: leva o caminho de acesso. A senha é a que a pessoa criou no
// cadastro (e-mail com senha em texto puro é prática desaconselhada); se
// esqueceu, o link de recuperação está aqui mesmo.
export async function enviarEntregaApostila({
  email,
  nome,
  titulo,
  slug,
  valorCentavos,
  pedidoId,
}: {
  email: string;
  nome?: string | null;
  titulo: string;
  slug: string;
  valorCentavos: number;
  pedidoId: string;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const saudacao = primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!";
  const valor = (valorCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return enviarEmail({
    para: email,
    assunto: "Pagamento confirmado: sua apostila está liberada",
    html: moldura({
      saudacao,
      titulo: "Sua apostila está liberada",
      corpo: `<p style="margin:0 0 12px 0;">Recebemos o seu pagamento de <strong>${valor}</strong> e a apostila <strong>${esc(titulo)}</strong> já está disponível para download na sua área.</p>
<p style="margin:0 0 6px 0;"><strong>Como acessar</strong></p>
<p style="margin:0 0 12px 0;">Entre em sibrap.tec.br com o e-mail <strong>${esc(email)}</strong> e a senha que você criou no cadastro. Se não lembrar a senha, use <a href="${SITE_URL()}/esqueci-senha" style="color:#0B2A4A;">Esqueci minha senha</a>.</p>
<p style="margin:0;font-size:12.5px;color:#93A0AF;">Pedido ${esc(pedidoId.slice(0, 8))}. Uso pessoal — não compartilhe nem revenda o arquivo.</p>`,
      botao: { texto: "Baixar minha apostila &rarr;", url: `${SITE_URL()}/minha-area/apostilas/${slug}` },
      redes: "email-apostila",
    }),
  });
}

// Enviado assim que o certificado é emitido (gratuito, pago ou impresso) —
// leva o link direto, sem anexo.
export async function enviarCertificadoEmitido({
  email,
  nome,
  cursoNome,
  codigo,
  impresso,
}: {
  email: string;
  nome?: string | null;
  cursoNome: string;
  codigo: string;
  impresso: boolean;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const saudacao = primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!";
  const url = `${SITE_URL()}/certificado/${codigo}`;

  return enviarEmail({
    para: email,
    assunto: "Seu certificado foi emitido 🎓",
    html: moldura({
      saudacao,
      titulo: "Seu certificado está pronto",
      corpo: `<p style="margin:0 0 12px 0;">Seu certificado do curso <strong>${esc(cursoNome)}</strong> foi emitido com sucesso. Abra, imprima ou salve em PDF — qualquer pessoa pode conferir se é verdadeiro pelo QR Code.</p>
${impresso ? `<p style="margin:0;">Como você escolheu a versão impressa, uma via também será enviada para o endereço informado, em até 20 dias úteis (prazo dos Correios).</p>` : ""}`,
      botao: { texto: "Ver meu certificado &rarr;", url },
      redes: "email-certificado",
    }),
  });
}

// Aviso de lançamento: avisa quem já está matriculado num curso que ele
// ficou acessível (ex.: vídeo-aulas/prova liberadas depois de um período
// sem conteúdo). Usado pra campanhas pontuais, não por um fluxo automático.
export async function enviarCursoLiberado({
  email,
  nome,
  cursoNome,
  cursoSlug,
}: {
  email: string;
  nome?: string | null;
  cursoNome: string;
  cursoSlug: string;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const saudacao = primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!";

  return enviarEmail({
    para: email,
    assunto: `Seu curso de ${cursoNome} já está acessível`,
    html: moldura({
      saudacao,
      titulo: "Seu curso está liberado",
      corpo: `<p style="margin:0 0 12px 0;">O curso <strong>${esc(cursoNome)}</strong>, em que você já está matriculado, está com todas as aulas liberadas agora. Venha estudar com a gente.</p>
<p style="margin:0;">É só entrar na sua área e continuar de onde parou.</p>`,
      botao: { texto: "Acessar meu curso &rarr;", url: `${SITE_URL()}/minha-area/cursos/${cursoSlug}` },
      redes: "email-curso",
    }),
  });
}

/** Currículo do gerador enviado por e-mail (para a empresa ou para a própria pessoa), com o PDF anexo. */
export async function enviarCurriculoPorEmail({
  para,
  nomeCandidato,
  emailCandidato,
  pdfBase64,
  arquivo,
}: {
  para: string;
  nomeCandidato: string;
  emailCandidato?: string | null;
  pdfBase64: string;
  arquivo: string;
}): Promise<Resultado> {
  const nome = esc(nomeCandidato);
  return enviarEmail({
    para,
    assunto: `Currículo de ${nomeCandidato}`,
    // a resposta da empresa vai direto para o candidato
    responderPara: emailCandidato || undefined,
    anexos: [{ nome: arquivo, conteudoBase64: pdfBase64 }],
    html: moldura({
      saudacao: "Olá!",
      titulo: `Currículo de ${nome}`,
      corpo: `<p style="margin:0 0 12px 0;">Segue em anexo o currículo de <strong>${nome}</strong>, em PDF.</p>
${emailCandidato ? `<p style="margin:0 0 12px 0;">Para falar com o candidato, é só responder este e-mail ou escrever para <strong>${esc(emailCandidato)}</strong>.</p>` : ""}
<p style="margin:0;font-size:13px;color:#93A0AF;">Currículo montado no gerador gratuito do SIBRAP.</p>`,
      botao: { texto: "Montar meu currículo grátis &rarr;", url: `${SITE_URL()}/curriculo` },
    }),
  });
}

/** Aviso para o dono do site a cada venda confirmada. */
export async function enviarAvisoVenda({
  comprador,
  email,
  titulo,
  tipo,
  valorCentavos,
  pedidoId,
  entregaOk,
  origem,
}: {
  comprador?: string | null;
  email?: string | null;
  titulo: string;
  tipo?: string | null;
  valorCentavos: number;
  pedidoId: string;
  entregaOk: boolean;
  origem?: string;
}): Promise<Resultado> {
  const valor = (valorCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const quando = new Date().toLocaleString("pt-BR", { timeZone: "America/Cuiaba" });
  const apostila = !tipo || tipo === "apostila";
  const rotulo = apostila ? "" : `[${tipo === "curso" ? "Curso" : tipo === "combo" ? "Combo" : tipo === "premium" ? "Premium" : tipo === "servico" ? "Suporte" : esc(tipo)}] `;
  return enviarEmail({
    para: emailDoAdmin(),
    assunto: tipo === "servico" ? `Suporte contratado: ${comprador ?? email ?? "cliente"} — ${valor} — ${titulo}` : `Nova venda: ${valor} — ${rotulo}${titulo}`,
    html: moldura({
      saudacao: "Venda confirmada",
      titulo: `Você vendeu ${valor}`,
      corpo: `<p style="margin:0 0 6px 0;"><strong>Produto:</strong> ${rotulo}${esc(titulo)}</p>
<p style="margin:0 0 6px 0;"><strong>Comprador:</strong> ${esc(comprador ?? "—")} (${esc(email ?? "sem e-mail")})</p>
<p style="margin:0 0 6px 0;"><strong>Origem:</strong> ${esc(origem ?? "não registrada")}</p>
<p style="margin:0 0 6px 0;"><strong>Quando:</strong> ${esc(quando)} (horário de Cuiabá)</p>
<p style="margin:0 0 12px 0;"><strong>Pedido:</strong> ${esc(pedidoId.slice(0, 8))}</p>
<p style="margin:0;font-size:12.5px;color:#516278;">${tipo === "servico" ? "<strong>Suporte contratado:</strong> entre em contato com o cliente pelo e-mail acima para combinar o atendimento remoto." : !apostila ? "O acesso foi liberado na área do aluno." : entregaOk ? "O acesso foi liberado e o e-mail de entrega foi enviado ao cliente." : "O acesso foi liberado, mas o e-mail de entrega ao cliente FALHOU (ele baixa pela área do aluno)."}</p>`,
    }),
  });
}

/**
 * Aviso de venda com a marca do Cenapro, para vendas cobradas na conta do AbacatePay do Senapro/Cenapro
 * (pedidos.gateway_conta = 'senapro'). Vai para o e-mail do Cenapro e uma cópia para o dono do SIBRAP.
 */
export async function enviarAvisoVendaCenapro({
  para,
  copia,
  comprador,
  email,
  titulo,
  valorCentavos,
  pedidoId,
}: {
  para: string;
  copia: string;
  comprador?: string | null;
  email?: string | null;
  titulo: string;
  valorCentavos: number;
  pedidoId: string;
}): Promise<Resultado> {
  const valor = (valorCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const quando = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F2F5F8;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F2F5F8;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:#FFFFFF;border:1px solid #D7DEE6;">
<tr><td align="center" style="padding:26px 30px 18px 30px;border-bottom:3px solid #0B2A4A;">
<img src="https://cenapro.com.br/marca/logo-email.png" height="56" alt="Cenapro" style="display:block;border:0;height:56px;width:auto;"></td></tr>
<tr><td style="padding:28px 30px 10px 30px;font-family:Arial,Helvetica,sans-serif;">
<div style="font-size:14px;line-height:20px;color:#516278;">Venda confirmada</div>
<h1 style="margin:8px 0 14px 0;font-size:25px;line-height:31px;font-weight:800;color:#14213A;">Você vendeu ${valor}</h1>
<div style="font-size:15.5px;line-height:24px;color:#3A4A63;">
<p style="margin:0 0 6px 0;"><strong>Produto:</strong> ${esc(titulo)}</p>
<p style="margin:0 0 6px 0;"><strong>Aluno:</strong> ${esc(comprador ?? "—")} (${esc(email ?? "sem e-mail")})</p>
<p style="margin:0 0 6px 0;"><strong>Quando:</strong> ${esc(quando)}</p>
<p style="margin:0 0 6px 0;"><strong>Pedido:</strong> ${esc(pedidoId.slice(0, 8))}</p>
<p style="margin:12px 0 0 0;font-size:12.5px;color:#516278;">Pagamento recebido na conta do AbacatePay do Cenapro.</p>
</div></td></tr>
<tr><td style="height:18px;"></td></tr>
<tr><td style="background-color:#F8FAFC;border-top:1px solid #D7DEE6;padding:16px 30px;font-family:Arial,Helvetica,sans-serif;">
<p style="margin:0;font-size:11.5px;line-height:17px;color:#93A0AF;text-align:center;"><strong style="color:#516278;">Cenapro</strong> &middot; <a href="https://cenapro.com.br" target="_blank" style="color:#516278;text-decoration:underline;">cenapro.com.br</a></p>
</td></tr>
</table></td></tr></table></body></html>`;
  const assunto = `Nova venda Cenapro: ${valor} — ${titulo}`;
  const [a, b] = await Promise.all([
    enviarEmail({ para, assunto, html }),
    enviarEmail({ para: copia, assunto: `[cópia] ${assunto}`, html }),
  ]);
  return a.ok ? b : a;
}

/** Aviso para o dono quando alguém deixa o e-mail no pop-up de saída. */
export async function enviarAvisoLead({ email, pagina, origem }: { email: string; pagina: string; origem: string }): Promise<Resultado> {
  const quando = new Date().toLocaleString("pt-BR", { timeZone: "America/Cuiaba" });
  return enviarEmail({
    para: emailDoAdmin(),
    assunto: `Novo contato pelo site: ${email}`,
    html: moldura({
      saudacao: "Novo contato",
      titulo: "Alguém deixou o e-mail ao sair do site",
      corpo: `<p style="margin:0 0 6px 0;"><strong>E-mail:</strong> ${esc(email)}</p>
<p style="margin:0 0 6px 0;"><strong>Página:</strong> ${esc(pagina || "—")}</p>
<p style="margin:0 0 6px 0;"><strong>Origem:</strong> ${esc(origem)}</p>
<p style="margin:0;"><strong>Quando:</strong> ${esc(quando)} (horário de Cuiabá)</p>`,
    }),
  });
}

// ---------- alertas de segurança do painel admin ----------

export function emailDoAdmin(): string {
  return process.env.ADMIN_EMAIL ?? "wagnerjuniorsouza@gmail.com";
}

export async function enviarAlertaAdmin({
  assunto,
  titulo,
  corpoHtml,
  botao,
}: {
  assunto: string;
  titulo: string;
  corpoHtml: string;
  botao?: { texto: string; url: string };
}): Promise<Resultado> {
  return enviarEmail({
    para: emailDoAdmin(),
    assunto,
    html: moldura({ saudacao: "Segurança do painel SIBRAP", titulo, corpo: corpoHtml, botao }),
  });
}

// Certificado impresso emitido (07/12/2026): avisa o Wagner com o PDF e o endereço para imprimir e gerar a etiqueta.
export async function enviarAvisoCertificadoImpresso({
  codigo,
  nome,
  cursoNome,
  email,
  endereco,
}: {
  codigo: string;
  nome: string;
  cursoNome: string;
  email: string | null;
  endereco: { cep: string; logradouro: string; numero: string; complemento: string | null; bairro: string; cidade: string; uf: string; telefone: string };
}): Promise<Resultado> {
  const e = endereco;
  const linha = (rotulo: string, valor: string) => `<p style="margin:0 0 6px 0;"><strong>${rotulo}:</strong> ${esc(valor)}</p>`;
  return enviarEmail({
    para: emailDoAdmin(),
    assunto: `Certificado impresso para enviar: ${nome} — ${cursoNome}`,
    html: moldura({
      saudacao: "Envio de certificado impresso",
      titulo: "Imprimir e postar (prazo: até 8 dias úteis)",
      corpo:
        linha("Curso", cursoNome) +
        linha("Código", codigo) +
        linha("Aluno", nome) +
        (email ? linha("E-mail", email) : "") +
        `<p style="margin:14px 0 6px 0;"><strong>Destinatário (etiqueta):</strong></p>
<p style="margin:0 0 12px 0;">${esc(nome)}<br>${esc(e.logradouro)}, ${esc(e.numero)}${e.complemento ? ` — ${esc(e.complemento)}` : ""}<br>${esc(e.bairro)} — ${esc(e.cidade)}/${esc(e.uf)}<br>CEP ${esc(e.cep)}<br>Tel. ${esc(e.telefone)}</p>`,
      botao: { texto: "Baixar o PDF do certificado &rarr;", url: `${SITE_URL()}/certificado/${codigo}/pdf` },
    }),
  });
}

// Comprovante de compra (05/12/2026): sai em toda venda que não é apostila
// (a apostila já tem o e-mail de entrega). Mostra pedido, item, valor e forma
// de pagamento; a NFS-e chega depois, por e-mail próprio, quando for emitida.
export async function enviarComprovanteCompra({
  email,
  nome,
  item,
  valorCentavos,
  pedidoId,
  formaPagamento,
  pagoEm,
}: {
  email: string;
  nome?: string | null;
  item: string;
  valorCentavos: number;
  pedidoId: string;
  formaPagamento: string;
  pagoEm: Date;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const saudacao = primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!";
  const valor = (valorCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const quando = pagoEm.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
  const linha = (a: string, b: string, forte = false) =>
    `<tr><td style="padding:7px 0;border-bottom:1px dashed #D7DEE6;color:#516278;">${a}</td><td align="right" style="padding:7px 0;border-bottom:1px dashed #D7DEE6;color:#14213A;${forte ? "font-weight:800;font-size:17px;" : ""}">${b}</td></tr>`;
  return enviarEmail({
    para: email,
    assunto: `Comprovante de compra – pedido ${pedidoId.slice(0, 8).toUpperCase()}`,
    html: moldura({
      saudacao,
      titulo: "Pagamento confirmado ✅",
      corpo: `<p style="margin:0 0 14px 0;">Obrigado pela compra! Guarde este comprovante.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-family:'Courier New',monospace;font-size:14px;margin:0 0 14px 0;">
${linha("Pedido", esc(pedidoId.slice(0, 8).toUpperCase()))}
${linha("Item", esc(item))}
${linha("Forma de pagamento", esc(formaPagamento))}
${linha("Pago em", esc(quando))}
${linha("Total", valor, true)}
</table>
<p style="margin:0;font-size:13px;color:#7A889A;">A nota fiscal de serviço (NFS-e) deste pedido é enviada em seguida, assim que for emitida. Você também encontra este comprovante em Minha área → Meus pedidos.</p>`,
      botao: { texto: "Ver meu comprovante &rarr;", url: `${SITE_URL()}/minha-area/pedidos/${pedidoId}` },
      redes: "email-compra",
    }),
  });
}

// NFS-e emitida (05/12/2026): número e link do PDF oficial.
export async function enviarNotaEmitida({
  email,
  nome,
  numero,
  pdfUrl,
  item,
  valorCentavos,
  pedidoId,
}: {
  email: string;
  nome?: string | null;
  numero: string;
  pdfUrl?: string | null;
  item: string;
  valorCentavos: number;
  pedidoId: string;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const valor = (valorCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  return enviarEmail({
    para: email,
    assunto: `Sua nota fiscal (NFS-e nº ${numero}) – SIBRAP`,
    html: moldura({
      saudacao: primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!",
      titulo: "Sua nota fiscal está pronta",
      corpo: `<p style="margin:0 0 12px 0;">A nota fiscal de serviço do seu pedido <strong>${esc(pedidoId.slice(0, 8).toUpperCase())}</strong> foi emitida.</p>
<p style="margin:0 0 12px 0;"><strong>NFS-e nº ${esc(numero)}</strong><br>${esc(item)} · ${valor}</p>
<p style="margin:0;font-size:13px;color:#7A889A;">Ela também fica disponível em Minha área → Meus pedidos.</p>`,
      botao: pdfUrl ? { texto: "Baixar nota fiscal (PDF) &rarr;", url: pdfUrl } : { texto: "Ver meus pedidos &rarr;", url: `${SITE_URL()}/minha-area/pedidos/${pedidoId}` },
    }),
  });
}

// Endereço do certificado impresso confirmado pelo link do e-mail (07/12/2026): avisa o Wagner com a etiqueta.
export async function enviarAvisoEnderecoImpresso(d: {
  nome: string;
  email: string;
  cursoNome: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string | null;
  bairro: string;
  cidade: string;
  uf: string;
  telefone: string;
  atualizacao: boolean;
}): Promise<Resultado> {
  const linha = (rotulo: string, valor: string) => `<p style="margin:0 0 6px 0;"><strong>${rotulo}:</strong> ${esc(valor)}</p>`;
  return enviarEmail({
    para: emailDoAdmin(),
    assunto: `${d.atualizacao ? "Endereço CORRIGIDO" : "Endereço confirmado"} (certificado impresso): ${d.nome} — ${d.cursoNome}`,
    html: moldura({
      saudacao: "Certificado impresso",
      titulo: d.atualizacao ? "O aluno corrigiu o endereço de entrega" : "O aluno confirmou o endereço de entrega",
      corpo:
        linha("Curso", d.cursoNome) +
        linha("E-mail", d.email) +
        `<p style="margin:14px 0 6px 0;"><strong>Destinatário (etiqueta):</strong></p>
<p style="margin:0 0 12px 0;">${esc(d.nome)}<br>${esc(d.logradouro)}, ${esc(d.numero)}${d.complemento ? ` — ${esc(d.complemento)}` : ""}<br>${esc(d.bairro)} — ${esc(d.cidade)}/${esc(d.uf)}<br>CEP ${esc(d.cep)}<br>Tel. ${esc(d.telefone)}</p>`,
    }),
  });
}

/** Link para criar nova senha (08/12/2026): enviado pelo site, funciona em qualquer aparelho. */
export async function enviarLinkNovaSenha({
  email,
  nome,
  url,
  usaGoogle,
  temSenha,
  validadeMin,
}: {
  email: string;
  nome?: string | null;
  url: string;
  usaGoogle: boolean;
  temSenha: boolean;
  validadeMin: number;
}): Promise<Resultado> {
  const primeiroNome = nome?.split(" ")[0];
  const saudacao = primeiroNome ? `Olá, ${esc(primeiroNome)}!` : "Olá!";
  const P = 'style="margin:0 0 12px 0;"';
  const dicaGoogle = usaGoogle
    ? `<p ${P}><strong>Dica:</strong> a sua conta ${temSenha ? "também entra" : "foi criada"} com o Google. Na tela de login, clique em <strong>Entrar com Google</strong> e use este Gmail: você entra direto, sem precisar de senha.</p>`
    : "";
  return enviarEmail({
    para: email,
    assunto: temSenha ? "Crie sua nova senha do SIBRAP" : "Crie uma senha para a sua conta do SIBRAP",
    html: moldura({
      saudacao,
      titulo: temSenha ? "Vamos criar sua nova senha" : "Crie uma senha para sua conta",
      corpo: `${dicaGoogle}<p ${P}>Clique no botão abaixo para criar ${temSenha ? "a sua nova senha" : "uma senha"}. O link funciona no celular ou no computador, vale por <strong>${validadeMin} minutos</strong> e só pode ser usado uma vez.</p>
<p style="margin:0;font-size:13.5px;color:#516278;">Não pediu? Pode ignorar este e-mail: sua senha continua a mesma.</p>`,
      botao: { texto: temSenha ? "Criar nova senha &rarr;" : "Criar minha senha &rarr;", url },
    }),
  });
}
