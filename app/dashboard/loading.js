export default function Loading() {
  return (
    <main className="rota-dashboard">
      <p className="aviso-carregamento">Carregando dashboard...</p>
      <div className="grade">
        <div className="cartao esqueleto" aria-hidden="true">
          <span className="esqueleto-linha titulo" />
          <span className="esqueleto-linha" />
          <span className="esqueleto-linha curta" />
        </div>
        <div className="cartao esqueleto" aria-hidden="true">
          <span className="esqueleto-linha titulo" />
          <span className="esqueleto-linha" />
          <span className="esqueleto-linha" />
          <span className="esqueleto-linha curta" />
        </div>
      </div>
    </main>
  );
}
