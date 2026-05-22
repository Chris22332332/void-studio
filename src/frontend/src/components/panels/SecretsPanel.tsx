import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type Secret,
  type SecretEnv,
  type SecretType,
  useSecretsStore,
} from "@/store/useSecretsStore";
import {
  Copy,
  Eye,
  EyeOff,
  FileInput,
  Lock,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Trash2,
} from "lucide-react";
import React, { useState } from "react";

const TYPE_STYLES: Record<SecretType, string> = {
  API_KEY: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
  PASSWORD: "border-red-500/40 text-red-400 bg-red-500/10",
  TOKEN: "border-purple-500/40 text-purple-400 bg-purple-500/10",
  CERTIFICATE: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  OTHER: "border-border text-muted-foreground bg-white/5",
};

const ENV_STYLES: Record<SecretEnv, string> = {
  dev: "border-green-500/40 text-green-400 bg-green-500/10",
  staging: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  prod: "border-red-500/40 text-red-400 bg-red-500/10",
  all: "border-blue-500/40 text-blue-400 bg-blue-500/10",
};

const AUDIT_COLORS: Record<string, string> = {
  created: "text-green-400",
  viewed: "text-blue-400",
  copied: "text-cyan-400",
  deleted: "text-red-400",
  rotated: "text-yellow-400",
};

function MaskValue({ value, revealed }: { value: string; revealed: boolean }) {
  if (revealed)
    return <span className="font-mono text-xs text-foreground">{value}</span>;
  return (
    <span className="font-mono text-xs tracking-widest text-muted-foreground">
      {"•".repeat(Math.min(value.length, 16))}
    </span>
  );
}

function ImportEnvModal({ onClose }: { onClose: () => void }) {
  const [raw, setRaw] = useState("");
  const [preview, setPreview] = useState<{ key: string; value: string }[]>([]);
  const { importEnv } = useSecretsStore();
  const parse = (text: string) => {
    const lines = text
      .split("\n")
      .filter((l) => l.trim() && !l.startsWith("#"));
    return lines
      .map((l) => {
        const [k, ...v] = l.split("=");
        return { key: k?.trim() ?? "", value: v.join("=").trim() };
      })
      .filter((x) => x.key);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-[500px] rounded-xl border border-border bg-[#0d0d14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-sm font-semibold">Import .env File</span>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            &times;
          </button>
        </div>
        <div className="p-4 space-y-3">
          <textarea
            value={raw}
            onChange={(e) => {
              setRaw(e.target.value);
              setPreview(parse(e.target.value));
            }}
            placeholder="Paste .env contents here...\nKEY=VALUE"
            data-ocid="secrets.import_env_textarea"
            className="h-40 w-full resize-none rounded-lg border border-border bg-[#0a0a12] p-3 font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
          />
          {preview.length > 0 && (
            <div className="rounded-lg border border-border bg-[#0a0a12] overflow-hidden">
              <div className="border-b border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                Preview ({preview.length} variables)
              </div>
              <div className="max-h-32 overflow-auto">
                {preview.map((p) => (
                  <div
                    key={p.key}
                    className="flex gap-2 px-3 py-1 text-xs border-b border-border/30 last:border-0"
                  >
                    <span className="font-mono text-cyan-300">{p.key}</span>
                    <span className="text-muted-foreground">=</span>
                    <span className="font-mono text-muted-foreground truncate">
                      {p.value.substring(0, 30)}
                      {p.value.length > 30 ? "..." : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-ocid="secrets.import_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              data-ocid="secrets.import_confirm_button"
              className="bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30"
              disabled={preview.length === 0}
              onClick={() => {
                importEnv(raw);
                onClose();
              }}
            >
              Import {preview.length > 0 ? `(${preview.length})` : ""}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddSecretModal({ onClose }: { onClose: () => void }) {
  const { addSecret, groups } = useSecretsStore();
  const [form, setForm] = useState({
    name: "",
    value: "",
    type: "API_KEY" as SecretType,
    env: "dev" as SecretEnv,
    tags: "",
    group: groups[0] ?? "",
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-[440px] rounded-xl border border-border bg-[#0d0d14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-sm font-semibold">Add Secret</span>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            &times;
          </button>
        </div>
        <div className="space-y-3 p-4">
          {(
            [
              ["Name", "name", "text", "SECRET_NAME"],
              ["Value", "value", "password", "Enter secret value"],
            ] as [string, string, string, string][]
          ).map(([label, key, type, ph]) => (
            <div key={key} className="space-y-1">
              <label
                htmlFor={`sf-${key}`}
                className="text-xs text-muted-foreground"
              >
                {label}
              </label>
              <Input
                id={`sf-${key}`}
                type={type}
                value={form[key as "name" | "value"]}
                onChange={(e) => set(key, e.target.value)}
                placeholder={ph}
                className="h-7 border-border bg-[#0a0a12] font-mono text-xs"
              />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="s-type" className="text-xs text-muted-foreground">
                Type
              </label>
              <select
                id="s-type"
                value={form.type}
                onChange={(e) => set("type", e.target.value)}
                className="h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs"
              >
                {["API_KEY", "PASSWORD", "TOKEN", "CERTIFICATE", "OTHER"].map(
                  (t) => (
                    <option key={t}>{t}</option>
                  ),
                )}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="s-env" className="text-xs text-muted-foreground">
                Environment
              </label>
              <select
                id="s-env"
                value={form.env}
                onChange={(e) => set("env", e.target.value)}
                className="h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs"
              >
                {["dev", "staging", "prod", "all"].map((e) => (
                  <option key={e}>{e}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <label htmlFor="s-group" className="text-xs text-muted-foreground">
              Group
            </label>
            <Input
              id="s-group"
              value={form.group}
              onChange={(e) => set("group", e.target.value)}
              className="h-7 border-border bg-[#0a0a12] text-xs"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-ocid="secrets.add_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              data-ocid="secrets.add_confirm_button"
              className="bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30"
              disabled={!form.name || !form.value}
              onClick={() => {
                addSecret({
                  name: form.name,
                  value: form.value,
                  type: form.type,
                  env: form.env,
                  tags: form.tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                  group: form.group,
                });
                onClose();
              }}
            >
              Add Secret
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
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
    logAudit,
  } = useSecretsStore();
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);

  const filtered = secrets.filter(
    (s) =>
      (selectedGroup === "all" || s.group === selectedGroup) &&
      (search === "" || s.name.toLowerCase().includes(search.toLowerCase())),
  );

  const copySecret = (s: Secret) => {
    navigator.clipboard.writeText(s.value);
    logAudit({
      action: "copied",
      secretName: s.name,
      user: "VOID User",
      ip: "127.0.0.1",
      timestamp: new Date().toLocaleString(),
    });
  };

  return (
    <>
      {showAdd && <AddSecretModal onClose={() => setShowAdd(false)} />}
      {showImport && <ImportEnvModal onClose={() => setShowImport(false)} />}
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2">
          <div className="relative flex-1">
            <Search
              size={12}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="secrets.search_input"
              placeholder="Search secrets..."
              className="h-7 border-border bg-[#0a0a12] pl-7 text-xs"
            />
          </div>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            data-ocid="secrets.group_select"
            className="h-7 rounded-md border border-border bg-[#0a0a12] px-2 text-xs"
          >
            <option value="all">All Groups</option>
            {groups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            data-ocid="secrets.import_button"
            onClick={() => setShowImport(true)}
            className="h-7 gap-1 text-xs"
          >
            <FileInput size={11} />
            Import .env
          </Button>
          <Button
            type="button"
            size="sm"
            data-ocid="secrets.add_secret_button"
            onClick={() => setShowAdd(true)}
            className="h-7 gap-1 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30"
          >
            <Plus size={11} />
            Add Secret
          </Button>
        </div>

        {selected.length > 0 && (
          <div className="flex items-center gap-2 border-b border-border bg-cyan-500/5 px-4 py-2">
            <span className="text-xs text-cyan-400">
              {selected.length} selected
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-6 text-xs"
              onClick={clearSelected}
            >
              Deselect
            </Button>
            <div className="ml-auto flex gap-2">
              <select
                onChange={(e) => bulkSetEnv(e.target.value as SecretEnv)}
                className="h-6 rounded border border-border bg-[#0a0a12] px-2 text-xs"
              >
                <option value="">Set env...</option>
                {(["dev", "staging", "prod", "all"] as SecretEnv[]).map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                data-ocid="secrets.bulk_delete_button"
                className="h-6 gap-1 text-xs text-destructive hover:text-destructive"
                onClick={bulkDelete}
              >
                <Trash2 size={10} />
                Delete
              </Button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-auto">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-[#0a0a12]">
              <tr className="border-b border-border">
                <th className="w-8 px-3 py-2">
                  <input
                    type="checkbox"
                    checked={
                      selected.length === secrets.length && secrets.length > 0
                    }
                    onChange={(e) =>
                      e.target.checked ? selectAll() : clearSelected()
                    }
                    className="accent-cyan-400"
                  />
                </th>
                <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                  Name
                </th>
                <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                  Value
                </th>
                <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                  Type
                </th>
                <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                  Env
                </th>
                <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                  Updated
                </th>
                <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                  Group
                </th>
                <th className="w-28 px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr
                  key={s.id}
                  data-ocid={`secrets.item.${i + 1}`}
                  className={`border-b border-border/30 transition-colors hover:bg-white/[0.02] ${
                    selected.includes(s.id) ? "bg-cyan-500/5" : ""
                  }`}
                >
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={selected.includes(s.id)}
                      onChange={() => toggleSelect(s.id)}
                      className="accent-cyan-400"
                    />
                  </td>
                  <td className="px-3 py-2 font-mono font-semibold text-foreground">
                    {s.name}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <MaskValue value={s.value} revealed={s.revealed} />
                      <button
                        type="button"
                        onClick={() => {
                          toggleReveal(s.id);
                          if (!s.revealed)
                            logAudit({
                              action: "viewed",
                              secretName: s.name,
                              user: "VOID User",
                              ip: "127.0.0.1",
                              timestamp: new Date().toLocaleString(),
                            });
                        }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {s.revealed ? <EyeOff size={11} /> : <Eye size={11} />}
                      </button>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] ${TYPE_STYLES[s.type]}`}
                    >
                      {s.type}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] ${ENV_STYLES[s.env]}`}
                    >
                      {s.env}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">
                    {s.updatedAt}
                  </td>
                  <td className="px-3 py-2 text-muted-foreground">{s.group}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="Copy"
                        onClick={() => copySecret(s)}
                        className="rounded p-1 text-muted-foreground hover:text-foreground"
                      >
                        <Copy size={11} />
                      </button>
                      <button
                        type="button"
                        title="Rotate"
                        onClick={() => rotateSecret(s.id)}
                        className="rounded p-1 text-muted-foreground hover:text-yellow-400"
                      >
                        <RefreshCw size={11} />
                      </button>
                      <button
                        type="button"
                        title="Delete"
                        onClick={() => removeSecret(s.id)}
                        data-ocid={`secrets.delete_button.${i + 1}`}
                        className="rounded p-1 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div
              data-ocid="secrets.empty_state"
              className="flex flex-col items-center justify-center gap-3 py-16"
            >
              <Lock size={32} className="text-muted-foreground/30" />
              <span className="text-sm text-muted-foreground">
                No secrets found
              </span>
              <Button
                type="button"
                size="sm"
                onClick={() => setShowAdd(true)}
                data-ocid="secrets.add_secret_empty_button"
                className="bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30"
              >
                <Plus size={11} className="mr-1" />
                Add your first secret
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function AuditTab() {
  const { auditLog } = useSecretsStore();
  return (
    <div className="p-4">
      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-[#0a0a12]">
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Action
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Secret
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                User
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                IP
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Timestamp
              </th>
            </tr>
          </thead>
          <tbody>
            {auditLog.map((entry, i) => (
              <tr
                key={entry.id}
                data-ocid={`secrets.audit.item.${i + 1}`}
                className="border-b border-border/30 hover:bg-white/[0.02]"
              >
                <td className="px-3 py-2">
                  <span
                    className={`font-semibold capitalize ${AUDIT_COLORS[entry.action] ?? "text-foreground"}`}
                  >
                    {entry.action}
                  </span>
                </td>
                <td className="px-3 py-2 font-mono">{entry.secretName}</td>
                <td className="px-3 py-2 text-muted-foreground">
                  {entry.user}
                </td>
                <td className="px-3 py-2 font-mono text-muted-foreground">
                  {entry.ip}
                </td>
                <td className="px-3 py-2 text-muted-foreground">
                  {entry.timestamp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SecretsPanel() {
  const { activeTab, setActiveTab } = useSecretsStore();
  return (
    <div className="flex h-full flex-col bg-[#0d0d14]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Shield size={14} className="text-cyan-400" />
        <span className="text-sm font-semibold">Secrets Vault</span>
        <Badge
          variant="outline"
          className="ml-2 border-green-500/40 text-[10px] text-green-400"
        >
          <Lock size={8} className="mr-1" />
          Encrypted locally
        </Badge>
      </div>
      <div className="flex border-b border-border">
        {(["vault", "audit"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            data-ocid={`secrets.${tab}_tab`}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs capitalize transition-colors border-b-2 ${
              activeTab === tab
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "vault" ? "Vault" : "Audit Log"}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-hidden">
        {activeTab === "vault" ? <VaultTab /> : <AuditTab />}
      </div>
    </div>
  );
}

export default SecretsPanel;
