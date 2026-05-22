import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useActivityStore } from "@/store/useActivityStore";
import { useNotesStore } from "@/store/useNotesStore";
import type { Note, NoteFolder } from "@/types";
import {
  ChevronDown,
  ChevronRight,
  FilePlus,
  FileText,
  Folder,
  FolderPlus,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

function relativeTime(ts: number) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface TreeItemProps {
  note?: Note;
  folder?: NoteFolder;
  depth: number;
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  expandedFolders: Set<string>;
  toggleFolder: (id: string) => void;
  childNotes: Note[];
  childFolders: NoteFolder[];
}

function TreeItem({
  note,
  folder,
  depth,
  activeNoteId,
  onSelectNote,
  expandedFolders,
  toggleFolder,
  childNotes,
  childFolders,
}: TreeItemProps) {
  if (note) {
    const isActive = activeNoteId === note.id;
    return (
      <button
        type="button"
        className={`flex items-center gap-2 w-full px-2 py-1 text-xs rounded transition-colors overflow-hidden ${
          isActive
            ? "bg-cyan-400/10 text-cyan-400"
            : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => onSelectNote(note.id)}
        data-ocid={`notes.note_item.${note.id}`}
      >
        <FileText className="w-3 h-3 shrink-0" />
        <span className="truncate min-w-0">{note.title}</span>
      </button>
    );
  }

  if (folder) {
    const isExpanded = expandedFolders.has(folder.id);
    return (
      <div>
        <button
          type="button"
          className="flex items-center gap-2 w-full px-2 py-1 text-xs text-slate-300 hover:bg-white/5 rounded transition-colors overflow-hidden"
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
          onClick={() => toggleFolder(folder.id)}
          data-ocid={`notes.folder_toggle.${folder.id}`}
        >
          {isExpanded ? (
            <ChevronDown className="w-3 h-3 shrink-0 text-slate-500" />
          ) : (
            <ChevronRight className="w-3 h-3 shrink-0 text-slate-500" />
          )}
          <Folder className="w-3 h-3 shrink-0 text-amber-400/70" />
          <span className="truncate min-w-0">{folder.name}</span>
        </button>
        {isExpanded && (
          <div>
            {childFolders.map((f) => (
              <TreeItem
                key={f.id}
                folder={f}
                depth={depth + 1}
                activeNoteId={activeNoteId}
                onSelectNote={onSelectNote}
                expandedFolders={expandedFolders}
                toggleFolder={toggleFolder}
                childNotes={childNotes.filter((n) => n.parentId === f.id)}
                childFolders={childFolders.filter((cf) => cf.parentId === f.id)}
              />
            ))}
            {childNotes.map((n) => (
              <TreeItem
                key={n.id}
                note={n}
                depth={depth + 1}
                activeNoteId={activeNoteId}
                onSelectNote={onSelectNote}
                expandedFolders={expandedFolders}
                toggleFolder={toggleFolder}
                childNotes={[]}
                childFolders={[]}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default function NotesPanel() {
  const {
    notes,
    folders,
    activeNoteId,
    createNote,
    createFolder,
    updateNote,
    renameNote,
    setActiveNote,
  } = useNotesStore();
  const { addEvent } = useActivityStore();

  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(),
  );
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [contentInput, setContentInput] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  // biome-ignore lint/correctness/useExhaustiveDependencies: activeNote is derived from activeNoteId
  useEffect(() => {
    if (activeNote) {
      setTitleInput(activeNote.title);
      setContentInput(activeNote.content);
    }
  }, [activeNoteId]);

  const toggleFolder = useCallback((id: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleContentChange = (val: string) => {
    setContentInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (activeNoteId) {
        updateNote(activeNoteId, val);
        addEvent("note_edited", `Updated note "${activeNote?.title || ""}"`);
      }
    }, 1000);
  };

  const handleTitleBlur = () => {
    if (activeNoteId && titleInput.trim()) {
      renameNote(activeNoteId, titleInput.trim());
    }
    setIsEditingTitle(false);
  };

  const handleNewNote = () => {
    const id = createNote("Untitled Note");
    addEvent("note_created", "Created new note");
    setActiveNote(id);
  };

  const handleNewFolder = () => {
    createFolder("New Folder");
  };

  const rootNotes = notes.filter((n) => n.parentId === null);
  const rootFolders = folders.filter((f) => f.parentId === null);

  return (
    <div className="h-full flex" data-ocid="notes.page">
      {/* Left Sidebar */}
      <div className="w-48 border-r border-white/10 bg-[#0d0d14] flex flex-col">
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
          <span className="text-xs font-semibold tracking-widest text-slate-400">
            NOTES
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="p-1 rounded hover:bg-white/10 text-slate-500 hover:text-cyan-400 transition-colors"
              onClick={handleNewNote}
              title="New Note"
              data-ocid="notes.new_note_button"
            >
              <FilePlus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              className="p-1 rounded hover:bg-white/10 text-slate-500 hover:text-cyan-400 transition-colors"
              onClick={handleNewFolder}
              title="New Folder"
              data-ocid="notes.new_folder_button"
            >
              <FolderPlus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <ScrollArea className="flex-1 py-1">
          {rootFolders.map((folder) => (
            <TreeItem
              key={folder.id}
              folder={folder}
              depth={0}
              activeNoteId={activeNoteId}
              onSelectNote={setActiveNote}
              expandedFolders={expandedFolders}
              toggleFolder={toggleFolder}
              childNotes={rootNotes.filter((n) => n.parentId === folder.id)}
              childFolders={rootFolders.filter((f) => f.parentId === folder.id)}
            />
          ))}
          {rootNotes.map((note) => (
            <TreeItem
              key={note.id}
              note={note}
              depth={0}
              activeNoteId={activeNoteId}
              onSelectNote={setActiveNote}
              expandedFolders={expandedFolders}
              toggleFolder={toggleFolder}
              childNotes={[]}
              childFolders={[]}
            />
          ))}
          {notes.length === 0 && folders.length === 0 && (
            <div className="px-3 py-4 text-xs text-slate-600 text-center">
              No notes yet
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Right Content */}
      <div className="flex-1 flex flex-col bg-[#0a0a12]">
        {activeNote ? (
          <>
            {/* Note Header */}
            <div className="px-4 py-3 border-b border-white/5">
              {isEditingTitle ? (
                <input
                  className="w-full bg-transparent text-lg font-medium text-slate-100 outline-none border-b border-cyan-400/50 pb-1"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  onBlur={handleTitleBlur}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleTitleBlur();
                  }}
                  data-ocid="notes.title_input"
                />
              ) : (
                <h2
                  className="text-lg font-medium text-slate-100 cursor-text hover:text-cyan-400 transition-colors"
                  onClick={() => setIsEditingTitle(true)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setIsEditingTitle(true)
                  }
                  data-ocid="notes.title_display"
                >
                  {activeNote.title}
                </h2>
              )}
              <p className="text-[10px] text-slate-600 mt-1">
                Last updated {relativeTime(activeNote.updatedAt)}
              </p>
            </div>

            {/* Note Editor */}
            <textarea
              className="flex-1 bg-transparent text-slate-200 p-4 resize-none outline-none font-mono text-sm leading-relaxed"
              placeholder="Start typing..."
              value={contentInput}
              onChange={(e) => handleContentChange(e.target.value)}
              data-ocid="notes.content_textarea"
            />
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-600">
            <FileText className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">Select a note or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}
