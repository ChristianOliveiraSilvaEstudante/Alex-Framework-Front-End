import Link from "next/link";

const questoes = [
  {
    href: "/cursos/1",
    titulo: "Questão 1 — Catálogo de cursos",
    texto: "Layout aninhado, Link com prefetch e notFound().",
  },
  {
    href: "/projetos",
    titulo: "Questão 2 — Painel de projetos",
    texto: "Formulário no navegador, useMemo e localStorage.",
  },
  {
    href: "/dashboard",
    titulo: "Questão 3 — Dashboard",
    texto: "Server Component, loading.js e Suspense.",
  },
  {
    href: "/ouvidoria",
    titulo: "Questão 4 — Ouvidoria",
    texto: "Server Action, validação e revalidatePath.",
  },
  {
    href: "/portal",
    titulo: "Questão 5 — Portal IFMS",
    texto: "Context de acessibilidade e módulo server-only.",
  },
];

export default function Home() {
  return (
    <main className="inicio">
      <h1>Programação Web</h1>
      <p>
        As cinco questões práticas estão neste mesmo projeto, cada uma em uma
        rota da pasta app/.
      </p>
      <ul>
        {questoes.map((questao) => (
          <li key={questao.href}>
            <Link href={questao.href}>{questao.titulo}</Link>
            <span>{questao.texto}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
