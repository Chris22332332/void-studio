import type { TerminalTab } from "@/types";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface TerminalStoreState {
  tabs: TerminalTab[];
  activeTabId: string;
}

interface TerminalStoreActions {
  createTab: (name?: string) => string;
  closeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  addOutput: (tabId: string, line: string) => void;
  clearTab: (id: string) => void;
  runCommand: (tabId: string, cmd: string) => void;
}

const defaultTab: TerminalTab = {
  id: "term-1",
  name: "bash",
  output: [
    "Welcome to VOID Studio Terminal",
    "Type a command and press Enter",
    "",
  ],
};

const commandResponses: Record<string, string[]> = {
  ls: ["index.html", "style.css", "script.js", "package.json", "README.md"],
  pwd: ["/home/void/projects/studio"],
  "git status": [
    "On branch main",
    "Your branch is up to date with origin/main.",
    "",
    "Changes not staged for commit:",
    "  modified:   style.css",
    "",
  ],
  "git add": ["Added to staging area."],
  "git commit": [
    "[main 4a2f1b3] Update styles",
    " 1 file changed, 12 insertions(+)",
    "",
  ],
  "npm install": ["added 142 packages in 2.3s", "found 0 vulnerabilities", ""],
  "npm run dev": [
    "> void-studio@1.0.0 dev",
    "> vite",
    "",
    "  VITE v5.0.0  ready in 312 ms",
    "",
    "  Local:   http://localhost:5173/",
    "  Network: use --host to expose",
    "",
  ],
  "npm run build": [
    "> void-studio@1.0.0 build",
    "> tsc && vite build",
    "",
    "dist/                     0.05 kB | gzip: 0.07 kB",
    "dist/assets/index-*.js    142.5 kB | gzip: 45.2 kB",
    "dist/assets/index-*.css   12.3 kB | gzip: 3.1 kB",
    "Build completed successfully.",
    "",
  ],
  clear: ["__CLEAR__"],
};

export const useTerminalStore = create<
  TerminalStoreState & TerminalStoreActions
>()(
  immer((set, _get) => ({
    tabs: [defaultTab],
    activeTabId: "term-1",

    createTab: (name = "bash") => {
      const id = `term-${Date.now()}`;
      set((state) => {
        state.tabs.push({ id, name, output: [`${name} session started`] });
        state.activeTabId = id;
      });
      return id;
    },

    closeTab: (id) => {
      set((state) => {
        if (state.tabs.length <= 1) return;
        state.tabs = state.tabs.filter((t) => t.id !== id);
        if (state.activeTabId === id) {
          state.activeTabId = state.tabs[state.tabs.length - 1].id;
        }
      });
    },

    setActiveTab: (id) => {
      set((state) => {
        state.activeTabId = id;
      });
    },

    addOutput: (tabId, line) => {
      set((state) => {
        const tab = state.tabs.find((t) => t.id === tabId);
        if (tab) tab.output.push(line);
      });
    },

    clearTab: (id) => {
      set((state) => {
        const tab = state.tabs.find((t) => t.id === id);
        if (tab) tab.output = [];
      });
    },

    runCommand: (tabId, cmd) => {
      const trimmed = cmd.trim();
      if (!trimmed) return;

      set((state) => {
        const tab = state.tabs.find((t) => t.id === tabId);
        if (!tab) return;

        tab.output.push(`$ ${cmd}`);

        if (trimmed === "clear") {
          tab.output = [];
          return;
        }

        const baseCmd = trimmed.split(" ")[0];
        const response = commandResponses[trimmed] || commandResponses[baseCmd];

        if (response) {
          for (const line of response) tab.output.push(line);
        } else if (baseCmd === "cd") {
          tab.output.push(
            `Changed directory to ${trimmed.split(" ")[1] || "~"}`,
          );
        } else if (baseCmd === "mkdir") {
          tab.output.push(
            `Created directory ${trimmed.split(" ")[1] || "untitled"}`,
          );
        } else if (baseCmd === "touch") {
          tab.output.push(
            `Created file ${trimmed.split(" ")[1] || "untitled"}`,
          );
        } else if (baseCmd === "rm") {
          tab.output.push(`Removed ${trimmed.split(" ")[1] || "file"}`);
        } else {
          tab.output.push(`Command not found: ${baseCmd}`);
        }

        tab.output.push("");
      });
    },
  })),
);
