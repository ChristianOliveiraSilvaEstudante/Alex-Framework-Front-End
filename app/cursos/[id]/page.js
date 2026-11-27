import { notFound } from "next/navigation";
import { buscarCursoPorId } from "../catalogo";

export default async function PaginaCurso({ params }) {
  const { id } = await params;
  const curso = buscarCursoPorId(id);

  if (!curso) {
    notFound();
  }

  return (
    <article className="curso">
      <h1>{curso.titulo}</h1>
      <p className="carga-horaria">
        <strong>Carga horária:</strong> {curso.cargaHoraria}
      </p>
      <section>
        <h2>Ementa</h2>
        <p>{curso.ementa}</p>
      </section>
      <section>
        <h2>Pré-requisitos</h2>
        <ul>
          {curso.preRequisitos.map((preRequisito) => (
            <li key={preRequisito}>{preRequisito}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
