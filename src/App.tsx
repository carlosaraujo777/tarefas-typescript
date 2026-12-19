import { useState, useEffect } from "react";
import type { Tarefa, NovaTarefa, Filtro, Prioridade } from "./types/tarefa";
import { FormTarefa } from "./components/formtarefa";
import { Filtro as ComponenteFiltro } from "./components/Filtro";
import { ItemTarefa } from "./components/itemtarefa";
import { carregarTarefas, salvarTarefas } from "./utils/storage";
import { parseDataLocal } from "./utils/data";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";
import "./App.css";

type FiltroPrioridade = "todas" | Prioridade;
type TipoOrdenacao = "manual" | "prioridade" | "data";

const PESO_PRIORIDADE: Record<Prioridade, number> = {
  alta: 3,
  media: 2,
  baixa: 1,
};

export default function App() {
  // 1. Estados
  const [tarefas, setTarefas] = useState<Tarefa[]>(() => carregarTarefas());
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [filtroPrioridade, setFiltroPrioridade] = useState<FiltroPrioridade>("todas");
  const [ordenacao, setOrdenacao] = useState<TipoOrdenacao>("manual");
  const [busca, setBusca] = useState("");

  // 2. Persistência
  useEffect(() => {
    salvarTarefas(tarefas);
  }, [tarefas]);

  // 3. Funções de manipulação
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

  function editarTarefa(
    id: string,
    dadosAtualizados: Partial<Omit<Tarefa, "id" | "concluida">>
  ) {
    setTarefas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...dadosAtualizados } : t))
    );
  }

  // 4. Filtro + Busca + Ordenação
  const termoBusca = busca.trim().toLowerCase();
  const dragBloqueado = Boolean(termoBusca) || ordenacao !== "manual";

  const tarefasVisiveis = tarefas
    .filter((t) => {
      const passaStatus =
        filtro === "pendentes" ? !t.concluida : filtro === "concluidas" ? t.concluida : true;
      const passaPrioridade =
        filtroPrioridade === "todas" ? true : t.prioridade === filtroPrioridade;
      const passaBusca = !termoBusca || t.titulo.toLowerCase().includes(termoBusca);

      return passaStatus && passaPrioridade && passaBusca;
    })
    .slice()
    .sort((a, b) => {
      if (ordenacao === "prioridade") {
        return PESO_PRIORIDADE[b.prioridade] - PESO_PRIORIDADE[a.prioridade];
      }

      if (ordenacao === "data") {
        if (!a.dataLimite && !b.dataLimite) return 0;
        if (!a.dataLimite) return 1;
        if (!b.dataLimite) return -1;
        return parseDataLocal(a.dataLimite).getTime() - parseDataLocal(b.dataLimite).getTime();
      }

      return 0;
    });

  // 5. Drag and Drop (100% tipado!)
  function handleOnDragEnd(result: DropResult) {
    if (!result.destination || dragBloqueado) return;

    const items = Array.from(tarefas);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setTarefas(items);
  }

  return (
    <div className="app-container dark">
      <div className="conteudo-central">
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <h1>Minhas Tarefas</h1>
        </div>

        {/* Contador */}
        <p style={{ textAlign: "center", opacity: 0.7 }}>
          Total: {tarefas.length} | Concluídas: {tarefas.filter((t) => t.concluida).length}
        </p>

        {/* Formulário e Filtro de Status */}
        <FormTarefa onAdicionar={adicionarTarefa} />
        <ComponenteFiltro filtroAtual={filtro} aoMudarFiltro={setFiltro} />

        {/* Busca, Filtro por Prioridade e Ordenação */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginTop: "10px",
            marginBottom: "12px",
          }}
        >
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar tarefa pelo título..."
            aria-label="Buscar tarefa pelo título"
            style={{ flex: "1 1 200px" }}
          />

          <select
            value={filtroPrioridade}
            onChange={(e) => setFiltroPrioridade(e.target.value as FiltroPrioridade)}
            aria-label="Filtrar por prioridade"
          >
            <option value="todas">Prioridade: Todas</option>
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>

          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value as TipoOrdenacao)}
            aria-label="Ordenar tarefas"
          >
            <option value="manual">Ordem: Manual (Drag)</option>
            <option value="prioridade">Ordem: Prioridade</option>
            <option value="data">Ordem: Data limite</option>
          </select>

          {busca && (
            <button type="button" onClick={() => setBusca("")} style={{ background: "#6b7280" }}>
              Limpar
            </button>
          )}
        </div>

        {/* Lista com Drag and Drop */}
        <DragDropContext onDragEnd={handleOnDragEnd}>
          <Droppable droppableId="tarefas">
            {(provided) => (
              <ul {...provided.droppableProps} ref={provided.innerRef}>
                {tarefasVisiveis.map((tarefa, index) => (
                  <Draggable
                    key={tarefa.id}
                    draggableId={tarefa.id}
                    index={index}
                    isDragDisabled={dragBloqueado}
                  >
                    {(provided) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <ItemTarefa
                          tarefa={tarefa}
                          onToggle={toggleTarefa}
                          onRemover={removerTarefa}
                          onEditarTarefa={editarTarefa}
                        />
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>

        {/* Botão de Limpar Concluídas */}
        <button
          type="button"
          onClick={() => setTarefas((prev) => prev.filter((t) => !t.concluida))}
          style={{ background: "#e53935", width: "100%", marginTop: "10px" }}
        >
          Limpar Concluídas
        </button>
      </div>
    </div>
  );
}