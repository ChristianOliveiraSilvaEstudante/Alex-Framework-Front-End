import Link from "next/link";
import { ProvedorAcessibilidade } from "./providers";
import "./globals.css";

export const metadata = {
  title: "Prova — Programação Web",
  description: "Questões práticas como rotas do App Router.",
};

const rotas = [
  { href: "/cursos/1", label: "Cursos" },
  { href: "/projetos", label: "Projetos" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/ouvidoria", label: "Ouvidoria" },
  { href: "/portal", label: "Portal" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ProvedorAcessibilidade>
          <header className="topo-app">
            <Link href="/" className="marca-app">
              Prova
            </Link>
            <nav aria-label="Questões práticas">
              {rotas.map((rota) => (
                <Link key={rota.href} href={rota.href}>
                  {rota.label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </ProvedorAcessibilidade>
      </body>
    </html>
  );
}
