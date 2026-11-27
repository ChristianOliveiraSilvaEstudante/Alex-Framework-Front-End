"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cursos } from "./catalogo";

export default function BarraLateral() {
  const [expandida, setExpandida] = useState(true);
  const pathname = usePathname();

  return (
    <aside className={expandida ? "sidebar expandida" : "sidebar recolhida"}>
      <button
        type="button"
        className="botao-alternancia"
        aria-expanded={expandida}
        onClick={() => setExpandida((valorAtual) => !valorAtual)}
      >
        {expandida ? "Recolher" : "Expandir"}
      </button>
      <nav aria-label="Cursos do catálogo">
        <ul>
          {cursos.map((curso) => {
            const href = `/cursos/${curso.id}`;
            const ativo = pathname === href;

            return (
              <li key={curso.id}>
                <Link
                  href={href}
                  prefetch={true}
                  className={ativo ? "ativo" : undefined}
                  title={curso.titulo}
                >
                  {expandida ? curso.titulo : curso.id}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
