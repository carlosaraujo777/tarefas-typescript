// Prioridade só pode ser um desses três valores
export type Prioridade = "baixa" | "media" | "alta";
export type Filtro = "todas" | "pendentes" | "concluidas";

// O formato de uma tarefa
export interface Tarefa {
  id: string;
  titulo: string;
  concluida: boolean;
  prioridade: Prioridade;
   dataLimite?: string;
}

// O que o formulário manda pra criar tarefa (sem id e concluida)
export type NovaTarefa = Omit<Tarefa, "id" | "concluida">;