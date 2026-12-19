export function parseDataLocal(dataISO: string): Date {
  const [ano, mes, dia] = dataISO.split("-").map(Number);
  return new Date(ano, (mes || 1) - 1, dia || 1);
}

export function formatarDataBR(dataISO: string): string {
  const partes = dataISO.split("-");
  if (partes.length !== 3) return dataISO;
  const [ano, mes, dia] = partes;
  return `${dia}/${mes}/${ano}`;
}

export function verificarTarefaAtrasada(
  dataLimite: string | undefined,
  concluida: boolean
): boolean {
  if (!dataLimite || concluida) return false;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return parseDataLocal(dataLimite) < hoje;
}