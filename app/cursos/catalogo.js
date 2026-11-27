export const cursos = [
  {
    id: "1",
    titulo: "Sistemas Web",
    cargaHoraria: "80 horas",
    ementa:
      "Arquitetura cliente-servidor, protocolo HTTP e construção de interfaces com HTML, CSS e JavaScript. A disciplina desenvolve aplicações web com rotas, componentes, formulários e consumo de APIs, e introduz a renderização no servidor em um projeto organizado no padrão usado em sistemas de informação do curso de ADS.",
    preRequisitos: [
      "Lógica de Programação",
      "Introdução à Programação",
      "Fundamentos de Redes de Computadores",
    ],
  },
  {
    id: "2",
    titulo: "Banco de Dados",
    cargaHoraria: "80 horas",
    ementa:
      "Modelagem conceitual e lógica, modelo relacional e normalização até a terceira forma normal. A ementa cobre SQL para definição e manipulação de dados, restrições de integridade, junções, transações e o projeto de um banco relacional para persistir as informações de um sistema de TADS.",
    preRequisitos: ["Lógica de Programação", "Matemática Discreta"],
  },
  {
    id: "3",
    titulo: "Engenharia de Software",
    cargaHoraria: "60 horas",
    ementa:
      "Processos de desenvolvimento, levantamento e especificação de requisitos, modelagem UML e noções de arquitetura de software. A disciplina trata ainda de planejamento de testes, controle de versão e práticas de qualidade em equipe, aplicadas ao ciclo de vida de um projeto do curso de ADS.",
    preRequisitos: [
      "Análise e Projeto de Sistemas",
      "Programação Orientada a Objetos",
    ],
  },
];

export function buscarCursoPorId(id) {
  return cursos.find((curso) => curso.id === String(id));
}
