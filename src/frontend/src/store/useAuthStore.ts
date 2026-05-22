import { ExternalBlob, createActor } from "@/backend";
import { useSettingsStore } from "@/store/useSettingsStore";
import type { Identity } from "@dfinity/agent";
import { create } from "zustand";

export interface UserProfile {
  principalId: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  provider: string;
  linkedAt: bigint;
}

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  userProfile: UserProfile | null;
  setAuthState: (
    isAuthenticated: boolean,
    userProfile: UserProfile | null,
  ) => void;
  syncFromBackend: (identity: Identity) => Promise<void>;
  saveSettingsToBackend: (identity: Identity) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: false,
  userProfile: null,

  setAuthState: (isAuthenticated, userProfile) =>
    set({ isAuthenticated, userProfile }),

  syncFromBackend: async (identity) => {
    set({ isLoading: true });
    try {
      const actor = createActor(
        import.meta.env.VITE_CANISTER_ID_BACKEND ?? "",
        async (_file: ExternalBlob) => new Uint8Array(new ArrayBuffer(0)),
        async (bytes: Uint8Array) =>
          ExternalBlob.fromBytes(bytes as Uint8Array<ArrayBuffer>),
        { agentOptions: { identity } },
      );
      const [profileResult, settingsResult] = await Promise.all([
        actor.getUserProfile().catch(() => null),
        actor.getUserSettings().catch(() => null),
      ]);

      if (
        profileResult &&
        Array.isArray(profileResult) &&
        profileResult.length > 0
      ) {
        const p = profileResult[0] as {
          principalId: string;
          displayName: string;
          email: string;
          avatarUrl: string;
          provider: string;
          linkedAt: bigint;
        };
        const profile: UserProfile = {
          principalId: p.principalId,
          displayName: p.displayName,
          email: p.email,
          avatarUrl: p.avatarUrl,
          provider: p.provider,
          linkedAt: p.linkedAt,
        };
        set({ userProfile: profile });
        useSettingsStore.getState().updateSettings({
          displayName: p.displayName,
          accountEmail: p.email,
          avatarUrl: p.avatarUrl,
        });
      }

      if (
        settingsResult &&
        Array.isArray(settingsResult) &&
        settingsResult.length > 0
      ) {
        const s = settingsResult[0] as {
          settingsJson: string;
          apiKeysJson: string;
          updatedAt: bigint;
        };
        try {
          const parsed = JSON.parse(s.settingsJson) as Record<string, unknown>;
          useSettingsStore.getState().updateSettings(parsed);
        } catch {
          // ignore parse errors
        }
      }

      set({ isAuthenticated: true });
    } catch (err) {
      console.error("syncFromBackend error:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  saveSettingsToBackend: async (identity) => {
    try {
      const actor = createActor(
        import.meta.env.VITE_CANISTER_ID_BACKEND ?? "",
        async (_file: ExternalBlob) => new Uint8Array(new ArrayBuffer(0)),
        async (bytes: Uint8Array) =>
          ExternalBlob.fromBytes(bytes as Uint8Array<ArrayBuffer>),
        { agentOptions: { identity } },
      );
      const state = useSettingsStore.getState();
      const settingsData: Record<string, unknown> = {};
      for (const key of Object.keys(state) as Array<keyof typeof state>) {
        if (typeof state[key] !== "function") {
          (settingsData as Record<string, unknown>)[key] = state[key];
        }
      }
      const settingsJson = JSON.stringify(settingsData);
      await actor.saveUserSettings(settingsJson, "{}");
    } catch (err) {
      console.error("saveSettingsToBackend error:", err);
      throw err;
    }
  },

  logout: () => {
    set({ isAuthenticated: false, userProfile: null });
    useSettingsStore.getState().updateSettings({
      displayName: undefined,
      accountEmail: undefined,
      avatarUrl: undefined,
      bio: undefined,
    });
  },
}));

export const useAuth = () => useAuthStore.getState();
