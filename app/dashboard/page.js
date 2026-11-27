import { Suspense } from "react";

export const dynamic = "force-dynamic";

const metricas = [
  { rotulo: "Alunos ativos", valor: "428" },
  { rotulo: "Turmas", valor: "16" },
  { rotulo: "Aprovação geral", valor: "86,5%" },
];

const historicoEvasao = [
  { semestre: "2023/1", taxa: "12,4%", alunos: 18 },
  { semestre: "2023/2", taxa: "9,8%", alunos: 14 },
  { semestre: "2024/1", taxa: "11,1%", alunos: 16 },
  { semestre: "2024/2", taxa: "7,6%", alunos: 11 },
  { semestre: "2025/1", taxa: "6,9%", alunos: 10 },
];

function SkeletonEvasao() {
  return (
    <section className="cartao esqueleto" aria-busy="true" aria-live="polite">
      <h2>Bloco B · Relatório Histórico de Evasão</h2>
      <p>Carregando relatório de evasão...</p>
      <span className="esqueleto-linha" />
      <span className="esqueleto-linha" />
      <span className="esqueleto-linha" />
      <span className="esqueleto-linha curta" />
    </section>
  );
}

async function BlocoA() {
  await new Promise((resolve) => {
    setTimeout(resolve, 500);
  });

  return (
    <section className="cartao" aria-labelledby="titulo-bloco-a">
      <h2 id="titulo-bloco-a">Bloco A · Métricas Rápidas</h2>
      <p className="nota">Semestre 2025/2 · consulta rápida no servidor.</p>
      <ul className="metricas">
        {metricas.map((item) => (
          <li key={item.rotulo}>
            <strong>{item.valor}</strong>
            <span>{item.rotulo}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function BlocoB() {
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });

  return (
    <section className="cartao" aria-labelledby="titulo-bloco-b">
      <h2 id="titulo-bloco-b">Bloco B · Relatório Histórico de Evasão</h2>
      <p className="nota">
        Curso Técnico em Desenvolvimento de Sistemas. A taxa caiu 5,5 pontos
        percentuais desde 2023/1.
      </p>
      <table className="tabela">
        <thead>
          <tr>
            <th>Semestre</th>
            <th>Taxa de evasão</th>
            <th>Alunos evadidos</th>
          </tr>
        </thead>
        <tbody>
          {historicoEvasao.map((linha) => (
            <tr key={linha.semestre}>
              <td>{linha.semestre}</td>
              <td>{linha.taxa}</td>
              <td>{linha.alunos}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default async function Page() {
  return (
    <main className="rota-dashboard">
      <p className="instituicao">Dashboard analítico acadêmico</p>
      <h1>Visão do semestre</h1>
      <div className="grade">
        <BlocoA />
        <Suspense fallback={<SkeletonEvasao />}>
          <BlocoB />
        </Suspense>
      </div>
    </main>
  );
}
