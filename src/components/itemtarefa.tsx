import { useState, useEffect, type KeyboardEvent } from "react";
import type { Tarefa, Prioridade } from "../types/tarefa";

const COR_PRIORIDADE: Record<Prioridade, { texto: string; bg: string; cor: string }> = {
  baixa: { texto: "Baixa", bg: "rgba(16, 185, 129, 0.2)", cor: "#10b981" },
  media: { texto: "Média", bg: "rgba(245, 158, 11, 0.2)", cor: "#f59e0b" },
  alta: { texto: "Alta", bg: "rgba(239, 68, 68, 0.2)", cor: "#ef4444" },
};

type DadosEditaveis = Partial<Omit<Tarefa, "id" | "concluida">>;

interface ItemTarefaProps {
  tarefa: Tarefa;
  onToggle: (id: string) => void;
  onRemover: (id: string) => void;
  onEditarTarefa: (id: string, dadosAtualizados: DadosEditaveis) => void;
}
import { formatarDataBR, verificarTarefaAtrasada } from "../utils/data";

export function ItemTarefa({
  tarefa,
  onToggle,
  onRemover,
  onEditarTarefa,
}: ItemTarefaProps) {
  const [editando, setEditando] = useState(false);
  const [rascunhoTitulo, setRascunhoTitulo] = useState(tarefa.titulo);
  const [rascunhoPrioridade, setRascunhoPrioridade] = useState<Prioridade>(tarefa.prioridade);
  const [rascunhoDataLimite, setRascunhoDataLimite] = useState(tarefa.dataLimite ?? "");

  useEffect(() => {
    setRascunhoTitulo(tarefa.titulo);
    setRascunhoPrioridade(tarefa.prioridade);
    setRascunhoDataLimite(tarefa.dataLimite ?? "");
  }, [tarefa.titulo, tarefa.prioridade, tarefa.dataLimite]);

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  let estaAtrasada = false;
  if (tarefa.dataLimite && !tarefa.concluida) {
    estaAtrasada = verificarTarefaAtrasada(tarefa.dataLimite, tarefa.concluida);
  }

  const estiloPrioridade = COR_PRIORIDADE[tarefa.prioridade] ?? COR_PRIORIDADE.baixa;

  function resetarRascunho() {
    setRascunhoTitulo(tarefa.titulo);
    setRascunhoPrioridade(tarefa.prioridade);
    setRascunhoDataLimite(tarefa.dataLimite ?? "");
  }

  function salvarEdicao() {
    const tituloLimpo = rascunhoTitulo.trim();
    const novaData = rascunhoDataLimite ? rascunhoDataLimite : undefined;

    const dadosAtualizados: DadosEditaveis = {};
    if (tituloLimpo && tituloLimpo !== tarefa.titulo) {
      dadosAtualizados.titulo = tituloLimpo;
    }
    if (rascunhoPrioridade !== tarefa.prioridade) {
      dadosAtualizados.prioridade = rascunhoPrioridade;
    }
    if (novaData !== tarefa.dataLimite) {
      dadosAtualizados.dataLimite = novaData;
    }

    if (Object.keys(dadosAtualizados).length > 0) {
      onEditarTarefa(tarefa.id, dadosAtualizados);
    }

    resetarRascunho();
    setEditando(false);
  }

  function cancelarEdicao() {
    resetarRascunho();
    setEditando(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      salvarEdicao();
    } else if (e.key === "Escape") {
      cancelarEdicao();
    }
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "8px",
        width: "100%",
      }}
    >
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => onToggle(tarefa.id)}
      />

      {editando ? (
        <>
          <input
            type="text"
            value={rascunhoTitulo}
            onChange={(e) => setRascunhoTitulo(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            placeholder="Título da tarefa"
            style={{ flex: "1 1 180px" }}
          />

          <select
            value={rascunhoPrioridade}
            onChange={(e) => setRascunhoPrioridade(e.target.value as Prioridade)}
            aria-label="Prioridade da tarefa"
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>

          <input
            type="date"
            value={rascunhoDataLimite}
            onChange={(e) => setRascunhoDataLimite(e.target.value)}
            aria-label="Data limite"
          />

          <button
            type="button"
            onClick={salvarEdicao}
            style={{ background: "#10b981" }}
          >
            Salvar
          </button>
          <button
            type="button"
            onClick={cancelarEdicao}
            style={{ background: "#6b7280" }}
          >
            Cancelar
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              flex: 1,
              textDecoration: tarefa.concluida ? "line-through" : "none",
              color: estaAtrasada ? "#ef4444" : "inherit",
            }}
          >
            {tarefa.titulo}

            <small
              style={{
                marginLeft: "8px",
                padding: "2px 8px",
                borderRadius: "999px",
                fontSize: "0.72rem",
                fontWeight: 600,
                background: estiloPrioridade.bg,
                color: estiloPrioridade.cor,
              }}
            >
              {estiloPrioridade.texto}
            </small>

            {tarefa.dataLimite && (
              <small style={{ marginLeft: "8px", opacity: 0.7 }}>
                (Vence: {formatarDataBR(tarefa.dataLimite)})
              </small>
            )}
          </span>

          <button
            type="button"
            onClick={() => setEditando(true)}
            style={{ background: "#f59e0b" }}
          >
            Editar
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => onRemover(tarefa.id)}
        style={{ background: "#e53935" }}
      >
        Remover
      </button>
    </div>
  );
}