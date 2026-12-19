import type { Tarefa } from "../types/tarefa";
import { ItemTarefa } from "./itemtarefa"; // (Lembre de conferir se o nome do arquivo é com maiúscula aqui)

interface Props {
  tarefas: Tarefa[];
  onToggle: (id: string) => void;
  onRemover: (id: string) => void;
  onEditar: (id: string, novoTitulo: string) => void;
}

export function ListaTarefas({ tarefas, onToggle, onRemover, onEditar }: Props) {
  if (tarefas.length === 0) {
    return <p>Nenhuma tarefa encontrada para este filtro.</p>;
  }

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <ItemTarefa
          key={tarefa.id}
          tarefa={tarefa}
          onToggle={onToggle}
          onRemover={onRemover}
          onEditar={onEditar}
        />
      ))}
    </ul>
  );
}