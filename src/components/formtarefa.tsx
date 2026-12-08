import { useState } from "react";
import type { NovaTarefa, Prioridade } from "../types/tarefa";

interface Props {
  onAdicionar: (tarefa: NovaTarefa) => void;
}

export function FormTarefa({ onAdicionar }: Props) {
  const [titulo, setTitulo] = useState<string>("");
  const [prioridade, setPrioridade] = useState<Prioridade>("media");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!titulo.trim()) return;

    onAdicionar({ titulo: titulo.trim(), prioridade });
    setTitulo("");
    setPrioridade("media");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Nova tarefa..."
      />
      <select
        value={prioridade}
        onChange={(e) => setPrioridade(e.target.value as Prioridade)}
      >
        <option value="baixa">Baixa</option>
        <option value="media">Média</option>
        <option value="alta">Alta</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  );
}