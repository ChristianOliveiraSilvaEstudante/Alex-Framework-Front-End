"use client";

import { createContext, useState } from "react";

export const AcessibilidadeContext = createContext(null);

export function ProvedorAcessibilidade({ children }) {
  const [altoContraste, setAltoContraste] = useState(false);
  const [tamanhoFonte, setTamanhoFonte] = useState("Normal");

  function alternarAltoContraste() {
    setAltoContraste((ativo) => !ativo);
  }

  function alternarTamanhoFonte() {
    setTamanhoFonte((atual) => (atual === "Normal" ? "Ampliada" : "Normal"));
  }

  const classes = ["app-shell"];

  if (altoContraste) {
    classes.push("alto-contraste");
  }

  if (tamanhoFonte === "Ampliada") {
    classes.push("fonte-ampliada");
  }

  return (
    <AcessibilidadeContext.Provider
      value={{
        altoContraste,
        tamanhoFonte,
        alternarAltoContraste,
        alternarTamanhoFonte,
      }}
    >
      <div className={classes.join(" ")}>{children}</div>
    </AcessibilidadeContext.Provider>
  );
}
