import type { ChatMessage } from "@/types";
import type { VoidAction } from "@/utils/voidActions";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface ChatStoreState {
  messages: ChatMessage[];
  isLoading: boolean;
  selectedModel: string;
  selectedProvider: string;
  aiFileMode: boolean;
}

interface ChatStoreActions {
  addMessage: (
    role: ChatMessage["role"],
    content: string,
    actions?: VoidAction[],
    images?: ChatMessage["images"],
    thoughtProcess?: ChatMessage["thoughtProcess"],
  ) => void;
  clearMessages: () => void;
  setLoading: (bool: boolean) => void;
  setModel: (model: string) => void;
  setProvider: (provider: string) => void;
  setAiFileMode: (enabled: boolean) => void;
}

const welcomeMessage: ChatMessage = {
  id: "msg-welcome",
  role: "assistant",
  content:
    "Welcome to VOID AI. I can help you write code, explain concepts, refactor, generate tests, and more. What would you like to build today?",
  timestamp: Date.now(),
};

export const useChatStore = create<ChatStoreState & ChatStoreActions>()(
  immer(
    persist(
      (set) => ({
        messages: [welcomeMessage],
        isLoading: false,
        selectedModel: "gpt-4o",
        selectedProvider: "openai",
        aiFileMode: false,

        addMessage: (role, content, actions, images, thoughtProcess) => {
          const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
          set((state) => {
            state.messages.push({
              id,
              role,
              content,
              timestamp: Date.now(),
              actions,
              images,
              thoughtProcess,
            });
          });
        },

        clearMessages: () => {
          set((state) => {
            state.messages = [welcomeMessage];
          });
        },

        setLoading: (bool) => {
          set((state) => {
            state.isLoading = bool;
          });
        },

        setModel: (model) => {
          set((state) => {
            state.selectedModel = model;
          });
        },

        setProvider: (provider) => {
          set((state) => {
            state.selectedProvider = provider;
          });
        },

        setAiFileMode: (enabled) => {
          set((state) => {
            state.aiFileMode = enabled;
          });
        },
      }),
      {
        name: "void-studio-chat",
        version: 1,
      },
    ),
  ),
);
