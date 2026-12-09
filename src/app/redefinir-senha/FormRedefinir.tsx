"use client";

import { useActionState } from "react";
import { CLASSE_BOTAO_PRIMARIO } from "@/components/auth-shell";
import { CampoSenha } from "@/components/campo-senha";
import type { LinkRecuperacao } from "@/lib/recuperacao-senha";
import { redefinirSenha, type EstadoRedefinir } from "./actions";

export function FormRedefinir({ link }: { link?: LinkRecuperacao }) {
  const [estado, action, pending] = useActionState<EstadoRedefinir, FormData>(
    redefinirSenha,
    null
  );

  return (
    <form action={action} className="flex flex-col gap-3">
      {link && (
        <>
          <input type="hidden" name="th" value={link.th} />
          <input type="hidden" name="e" value={link.e} />
          <input type="hidden" name="s" value={link.s} />
        </>
      )}
      <label className="sr-only" htmlFor="senha">
        Nova senha
      </label>
      <CampoSenha
        id="senha"
        name="senha"
        placeholder="Nova senha (mínimo 8 caracteres)"
        autoComplete="new-password"
        required
        minLength={8}
        autoFocus
      />
      <label className="sr-only" htmlFor="confirmacao">
        Repita a nova senha
      </label>
      <CampoSenha
        id="confirmacao"
        name="confirmacao"
        placeholder="Repita a nova senha"
        autoComplete="new-password"
        required
        minLength={8}
      />
      <button type="submit" disabled={pending} className={`mt-2 ${CLASSE_BOTAO_PRIMARIO}`}>
        {pending ? "Salvando..." : "Salvar nova senha"}
      </button>
      {estado?.erro && (
        <p role="alert" className="text-sm text-[#B3261E]">
          {estado.erro}
        </p>
      )}
    </form>
  );
}
