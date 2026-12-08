import type { Tarefa } from "../types/tarefa";

interface Props {
  tarefa: Tarefa;
  onToggle: (id: string) => void;
  onRemover: (id: string) => void;
}

export function ItemTarefa({ tarefa, onToggle, onRemover }: Props) {
  return (
    <li>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => onToggle(tarefa.id)}
      />
      <span style={{ textDecoration: tarefa.concluida ? "line-through" : "none" }}>
        {tarefa.titulo}
      </span>
      <span>({tarefa.prioridade})</span>
      <button onClick={() => onRemover(tarefa.id)}>Remover</button>
    </li>
  );
}