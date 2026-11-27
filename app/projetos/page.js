"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const AREAS = ["Frontend", "Backend", "Mobile", "DevOps"];

function formatarPrazo(valor) {
  const partes = String(valor).split("-");

  if (partes.length !== 3) {
    return valor;
  }

  const [ano, mes, dia] = partes;
  return `${dia}/${mes}/${ano}`;
}

export default function Page() {
  const [nome, setNome] = useState("");
  const [area, setArea] = useState("");
  const [prazo, setPrazo] = useState("");
  const [projetos, setProjetos] = useState([]);
  const [busca, setBusca] = useState("");
  const [areaFiltro, setAreaFiltro] = useState("Todas");
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    const salvo = localStorage.getItem("projetos-ads");

    if (salvo) {
      try {
        const dados = JSON.parse(salvo);

        if (Array.isArray(dados)) {
          setProjetos(dados);
        }
      } catch {
        setProjetos([]);
      }
    }

    setHidratado(true);
  }, []);

  useEffect(() => {
    if (!hidratado) {
      return;
    }

    localStorage.setItem("projetos-ads", JSON.stringify(projetos));
  }, [projetos, hidratado]);

  const nomeCurto = nome.trim().length < 5;
  const formularioInvalido = nomeCurto || area === "" || prazo === "";

  const projetosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return projetos.filter((projeto) => {
      const nomeCombina = String(projeto.nome).toLowerCase().includes(termo);
      const areaCombina = areaFiltro === "Todas" || projeto.area === areaFiltro;

      return nomeCombina && areaCombina;
    });
  }, [projetos, busca, areaFiltro]);

  function cadastrar(evento) {
    evento.preventDefault();

    if (nome.trim().length < 5 || area === "" || prazo === "") {
      return;
    }

    setProjetos((lista) => [
      ...lista,
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        nome: nome.trim(),
        area,
        prazo,
      },
    ]);

    setNome("");
    setArea("");
    setPrazo("");
  }

  const total = projetosFiltrados.length;
  const resumo =
    total === 1 ? "1 projeto encontrado" : `${total} projetos encontrados`;

  return (
    <main className="rota-projetos">
      <Link className="voltar" href="/">
        Voltar ao início
      </Link>
      <h1>Painel de Gestão de Projetos</h1>
      <p className="intro">
        Cadastre os projetos integradores do curso de ADS. A lista permanece
        neste navegador depois de recarregar a página.
      </p>

      <section className="cartao">
        <h2>Cadastrar projeto</h2>
        <form className="formulario" onSubmit={cadastrar} noValidate>
          <div>
            <label htmlFor="nome">Nome do Projeto</label>
            <input
              id="nome"
              className={nomeCurto ? "campo campo-alerta" : "campo"}
              type="text"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
              aria-invalid={nomeCurto ? "true" : "false"}
              aria-describedby={nomeCurto ? "nome-erro" : undefined}
              autoComplete="off"
            />
            {nomeCurto ? (
              <p id="nome-erro" className="erro">
                O nome do projeto deve ter no mínimo 5 caracteres.
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="area">Área Temática</label>
            <select
              id="area"
              className="campo"
              value={area}
              onChange={(evento) => setArea(evento.target.value)}
            >
              <option value="">Selecione a área</option>
              {AREAS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prazo">Prazo de Conclusão</label>
            <input
              id="prazo"
              className="campo"
              type="date"
              value={prazo}
              onChange={(evento) => setPrazo(evento.target.value)}
            />
          </div>

          <div className="acoes">
            <button className="botao" type="submit" disabled={formularioInvalido}>
              Cadastrar projeto
            </button>
            {area === "" || prazo === "" ? (
              <p className="aviso">Informe a área temática e o prazo para cadastrar.</p>
            ) : null}
          </div>
        </form>
      </section>

      <section className="cartao">
        <h2>Projetos cadastrados</h2>
        <div className="filtros">
          <div>
            <label htmlFor="busca">Buscar por nome</label>
            <input
              id="busca"
              className="campo"
              type="search"
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
              placeholder="Digite parte do nome"
            />
          </div>
          <div>
            <label htmlFor="area-filtro">Área Temática</label>
            <select
              id="area-filtro"
              className="campo"
              value={areaFiltro}
              onChange={(evento) => setAreaFiltro(evento.target.value)}
            >
              <option value="Todas">Todas</option>
              {AREAS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!hidratado ? (
          <p className="resumo">Carregando projetos...</p>
        ) : (
          <>
            <p className="resumo">{resumo}</p>
            {total === 0 ? (
              <p className="resumo">Nenhum projeto encontrado.</p>
            ) : (
              <ul className="lista">
                {projetosFiltrados.map((projeto) => (
                  <li className="item" key={projeto.id}>
                    <span className="nome-projeto">{projeto.nome}</span>
                    <span className="area-tag">{projeto.area}</span>
                    <span className="prazo">{formatarPrazo(projeto.prazo)}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </main>
  );
}
