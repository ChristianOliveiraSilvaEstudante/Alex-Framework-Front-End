import { BarraAcessibilidade } from "./barra";
import { obterComunicados } from "../../lib/comunicados";

export const metadata = {
  title: "Portal de comunicados — IFMS",
};

export default async function PaginaPortal() {
  const comunicados = await obterComunicados();

  return (
    <div className="rota-portal">
      <BarraAcessibilidade />
      <section className="mural" aria-labelledby="titulo-mural">
        <h1 id="titulo-mural">Mural de comunicados internos</h1>
        <p className="introducao">
          Avisos restritos à comunidade do IFMS. A leitura acontece no servidor.
        </p>
        <ul>
          {comunicados.map((comunicado) => (
            <li key={`${comunicado.data}-${comunicado.titulo}`}>
              <article>
                <h2>{comunicado.titulo}</h2>
                <p className="data">{comunicado.data}</p>
                <p>{comunicado.texto}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
