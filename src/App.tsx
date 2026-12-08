import { useState } from "react";
import type { Tarefa, NovaTarefa } from "./types/tarefa";
import { FormTarefa } from "./components/formtarefa";
import { ListaTarefas } from "./components/listatarefas";
import "./App.css"; // <-- ESSENCIAL PARA O ESTILO FUNCIONAR

export default function App() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  function adicionarTarefa(nova: NovaTarefa) {
    const tarefa: Tarefa = {
      ...nova,
      id: crypto.randomUUID(),
      concluida: false,
    };
    setTarefas((prev) => [...prev, tarefa]);
  }

  function toggleTarefa(id: string) {
    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  }

  function removerTarefa(id: string) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="app-container">
      <h1>Minhas Tarefas</h1>
      <FormTarefa onAdicionar={adicionarTarefa} />
      <ListaTarefas
        tarefas={tarefas}
        onToggle={toggleTarefa}
        onRemover={removerTarefa}
      />
    </div>
  );
}