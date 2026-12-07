// Redireciona para a rede social e conta o clique por origem (site, e-mail, PDF...). Robôs e
// verificadores de link dos provedores de e-mail são só redirecionados, sem contar.
import { NextResponse, type NextRequest } from "next/server";
import { criarClienteSupabaseAdmin } from "@/lib/supabase-admin";
import { REDES, type Rede } from "@/lib/redes-sociais";

const ROBO = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|headless|lighthouse|scanner|proofpoint|mimecast|barracuda|google-safety/i;

export async function GET(request: NextRequest, { params }: { params: Promise<{ rede: string }> }) {
  const { rede } = await params;
  const destino = REDES[rede as Rede];
  if (!destino) return NextResponse.redirect(new URL("/", request.url));
  const origem = (request.nextUrl.searchParams.get("o") ?? "direto").replace(/[^a-z0-9-]/gi, "").slice(0, 40) || "direto";
  if (!ROBO.test(request.headers.get("user-agent") ?? "")) {
    await criarClienteSupabaseAdmin()
      .rpc("registrar_clique_rede" as never, { p_rede: rede, p_origem: origem } as never)
      .then(() => undefined, () => undefined);
  }
  return NextResponse.redirect(destino.url, 302);
}
