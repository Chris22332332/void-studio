import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDatabaseStore } from "@/store/useDatabaseStore";
import type { DBColumn, DBTable } from "@/store/useDatabaseStore";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Database,
  Download,
  Play,
  Plus,
  Table as TableIcon,
} from "lucide-react";
import React, { useState } from "react";

const TYPE_COLORS: Record<string, string> = {
  UUID: "text-purple-400",
  TEXT: "text-green-400",
  BOOLEAN: "text-orange-400",
  TIMESTAMP: "text-blue-400",
  BIGSERIAL: "text-cyan-400",
  JSONB: "text-yellow-400",
};
const typeColor = (t: string) => {
  for (const k of Object.keys(TYPE_COLORS))
    if (t.startsWith(k)) return TYPE_COLORS[k];
  return "text-muted-foreground";
};

function DbTree() {
  const { tables, selectedTable, setSelectedTable } = useDatabaseStore();
  const [expanded, setExpanded] = useState<string[]>([]);
  return (
    <div className="w-48 shrink-0 border-r border-border bg-[#09090f] p-2">
      <div className="mb-2 flex items-center gap-1.5 px-1 py-1">
        <Database size={12} className="text-cyan-400" />
        <span className="text-xs font-semibold text-foreground">void_db</span>
        <span className="ml-auto text-[10px] text-muted-foreground">
          {tables.length}
        </span>
      </div>
      {tables.map((t) => (
        <div key={t.name}>
          <button
            type="button"
            onClick={() => {
              setSelectedTable(t.name);
              setExpanded((e) =>
                e.includes(t.name)
                  ? e.filter((x) => x !== t.name)
                  : [...e, t.name],
              );
            }}
            className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-xs transition-colors overflow-hidden ${
              selectedTable === t.name
                ? "bg-cyan-400/10 text-cyan-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid={`database.table_${t.name}_button`}
          >
            {expanded.includes(t.name) ? (
              <ChevronDown size={10} />
            ) : (
              <ChevronRight size={10} />
            )}
            <TableIcon size={10} />
            <span className="truncate min-w-0">{t.name}</span>
            <span className="ml-auto text-[10px]">{t.rowCount}</span>
          </button>
          {expanded.includes(t.name) && (
            <div className="ml-4 border-l border-border/50 pl-2">
              {t.columns.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center gap-1 py-0.5 text-[10px]"
                >
                  <span className={`${typeColor(c.type)} shrink-0`}>◆</span>
                  <span className="truncate text-muted-foreground">
                    {c.name}
                  </span>
                  <span className="ml-auto shrink-0 font-mono text-[9px] text-muted-foreground/60">
                    {c.type.split("(")[0]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function TableViewer({ table }: { table: DBTable }) {
  const { sortColumn, sortDir, page, pageSize, setSort, setPage } =
    useDatabaseStore();
  const sorted = [...table.rows].sort((a, b) => {
    if (!sortColumn) return 0;
    const av = a[sortColumn] ?? "";
    const bv = b[sortColumn] ?? "";
    return sortDir === "asc"
      ? String(av).localeCompare(String(bv))
      : String(bv).localeCompare(String(av));
  });
  const pageRows = sorted.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(sorted.length / pageSize);
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-border px-4 py-2">
        <TableIcon size={12} className="text-cyan-400" />
        <span className="text-sm font-semibold">{table.name}</span>
        <Badge variant="outline" className="text-[10px]">
          {table.rowCount} rows
        </Badge>
        <div className="ml-auto flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 gap-1 text-xs"
          >
            <Plus size={10} />
            Insert row
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-6 gap-1 text-xs"
            data-ocid="database.export_csv_button"
          >
            <Download size={10} />
            Export CSV
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-[#0a0a12]">
            <tr>
              {table.columns.map((c) => (
                <th
                  key={c.name}
                  onClick={() => setSort(c.name)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setSort(c.name);
                  }}
                  className="cursor-pointer whitespace-nowrap border-b border-r border-border px-3 py-2 text-left font-medium text-muted-foreground hover:text-foreground"
                >
                  <div className="flex items-center gap-1">
                    <span className={typeColor(c.type)}>◆</span>
                    {c.name}
                    <span className="font-mono text-[9px] text-muted-foreground/60">
                      {c.type.split("(")[0]}
                    </span>
                    {sortColumn === c.name &&
                      (sortDir === "asc" ? (
                        <ChevronUp size={10} />
                      ) : (
                        <ChevronDown size={10} />
                      ))}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row, ri) => (
              <tr
                key={`row-${ri}-${table.name}`}
                className="border-b border-border/30 hover:bg-white/[0.02]"
              >
                {table.columns.map((c) => (
                  <td
                    key={c.name}
                    className="border-r border-border/20 px-3 py-1.5 font-mono"
                  >
                    {row[c.name] === null ? (
                      <span className="text-muted-foreground/50 italic">
                        NULL
                      </span>
                    ) : row[c.name] === true ? (
                      <span className="text-green-400">true</span>
                    ) : row[c.name] === false ? (
                      <span className="text-orange-400">false</span>
                    ) : (
                      <span className="text-foreground/80">
                        {String(row[c.name])}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-3 border-t border-border px-4 py-2 text-xs text-muted-foreground">
        <span>{sorted.length} rows</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="rounded border border-border px-2 py-0.5 disabled:opacity-40 hover:border-cyan-500/40"
            data-ocid="database.pagination_prev"
          >
            ‹
          </button>
          <span>
            {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage(page + 1)}
            className="rounded border border-border px-2 py-0.5 disabled:opacity-40 hover:border-cyan-500/40"
            data-ocid="database.pagination_next"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

function QueryEditor({ table }: { table: DBTable }) {
  const {
    queryText,
    queryResult,
    queryRunning,
    queryTime,
    setQueryText,
    runQuery,
  } = useDatabaseStore();
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <span className="text-xs font-semibold">SQL Query</span>
        <Button
          type="button"
          size="sm"
          data-ocid="database.run_query_button"
          onClick={runQuery}
          disabled={queryRunning}
          className="ml-auto h-6 gap-1 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30"
        >
          <Play size={10} />
          {queryRunning ? "Running…" : "Run Query"}
        </Button>
      </div>
      <textarea
        value={queryText}
        onChange={(e) => setQueryText(e.target.value)}
        data-ocid="database.query_input"
        className="h-32 resize-none border-b border-border bg-[#0a0a12] p-4 font-mono text-xs text-cyan-300 outline-none focus:border-cyan-500/30"
      />
      {queryResult.length > 0 && (
        <div className="flex-1 overflow-auto">
          <div className="flex items-center gap-3 border-b border-border px-4 py-2 text-xs text-muted-foreground">
            <span className="text-green-400">✓</span>
            <span>{queryResult.length} rows</span>
            <span>{queryTime}ms</span>
          </div>
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-[#0a0a12]">
              <tr>
                {table.columns.map((c) => (
                  <th
                    key={c.name}
                    className="border-b border-r border-border px-3 py-2 text-left font-medium text-muted-foreground"
                  >
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {queryResult.map((row, i) => (
                <tr
                  key={`qrow-${i}-${table.name}`}
                  className="border-b border-border/30 hover:bg-white/[0.02]"
                >
                  {table.columns.map((c) => (
                    <td
                      key={c.name}
                      className="border-r border-border/20 px-3 py-1.5 font-mono text-foreground/80"
                    >
                      {row[c.name] === null ? (
                        <span className="italic text-muted-foreground/50">
                          NULL
                        </span>
                      ) : (
                        String(row[c.name])
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function SchemaTab({ table }: { table: DBTable }) {
  const sql = `CREATE TABLE ${table.name} (\n${table.columns
    .map(
      (c: DBColumn) =>
        `  ${c.name} ${c.type}${c.primaryKey ? " PRIMARY KEY" : ""}${!c.nullable ? " NOT NULL" : ""}${c.defaultValue ? ` DEFAULT ${c.defaultValue}` : ""}`,
    )
    .join(",\n")}\n);`;
  const [copied, setCopied] = useState(false);
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold">CREATE TABLE statement</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="h-6 gap-1 text-xs"
          data-ocid="database.copy_schema_button"
          onClick={() => {
            navigator.clipboard.writeText(sql);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          <Copy size={10} />
          {copied ? "Copied!" : "Copy"}
        </Button>
      </div>
      <pre className="rounded-lg border border-border bg-[#0a0a12] p-4 font-mono text-xs text-cyan-300/90 leading-relaxed">
        {sql}
      </pre>
      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-[#0a0a12]">
              <th className="px-3 py-2 text-left text-muted-foreground">
                Column
              </th>
              <th className="px-3 py-2 text-left text-muted-foreground">
                Type
              </th>
              <th className="px-3 py-2 text-left text-muted-foreground">
                Constraints
              </th>
              <th className="px-3 py-2 text-left text-muted-foreground">
                Default
              </th>
            </tr>
          </thead>
          <tbody>
            {table.columns.map((c) => (
              <tr key={c.name} className="border-b border-border/30">
                <td className="px-3 py-2 font-mono font-semibold">
                  {c.name}
                  {c.primaryKey && (
                    <span className="ml-1 text-yellow-400">🔑</span>
                  )}
                </td>
                <td className={`px-3 py-2 font-mono ${typeColor(c.type)}`}>
                  {c.type}
                </td>
                <td className="px-3 py-2">
                  {!c.nullable && (
                    <Badge
                      variant="outline"
                      className="text-[10px] border-orange-500/40 text-orange-400"
                    >
                      NOT NULL
                    </Badge>
                  )}
                </td>
                <td className="px-3 py-2 font-mono text-muted-foreground">
                  {c.defaultValue || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RelationshipsTab({ tables }: { tables: DBTable[] }) {
  const rels = [
    { from: "posts", col: "user_id", to: "users", refCol: "id" },
    { from: "comments", col: "post_id", to: "posts", refCol: "id" },
    { from: "comments", col: "user_id", to: "users", refCol: "id" },
    { from: "sessions", col: "user_id", to: "users", refCol: "id" },
    { from: "api_keys", col: "user_id", to: "users", refCol: "id" },
  ];
  const tableNames = tables.map((t) => t.name);
  return (
    <div className="p-4 space-y-4">
      <span className="text-xs font-semibold">Table Relationships</span>
      <div className="flex flex-wrap gap-4">
        {tableNames.map((name) => (
          <div
            key={name}
            className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 px-4 py-3 min-w-[120px]"
          >
            <div className="text-xs font-semibold text-cyan-400">{name}</div>
            <div className="mt-1 space-y-0.5">
              {tables
                .find((t) => t.name === name)
                ?.columns.map((c) => (
                  <div
                    key={c.name}
                    className="text-[10px] text-muted-foreground"
                  >
                    {c.name}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <span className="text-xs font-semibold text-muted-foreground">
          Foreign Keys
        </span>
        {rels.map((r, _i) => (
          <div
            key={`${r.from}-${r.col}-${r.to}`}
            className="flex items-center gap-2 rounded-md border border-border bg-[#0a0a12] px-3 py-2 text-xs"
          >
            <span className="text-cyan-400 font-mono">
              {r.from}.{r.col}
            </span>
            <span className="text-muted-foreground">→</span>
            <span className="text-purple-400 font-mono">
              {r.to}.{r.refCol}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConnectionTab() {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<"idle" | "ok" | "fail">("idle");
  const testConn = () => {
    setTesting(true);
    setTestResult("idle");
    setTimeout(() => {
      setTesting(false);
      setTestResult("ok");
    }, 1200);
  };
  return (
    <div className="space-y-4 p-4">
      <div className="rounded-lg border border-border bg-[#0a0a12] p-4">
        <span className="text-xs font-mono text-muted-foreground">
          Connection String
        </span>
        <pre className="mt-2 text-xs text-cyan-300">
          postgresql://void_user:••••••@localhost:5432/void_db
        </pre>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        {[
          ["Host", "localhost"],
          ["Port", "5432"],
          ["Database", "void_db"],
          ["User", "void_user"],
        ].map(([l, v]) => (
          <div key={l} className="space-y-1">
            <label htmlFor={`conn-${l}`} className="text-muted-foreground">
              {l}
            </label>
            <input
              id={`conn-${l}`}
              readOnly
              value={v}
              className="h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 font-mono text-xs"
            />
          </div>
        ))}
      </div>
      <Button
        type="button"
        data-ocid="database.test_connection_button"
        onClick={testConn}
        disabled={testing}
        className="h-8 gap-2 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30"
      >
        {testing ? <span className="animate-spin">⟳</span> : null}
        {testing ? "Testing…" : "Test Connection"}
      </Button>
      {testResult === "ok" && (
        <div className="flex items-center gap-2 rounded-md border border-green-500/30 bg-green-500/10 px-3 py-2 text-xs text-green-400">
          <span>✓</span> Connection successful — latency 4ms
        </div>
      )}
    </div>
  );
}

const DB_TABS = [
  "table",
  "query",
  "schema",
  "relationships",
  "connection",
] as const;

export function DatabasePanel() {
  const { activeTab, setActiveTab, selectedTable, tables } = useDatabaseStore();
  const table = tables.find((t) => t.name === selectedTable) ?? tables[0];
  return (
    <div className="flex h-full flex-col bg-[#0d0d14]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Database size={14} className="text-cyan-400" />
        <span className="text-sm font-semibold">Database Explorer</span>
        <Badge
          variant="outline"
          className="ml-2 text-[10px] border-green-500/40 text-green-400"
        >
          Connected
        </Badge>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <DbTree />
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex border-b border-border">
            {DB_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                data-ocid={`database.${tab}_tab`}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 text-xs capitalize transition-colors border-b-2 ${
                  activeTab === tab
                    ? "border-cyan-400 text-cyan-400"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              {activeTab === "table" && <TableViewer table={table} />}
              {activeTab === "query" && <QueryEditor table={table} />}
              {activeTab === "schema" && <SchemaTab table={table} />}
              {activeTab === "relationships" && (
                <RelationshipsTab tables={tables} />
              )}
              {activeTab === "connection" && <ConnectionTab />}
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DatabasePanel;
