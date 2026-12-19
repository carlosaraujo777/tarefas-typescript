import type { Tarefa } from "../types/tarefa";

const CHAVE_TAREFAS = "minhas-tarefas";

export function carregarTarefas(): Tarefa[] {
  try {
    const raw = localStorage.getItem(CHAVE_TAREFAS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function salvarTarefas(tarefas: Tarefa[]): void {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}