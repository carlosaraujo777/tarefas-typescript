# Gerenciador de Tarefas (TypeScript)

Aplicação de lista de tarefas construída com React, TypeScript e Vite, focada em tipagem estrita (sem `any`), componentização limpa e boa experiência de uso no dia a dia.

## 🚀 Funcionalidades

- **CRUD completo:** adicionar, concluir, editar e remover tarefas (incluindo limpeza de concluídas).
- **Edição inline completa:** alterar título, prioridade e data limite direto no card (`Enter` para salvar e `Esc` para cancelar).
- **Filtros combinados:** filtrar por status (*Todas*, *Pendentes* e *Concluídas*), prioridade (*Alta*, *Média* e *Baixa*) e busca rápida por título.
- **Ordenação e Drag and Drop:** reordenar manualmente com `@hello-pangea/dnd` ou ordenar automaticamente por prioridade e data limite.
- **Alertas de prazo:** selos coloridos de prioridade e destaque de tarefas atrasadas com formatação de data local (sem erro de fuso horário).
- **Persistência local:** salvamento automático no `localStorage` com leitura segura via utilitários.
- **Tipagem forte:** interfaces, union types e `DropResult` tipado.

## 🧱 Estrutura Principal

- `src/App.tsx`: estado global, filtros, busca, ordenação e orquestração do Drag and Drop.
- `src/components/ItemTarefa.tsx`: card da tarefa, selos de prioridade e edição inline.
- `src/components/formtarefa.tsx`: formulário de criação de tarefas.
- `src/components/Filtro.tsx`: controles de filtro por status.
- `src/utils/data.ts`: parsing local, formatação `pt-BR` e verificação de atraso.
- `src/utils/storage.ts`: carregamento e salvamento seguro no `localStorage`.
- `src/types/tarefa.ts`: tipos `Tarefa`, `NovaTarefa`, `Prioridade` e `Filtro`.

## 🛠️ Tecnologias

- React
- TypeScript
- Vite
- `@hello-pangea/dnd`
- CSS

## 🔗 Link do Projeto

https://carlosaraujo777.github.io/tarefas-typescript/

## ⚙️ Como rodar localmente

```bash
npm install
npm run dev