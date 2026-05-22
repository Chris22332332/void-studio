import { t as create, w as persist, v as immer, j as jsxRuntimeExports, L as Lock, r as reactExports, S as Search } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { I as Input } from "./input-C3PVuk6O.js";
import { S as Shield } from "./shield-gByyzLt1.js";
import { F as FileInput } from "./file-input-C3h3Eh5x.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import { a as EyeOff, E as Eye } from "./eye-DnJXa-r9.js";
import { C as Copy } from "./copy-B47Ff66O.js";
import { R as RefreshCw } from "./refresh-cw-Do_3KYVt.js";
const seed = [
  {
    id: "s1",
    name: "OPENAI_API_KEY",
    value: "sk-proj-abc123def456",
    type: "API_KEY",
    env: "prod",
    tags: ["ai", "openai"],
    group: "AI Services",
    updatedAt: "2024-05-15",
    revealed: false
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
    revealed: false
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
    revealed: false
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
    revealed: false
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
    revealed: false
  }
];
const seedAudit = [
  {
    id: "a1",
    action: "created",
    secretName: "OPENAI_API_KEY",
    user: "VOID User",
    ip: "192.168.1.1",
    timestamp: "2024-05-15 09:00"
  },
  {
    id: "a2",
    action: "viewed",
    secretName: "DATABASE_URL",
    user: "VOID User",
    ip: "192.168.1.1",
    timestamp: "2024-05-16 14:22"
  },
  {
    id: "a3",
    action: "copied",
    secretName: "JWT_SECRET",
    user: "VOID User",
    ip: "192.168.1.2",
    timestamp: "2024-05-17 11:05"
  },
  {
    id: "a4",
    action: "rotated",
    secretName: "STRIPE_SECRET_KEY",
    user: "VOID User",
    ip: "192.168.1.1",
    timestamp: "2024-05-18 08:45"
  }
];
const useSecretsStore = create()(
  persist(
    immer((set, _get) => ({
      secrets: seed,
      auditLog: seedAudit,
      groups: ["AI Services", "Database", "Auth", "Payments", "Communication"],
      selectedGroup: "all",
      search: "",
      selected: [],
      activeTab: "vault",
      addSecret: (s) => set((st) => {
        st.secrets.push({
          ...s,
          id: crypto.randomUUID(),
          updatedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
          revealed: false
        });
        st.groups = [.../* @__PURE__ */ new Set([...st.groups, s.group])];
      }),
      updateSecret: (id, patch) => set((st) => {
        const i = st.secrets.findIndex((x) => x.id === id);
        if (i >= 0) Object.assign(st.secrets[i], patch);
      }),
      removeSecret: (id) => set((st) => {
        st.secrets = st.secrets.filter((x) => x.id !== id);
      }),
      toggleReveal: (id) => set((st) => {
        const s = st.secrets.find((x) => x.id === id);
        if (s) s.revealed = !s.revealed;
      }),
      bulkDelete: () => set((st) => {
        st.secrets = st.secrets.filter((x) => !st.selected.includes(x.id));
        st.selected = [];
      }),
      bulkSetEnv: (env) => set((st) => {
        for (const s of st.secrets) {
          if (st.selected.includes(s.id)) s.env = env;
        }
      }),
      toggleSelect: (id) => set((st) => {
        const i = st.selected.indexOf(id);
        if (i >= 0) st.selected.splice(i, 1);
        else st.selected.push(id);
      }),
      selectAll: () => set((st) => {
        st.selected = st.secrets.map((s) => s.id);
      }),
      clearSelected: () => set((st) => {
        st.selected = [];
      }),
      setSearch: (s) => set((st) => {
        st.search = s;
      }),
      setSelectedGroup: (g) => set((st) => {
        st.selectedGroup = g;
      }),
      rotateSecret: (id) => set((st) => {
        const s = st.secrets.find((x) => x.id === id);
        if (!s) return;
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        s.value = Array.from(
          { length: 32 },
          () => chars[Math.floor(Math.random() * chars.length)]
        ).join("");
        s.updatedAt = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        st.auditLog.unshift({
          id: crypto.randomUUID(),
          action: "rotated",
          secretName: s.name,
          user: "VOID User",
          ip: "127.0.0.1",
          timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
        });
      }),
      importEnv: (raw) => set((st) => {
        const lines = raw.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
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
              updatedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
              revealed: false
            });
        }
        if (!st.groups.includes("Imported")) st.groups.push("Imported");
      }),
      logAudit: (entry) => set((st) => {
        st.auditLog.unshift({ ...entry, id: crypto.randomUUID() });
      }),
      setActiveTab: (tab) => set((st) => {
        st.activeTab = tab;
      })
    })),
    { name: "void-secrets" }
  )
);
const TYPE_STYLES = {
  API_KEY: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
  PASSWORD: "border-red-500/40 text-red-400 bg-red-500/10",
  TOKEN: "border-purple-500/40 text-purple-400 bg-purple-500/10",
  CERTIFICATE: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  OTHER: "border-border text-muted-foreground bg-white/5"
};
const ENV_STYLES = {
  dev: "border-green-500/40 text-green-400 bg-green-500/10",
  staging: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  prod: "border-red-500/40 text-red-400 bg-red-500/10",
  all: "border-blue-500/40 text-blue-400 bg-blue-500/10"
};
const AUDIT_COLORS = {
  created: "text-green-400",
  viewed: "text-blue-400",
  copied: "text-cyan-400",
  deleted: "text-red-400",
  rotated: "text-yellow-400"
};
function MaskValue({ value, revealed }) {
  if (revealed)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-foreground", children: value });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs tracking-widest text-muted-foreground", children: "•".repeat(Math.min(value.length, 16)) });
}
function ImportEnvModal({ onClose }) {
  const [raw, setRaw] = reactExports.useState("");
  const [preview, setPreview] = reactExports.useState([]);
  const { importEnv } = useSecretsStore();
  const parse = (text) => {
    const lines = text.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
    return lines.map((l) => {
      const [k, ...v] = l.split("=");
      return { key: (k == null ? void 0 : k.trim()) ?? "", value: v.join("=").trim() };
    }).filter((x) => x.key);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[500px] rounded-xl border border-border bg-[#0d0d14] shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Import .env File" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "text-muted-foreground hover:text-foreground",
          children: "×"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: raw,
          onChange: (e) => {
            setRaw(e.target.value);
            setPreview(parse(e.target.value));
          },
          placeholder: "Paste .env contents here...\\nKEY=VALUE",
          "data-ocid": "secrets.import_env_textarea",
          className: "h-40 w-full resize-none rounded-lg border border-border bg-[#0a0a12] p-3 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
        }
      ),
      preview.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[#0a0a12] overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground", children: [
          "Preview (",
          preview.length,
          " variables)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-32 overflow-auto", children: preview.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-2 px-3 py-1 text-xs border-b border-border/30 last:border-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-cyan-300", children: p.key }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "=" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-muted-foreground truncate", children: [
                p.value.substring(0, 30),
                p.value.length > 30 ? "..." : ""
              ] })
            ]
          },
          p.key
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: onClose,
            "data-ocid": "secrets.import_cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            "data-ocid": "secrets.import_confirm_button",
            className: "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30",
            disabled: preview.length === 0,
            onClick: () => {
              importEnv(raw);
              onClose();
            },
            children: [
              "Import ",
              preview.length > 0 ? `(${preview.length})` : ""
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function AddSecretModal({ onClose }) {
  const { addSecret, groups } = useSecretsStore();
  const [form, setForm] = reactExports.useState({
    name: "",
    value: "",
    type: "API_KEY",
    env: "dev",
    tags: "",
    group: groups[0] ?? ""
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[440px] rounded-xl border border-border bg-[#0d0d14] shadow-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Add Secret" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "text-muted-foreground hover:text-foreground",
          children: "×"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 p-4", children: [
      [
        ["Name", "name", "text", "SECRET_NAME"],
        ["Value", "value", "password", "Enter secret value"]
      ].map(([label, key, type, ph]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: `sf-${key}`,
            className: "text-xs text-muted-foreground",
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: `sf-${key}`,
            type,
            value: form[key],
            onChange: (e) => set(key, e.target.value),
            placeholder: ph,
            className: "h-7 border-border bg-[#0a0a12] font-mono text-xs"
          }
        )
      ] }, key)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "s-type", className: "text-xs text-muted-foreground", children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "s-type",
              value: form.type,
              onChange: (e) => set("type", e.target.value),
              className: "h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs",
              children: ["API_KEY", "PASSWORD", "TOKEN", "CERTIFICATE", "OTHER"].map(
                (t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: t }, t)
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "s-env", className: "text-xs text-muted-foreground", children: "Environment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "s-env",
              value: form.env,
              onChange: (e) => set("env", e.target.value),
              className: "h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs",
              children: ["dev", "staging", "prod", "all"].map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: e }, e))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "s-group", className: "text-xs text-muted-foreground", children: "Group" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "s-group",
            value: form.group,
            onChange: (e) => set("group", e.target.value),
            className: "h-7 border-border bg-[#0a0a12] text-xs"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: onClose,
            "data-ocid": "secrets.add_cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            "data-ocid": "secrets.add_confirm_button",
            className: "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30",
            disabled: !form.name || !form.value,
            onClick: () => {
              addSecret({
                name: form.name,
                value: form.value,
                type: form.type,
                env: form.env,
                tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
                group: form.group
              });
              onClose();
            },
            children: "Add Secret"
          }
        )
      ] })
    ] })
  ] }) });
}
function VaultTab() {
  const {
    secrets,
    search,
    selectedGroup,
    selected,
    groups,
    setSearch,
    setSelectedGroup,
    toggleReveal,
    toggleSelect,
    selectAll,
    clearSelected,
    bulkDelete,
    bulkSetEnv,
    removeSecret,
    rotateSecret,
    logAudit
  } = useSecretsStore();
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [showImport, setShowImport] = reactExports.useState(false);
  const filtered = secrets.filter(
    (s) => (selectedGroup === "all" || s.group === selectedGroup) && (search === "" || s.name.toLowerCase().includes(search.toLowerCase()))
  );
  const copySecret = (s) => {
    navigator.clipboard.writeText(s.value);
    logAudit({
      action: "copied",
      secretName: s.name,
      user: "VOID User",
      ip: "127.0.0.1",
      timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsx(AddSecretModal, { onClose: () => setShowAdd(false) }),
    showImport && /* @__PURE__ */ jsxRuntimeExports.jsx(ImportEnvModal, { onClose: () => setShowImport(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 12,
              className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: search,
              onChange: (e) => setSearch(e.target.value),
              "data-ocid": "secrets.search_input",
              placeholder: "Search secrets...",
              className: "h-7 border-border bg-[#0a0a12] pl-7 text-xs"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: selectedGroup,
            onChange: (e) => setSelectedGroup(e.target.value),
            "data-ocid": "secrets.group_select",
            className: "h-7 rounded-md border border-border bg-[#0a0a12] px-2 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Groups" }),
              groups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: g, children: g }, g))
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            "data-ocid": "secrets.import_button",
            onClick: () => setShowImport(true),
            className: "h-7 gap-1 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { size: 11 }),
              "Import .env"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            "data-ocid": "secrets.add_secret_button",
            onClick: () => setShowAdd(true),
            className: "h-7 gap-1 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11 }),
              "Add Secret"
            ]
          }
        )
      ] }),
      selected.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border bg-cyan-500/5 px-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-cyan-400", children: [
          selected.length,
          " selected"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            className: "h-6 text-xs",
            onClick: clearSelected,
            children: "Deselect"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              onChange: (e) => bulkSetEnv(e.target.value),
              className: "h-6 rounded border border-border bg-[#0a0a12] px-2 text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Set env..." }),
                ["dev", "staging", "prod", "all"].map((e) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: e, children: e }, e))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              "data-ocid": "secrets.bulk_delete_button",
              className: "h-6 gap-1 text-xs text-destructive hover:text-destructive",
              onClick: bulkDelete,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 10 }),
                "Delete"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-[#0a0a12]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-8 px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: selected.length === secrets.length && secrets.length > 0,
                onChange: (e) => e.target.checked ? selectAll() : clearSelected(),
                className: "accent-cyan-400"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Value" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Env" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Updated" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Group" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-28 px-3 py-2" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `secrets.item.${i + 1}`,
              className: `border-b border-border/30 transition-colors hover:bg-white/[0.02] ${selected.includes(s.id) ? "bg-cyan-500/5" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: selected.includes(s.id),
                    onChange: () => toggleSelect(s.id),
                    className: "accent-cyan-400"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono font-semibold text-foreground", children: s.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MaskValue, { value: s.value, revealed: s.revealed }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        toggleReveal(s.id);
                        if (!s.revealed)
                          logAudit({
                            action: "viewed",
                            secretName: s.name,
                            user: "VOID User",
                            ip: "127.0.0.1",
                            timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
                          });
                      },
                      className: "text-muted-foreground hover:text-foreground",
                      children: s.revealed ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 11 })
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `rounded border px-1.5 py-0.5 text-[10px] ${TYPE_STYLES[s.type]}`,
                    children: s.type
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `rounded border px-1.5 py-0.5 text-[10px] ${ENV_STYLES[s.env]}`,
                    children: s.env
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: s.updatedAt }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: s.group }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      title: "Copy",
                      onClick: () => copySecret(s),
                      className: "rounded p-1 text-muted-foreground hover:text-foreground",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 11 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      title: "Rotate",
                      onClick: () => rotateSecret(s.id),
                      className: "rounded p-1 text-muted-foreground hover:text-yellow-400",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      title: "Delete",
                      onClick: () => removeSecret(s.id),
                      "data-ocid": `secrets.delete_button.${i + 1}`,
                      className: "rounded p-1 text-muted-foreground hover:text-destructive",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 11 })
                    }
                  )
                ] }) })
              ]
            },
            s.id
          )) })
        ] }),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "secrets.empty_state",
            className: "flex flex-col items-center justify-center gap-3 py-16",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 32, className: "text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "No secrets found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  onClick: () => setShowAdd(true),
                  "data-ocid": "secrets.add_secret_empty_button",
                  className: "bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11, className: "mr-1" }),
                    "Add your first secret"
                  ]
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
}
function AuditTab() {
  const { auditLog } = useSecretsStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-[#0a0a12]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Action" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Secret" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "User" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "IP" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Timestamp" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: auditLog.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        "data-ocid": `secrets.audit.item.${i + 1}`,
        className: "border-b border-border/30 hover:bg-white/[0.02]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `font-semibold capitalize ${AUDIT_COLORS[entry.action] ?? "text-foreground"}`,
              children: entry.action
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono", children: entry.secretName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: entry.user }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono text-muted-foreground", children: entry.ip }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-muted-foreground", children: entry.timestamp })
        ]
      },
      entry.id
    )) })
  ] }) }) });
}
function SecretsPanel() {
  const { activeTab, setActiveTab } = useSecretsStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col bg-[#0d0d14]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Secrets Vault" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "outline",
          className: "ml-2 border-green-500/40 text-[10px] text-green-400",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 8, className: "mr-1" }),
            "Encrypted locally"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border", children: ["vault", "audit"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `secrets.${tab}_tab`,
        onClick: () => setActiveTab(tab),
        className: `px-4 py-2 text-xs capitalize transition-colors border-b-2 ${activeTab === tab ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        children: tab === "vault" ? "Vault" : "Audit Log"
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden", children: activeTab === "vault" ? /* @__PURE__ */ jsxRuntimeExports.jsx(VaultTab, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(AuditTab, {}) })
  ] });
}
export {
  SecretsPanel,
  SecretsPanel as default
};
