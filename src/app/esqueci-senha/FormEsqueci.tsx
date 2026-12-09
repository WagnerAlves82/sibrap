"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CLASSE_INPUT, CLASSE_BOTAO_PRIMARIO } from "@/components/auth-shell";
import { Alert } from "@/components/alert";
import { solicitarRedefinicao, type EstadoEsqueci } from "./actions";

export function FormEsqueci() {
  const [estado, action, pending] = useActionState<EstadoEsqueci, FormData>(
    solicitarRedefinicao,
    null
  );

  if (estado?.enviado) {
    return (
      <div className="flex flex-col gap-4">
        <Alert variant="sucesso" claro className="text-sm">
          Pronto! Se esse e-mail tiver uma conta no SIBRAP, você vai receber
          um link para criar uma nova senha. Ele funciona no celular ou no
          computador e vale por 60 minutos. Olhe também a caixa de spam.
        </Alert>
        <DicaGoogle />
        <Link href="/login" className="text-center text-sm font-semibold text-brand underline underline-offset-4">
          Voltar para o login
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="email">
        E-mail
      </label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="E-mail da sua conta"
        autoComplete="email"
        required
        autoFocus
        className={CLASSE_INPUT}
      />
      <button type="submit" disabled={pending} className={`mt-2 ${CLASSE_BOTAO_PRIMARIO}`}>
        {pending ? "Enviando..." : "Enviar link"}
      </button>
      {estado?.erro && (
        <p role="alert" className="text-sm text-[#B3261E]">
          {estado.erro}
        </p>
      )}
      <DicaGoogle />
      <Link href="/login" className="mt-3 text-center text-sm font-semibold text-brand underline underline-offset-4">
        Voltar para o login
      </Link>
    </form>
  );
}

// Quem criou a conta pelo botão do Google não tem senha: entra pelo Google.
// Aviso igual para todos (não revela se o e-mail tem conta nem de que tipo).
function DicaGoogle() {
  return (
    <div className="border-l-4 border-accent bg-surface-2 px-4 py-3 text-sm leading-relaxed text-slate-600">
      <strong className="text-brand">Criou a conta com o Google?</strong> Você não precisa de senha:{" "}
      <Link href="/login" className="font-semibold text-brand underline underline-offset-4">
        volte ao login
      </Link>{" "}
      e clique em <strong>Entrar com Google</strong>.
    </div>
  );
}
