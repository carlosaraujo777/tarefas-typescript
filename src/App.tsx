import { useState } from "react";
import type { Tarefa, NovaTarefa, Filtro } from "./types/tarefa"; // <-- Importa o Filtro
import { FormTarefa } from "./components/formtarefa";
import { ListaTarefas } from "./components/listatarefas";
import { Filtro as ComponenteFiltro } from "./components/Filtro"; // <-- Importa o componente
import "./App.css";

export default function App() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [filtro, setFiltro] = useState<Filtro>("todas"); // <-- NOVO ESTADO AQUI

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

  // AQUI A MÁGICA ACONTECE: A gente filtra a lista baseada no estado
  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "pendentes") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true; // se for "todas", retorna tudo
  });

  return (
    <div className="app-container">
      <h1>Minhas Tarefas</h1>
      <FormTarefa onAdicionar={adicionarTarefa} />
      
      {/* Adiciona o componente de filtro aqui */}
      <ComponenteFiltro filtroAtual={filtro} aoMudarFiltro={setFiltro} />
      
      {/* Passa a lista FILTRADA em vez da lista completa */}
      <ListaTarefas
        tarefas={tarefasFiltradas}
        onToggle={toggleTarefa}
        onRemover={removerTarefa}
      />
    </div>
  );
}