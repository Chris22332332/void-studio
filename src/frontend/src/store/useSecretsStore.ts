import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type SecretType =
  | "API_KEY"
  | "PASSWORD"
  | "TOKEN"
  | "CERTIFICATE"
  | "OTHER";
export type SecretEnv = "dev" | "staging" | "prod" | "all";

export interface Secret {
  id: string;
  name: string;
  value: string;
  type: SecretType;
  env: SecretEnv;
  tags: string[];
  group: string;
  updatedAt: string;
  revealed: boolean;
}

export interface PendingInvite {
  id: string;
  email: string;
  role: string;
  sentAt: string;
}

export interface AuditEntry {
  id: string;
  action: "created" | "viewed" | "copied" | "deleted" | "rotated";
  secretName: string;
  user: string;
  ip: string;
  timestamp: string;
}

const seed: Secret[] = [
  {
    id: "s1",
    name: "OPENAI_API_KEY",
    value: "sk-proj-abc123def456",
    type: "API_KEY",
    env: "prod",
    tags: ["ai", "openai"],
    group: "AI Services",
    updatedAt: "2024-05-15",
    revealed: false,
  },
  {
    id: "s2",
    name: "DATABASE_URL",
    value: "postgresql://user:pass@localhost:5432/db",
    type: "TOKEN",
    env: "dev",
    tags: ["db"],
    group: "Database",
    updatedAt: "2024-05-10",
    revealed: false,
  },
  {
    id: "s3",
    name: "JWT_SECRET",
    value: "super_secret_jwt_key_32chars_long!",
    type: "PASSWORD",
    env: "all",
    tags: ["auth"],
    group: "Auth",
    updatedAt: "2024-04-20",
    revealed: false,
  },
  {
    id: "s4",
    name: "STRIPE_SECRET_KEY",
    value: "sk_live_abcdefg",
    type: "API_KEY",
    env: "prod",
    tags: ["payments"],
    group: "Payments",
    updatedAt: "2024-05-01",
    revealed: false,
  },
  {
    id: "s5",
    name: "SENDGRID_API_KEY",
    value: "SG.abcdef123456",
    type: "API_KEY",
    env: "staging",
    tags: ["email"],
    group: "Communication",
    updatedAt: "2024-03-30",
    revealed: false,
  },
];

const seedAudit: AuditEntry[] = [
  {
    id: "a1",
    action: "created",
    secretName: "OPENAI_API_KEY",
    user: "VOID User",
    ip: "192.168.1.1",
    timestamp: "2024-05-15 09:00",
  },
  {
    id: "a2",
    action: "viewed",
    secretName: "DATABASE_URL",
    user: "VOID User",
    ip: "192.168.1.1",
    timestamp: "2024-05-16 14:22",
  },
  {
    id: "a3",
    action: "copied",
    secretName: "JWT_SECRET",
    user: "VOID User",
    ip: "192.168.1.2",
    timestamp: "2024-05-17 11:05",
  },
  {
    id: "a4",
    action: "rotated",
    secretName: "STRIPE_SECRET_KEY",
    user: "VOID User",
    ip: "192.168.1.1",
    timestamp: "2024-05-18 08:45",
  },
];

interface SecretsState {
  secrets: Secret[];
  auditLog: AuditEntry[];
  groups: string[];
  selectedGroup: string;
  search: string;
  selected: string[];
  activeTab: "vault" | "audit";
  addSecret: (s: Omit<Secret, "id" | "updatedAt" | "revealed">) => void;
  updateSecret: (id: string, patch: Partial<Secret>) => void;
  removeSecret: (id: string) => void;
  toggleReveal: (id: string) => void;
  bulkDelete: () => void;
  bulkSetEnv: (env: SecretEnv) => void;
  toggleSelect: (id: string) => void;
  selectAll: () => void;
  clearSelected: () => void;
  setSearch: (s: string) => void;
  setSelectedGroup: (g: string) => void;
  rotateSecret: (id: string) => void;
  importEnv: (raw: string) => void;
  logAudit: (entry: Omit<AuditEntry, "id">) => void;
  setActiveTab: (tab: "vault" | "audit") => void;
}

export const useSecretsStore = create<SecretsState>()(
  persist(
    immer((set, _get) => ({
      secrets: seed,
      auditLog: seedAudit,
      groups: ["AI Services", "Database", "Auth", "Payments", "Communication"],
      selectedGroup: "all",
      search: "",
      selected: [],
      activeTab: "vault",

      addSecret: (s) =>
        set((st) => {
          st.secrets.push({
            ...s,
            id: crypto.randomUUID(),
            updatedAt: new Date().toISOString().split("T")[0],
            revealed: false,
          });
          st.groups = [...new Set([...st.groups, s.group])];
        }),
      updateSecret: (id, patch) =>
        set((st) => {
          const i = st.secrets.findIndex((x) => x.id === id);
          if (i >= 0) Object.assign(st.secrets[i], patch);
        }),
      removeSecret: (id) =>
        set((st) => {
          st.secrets = st.secrets.filter((x) => x.id !== id);
        }),
      toggleReveal: (id) =>
        set((st) => {
          const s = st.secrets.find((x) => x.id === id);
          if (s) s.revealed = !s.revealed;
        }),
      bulkDelete: () =>
        set((st) => {
          st.secrets = st.secrets.filter((x) => !st.selected.includes(x.id));
          st.selected = [];
        }),
      bulkSetEnv: (env) =>
        set((st) => {
          for (const s of st.secrets) {
            if (st.selected.includes(s.id)) s.env = env;
          }
        }),
      toggleSelect: (id) =>
        set((st) => {
          const i = st.selected.indexOf(id);
          if (i >= 0) st.selected.splice(i, 1);
          else st.selected.push(id);
        }),
      selectAll: () =>
        set((st) => {
          st.selected = st.secrets.map((s) => s.id);
        }),
      clearSelected: () =>
        set((st) => {
          st.selected = [];
        }),
      setSearch: (s) =>
        set((st) => {
          st.search = s;
        }),
      setSelectedGroup: (g) =>
        set((st) => {
          st.selectedGroup = g;
        }),
      rotateSecret: (id) =>
        set((st) => {
          const s = st.secrets.find((x) => x.id === id);
          if (!s) return;
          const chars =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
          s.value = Array.from(
            { length: 32 },
            () => chars[Math.floor(Math.random() * chars.length)],
          ).join("");
          s.updatedAt = new Date().toISOString().split("T")[0];
          st.auditLog.unshift({
            id: crypto.randomUUID(),
            action: "rotated",
            secretName: s.name,
            user: "VOID User",
            ip: "127.0.0.1",
            timestamp: new Date().toLocaleString(),
          });
        }),
      importEnv: (raw) =>
        set((st) => {
          const lines = raw
            .split("\n")
            .filter((l) => l.trim() && !l.startsWith("#"));
          for (const line of lines) {
            const [key, ...rest] = line.split("=");
            if (!key) return;
            const value = rest.join("=").trim();
            const existing = st.secrets.find((x) => x.name === key.trim());
            if (existing) existing.value = value;
            else
              st.secrets.push({
                id: crypto.randomUUID(),
                name: key.trim(),
                value,
                type: "OTHER",
                env: "dev",
                tags: [],
                group: "Imported",
                updatedAt: new Date().toISOString().split("T")[0],
                revealed: false,
              });
          }
          if (!st.groups.includes("Imported")) st.groups.push("Imported");
        }),
      logAudit: (entry) =>
        set((st) => {
          st.auditLog.unshift({ ...entry, id: crypto.randomUUID() });
        }),
      setActiveTab: (tab) =>
        set((st) => {
          st.activeTab = tab;
        }),
    })),
    { name: "void-secrets" },
  ),
);
