import { t as create, v as immer, w as persist, r as reactExports, j as jsxRuntimeExports, C as ChevronDown } from "./index-Dq_6sG3e.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { u as useActivityStore } from "./useActivityStore-INuJsHY4.js";
import { F as FilePlus, a as FolderPlus } from "./folder-plus-D1WJKlOS.js";
import { F as FileText } from "./file-text-CXcAuIXe.js";
import { C as ChevronRight } from "./chevron-right-CAwjeeCN.js";
import { F as Folder } from "./folder-Pkfa93Sp.js";
import "./index-CgLcqsKZ.js";
const welcomeNote = {
  id: "note-welcome",
  title: "Welcome to VOID Notes",
  content: `# Welcome to VOID Notes

This is your personal knowledge base inside VOID Studio.

## Features
- Create nested folders
- Rich markdown support
- Auto-save
- Search and organize

## Tips
- Use folders to group related notes
- Keep daily standup notes here
- Draft documentation before committing

Happy building!`,
  parentId: null,
  updatedAt: Date.now()
};
const useNotesStore = create()(
  immer(
    persist(
      (set, _get) => ({
        notes: [welcomeNote],
        folders: [],
        activeNoteId: "note-welcome",
        createNote: (title, parentId = null) => {
          const id = `note-${Date.now()}`;
          set((state) => {
            state.notes.push({
              id,
              title,
              content: "",
              parentId,
              updatedAt: Date.now()
            });
            state.activeNoteId = id;
          });
          return id;
        },
        createFolder: (name, parentId = null) => {
          const id = `nf-${Date.now()}`;
          set((state) => {
            state.folders.push({ id, name, parentId });
          });
          return id;
        },
        updateNote: (id, content) => {
          set((state) => {
            const note = state.notes.find((n) => n.id === id);
            if (note) {
              note.content = content;
              note.updatedAt = Date.now();
            }
          });
        },
        renameNote: (id, title) => {
          set((state) => {
            const note = state.notes.find((n) => n.id === id);
            if (note) {
              note.title = title;
              note.updatedAt = Date.now();
            }
          });
        },
        renameFolder: (id, name) => {
          set((state) => {
            const folder = state.folders.find((f) => f.id === id);
            if (folder) folder.name = name;
          });
        },
        deleteNote: (id) => {
          set((state) => {
            state.notes = state.notes.filter((n) => n.id !== id);
            if (state.activeNoteId === id) {
              state.activeNoteId = state.notes.length > 0 ? state.notes[0].id : null;
            }
          });
        },
        deleteFolder: (id) => {
          set((state) => {
            state.folders = state.folders.filter((f) => f.id !== id);
            for (const n of state.notes) {
              if (n.parentId === id) n.parentId = null;
            }
            for (const f of state.folders) {
              if (f.parentId === id) f.parentId = null;
            }
          });
        },
        setActiveNote: (id) => {
          set((state) => {
            state.activeNoteId = id;
          });
        }
      }),
      {
        name: "void-studio-notes",
        version: 1
      }
    )
  )
);
function relativeTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 6e4);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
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
  childFolders
}) {
  if (note) {
    const isActive = activeNoteId === note.id;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `flex items-center gap-2 w-full px-2 py-1 text-xs rounded transition-colors overflow-hidden ${isActive ? "bg-cyan-400/10 text-cyan-400" : "text-slate-400 hover:text-slate-200 hover:bg-white/5"}`,
        style: { paddingLeft: `${depth * 12 + 8}px` },
        onClick: () => onSelectNote(note.id),
        "data-ocid": `notes.note_item.${note.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3 h-3 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate min-w-0", children: note.title })
        ]
      }
    );
  }
  if (folder) {
    const isExpanded = expandedFolders.has(folder.id);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "flex items-center gap-2 w-full px-2 py-1 text-xs text-slate-300 hover:bg-white/5 rounded transition-colors overflow-hidden",
          style: { paddingLeft: `${depth * 12 + 8}px` },
          onClick: () => toggleFolder(folder.id),
          "data-ocid": `notes.folder_toggle.${folder.id}`,
          children: [
            isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 shrink-0 text-slate-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 shrink-0 text-slate-500" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { className: "w-3 h-3 shrink-0 text-amber-400/70" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate min-w-0", children: folder.name })
          ]
        }
      ),
      isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        childFolders.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TreeItem,
          {
            folder: f,
            depth: depth + 1,
            activeNoteId,
            onSelectNote,
            expandedFolders,
            toggleFolder,
            childNotes: childNotes.filter((n) => n.parentId === f.id),
            childFolders: childFolders.filter((cf) => cf.parentId === f.id)
          },
          f.id
        )),
        childNotes.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TreeItem,
          {
            note: n,
            depth: depth + 1,
            activeNoteId,
            onSelectNote,
            expandedFolders,
            toggleFolder,
            childNotes: [],
            childFolders: []
          },
          n.id
        ))
      ] })
    ] });
  }
  return null;
}
function NotesPanel() {
  const {
    notes,
    folders,
    activeNoteId,
    createNote,
    createFolder,
    updateNote,
    renameNote,
    setActiveNote
  } = useNotesStore();
  const { addEvent } = useActivityStore();
  const [expandedFolders, setExpandedFolders] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const [isEditingTitle, setIsEditingTitle] = reactExports.useState(false);
  const [titleInput, setTitleInput] = reactExports.useState("");
  const [contentInput, setContentInput] = reactExports.useState("");
  const debounceRef = reactExports.useRef(null);
  const activeNote = notes.find((n) => n.id === activeNoteId);
  reactExports.useEffect(() => {
    if (activeNote) {
      setTitleInput(activeNote.title);
      setContentInput(activeNote.content);
    }
  }, [activeNoteId]);
  const toggleFolder = reactExports.useCallback((id) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const handleContentChange = (val) => {
    setContentInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (activeNoteId) {
        updateNote(activeNoteId, val);
        addEvent("note_edited", `Updated note "${(activeNote == null ? void 0 : activeNote.title) || ""}"`);
      }
    }, 1e3);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full flex", "data-ocid": "notes.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-48 border-r border-white/10 bg-[#0d0d14] flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-white/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold tracking-widest text-slate-400", children: "NOTES" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "p-1 rounded hover:bg-white/10 text-slate-500 hover:text-cyan-400 transition-colors",
              onClick: handleNewNote,
              title: "New Note",
              "data-ocid": "notes.new_note_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "p-1 rounded hover:bg-white/10 text-slate-500 hover:text-cyan-400 transition-colors",
              onClick: handleNewFolder,
              title: "New Folder",
              "data-ocid": "notes.new_folder_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "flex-1 py-1", children: [
        rootFolders.map((folder) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TreeItem,
          {
            folder,
            depth: 0,
            activeNoteId,
            onSelectNote: setActiveNote,
            expandedFolders,
            toggleFolder,
            childNotes: rootNotes.filter((n) => n.parentId === folder.id),
            childFolders: rootFolders.filter((f) => f.parentId === folder.id)
          },
          folder.id
        )),
        rootNotes.map((note) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TreeItem,
          {
            note,
            depth: 0,
            activeNoteId,
            onSelectNote: setActiveNote,
            expandedFolders,
            toggleFolder,
            childNotes: [],
            childFolders: []
          },
          note.id
        )),
        notes.length === 0 && folders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-4 text-xs text-slate-600 text-center", children: "No notes yet" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex flex-col bg-[#0a0a12]", children: activeNote ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-white/5", children: [
        isEditingTitle ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "w-full bg-transparent text-lg font-medium text-slate-100 outline-none border-b border-cyan-400/50 pb-1",
            value: titleInput,
            onChange: (e) => setTitleInput(e.target.value),
            onBlur: handleTitleBlur,
            onKeyDown: (e) => {
              if (e.key === "Enter") handleTitleBlur();
            },
            "data-ocid": "notes.title_input"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-lg font-medium text-slate-100 cursor-text hover:text-cyan-400 transition-colors",
            onClick: () => setIsEditingTitle(true),
            onKeyDown: (e) => e.key === "Enter" && setIsEditingTitle(true),
            "data-ocid": "notes.title_display",
            children: activeNote.title
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-slate-600 mt-1", children: [
          "Last updated ",
          relativeTime(activeNote.updatedAt)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: "flex-1 bg-transparent text-slate-200 p-4 resize-none outline-none font-mono text-sm leading-relaxed",
          placeholder: "Start typing...",
          value: contentInput,
          onChange: (e) => handleContentChange(e.target.value),
          "data-ocid": "notes.content_textarea"
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center text-slate-600", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 mb-3 opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Select a note or create a new one" })
    ] }) })
  ] });
}
export {
  NotesPanel as default
};
