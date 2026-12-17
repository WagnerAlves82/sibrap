"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import { CLASSE_INPUT, CLASSE_BOTAO_PRIMARIO } from "@/components/auth-shell";
import { CampoSenha } from "@/components/campo-senha";
import { Alert } from "@/components/alert";
import { cadastrar, type EstadoCadastro } from "./actions";
import { gadsCadastro } from "@/lib/google-ads";

export function FormCadastro({
  next,
  utmSource,
}: {
  next: string;
  utmSource: string;
}) {
  const [estado, action, pending] = useActionState<EstadoCadastro, FormData>(
    cadastrar,
    null
  );
  const jaDisparou = useRef(false);

  useEffect(() => {
    if (estado?.precisaConfirmarEmail && !jaDisparou.current) {
      jaDisparou.current = true;
      sendGAEvent("event", "sign_up", { method: "email" });
      gadsCadastro();
    }
  }, [estado]);

  if (estado?.precisaConfirmarEmail) {
    return (
      <Alert variant="sucesso" claro className="text-sm">
        Quase lá! Enviamos um link de confirmação para o seu e-mail. Confirme
        para continuar. Se não chegar em alguns minutos, olhe a caixa de spam.
      </Alert>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="next" value={next} />
      <input type="hidden" name="utm_source" value={utmSource} />
      <label className="sr-only" htmlFor="nome">
        Nome
      </label>
      <input
        id="nome"
        type="text"
        name="nome"
        placeholder="Nome completo"
        autoComplete="name"
        required
        autoFocus
        defaultValue={estado?.valores?.nome}
        className={CLASSE_INPUT}
      />
      <label className="sr-only" htmlFor="email">
        E-mail
      </label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="E-mail"
        autoComplete="email"
        required
        defaultValue={estado?.valores?.email}
        className={CLASSE_INPUT}
      />
      <label className="sr-only" htmlFor="senha">
        Senha
      </label>
      <CampoSenha
        id="senha"
        name="senha"
        placeholder="Senha (mínimo 8 caracteres)"
        autoComplete="new-password"
        required
        minLength={8}
      />
      <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#516278]">
        <input type="checkbox" name="aceite" required defaultChecked={estado?.valores?.aceite} className="mt-1 h-4 w-4 shrink-0 accent-[#E3A92B]" />
        <span>
          Li e concordo com os{" "}
          <Link href="/termos" target="_blank" className="font-semibold text-brand underline underline-offset-4">
            Termos de Uso
          </Link>{" "}
          e a{" "}
          <Link href="/privacidade" target="_blank" className="font-semibold text-brand underline underline-offset-4">
            Política de Privacidade
          </Link>
          . Se tenho menos de 18 anos, tenho autorização de um responsável.
        </span>
      </label>
      <button type="submit" disabled={pending} className={`mt-2 ${CLASSE_BOTAO_PRIMARIO}`}>
        {pending ? "Criando conta..." : "Criar conta grátis"}
      </button>
      {estado?.erro && (
        <p role="alert" className="text-sm text-[#B3261E]">
          {estado.erro}
        </p>
      )}
      <p className="mt-2 text-center text-sm text-[#516278]">
        Já tem conta?{" "}
        <Link
          href={next ? `/login?next=${encodeURIComponent(next)}` : "/login"}
          className="font-semibold text-brand underline underline-offset-4"
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}
