"use client";

import { useContext } from "react";
import { AcessibilidadeContext } from "../providers";

export function BarraAcessibilidade() {
  const acessibilidade = useContext(AcessibilidadeContext);

  if (!acessibilidade) {
    throw new Error(
      "BarraAcessibilidade precisa estar dentro de ProvedorAcessibilidade."
    );
  }

  const {
    altoContraste,
    tamanhoFonte,
    alternarAltoContraste,
    alternarTamanhoFonte,
  } = acessibilidade;

  return (
    <header className="barra-acessibilidade" role="toolbar" aria-label="Acessibilidade">
      <p className="barra-titulo">Ferramentas de acessibilidade</p>
      <button
        type="button"
        onClick={alternarAltoContraste}
        aria-pressed={altoContraste}
      >
        Alto contraste: {altoContraste ? "ativo" : "inativo"}
      </button>
      <button
        type="button"
        onClick={alternarTamanhoFonte}
        aria-pressed={tamanhoFonte === "Ampliada"}
      >
        Tamanho da fonte: {tamanhoFonte}
      </button>
    </header>
  );
}
