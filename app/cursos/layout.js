import BarraLateral from "./BarraLateral";

export default function LayoutCursos({ children }) {
  return (
    <div className="moldura-cursos">
      <BarraLateral />
      <main className="conteudo">{children}</main>
    </div>
  );
}
