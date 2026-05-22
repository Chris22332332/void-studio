import { t as create, v as immer, w as persist, r as reactExports, j as jsxRuntimeExports, X, x as GripVertical, D as Dialog, y as DialogContent, z as DialogHeader, A as DialogTitle, B as DialogFooter } from "./index-Dq_6sG3e.js";
import { B as Button } from "./button-BAU79zGX.js";
import { I as Input } from "./input-C3PVuk6O.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { T as Textarea } from "./textarea-BKjJ53g7.js";
import { u as useActivityStore } from "./useActivityStore-INuJsHY4.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import "./index-CgLcqsKZ.js";
const defaultColumns = [
  { id: "col-todo", title: "To Do", order: 0 },
  { id: "col-inprogress", title: "In Progress", order: 1 },
  { id: "col-done", title: "Done", order: 2 }
];
const seedCards = [
  {
    id: "card-1",
    title: "Design landing page",
    description: "Create hero section and navigation",
    columnId: "col-todo",
    order: 0
  },
  {
    id: "card-2",
    title: "Set up auth system",
    description: "Implement login and signup flows",
    columnId: "col-inprogress",
    order: 0
  },
  {
    id: "card-3",
    title: "Configure CI/CD",
    description: "GitHub Actions for auto-deploy",
    columnId: "col-todo",
    order: 1
  },
  {
    id: "card-4",
    title: "Project scaffolding",
    description: "Initialize repo with Vite + React",
    columnId: "col-done",
    order: 0
  }
];
const useKanbanStore = create()(
  immer(
    persist(
      (set, get) => ({
        columns: defaultColumns,
        cards: seedCards,
        addCard: (columnId, title, description = "") => {
          const id = `card-${Date.now()}`;
          const order = get().cards.filter(
            (c) => c.columnId === columnId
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
        }
      }),
      {
        name: "void-studio-kanban",
        version: 1
      }
    )
  )
);
function KanbanBoard() {
  const {
    columns,
    cards,
    addCard,
    moveCard,
    editCard,
    deleteCard,
    addColumn,
    deleteColumn
  } = useKanbanStore();
  const { addEvent } = useActivityStore();
  const [draggingCardId, setDraggingCardId] = reactExports.useState(null);
  const [addingToColumn, setAddingToColumn] = reactExports.useState(null);
  const [newCardTitle, setNewCardTitle] = reactExports.useState("");
  const [editingCard, setEditingCard] = reactExports.useState(null);
  const [editTitle, setEditTitle] = reactExports.useState("");
  const [editDesc, setEditDesc] = reactExports.useState("");
  const [newColumnTitle, setNewColumnTitle] = reactExports.useState("");
  const [showAddColumn, setShowAddColumn] = reactExports.useState(false);
  const handleDragStart = reactExports.useCallback((cardId) => {
    setDraggingCardId(cardId);
  }, []);
  const handleDragOver = reactExports.useCallback((e) => {
    e.preventDefault();
  }, []);
  const handleDrop = reactExports.useCallback(
    (e, columnId) => {
      var _a;
      e.preventDefault();
      if (!draggingCardId) return;
      const order = cards.filter((c) => c.columnId === columnId).length;
      moveCard(draggingCardId, columnId, order);
      addEvent(
        "kanban_move",
        `Moved card to ${(_a = columns.find((c) => c.id === columnId)) == null ? void 0 : _a.title}`
      );
      setDraggingCardId(null);
    },
    [draggingCardId, cards, columns, moveCard, addEvent]
  );
  const handleAddCard = (columnId) => {
    if (!newCardTitle.trim()) return;
    addCard(columnId, newCardTitle.trim());
    addEvent("kanban_move", `Added card "${newCardTitle.trim()}"`);
    setNewCardTitle("");
    setAddingToColumn(null);
  };
  const openEdit = (card) => {
    setEditingCard(card);
    setEditTitle(card.title);
    setEditDesc(card.description);
  };
  const saveEdit = () => {
    if (!editingCard) return;
    editCard(editingCard.id, { title: editTitle, description: editDesc });
    addEvent("kanban_move", `Edited card "${editTitle}"`);
    setEditingCard(null);
  };
  const handleDeleteCard = (card) => {
    deleteCard(card.id);
    addEvent("kanban_move", `Deleted card "${card.title}"`);
    setEditingCard(null);
  };
  const handleAddColumn = () => {
    if (!newColumnTitle.trim()) return;
    addColumn(newColumnTitle.trim());
    setNewColumnTitle("");
    setShowAddColumn(false);
  };
  const sortedColumns = [...columns].sort((a, b) => a.order - b.order);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full flex flex-col bg-[#0d0d14]", "data-ocid": "kanban.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-2 border-b border-white/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold tracking-widest text-slate-400", children: "TASKS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "h-6 text-xs text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10",
          onClick: () => setShowAddColumn(true),
          "data-ocid": "kanban.add_column_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3 mr-1" }),
            "Add Column"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-row gap-3 p-3 overflow-x-auto h-full", children: sortedColumns.map((column) => {
      const columnCards = cards.filter((c) => c.columnId === column.id).sort((a, b) => a.order - b.order);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col w-64 min-w-[16rem] h-full rounded-lg bg-[#111118] border border-white/5",
          onDragOver: handleDragOver,
          onDrop: (e) => handleDrop(e, column.id),
          "data-ocid": `kanban.column.${column.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-white/5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-slate-300", children: column.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] px-1.5 py-0.5 rounded-full bg-white/5 text-slate-500", children: columnCards.length }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "p-1 rounded hover:bg-white/10 text-slate-500 hover:text-red-400 transition-colors",
                    onClick: () => deleteColumn(column.id),
                    "data-ocid": `kanban.delete_column.${column.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "flex-1 px-2 py-2", children: [
              columnCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  draggable: true,
                  onDragStart: () => handleDragStart(card.id),
                  onClick: () => openEdit(card),
                  onKeyDown: (e) => e.key === "Enter" && openEdit(card),
                  className: "bg-[#111] rounded-lg p-3 mb-2 cursor-grab border border-white/5 hover:border-cyan-400/30 transition group",
                  "data-ocid": `kanban.card.${card.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "w-3 h-3 text-slate-600 mt-0.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-200 truncate", children: card.title }),
                      card.description && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-slate-500 mt-1 line-clamp-2", children: [
                        card.description.slice(0, 80),
                        card.description.length > 80 ? "..." : ""
                      ] })
                    ] })
                  ] })
                },
                card.id
              )),
              addingToColumn === column.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    autoFocus: true,
                    placeholder: "Card title...",
                    value: newCardTitle,
                    onChange: (e) => setNewCardTitle(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === "Enter") handleAddCard(column.id);
                      if (e.key === "Escape") {
                        setAddingToColumn(null);
                        setNewCardTitle("");
                      }
                    },
                    className: "h-7 text-xs bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600",
                    "data-ocid": `kanban.add_card_input.${column.id}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      className: "h-6 text-[10px] bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30",
                      onClick: () => handleAddCard(column.id),
                      "data-ocid": `kanban.add_card_confirm.${column.id}`,
                      children: "Add"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-6 text-[10px] text-slate-500",
                      onClick: () => {
                        setAddingToColumn(null);
                        setNewCardTitle("");
                      },
                      children: "Cancel"
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1 w-full px-2 py-1.5 text-xs text-slate-500 hover:text-slate-300 hover:bg-white/5 rounded transition-colors",
                  onClick: () => setAddingToColumn(column.id),
                  "data-ocid": `kanban.add_card_button.${column.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }),
                    "Add card"
                  ]
                }
              )
            ] })
          ]
        },
        column.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!editingCard, onOpenChange: () => setEditingCard(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-[#141420] border-white/10 text-slate-100 max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-sm font-medium", children: "Edit Card" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Title",
            value: editTitle,
            onChange: (e) => setEditTitle(e.target.value),
            className: "bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600",
            "data-ocid": "kanban.edit_title_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            placeholder: "Description",
            value: editDesc,
            onChange: (e) => setEditDesc(e.target.value),
            rows: 4,
            className: "bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 resize-none",
            "data-ocid": "kanban.edit_desc_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "text-red-400 hover:text-red-300 hover:bg-red-400/10",
            onClick: () => editingCard && handleDeleteCard(editingCard),
            "data-ocid": "kanban.delete_card_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3 mr-1" }),
              "Delete"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            className: "bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30",
            onClick: saveEdit,
            "data-ocid": "kanban.save_card_button",
            children: "Save"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showAddColumn, onOpenChange: setShowAddColumn, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-[#141420] border-white/10 text-slate-100 max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-sm font-medium", children: "New Column" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          autoFocus: true,
          placeholder: "Column name...",
          value: newColumnTitle,
          onChange: (e) => setNewColumnTitle(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") handleAddColumn();
          },
          className: "bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600",
          "data-ocid": "kanban.add_column_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogFooter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "sm",
          className: "bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30",
          onClick: handleAddColumn,
          "data-ocid": "kanban.add_column_confirm",
          children: "Create"
        }
      ) })
    ] }) })
  ] });
}
export {
  KanbanBoard as default
};
