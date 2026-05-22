import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export type SidebarPanel =
  | "files"
  | "search"
  | "git"
  | "tools"
  | "kanban"
  | "notes"
  | "activity"
  | "http"
  | "settings"
  | "cicd"
  | "docker"
  | "project-settings"
  | "database"
  | "secrets"
  | "performance"
  | "team";

interface UIState {
  activeSidebarPanel: SidebarPanel;
  commandPaletteOpen: boolean;
  quickSearchOpen: boolean;
  activeRightPanel: "chat" | "none";

  setActiveSidebarPanel: (p: SidebarPanel) => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
  openQuickSearch: () => void;
  closeQuickSearch: () => void;
  setActiveRightPanel: (p: "chat" | "none") => void;
}

export const useUIStore = create<UIState>()(
  immer((set) => ({
    activeSidebarPanel: "files",
    commandPaletteOpen: false,
    quickSearchOpen: false,
    activeRightPanel: "none",

    setActiveSidebarPanel: (p) => {
      set((state) => {
        state.activeSidebarPanel = p;
      });
    },

    openCommandPalette: () => {
      set((state) => {
        state.commandPaletteOpen = true;
      });
    },

    closeCommandPalette: () => {
      set((state) => {
        state.commandPaletteOpen = false;
      });
    },

    toggleCommandPalette: () => {
      set((state) => {
        state.commandPaletteOpen = !state.commandPaletteOpen;
      });
    },

    openQuickSearch: () => {
      set((state) => {
        state.quickSearchOpen = true;
      });
    },

    closeQuickSearch: () => {
      set((state) => {
        state.quickSearchOpen = false;
      });
    },

    setActiveRightPanel: (p) => {
      set((state) => {
        state.activeRightPanel = p;
      });
    },
  })),
);
