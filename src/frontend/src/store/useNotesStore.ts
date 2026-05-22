import type { Note, NoteFolder } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface NotesStoreState {
  notes: Note[];
  folders: NoteFolder[];
  activeNoteId: string | null;
}

interface NotesStoreActions {
  createNote: (title: string, parentId?: string | null) => string;
  createFolder: (name: string, parentId?: string | null) => string;
  updateNote: (id: string, content: string) => void;
  renameNote: (id: string, title: string) => void;
  renameFolder: (id: string, name: string) => void;
  deleteNote: (id: string) => void;
  deleteFolder: (id: string) => void;
  setActiveNote: (id: string | null) => void;
}

const welcomeNote: Note = {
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
  updatedAt: Date.now(),
};

export const useNotesStore = create<NotesStoreState & NotesStoreActions>()(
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
              updatedAt: Date.now(),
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
              state.activeNoteId =
                state.notes.length > 0 ? state.notes[0].id : null;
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
        },
      }),
      {
        name: "void-studio-notes",
        version: 1,
      },
    ),
  ),
);
