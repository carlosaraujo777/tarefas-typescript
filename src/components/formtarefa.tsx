import { useState } from "react";
import type { NovaTarefa, Prioridade } from "../types/tarefa";

interface Props {
  onAdicionar: (tarefa: NovaTarefa) => void;
}

export function FormTarefa({ onAdicionar }: Props) {
  const [titulo, setTitulo] = useState<string>("");
  const [prioridade, setPrioridade] = useState<Prioridade>("media");
 // Adicione junto aos outros estados:
const [dataLimite, setDataLimite] = useState<string>("");

// Atualize a função handleSubmit:
function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  if (!titulo.trim()) return;

  // Agora a gente passa a dataLimite na tarefa nova
  onAdicionar({ 
    titulo: titulo.trim(), 
    prioridade,
    dataLimite: dataLimite || undefined // Se tiver vazio, manda undefined
  });
  
  setTitulo("");
  setPrioridade("media");
  setDataLimite(""); // Limpa a data
}

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Nova tarefa..."
      />
    <input
  type="date"
  value={dataLimite}
  onChange={(e) => setDataLimite(e.target.value)}
  style={{ padding: "8px", borderRadius: "6px", border: "1px solid #444", background: "#1e1e1e", color: "white" }}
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