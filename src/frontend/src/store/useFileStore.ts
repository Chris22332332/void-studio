import type { VoidFile, VoidFolder } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface FileStoreState {
  files: Record<string, VoidFile>;
  folders: Record<string, VoidFolder>;
  nextId: number;
}

interface FileStoreActions {
  createFile: (
    name: string,
    parentId?: string | null,
    content?: string,
  ) => string;
  createFolder: (name: string, parentId?: string | null) => string;
  renameFile: (id: string, name: string) => void;
  renameFolder: (id: string, name: string) => void;
  deleteFile: (id: string) => void;
  deleteFolder: (id: string) => void;
  duplicateFile: (id: string) => string;
  updateFileContent: (id: string, content: string) => void;
  clearAllFiles: () => void;
}

const seedFiles: Record<string, VoidFile> = {
  "file-1": {
    id: "file-1",
    name: "index.html",
    content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VOID Studio Project</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="app">
    <h1>Welcome to VOID Studio</h1>
    <p>Edit this file and see changes in the preview pane.</p>
  </div>
  <script src="script.js"></script>
</body>
</html>`,
    language: "html",
    parentId: null,
    updatedAt: Date.now(),
  },
  "file-2": {
    id: "file-2",
    name: "style.css",
    content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Geist Mono', monospace;
  background: #0a0a0f;
  color: #e0e0e0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

#app {
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #00f0ff, #7b2dff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  font-size: 1.1rem;
  opacity: 0.8;
}`,
    language: "css",
    parentId: null,
    updatedAt: Date.now(),
  },
  "file-3": {
    id: "file-3",
    name: "script.js",
    content: `// VOID Studio - Main Script
console.log('VOID Studio initialized');

const app = document.getElementById('app');

function init() {
  const status = document.createElement('div');
  status.textContent = 'Ready to build something amazing';
  status.style.marginTop = '1rem';
  status.style.opacity = '0.6';
  app?.appendChild(status);
}

init();`,
    language: "javascript",
    parentId: null,
    updatedAt: Date.now(),
  },
};

const seedFolders: Record<string, VoidFolder> = {};

export const useFileStore = create<FileStoreState & FileStoreActions>()(
  immer(
    persist(
      (set, get) => ({
        files: seedFiles,
        folders: seedFolders,
        nextId: 4,

        createFile: (name, parentId = null, content = "") => {
          const id = `file-${get().nextId}`;
          const ext = name.split(".").pop() || "";
          const langMap: Record<string, string> = {
            html: "html",
            css: "css",
            js: "javascript",
            ts: "typescript",
            jsx: "javascript",
            tsx: "typescript",
            json: "json",
            md: "markdown",
            py: "python",
            rs: "rust",
            go: "go",
            java: "java",
            cpp: "cpp",
            c: "c",
            sh: "shell",
            yaml: "yaml",
            yml: "yaml",
            xml: "xml",
            sql: "sql",
            graphql: "graphql",
            dockerfile: "dockerfile",
          };
          set((state) => {
            state.files[id] = {
              id,
              name,
              content,
              language: langMap[ext] || "plaintext",
              parentId,
              updatedAt: Date.now(),
            };
            state.nextId += 1;
          });
          return id;
        },

        createFolder: (name, parentId = null) => {
          const id = `folder-${get().nextId}`;
          set((state) => {
            state.folders[id] = { id, name, parentId };
            state.nextId += 1;
          });
          return id;
        },

        renameFile: (id, name) => {
          set((state) => {
            if (state.files[id]) {
              state.files[id].name = name;
              state.files[id].updatedAt = Date.now();
            }
          });
        },

        renameFolder: (id, name) => {
          set((state) => {
            if (state.folders[id]) {
              state.folders[id].name = name;
            }
          });
        },

        deleteFile: (id) => {
          set((state) => {
            delete state.files[id];
          });
        },

        deleteFolder: (id) => {
          set((state) => {
            delete state.folders[id];
            for (const f of Object.values(state.files) as VoidFile[]) {
              if (f.parentId === id) f.parentId = null;
            }
            for (const f of Object.values(state.folders) as VoidFolder[]) {
              if (f.parentId === id) f.parentId = null;
            }
          });
        },

        duplicateFile: (id) => {
          const original = get().files[id];
          if (!original) return "";
          const newName = original.name.replace(/(\.[^.]+)?$/, " copy$1");
          return get().createFile(newName, original.parentId, original.content);
        },

        updateFileContent: (id, content) => {
          set((state) => {
            if (state.files[id]) {
              state.files[id].content = content;
              state.files[id].updatedAt = Date.now();
            }
          });
        },

        clearAllFiles: () => {
          set((state) => {
            state.files = {};
            state.folders = {};
            state.nextId = 4;
          });
          try {
            localStorage.removeItem("void-studio-files");
          } catch {
            // ignore
          }
        },
      }),
      {
        name: "void-studio-files",
        version: 1,
      },
    ),
  ),
);
