"use client";

import { useEffect } from "react";
import { gadsCadastro } from "@/lib/google-ads";

// Dispara a conversão "Cadastro no site" quando o login com Google acabou de criar a conta
// (cookie curto gravado em /auth/callback). Só lê o cookie no navegador: não muda o cache das páginas.
export function ConversaoCadastro() {
  useEffect(() => {
    if (!document.cookie.split("; ").includes("sibrap_novo_cadastro=1")) return;
    document.cookie = "sibrap_novo_cadastro=; path=/; max-age=0; samesite=lax; secure";
    const t = setTimeout(gadsCadastro, 1500); // espera o gtag carregar
    return () => clearTimeout(t);
  }, []);
  return null;
}
