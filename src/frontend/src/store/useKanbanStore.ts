import type { KanbanCard, KanbanColumn } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface KanbanStoreState {
  columns: KanbanColumn[];
  cards: KanbanCard[];
}

interface KanbanStoreActions {
  addCard: (columnId: string, title: string, description?: string) => void;
  moveCard: (cardId: string, columnId: string, order: number) => void;
  editCard: (id: string, updates: Partial<KanbanCard>) => void;
  deleteCard: (id: string) => void;
  addColumn: (title: string) => void;
  deleteColumn: (id: string) => void;
  reorderColumns: (columns: KanbanColumn[]) => void;
}

const defaultColumns: KanbanColumn[] = [
  { id: "col-todo", title: "To Do", order: 0 },
  { id: "col-inprogress", title: "In Progress", order: 1 },
  { id: "col-done", title: "Done", order: 2 },
];

const seedCards: KanbanCard[] = [
  {
    id: "card-1",
    title: "Design landing page",
    description: "Create hero section and navigation",
    columnId: "col-todo",
    order: 0,
  },
  {
    id: "card-2",
    title: "Set up auth system",
    description: "Implement login and signup flows",
    columnId: "col-inprogress",
    order: 0,
  },
  {
    id: "card-3",
    title: "Configure CI/CD",
    description: "GitHub Actions for auto-deploy",
    columnId: "col-todo",
    order: 1,
  },
  {
    id: "card-4",
    title: "Project scaffolding",
    description: "Initialize repo with Vite + React",
    columnId: "col-done",
    order: 0,
  },
];

export const useKanbanStore = create<KanbanStoreState & KanbanStoreActions>()(
  immer(
    persist(
      (set, get) => ({
        columns: defaultColumns,
        cards: seedCards,

        addCard: (columnId, title, description = "") => {
          const id = `card-${Date.now()}`;
          const order = get().cards.filter(
            (c) => c.columnId === columnId,
          ).length;
          set((state) => {
            state.cards.push({ id, title, description, columnId, order });
          });
        },

        moveCard: (cardId, columnId, order) => {
          set((state) => {
            const card = state.cards.find((c) => c.id === cardId);
            if (card) {
              card.columnId = columnId;
              card.order = order;
            }
          });
        },

        editCard: (id, updates) => {
          set((state) => {
            const card = state.cards.find((c) => c.id === id);
            if (card) Object.assign(card, updates);
          });
        },

        deleteCard: (id) => {
          set((state) => {
            state.cards = state.cards.filter((c) => c.id !== id);
          });
        },

        addColumn: (title) => {
          const id = `col-${Date.now()}`;
          const order = get().columns.length;
          set((state) => {
            state.columns.push({ id, title, order });
          });
        },

        deleteColumn: (id) => {
          set((state) => {
            state.columns = state.columns.filter((c) => c.id !== id);
            state.cards = state.cards.filter((c) => c.columnId !== id);
          });
        },

        reorderColumns: (columns) => {
          set((state) => {
            state.columns = columns;
          });
        },
      }),
      {
        name: "void-studio-kanban",
        version: 1,
      },
    ),
  ),
);
