import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useActivityStore } from "@/store/useActivityStore";
import { useKanbanStore } from "@/store/useKanbanStore";
import type { KanbanCard } from "@/types";
import { GripVertical, Plus, Trash2, X } from "lucide-react";
import { useCallback, useState } from "react";

export default function KanbanBoard() {
  const {
    columns,
    cards,
    addCard,
    moveCard,
    editCard,
    deleteCard,
    addColumn,
    deleteColumn,
  } = useKanbanStore();
  const { addEvent } = useActivityStore();

  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);
  const [addingToColumn, setAddingToColumn] = useState<string | null>(null);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [editingCard, setEditingCard] = useState<KanbanCard | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const [showAddColumn, setShowAddColumn] = useState(false);

  const handleDragStart = useCallback((cardId: string) => {
    setDraggingCardId(cardId);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, columnId: string) => {
      e.preventDefault();
      if (!draggingCardId) return;
      const order = cards.filter((c) => c.columnId === columnId).length;
      moveCard(draggingCardId, columnId, order);
      addEvent(
        "kanban_move",
        `Moved card to ${columns.find((c) => c.id === columnId)?.title}`,
      );
      setDraggingCardId(null);
    },
    [draggingCardId, cards, columns, moveCard, addEvent],
  );

  const handleAddCard = (columnId: string) => {
    if (!newCardTitle.trim()) return;
    addCard(columnId, newCardTitle.trim());
    addEvent("kanban_move", `Added card "${newCardTitle.trim()}"`);
    setNewCardTitle("");
    setAddingToColumn(null);
  };

  const openEdit = (card: KanbanCard) => {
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

  const handleDeleteCard = (card: KanbanCard) => {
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

  return (
    <div className="h-full flex flex-col bg-[#0d0d14]" data-ocid="kanban.page">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
        <span className="text-xs font-semibold tracking-widest text-slate-400">
          TASKS
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 text-xs text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10"
          onClick={() => setShowAddColumn(true)}
          data-ocid="kanban.add_column_button"
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Column
        </Button>
      </div>

      {/* Columns */}
      <div className="flex flex-row gap-3 p-3 overflow-x-auto h-full">
        {sortedColumns.map((column) => {
          const columnCards = cards
            .filter((c) => c.columnId === column.id)
            .sort((a, b) => a.order - b.order);

          return (
            <div
              key={column.id}
              className="flex flex-col w-64 min-w-[16rem] h-full rounded-lg bg-[#111118] border border-white/5"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.id)}
              data-ocid={`kanban.column.${column.id}`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
                <span className="text-sm font-medium text-slate-300">
                  {column.title}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/5 text-slate-500">
                    {columnCards.length}
                  </span>
                  <button
                    type="button"
                    className="p-1 rounded hover:bg-white/10 text-slate-500 hover:text-red-400 transition-colors"
                    onClick={() => deleteColumn(column.id)}
                    data-ocid={`kanban.delete_column.${column.id}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Cards */}
              <ScrollArea className="flex-1 px-2 py-2">
                {columnCards.map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={() => handleDragStart(card.id)}
                    onClick={() => openEdit(card)}
                    onKeyDown={(e) => e.key === "Enter" && openEdit(card)}
                    className="bg-[#111] rounded-lg p-3 mb-2 cursor-grab border border-white/5 hover:border-cyan-400/30 transition group"
                    data-ocid={`kanban.card.${card.id}`}
                  >
                    <div className="flex items-start gap-2">
                      <GripVertical className="w-3 h-3 text-slate-600 mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-200 truncate">
                          {card.title}
                        </p>
                        {card.description && (
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                            {card.description.slice(0, 80)}
                            {card.description.length > 80 ? "..." : ""}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add Card Inline */}
                {addingToColumn === column.id ? (
                  <div className="mt-1">
                    <Input
                      autoFocus
                      placeholder="Card title..."
                      value={newCardTitle}
                      onChange={(e) => setNewCardTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddCard(column.id);
                        if (e.key === "Escape") {
                          setAddingToColumn(null);
                          setNewCardTitle("");
                        }
                      }}
                      className="h-7 text-xs bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600"
                      data-ocid={`kanban.add_card_input.${column.id}`}
                    />
                    <div className="flex gap-1 mt-1">
                      <Button
                        size="sm"
                        className="h-6 text-[10px] bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30"
                        onClick={() => handleAddCard(column.id)}
                        data-ocid={`kanban.add_card_confirm.${column.id}`}
                      >
                        Add
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 text-[10px] text-slate-500"
                        onClick={() => {
                          setAddingToColumn(null);
                          setNewCardTitle("");
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="flex items-center gap-1 w-full px-2 py-1.5 text-xs text-slate-500 hover:text-slate-300 hover:bg-white/5 rounded transition-colors"
                    onClick={() => setAddingToColumn(column.id)}
                    data-ocid={`kanban.add_card_button.${column.id}`}
                  >
                    <Plus className="w-3 h-3" />
                    Add card
                  </button>
                )}
              </ScrollArea>
            </div>
          );
        })}
      </div>

      {/* Edit Card Dialog */}
      <Dialog open={!!editingCard} onOpenChange={() => setEditingCard(null)}>
        <DialogContent className="bg-[#141420] border-white/10 text-slate-100 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-medium">Edit Card</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <Input
              placeholder="Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600"
              data-ocid="kanban.edit_title_input"
            />
            <Textarea
              placeholder="Description"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              rows={4}
              className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 resize-none"
              data-ocid="kanban.edit_desc_input"
            />
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
              onClick={() => editingCard && handleDeleteCard(editingCard)}
              data-ocid="kanban.delete_card_button"
            >
              <Trash2 className="w-3 h-3 mr-1" />
              Delete
            </Button>
            <Button
              size="sm"
              className="bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30"
              onClick={saveEdit}
              data-ocid="kanban.save_card_button"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Column Dialog */}
      <Dialog open={showAddColumn} onOpenChange={setShowAddColumn}>
        <DialogContent className="bg-[#141420] border-white/10 text-slate-100 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-sm font-medium">
              New Column
            </DialogTitle>
          </DialogHeader>
          <Input
            autoFocus
            placeholder="Column name..."
            value={newColumnTitle}
            onChange={(e) => setNewColumnTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddColumn();
            }}
            className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600"
            data-ocid="kanban.add_column_input"
          />
          <DialogFooter>
            <Button
              size="sm"
              className="bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30"
              onClick={handleAddColumn}
              data-ocid="kanban.add_column_confirm"
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
