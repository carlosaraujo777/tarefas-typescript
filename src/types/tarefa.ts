// Prioridade só pode ser um desses três valores
export type Prioridade = "baixa" | "media" | "alta";

// O formato de uma tarefa
export interface Tarefa {
  id: string;
  titulo: string;
  concluida: boolean;
  prioridade: Prioridade;
}

// O que o formulário manda pra criar tarefa (sem id e concluida)
export type NovaTarefa = Omit<Tarefa, "id" | "concluida">;