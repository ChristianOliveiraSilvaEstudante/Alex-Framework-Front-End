"use client";

import { useActionState, useEffect, useRef } from "react";
import { registrarManifestacao } from "./actions";

const estadoInicial = { ok: null, erro: null };

export default function Formulario() {
  const formularioRef = useRef(null);
  const [estado, acao, pendente] = useActionState(
    registrarManifestacao,
    estadoInicial
  );

  useEffect(() => {
    if (estado?.ok) {
      formularioRef.current?.reset();
    }
  }, [estado]);

  const mostrarErro = !pendente && estado?.erro;
  const mostrarOk = !pendente && estado?.ok && !estado?.erro;

  return (
    <form ref={formularioRef} action={acao} className="formulario" noValidate>
      <div className="campo">
        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" type="text" autoComplete="name" />
      </div>

      <div className="campo">
        <label htmlFor="tipo">Tipo de Manifestação</label>
        <select id="tipo" name="tipo" defaultValue="Elogio">
          <option value="Elogio">Elogio</option>
          <option value="Sugestão">Sugestão</option>
          <option value="Reclamação">Reclamação</option>
        </select>
      </div>

      <div className="campo">
        <label htmlFor="mensagem">Mensagem</label>
        <textarea id="mensagem" name="mensagem" rows={5} />
        <p className="dica">A mensagem precisa ter pelo menos 10 caracteres.</p>
      </div>

      {mostrarErro ? (
        <p className="alerta alerta-erro" role="alert">
          {estado.erro}
        </p>
      ) : null}

      {mostrarOk ? (
        <p className="alerta alerta-ok" role="status">
          Manifestação registrada no mural.
        </p>
      ) : null}

      <button type="submit" disabled={pendente}>
        {pendente ? "Registrando manifestação..." : "Enviar manifestação"}
      </button>
    </form>
  );
}
