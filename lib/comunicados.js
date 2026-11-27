import "server-only";

export async function obterComunicados() {
  return [
    {
      titulo: "Reunião ordinária do Conselho de Campus",
      data: "03/03/2026",
      texto:
        "A reunião ordinária ocorre às 14h na sala da Direção-Geral. A pauta trata do calendário acadêmico e das obras do bloco didático. A participação é restrita aos servidores convocados.",
    },
    {
      titulo: "Manutenção do sistema acadêmico",
      data: "18/03/2026",
      texto:
        "O sistema acadêmico ficará indisponível das 22h de sexta-feira às 6h de sábado para atualização de segurança. Não lance notas nem registre frequência nesse intervalo.",
    },
    {
      titulo: "Atualização cadastral de servidores",
      data: "02/04/2026",
      texto:
        "Os servidores devem conferir os dados funcionais no SUAP até 15/04/2026. Divergências devem ser informadas à Coordenação de Gestão de Pessoas pelo e-mail institucional.",
    },
    {
      titulo: "Campanha interna de doação de sangue",
      data: "22/04/2026",
      texto:
        "O campus recebe a equipe de coleta no ginásio, das 8h às 12h. O agendamento é feito somente com a Coordenação de Assistência Estudantil.",
    },
  ];
}
