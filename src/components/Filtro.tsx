import type { Filtro } from "../types/tarefa";

interface Props {
  filtroAtual: Filtro;
  aoMudarFiltro: (filtro: Filtro) => void;
}

export function Filtro({ filtroAtual, aoMudarFiltro }: Props) {
  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "16px", justifyContent: "center" }}>
      <button 
        onClick={() => aoMudarFiltro("todas")}
        style={{ background: filtroAtual === "todas" ? "#646cff" : "#333" }}
      >
        Todas
      </button>
      <button 
        onClick={() => aoMudarFiltro("pendentes")}
        style={{ background: filtroAtual === "pendentes" ? "#646cff" : "#333" }}
      >
        Pendentes
      </button>
      <button 
        onClick={() => aoMudarFiltro("concluidas")}
        style={{ background: filtroAtual === "concluidas" ? "#646cff" : "#333" }}
      >
        Concluídas
      </button>
    </div>
  );
}