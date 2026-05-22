import type { EditorTab, SplitMode } from "@/types";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface EditorStoreState {
  tabs: EditorTab[];
  activeTabId: string | null;
  splitMode: SplitMode;
  splitTabs: {
    pane1: string | null;
    pane2: string | null;
    pane3: string | null;
    pane4: string | null;
  };
  splitActiveTabId: string | null;
}

interface EditorStoreActions {
  openTab: (fileId: string, title: string) => void;
  closeTab: (tabId: string) => void;
  setActiveTab: (tabId: string | null) => void;
  setSplitMode: (mode: SplitMode) => void;
  setTabUnsaved: (tabId: string, unsaved: boolean) => void;
  assignPane: (pane: 1 | 2 | 3 | 4, tabId: string | null) => void;
  setSplitActiveTab: (tabId: string | null) => void;
}

export const useEditorStore = create<EditorStoreState & EditorStoreActions>()(
  immer((set, get) => ({
    tabs: [],
    activeTabId: null,
    splitMode: "none",
    splitTabs: { pane1: null, pane2: null, pane3: null, pane4: null },
    splitActiveTabId: null,

    openTab: (fileId, title) => {
      const existing = get().tabs.find((t) => t.fileId === fileId);
      if (existing) {
        set((state) => {
          state.activeTabId = existing.fileId;
        });
        return;
      }
      set((state) => {
        state.tabs.push({ fileId, title, unsaved: false });
        state.activeTabId = fileId;
        // If split mode is active, assign new tab to the inactive pane
        if (state.splitMode !== "none" && state.splitActiveTabId !== fileId) {
          state.splitActiveTabId = fileId;
        }
      });
    },

    closeTab: (tabId) => {
      set((state) => {
        state.tabs = state.tabs.filter((t) => t.fileId !== tabId);
        if (state.activeTabId === tabId) {
          state.activeTabId =
            state.tabs.length > 0
              ? state.tabs[state.tabs.length - 1].fileId
              : null;
        }
        for (const key of Object.keys(state.splitTabs)) {
          const k = key as keyof typeof state.splitTabs;
          if (state.splitTabs[k] === tabId) state.splitTabs[k] = null;
        }
      });
    },

    setActiveTab: (tabId) => {
      set((state) => {
        state.activeTabId = tabId;
        if (state.splitMode !== "none") {
          state.splitActiveTabId =
            state.splitActiveTabId === tabId ? null : state.splitActiveTabId;
        }
      });
    },

    setSplitMode: (mode) => {
      set((state) => {
        state.splitMode = mode;
        if (mode === "none") {
          state.splitTabs = {
            pane1: null,
            pane2: null,
            pane3: null,
            pane4: null,
          };
        }
      });
    },

    setTabUnsaved: (tabId, unsaved) => {
      set((state) => {
        const tab = state.tabs.find((t) => t.fileId === tabId);
        if (tab) tab.unsaved = unsaved;
      });
    },

    assignPane: (pane, tabId) => {
      set((state) => {
        state.splitTabs[`pane${pane}`] = tabId;
      });
    },

    setSplitActiveTab: (tabId) => {
      set((state) => {
        state.splitActiveTabId = tabId;
      });
    },
  })),
);
