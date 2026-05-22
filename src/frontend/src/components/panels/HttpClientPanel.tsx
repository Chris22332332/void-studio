import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  type AuthType,
  type BodyType,
  type Collection,
  type Environment,
  type HistoryEntry,
  type HttpMethod,
  type HttpRequest,
  type HttpResponse,
  type KeyValuePair,
  type TimelineEntry,
  useHttpClientStore,
} from "@/store/useHttpClientStore";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Download,
  FilePlus,
  Folder,
  FolderPlus,
  Globe,
  History,
  Layers,
  Loader2,
  Plus,
  Send,
  Settings2,
  Square,
  Trash2,
  XCircle,
  Zap,
} from "lucide-react";
import React, { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Method Color ─────────────────────────────────────────────────────────────
const METHOD_COLORS: Record<HttpMethod, string> = {
  GET: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  POST: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  PUT: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  PATCH: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  DELETE: "text-red-400 bg-red-400/10 border-red-400/30",
  HEAD: "text-purple-400 bg-purple-400/10 border-purple-400/30",
  OPTIONS: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
};

const HTTP_METHODS: HttpMethod[] = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
];

function statusColor(code: number) {
  if (code >= 500) return "text-red-400";
  if (code >= 400) return "text-orange-400";
  if (code >= 300) return "text-yellow-400";
  if (code >= 200) return "text-emerald-400";
  return "text-muted-foreground";
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

// ─── Key-Value Table ──────────────────────────────────────────────────────────
function KvTable({
  rows,
  onChange,
  onAdd,
  onRemove,
  placeholder = "Key",
}: {
  rows: KeyValuePair[];
  onChange: (
    id: string,
    field: "key" | "value" | "enabled",
    val: string | boolean,
  ) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      {rows.map((row, i) => (
        <div key={row.id} className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={row.enabled}
            onChange={(e) => onChange(row.id, "enabled", e.target.checked)}
            className="h-3.5 w-3.5 flex-shrink-0 accent-cyan-400"
            data-ocid={`http.kv_checkbox.${i + 1}`}
          />
          <Input
            value={row.key}
            onChange={(e) => onChange(row.id, "key", e.target.value)}
            placeholder={placeholder}
            className="h-7 flex-1 bg-background/60 text-xs border-border/50"
          />
          <Input
            value={row.value}
            onChange={(e) => onChange(row.id, "value", e.target.value)}
            placeholder="Value"
            className="h-7 flex-1 bg-background/60 text-xs border-border/50"
          />
          <button
            type="button"
            onClick={() => onRemove(row.id)}
            className="p-1 text-muted-foreground hover:text-red-400 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={onAdd}
        className="flex items-center gap-1.5 text-xs text-cyan-400/70 hover:text-cyan-400 transition-colors mt-1 self-start"
        data-ocid="http.kv_add_button"
      >
        <Plus size={13} /> Add Row
      </button>
    </div>
  );
}

// ─── JSON Highlighter ─────────────────────────────────────────────────────────
function JsonHighlight({ json }: { json: string }) {
  const lines = json.split("\n");
  return (
    <pre className="text-xs font-mono leading-5 whitespace-pre-wrap break-words">
      {lines.map((line, i) => {
        const highlighted = line
          .replace(/("[^"]*")(?=\s*:)/g, '<span class="text-sky-300">$1</span>')
          .replace(
            /:\s*("[^"]*")/g,
            ': <span class="text-emerald-300">$1</span>',
          )
          .replace(
            /:\s*(\d+\.?\d*)/g,
            ': <span class="text-amber-300">$1</span>',
          )
          .replace(
            /:\s*(true|false)/g,
            ': <span class="text-purple-300">$1</span>',
          )
          .replace(/:\s*(null)/g, ': <span class="text-red-300">$1</span>');
        return (
          <div key={`json-${i}-${line.length}`} className="flex">
            <span className="w-8 flex-shrink-0 select-none text-right pr-3 text-muted-foreground/40 text-[10px] leading-5">
              {i + 1}
            </span>
            <span
              className="text-foreground/80"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional JSON syntax highlight
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          </div>
        );
      })}
    </pre>
  );
}

// ─── Timeline Bar ─────────────────────────────────────────────────────────────
function TimelineView({ timeline }: { timeline: TimelineEntry[] }) {
  const total = timeline.reduce((a, b) => a + b.duration, 0);
  const colors = [
    "bg-purple-400",
    "bg-blue-400",
    "bg-cyan-400",
    "bg-green-400",
    "bg-amber-400",
    "bg-emerald-400",
  ];
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex h-4 w-full rounded overflow-hidden gap-px">
        {timeline.map((t, i) => (
          <div
            key={t.phase}
            title={`${t.phase}: ${t.duration}ms`}
            style={{ width: `${(t.duration / total) * 100}%` }}
            className={`${colors[i % colors.length]} transition-all`}
          />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {timeline.map((t, i) => (
          <div key={t.phase} className="flex items-center gap-3">
            <div
              className={`h-2.5 w-2.5 rounded-sm flex-shrink-0 ${colors[i % colors.length]}`}
            />
            <span className="flex-1 text-xs text-foreground">{t.phase}</span>
            <span className="text-xs text-muted-foreground font-mono">
              {t.duration}ms
            </span>
            <div className="w-32 h-1.5 bg-muted rounded overflow-hidden">
              <div
                className={`h-full rounded ${colors[i % colors.length]}`}
                style={{ width: `${(t.duration / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-muted-foreground border-t border-border/50 pt-2 mt-1">
        <span>Total</span>
        <span className="font-mono text-foreground">{total}ms</span>
      </div>
    </div>
  );
}

// ─── Collections Sidebar ──────────────────────────────────────────────────────
function CollectionsSidebar() {
  const store = useHttpClientStore();
  const {
    collections,
    requests,
    activeRequestId,
    expandedCollections,
    expandedFolders,
  } = store;

  const renderRequest = (reqId: string, depth = 1) => {
    const req = requests[reqId];
    if (!req) return null;
    const isActive = activeRequestId === reqId;
    return (
      <button
        key={reqId}
        type="button"
        onClick={() => store.setActiveRequest(reqId)}
        data-ocid="http.request_item"
        style={{ paddingLeft: `${depth * 16}px` }}
        className={`flex w-full items-center gap-2 py-1 pr-2 text-xs rounded transition-colors ${
          isActive
            ? "bg-cyan-400/10 text-cyan-400"
            : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
        }`}
      >
        <span
          className={`text-[10px] font-bold w-10 flex-shrink-0 ${METHOD_COLORS[req.method].split(" ")[0]}`}
        >
          {req.method}
        </span>
        <span className="truncate">{req.name}</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/50">
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
          Collections
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            title="New Collection"
            onClick={() => store.addCollection()}
            className="p-1 text-muted-foreground hover:text-cyan-400 transition-colors"
          >
            <Plus size={13} />
          </button>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="py-1">
          {collections.map((col) => (
            <div key={col.id}>
              <button
                type="button"
                onClick={() => store.toggleCollection(col.id)}
                data-ocid="http.collection_toggle"
                className="flex w-full items-center gap-2 px-2 py-1.5 text-xs font-medium text-foreground hover:bg-muted/30 transition-colors"
              >
                <span
                  className="h-2 w-2 rounded-full flex-shrink-0"
                  style={{ background: col.color }}
                />
                {expandedCollections.has(col.id) ? (
                  <ChevronDown size={12} />
                ) : (
                  <ChevronRight size={12} />
                )}
                <span className="flex-1 truncate text-left">{col.name}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    store.addRequest(col.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-cyan-400"
                  title="Add Request"
                >
                  <FilePlus size={11} />
                </button>
              </button>
              {expandedCollections.has(col.id) && (
                <div>
                  {col.folders.map((folder) => (
                    <div key={folder.id}>
                      <button
                        type="button"
                        onClick={() => store.toggleFolder(folder.id)}
                        className="flex w-full items-center gap-1.5 pl-4 pr-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-colors"
                      >
                        <Folder size={11} />
                        {expandedFolders.has(folder.id) ? (
                          <ChevronDown size={11} />
                        ) : (
                          <ChevronRight size={11} />
                        )}
                        <span className="flex-1 truncate text-left">
                          {folder.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground/60">
                          {folder.requestIds.length}
                        </span>
                      </button>
                      {expandedFolders.has(folder.id) &&
                        folder.requestIds.map((rid) => renderRequest(rid, 2))}
                    </div>
                  ))}
                  {col.requestIds.map((rid) => renderRequest(rid, 1))}
                  <button
                    type="button"
                    onClick={() => store.addRequest(col.id)}
                    className="flex w-full items-center gap-1.5 pl-6 pr-2 py-1 text-xs text-muted-foreground/50 hover:text-cyan-400 transition-colors"
                  >
                    <Plus size={11} /> New Request
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

// ─── History Sidebar ──────────────────────────────────────────────────────────
function HistorySidebar() {
  const { history, loadFromHistory } = useHttpClientStore();

  if (history.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground px-4"
        data-ocid="http.history_empty_state"
      >
        <Clock size={28} className="opacity-30" />
        <p className="text-xs text-center">
          No requests yet. Send a request to see history.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-border/50">
        <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
          History
        </span>
        <span className="ml-2 text-[10px] text-muted-foreground">
          {history.length} / 50
        </span>
      </div>
      <ScrollArea className="flex-1">
        <div className="py-1">
          {history.map((entry: HistoryEntry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => loadFromHistory(entry)}
              data-ocid="http.history_item"
              className="flex w-full flex-col gap-0.5 px-3 py-2 text-xs hover:bg-muted/30 transition-colors border-b border-border/20 last:border-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`font-bold text-[10px] ${METHOD_COLORS[entry.request.method].split(" ")[0]}`}
                >
                  {entry.request.method}
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold ${statusColor(entry.response.status)}`}
                >
                  {entry.response.status}
                </span>
                <span className="text-muted-foreground text-[10px] ml-auto">
                  {entry.response.time}ms
                </span>
              </div>
              <span className="text-left truncate text-muted-foreground">
                {entry.request.url}
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

// ─── Environment Bar ──────────────────────────────────────────────────────────
function EnvironmentBar() {
  const { environments, activeEnvironmentId, setActiveEnvironment } =
    useHttpClientStore();
  const [showEditor, setShowEditor] = useState(false);
  const activeEnv = environments.find(
    (e: Environment) => e.id === activeEnvironmentId,
  );

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/50 bg-card/30">
      <Globe size={13} className="text-muted-foreground flex-shrink-0" />
      <select
        value={activeEnvironmentId ?? ""}
        onChange={(e) => setActiveEnvironment(e.target.value || null)}
        className="flex-1 bg-transparent text-xs text-foreground border-none outline-none cursor-pointer"
        data-ocid="http.environment_select"
      >
        <option value="">No Environment</option>
        {environments.map((env: Environment) => (
          <option key={env.id} value={env.id}>
            {env.name}
          </option>
        ))}
      </select>
      {activeEnv && (
        <Badge
          variant="outline"
          className="text-[10px] h-4 px-1.5 border-cyan-400/30 text-cyan-400"
        >
          {activeEnv.variables.filter((v: KeyValuePair) => v.enabled).length}{" "}
          vars
        </Badge>
      )}
      <button
        type="button"
        onClick={() => setShowEditor((v) => !v)}
        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
        data-ocid="http.env_editor_toggle"
      >
        <Settings2 size={13} />
      </button>
      {showEditor && activeEnv && (
        <EnvEditor env={activeEnv} onClose={() => setShowEditor(false)} />
      )}
    </div>
  );
}

function EnvEditor({
  env,
  onClose,
}: { env: Environment; onClose: () => void }) {
  const { updateEnvironmentVar, addEnvironmentVar, deleteEnvironmentVar } =
    useHttpClientStore();
  return (
    <div
      className="absolute top-12 right-4 z-50 w-[500px] bg-card border border-border rounded-lg shadow-2xl shadow-black/50 p-4"
      data-ocid="http.env_editor"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-foreground">
          {env.name}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground"
        >
          <XCircle size={15} />
        </button>
      </div>
      <div className="grid grid-cols-[1fr_1fr_24px] gap-1 mb-2">
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
          Variable
        </span>
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
          Current Value
        </span>
        <span />
      </div>
      <ScrollArea className="max-h-64">
        {env.variables.map((v: KeyValuePair) => (
          <div key={v.id} className="grid grid-cols-[1fr_1fr_24px] gap-1 mb-1">
            <Input
              value={v.key}
              onChange={(e) =>
                updateEnvironmentVar(env.id, v.id, { key: e.target.value })
              }
              placeholder="variable"
              className="h-7 text-xs bg-background/60 border-border/50"
            />
            <Input
              value={v.value}
              onChange={(e) =>
                updateEnvironmentVar(env.id, v.id, { value: e.target.value })
              }
              placeholder="value"
              className="h-7 text-xs bg-background/60 border-border/50"
            />
            <button
              type="button"
              onClick={() => deleteEnvironmentVar(env.id, v.id)}
              className="flex items-center justify-center text-muted-foreground hover:text-red-400 transition-colors"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </ScrollArea>
      <button
        type="button"
        onClick={() => addEnvironmentVar(env.id)}
        className="mt-2 flex items-center gap-1.5 text-xs text-cyan-400/70 hover:text-cyan-400 transition-colors"
      >
        <Plus size={12} /> Add Variable
      </button>
    </div>
  );
}

// ─── Request Builder ──────────────────────────────────────────────────────────
function RequestBuilder({ req }: { req: HttpRequest }) {
  const store = useHttpClientStore();
  const [showMethodMenu, setShowMethodMenu] = useState(false);
  const { requestTab, isLoading } = store;

  const update = useCallback(
    (patch: Partial<HttpRequest>) => store.updateRequest(req.id, patch),
    [req.id, store],
  );

  const makeId = () => Math.random().toString(36).slice(2, 10);

  return (
    <div className="flex flex-col h-full">
      {/* URL Bar */}
      <div className="flex items-center gap-2 p-3 border-b border-border/50">
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMethodMenu((v) => !v)}
            data-ocid="http.method_selector"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-bold transition-colors ${METHOD_COLORS[req.method]}`}
          >
            {req.method}
            <ChevronDown size={12} />
          </button>
          {showMethodMenu && (
            <div className="absolute top-full left-0 mt-1 z-50 bg-card border border-border rounded-lg shadow-2xl overflow-hidden w-36">
              {HTTP_METHODS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    update({ method: m });
                    setShowMethodMenu(false);
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-1.5 text-xs font-bold hover:bg-muted/30 transition-colors ${
                    METHOD_COLORS[m].split(" ")[0]
                  } ${req.method === m ? "bg-muted/30" : ""}`}
                >
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>
        <Input
          value={req.url}
          onChange={(e) => update({ url: e.target.value })}
          placeholder="{{baseUrl}}/endpoint"
          data-ocid="http.url_input"
          className="flex-1 font-mono text-xs h-9 bg-background/60 border-border/60 focus:border-cyan-400/50"
        />
        <Button
          type="button"
          onClick={() =>
            isLoading ? store.cancelRequest() : store.sendRequest(req.id)
          }
          data-ocid={isLoading ? "http.cancel_button" : "http.send_button"}
          className={`h-9 px-5 gap-2 text-xs font-semibold transition-all ${
            isLoading
              ? "bg-red-500/20 text-red-400 border border-red-500/40 hover:bg-red-500/30"
              : "bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_12px_rgba(6,182,212,0.4)]"
          }`}
        >
          {isLoading ? (
            <>
              <Square size={13} /> Cancel
            </>
          ) : (
            <>
              <Send size={13} /> Send
            </>
          )}
        </Button>
      </div>

      {/* Request Tabs */}
      <div className="flex border-b border-border/50 bg-card/20">
        {(
          ["params", "headers", "body", "auth", "pre-request", "tests"] as const
        ).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => store.setRequestTab(tab)}
            data-ocid={`http.req_tab_${tab}`}
            className={`px-4 py-2 text-xs capitalize transition-colors border-b-2 ${
              requestTab === tab
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "pre-request"
              ? "Pre-request"
              : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          {requestTab === "params" && (
            <KvTable
              rows={req.params}
              onAdd={() =>
                update({
                  params: [
                    ...req.params,
                    { id: makeId(), key: "", value: "", enabled: true },
                  ],
                })
              }
              onRemove={(id) =>
                update({ params: req.params.filter((p) => p.id !== id) })
              }
              onChange={(id, field, val) =>
                update({
                  params: req.params.map((p) =>
                    p.id === id ? { ...p, [field]: val } : p,
                  ),
                })
              }
              placeholder="Parameter"
            />
          )}

          {requestTab === "headers" && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <select
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const preset = e.target.value;
                    const presets: Record<string, KeyValuePair[]> = {
                      json: [
                        {
                          id: makeId(),
                          key: "Content-Type",
                          value: "application/json",
                          enabled: true,
                        },
                        {
                          id: makeId(),
                          key: "Accept",
                          value: "application/json",
                          enabled: true,
                        },
                      ],
                      xml: [
                        {
                          id: makeId(),
                          key: "Content-Type",
                          value: "application/xml",
                          enabled: true,
                        },
                      ],
                      form: [
                        {
                          id: makeId(),
                          key: "Content-Type",
                          value: "application/x-www-form-urlencoded",
                          enabled: true,
                        },
                      ],
                    };
                    if (presets[preset])
                      update({ headers: [...req.headers, ...presets[preset]] });
                    e.target.value = "";
                  }}
                  className="text-xs bg-card border border-border rounded px-2 py-1 text-muted-foreground"
                  data-ocid="http.headers_preset_select"
                >
                  <option value="">+ Preset</option>
                  <option value="json">JSON</option>
                  <option value="xml">XML</option>
                  <option value="form">Form</option>
                </select>
              </div>
              <KvTable
                rows={req.headers}
                onAdd={() =>
                  update({
                    headers: [
                      ...req.headers,
                      { id: makeId(), key: "", value: "", enabled: true },
                    ],
                  })
                }
                onRemove={(id) =>
                  update({ headers: req.headers.filter((h) => h.id !== id) })
                }
                onChange={(id, field, val) =>
                  update({
                    headers: req.headers.map((h) =>
                      h.id === id ? { ...h, [field]: val } : h,
                    ),
                  })
                }
                placeholder="Header Name"
              />
            </div>
          )}

          {requestTab === "body" && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "none",
                    "json",
                    "xml",
                    "text",
                    "html",
                    "form-data",
                    "urlencoded",
                  ] as BodyType[]
                ).map((bt) => (
                  <button
                    key={bt}
                    type="button"
                    onClick={() => update({ bodyType: bt })}
                    data-ocid={`http.body_type_${bt}`}
                    className={`px-2.5 py-1 rounded text-xs transition-colors ${
                      req.bodyType === bt
                        ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/40"
                        : "bg-muted/30 text-muted-foreground hover:bg-muted/50"
                    }`}
                  >
                    {bt}
                  </button>
                ))}
              </div>
              {(req.bodyType === "json" ||
                req.bodyType === "xml" ||
                req.bodyType === "text" ||
                req.bodyType === "html") && (
                <Textarea
                  value={req.bodyRaw}
                  onChange={(e) => update({ bodyRaw: e.target.value })}
                  placeholder={
                    req.bodyType === "json"
                      ? '{\n  "key": "value"\n}'
                      : "Body content..."
                  }
                  data-ocid="http.body_textarea"
                  className="min-h-[200px] font-mono text-xs bg-background/60 border-border/50 resize-y"
                />
              )}
              {req.bodyType === "form-data" && (
                <KvTable
                  rows={req.bodyFormData}
                  onAdd={() =>
                    update({
                      bodyFormData: [
                        ...req.bodyFormData,
                        { id: makeId(), key: "", value: "", enabled: true },
                      ],
                    })
                  }
                  onRemove={(id) =>
                    update({
                      bodyFormData: req.bodyFormData.filter((r) => r.id !== id),
                    })
                  }
                  onChange={(id, field, val) =>
                    update({
                      bodyFormData: req.bodyFormData.map((r) =>
                        r.id === id ? { ...r, [field]: val } : r,
                      ),
                    })
                  }
                  placeholder="Field Name"
                />
              )}
              {req.bodyType === "urlencoded" && (
                <KvTable
                  rows={req.bodyUrlEncoded}
                  onAdd={() =>
                    update({
                      bodyUrlEncoded: [
                        ...req.bodyUrlEncoded,
                        { id: makeId(), key: "", value: "", enabled: true },
                      ],
                    })
                  }
                  onRemove={(id) =>
                    update({
                      bodyUrlEncoded: req.bodyUrlEncoded.filter(
                        (r) => r.id !== id,
                      ),
                    })
                  }
                  onChange={(id, field, val) =>
                    update({
                      bodyUrlEncoded: req.bodyUrlEncoded.map((r) =>
                        r.id === id ? { ...r, [field]: val } : r,
                      ),
                    })
                  }
                  placeholder="Field Name"
                />
              )}
              {req.bodyType === "none" && (
                <p className="text-xs text-muted-foreground">
                  This request has no body.
                </p>
              )}
            </div>
          )}

          {requestTab === "auth" && <AuthTab req={req} update={update} />}

          {requestTab === "pre-request" && (
            <div className="flex flex-col gap-3">
              <p className="text-xs text-muted-foreground">
                Script runs before the request is sent.
              </p>
              <Textarea
                readOnly
                value={`// Pre-request script\nconst token = pm.environment.get('authToken');\nif (!token) {\n  pm.environment.set('authToken', 'auto-refreshed-token');\n}\n\n// Set dynamic timestamp\npm.request.headers.add({\n  key: 'X-Request-Time',\n  value: new Date().toISOString()\n});`}
                className="min-h-[180px] font-mono text-xs bg-background/60 border-border/50 text-muted-foreground resize-y"
              />
            </div>
          )}

          {requestTab === "tests" && (
            <div className="flex flex-col gap-3">
              <p className="text-xs text-muted-foreground">
                Assertions run after the response is received.
              </p>
              <Textarea
                readOnly
                value={`// Test assertions\npm.test('Status 200', () => {\n  pm.expect(pm.response.status).to.equal(200);\n});\n\npm.test('Response has data', () => {\n  const json = pm.response.json();\n  pm.expect(json.data).to.be.an('array');\n  pm.expect(json.data.length).to.be.greaterThan(0);\n});\n\npm.test('Response time < 1s', () => {\n  pm.expect(pm.response.time).to.be.lessThan(1000);\n});`}
                className="min-h-[180px] font-mono text-xs bg-background/60 border-border/50 text-muted-foreground resize-y"
              />
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

// ─── Auth Tab ─────────────────────────────────────────────────────────────────
function AuthTab({
  req,
  update,
}: { req: HttpRequest; update: (p: Partial<HttpRequest>) => void }) {
  const authTypes: { value: AuthType; label: string }[] = [
    { value: "none", label: "None" },
    { value: "apikey", label: "API Key" },
    { value: "bearer", label: "Bearer Token" },
    { value: "basic", label: "Basic Auth" },
    { value: "oauth2", label: "OAuth 2.0" },
    { value: "aws", label: "AWS Signature" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {authTypes.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => update({ authType: t.value })}
            data-ocid={`http.auth_type_${t.value}`}
            className={`px-3 py-1.5 rounded text-xs transition-colors ${
              req.authType === t.value
                ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/40"
                : "bg-muted/30 text-muted-foreground hover:bg-muted/50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {req.authType === "apikey" && (
        <div className="flex flex-col gap-3">
          <div>
            <label
              htmlFor="auth-apikey-name"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Key
            </label>
            <Input
              id="auth-apikey-name"
              value={req.authApiKeyName}
              onChange={(e) => update({ authApiKeyName: e.target.value })}
              placeholder="X-API-Key"
              className="h-8 text-xs bg-background/60"
            />
          </div>
          <div>
            <label
              htmlFor="auth-apikey-value"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Value
            </label>
            <Input
              id="auth-apikey-value"
              value={req.authApiKeyValue}
              onChange={(e) => update({ authApiKeyValue: e.target.value })}
              placeholder="your-api-key"
              type="password"
              className="h-8 text-xs bg-background/60"
            />
          </div>
          <div>
            <label
              htmlFor="auth-apikey-in"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Add to
            </label>
            <select
              value={req.authApiKeyIn}
              onChange={(e) =>
                update({ authApiKeyIn: e.target.value as "header" | "query" })
              }
              id="auth-apikey-in"
              className="w-full bg-card border border-border rounded px-3 py-1.5 text-xs text-foreground"
              data-ocid="http.auth_apikey_in"
            >
              <option value="header">Header</option>
              <option value="query">Query Param</option>
            </select>
          </div>
        </div>
      )}

      {req.authType === "bearer" && (
        <div>
          <label
            htmlFor="auth-bearer-token"
            className="text-xs text-muted-foreground mb-1 block"
          >
            Token
          </label>
          <Input
            id="auth-bearer-token"
            value={req.authBearerToken}
            onChange={(e) => update({ authBearerToken: e.target.value })}
            placeholder="{{authToken}}"
            className="h-8 text-xs bg-background/60 font-mono"
            data-ocid="http.auth_bearer_input"
          />
        </div>
      )}

      {req.authType === "basic" && (
        <div className="flex flex-col gap-3">
          <div>
            <label
              htmlFor="auth-basic-user"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Username
            </label>
            <Input
              id="auth-basic-user"
              value={req.authBasicUser}
              onChange={(e) => update({ authBasicUser: e.target.value })}
              placeholder="username"
              className="h-8 text-xs bg-background/60"
            />
          </div>
          <div>
            <label
              htmlFor="auth-basic-pass"
              className="text-xs text-muted-foreground mb-1 block"
            >
              Password
            </label>
            <Input
              id="auth-basic-pass"
              value={req.authBasicPass}
              onChange={(e) => update({ authBasicPass: e.target.value })}
              placeholder="password"
              type="password"
              className="h-8 text-xs bg-background/60"
              data-ocid="http.auth_basic_pass"
            />
          </div>
        </div>
      )}

      {(req.authType === "oauth2" || req.authType === "aws") && (
        <div className="rounded-lg border border-border/50 bg-muted/20 p-4">
          <p className="text-xs text-muted-foreground">
            {req.authType === "oauth2"
              ? "OAuth 2.0: Configure your authorization server URL, client ID, and scope in the environment variables. Use the token in requests via {{accessToken}}."
              : "AWS Signature v4: Set AWS_ACCESS_KEY, AWS_SECRET_KEY, AWS_REGION, and AWS_SERVICE in your environment variables."}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Response Viewer ──────────────────────────────────────────────────────────
function ResponseViewer({
  response,
  loading,
}: { response: HttpResponse | null; loading: boolean }) {
  const { responseTab, rawResponseView, setResponseTab, toggleRawView } =
    useHttpClientStore();

  const copyBody = useCallback(() => {
    if (response) {
      navigator.clipboard.writeText(response.body);
      toast.success("Response copied");
    }
  }, [response]);

  if (loading) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-3"
        data-ocid="http.response_loading_state"
      >
        <Loader2 size={32} className="animate-spin text-cyan-400" />
        <p className="text-sm text-muted-foreground">Sending request...</p>
      </div>
    );
  }

  if (!response) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground"
        data-ocid="http.response_empty_state"
      >
        <Zap size={36} className="opacity-20" />
        <p className="text-sm">Hit Send to see the response</p>
        <p className="text-xs opacity-60">
          Or press ⌘↵ to send the current request
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Status Bar */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border/50 bg-card/30">
        <div className="flex items-center gap-2">
          {response.status < 400 ? (
            <CheckCircle2 size={14} className="text-emerald-400" />
          ) : (
            <XCircle size={14} className="text-red-400" />
          )}
          <span
            className={`text-sm font-bold font-mono ${statusColor(response.status)}`}
          >
            {response.status}
          </span>
          <span className="text-xs text-muted-foreground">
            {response.statusText}
          </span>
        </div>
        <Separator orientation="vertical" className="h-4" />
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock size={11} />
          <span className="font-mono">{response.time}ms</span>
        </div>
        <Separator orientation="vertical" className="h-4" />
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Layers size={11} />
          <span className="font-mono">{formatSize(response.size)}</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={toggleRawView}
            data-ocid="http.raw_toggle"
            className={`px-2 py-0.5 rounded text-xs transition-colors ${
              rawResponseView
                ? "bg-cyan-400/20 text-cyan-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Raw
          </button>
          <button
            type="button"
            onClick={copyBody}
            data-ocid="http.copy_response_button"
            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
            title="Copy body"
          >
            <Copy size={13} />
          </button>
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([response.body], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "response.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
            data-ocid="http.save_response_button"
            className="p-1 text-muted-foreground hover:text-foreground transition-colors"
            title="Save response"
          >
            <Download size={13} />
          </button>
        </div>
      </div>

      {/* Response Tabs */}
      <div className="flex border-b border-border/50 bg-card/20">
        {(["body", "headers", "cookies", "timeline"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setResponseTab(tab)}
            data-ocid={`http.res_tab_${tab}`}
            className={`px-4 py-2 text-xs capitalize transition-colors border-b-2 ${
              responseTab === tab
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <ScrollArea className="flex-1">
        {responseTab === "body" && (
          <div className="p-4">
            {rawResponseView ? (
              <pre className="text-xs font-mono text-foreground whitespace-pre-wrap break-words">
                {response.body || "(empty)"}
              </pre>
            ) : response.body ? (
              <JsonHighlight json={response.body} />
            ) : (
              <span className="text-xs text-muted-foreground">(empty)</span>
            )}
          </div>
        )}

        {responseTab === "headers" && (
          <div className="p-4">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-1.5 pr-4 text-muted-foreground font-normal uppercase text-[10px] tracking-wider">
                    Header
                  </th>
                  <th className="text-left py-1.5 text-muted-foreground font-normal uppercase text-[10px] tracking-wider">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(response.headers).map(([k, v]) => (
                  <tr
                    key={k}
                    className="border-b border-border/20 hover:bg-muted/10"
                  >
                    <td className="py-1.5 pr-4 font-mono text-sky-300">{k}</td>
                    <td className="py-1.5 font-mono text-foreground break-all">
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {responseTab === "cookies" && (
          <div
            className="flex flex-col items-center justify-center py-16 gap-2 text-muted-foreground"
            data-ocid="http.cookies_empty_state"
          >
            <p className="text-xs">
              No cookies were returned in this response.
            </p>
          </div>
        )}

        {responseTab === "timeline" && (
          <TimelineView timeline={response.timeline} />
        )}
      </ScrollArea>
    </div>
  );
}

// ─── Main Panel ───────────────────────────────────────────────────────────────
export default function HttpClientPanel() {
  const store = useHttpClientStore();
  const { activeRequestId, activeResponse, isLoading, leftTab, requests } =
    store;

  const activeRequest = activeRequestId ? requests[activeRequestId] : null;

  const resolvedUrl = useMemo(
    () => (activeRequest ? store.resolveUrl(activeRequest.url) : ""),
    [activeRequest, store],
  );

  return (
    <div className="flex h-full bg-background relative" data-ocid="http.panel">
      {/* Left Sidebar */}
      <div className="flex flex-col w-64 flex-shrink-0 border-r border-border/50 bg-card/20">
        {/* Tabs */}
        <div className="flex border-b border-border/50">
          <button
            type="button"
            onClick={() => store.setLeftTab("collections")}
            data-ocid="http.left_tab_collections"
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs transition-colors border-b-2 ${
              leftTab === "collections"
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <FolderPlus size={13} /> Collections
          </button>
          <button
            type="button"
            onClick={() => store.setLeftTab("history")}
            data-ocid="http.left_tab_history"
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs transition-colors border-b-2 ${
              leftTab === "history"
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <History size={13} /> History
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          {leftTab === "collections" ? (
            <CollectionsSidebar />
          ) : (
            <HistorySidebar />
          )}
        </div>
      </div>

      {/* Center + Right */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Environment bar */}
        <EnvironmentBar />

        {/* Resolved URL preview */}
        {activeRequest && resolvedUrl !== activeRequest.url && (
          <div className="px-4 py-1 bg-cyan-400/5 border-b border-cyan-400/10 text-[11px] font-mono text-cyan-400/70 truncate">
            <span className="text-muted-foreground/50 mr-1">Resolved:</span>
            {resolvedUrl}
          </div>
        )}

        {/* Main content */}
        {activeRequest ? (
          <div className="flex flex-1 min-h-0">
            {/* Request builder */}
            <div className="flex flex-col w-[55%] min-w-0 border-r border-border/50">
              <RequestBuilder req={activeRequest} />
            </div>
            {/* Response viewer */}
            <div className="flex flex-col flex-1 min-w-0">
              <ResponseViewer response={activeResponse} loading={isLoading} />
            </div>
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center flex-1 gap-4 text-muted-foreground"
            data-ocid="http.no_request_state"
          >
            <Globe size={48} className="opacity-10" />
            <p className="text-sm">
              Select a request from the sidebar, or create a new one
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => store.addRequest()}
              data-ocid="http.new_request_button"
              className="gap-2 border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
            >
              <Plus size={14} /> New Request
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
