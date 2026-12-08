import type { Tarefa } from "../types/tarefa";
import { ItemTarefa } from "./itemtarefa";

interface Props {
  tarefas: Tarefa[];
  onToggle: (id: string) => void;
  onRemover: (id: string) => void;
}

export function ListaTarefas({ tarefas, onToggle, onRemover }: Props) {
  if (tarefas.length === 0) {
    return <p>Nenhuma tarefa ainda.</p>;
  }

  return (
    <ul>
      {tarefas.map((tarefa) => (
        <ItemTarefa
          key={tarefa.id}
          tarefa={tarefa}
          onToggle={onToggle}
          onRemover={onRemover}
        />
      ))}
    </ul>
  );
}