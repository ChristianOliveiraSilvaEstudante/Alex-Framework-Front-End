import { listarManifestacoes } from "./actions";
import Formulario from "./formulario";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mural de Ouvidoria",
  description: "Envie uma manifestação e acompanhe o mural público.",
};

function formatarData(iso) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(iso));
}

export default async function PaginaOuvidoria() {
  const manifestacoes = await listarManifestacoes();

  return (
    <main className="rota-ouvidoria">
      <h1>Mural de Ouvidoria</h1>
      <p className="intro">
        Registre um elogio, uma sugestão ou uma reclamação. O mural lista nome,
        tipo e mensagem e é atualizado na mesma página.
      </p>

      <section className="cartao" aria-labelledby="titulo-formulario">
        <h2 id="titulo-formulario">Nova manifestação</h2>
        <Formulario />
      </section>

      <section className="cartao" aria-labelledby="titulo-mural">
        <h2 id="titulo-mural">Mural público ({manifestacoes.length})</h2>
        {manifestacoes.length === 0 ? (
          <p className="vazio">Nenhuma manifestação registrada ainda.</p>
        ) : (
          <ul className="mural">
            {manifestacoes.map((item) => (
              <li key={item.id} className="item-mural" data-tipo={item.tipo}>
                <p>
                  <span className="rotulo">Nome:</span> {item.nome || "Anônimo"}
                </p>
                <p>
                  <span className="rotulo">Tipo:</span>{" "}
                  <span className="selo-tipo">{item.tipo}</span>
                </p>
                <p className="texto-mensagem">
                  <span className="rotulo">Mensagem:</span> {item.mensagem}
                </p>
                <p className="quando">Enviada em {formatarData(item.criadoEm)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
