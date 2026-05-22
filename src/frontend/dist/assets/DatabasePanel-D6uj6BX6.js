import { c as createLucideIcon, t as create, w as persist, v as immer, j as jsxRuntimeExports, aa as Database, r as reactExports, C as ChevronDown, a7 as ChevronUp } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { C as ChevronRight } from "./chevron-right-CAwjeeCN.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { D as Download } from "./download-BkCFCyey.js";
import { P as Play } from "./play-CbK-pKDR.js";
import { C as Copy } from "./copy-B47Ff66O.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }]
];
const Table = createLucideIcon("table", __iconNode);
const usersTable = {
  name: "users",
  rowCount: 5,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()"
    },
    {
      name: "email",
      type: "VARCHAR(255)",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "name",
      type: "VARCHAR(100)",
      nullable: true,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()"
    },
    {
      name: "is_active",
      type: "BOOLEAN",
      nullable: false,
      primaryKey: false,
      defaultValue: "true"
    }
  ],
  rows: [
    {
      id: "a1b2c3d4",
      email: "alex@void.dev",
      name: "Alex Chen",
      created_at: "2024-01-15",
      is_active: true
    },
    {
      id: "e5f6g7h8",
      email: "sarah@void.dev",
      name: "Sarah Park",
      created_at: "2024-02-20",
      is_active: true
    },
    {
      id: "i9j0k1l2",
      email: "marcus@void.dev",
      name: "Marcus Rivera",
      created_at: "2024-03-10",
      is_active: true
    },
    {
      id: "m3n4o5p6",
      email: "priya@void.dev",
      name: "Priya Nair",
      created_at: "2024-04-05",
      is_active: false
    },
    {
      id: "q7r8s9t0",
      email: "admin@void.dev",
      name: "System Admin",
      created_at: "2024-01-01",
      is_active: true
    }
  ]
};
const postsTable = {
  name: "posts",
  rowCount: 3,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()"
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "title",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "body",
      type: "TEXT",
      nullable: true,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "published",
      type: "BOOLEAN",
      nullable: false,
      primaryKey: false,
      defaultValue: "false"
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()"
    }
  ],
  rows: [
    {
      id: "p1",
      user_id: "a1b2c3d4",
      title: "Getting Started with VOID",
      body: "...",
      published: true,
      created_at: "2024-05-01"
    },
    {
      id: "p2",
      user_id: "e5f6g7h8",
      title: "Advanced TypeScript Patterns",
      body: "...",
      published: true,
      created_at: "2024-05-10"
    },
    {
      id: "p3",
      user_id: "i9j0k1l2",
      title: "Draft Post",
      body: "...",
      published: false,
      created_at: "2024-05-15"
    }
  ]
};
const commentsTable = {
  name: "comments",
  rowCount: 4,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()"
    },
    {
      name: "post_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "body",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()"
    }
  ],
  rows: [
    {
      id: "c1",
      post_id: "p1",
      user_id: "e5f6g7h8",
      body: "Great post!",
      created_at: "2024-05-02"
    },
    {
      id: "c2",
      post_id: "p1",
      user_id: "m3n4o5p6",
      body: "Very helpful.",
      created_at: "2024-05-03"
    },
    {
      id: "c3",
      post_id: "p2",
      user_id: "a1b2c3d4",
      body: "Nice patterns!",
      created_at: "2024-05-11"
    },
    {
      id: "c4",
      post_id: "p2",
      user_id: "i9j0k1l2",
      body: "Thanks for sharing.",
      created_at: "2024-05-12"
    }
  ]
};
const sessionsTable = {
  name: "sessions",
  rowCount: 2,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()"
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "token",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "expires_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    }
  ],
  rows: [
    {
      id: "s1",
      user_id: "a1b2c3d4",
      token: "tok_abc123",
      expires_at: "2024-12-31"
    },
    {
      id: "s2",
      user_id: "e5f6g7h8",
      token: "tok_def456",
      expires_at: "2024-12-31"
    }
  ]
};
const apiKeysTable = {
  name: "api_keys",
  rowCount: 2,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()"
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "name",
      type: "VARCHAR(100)",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "key_hash",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "last_used",
      type: "TIMESTAMP",
      nullable: true,
      primaryKey: false,
      defaultValue: ""
    }
  ],
  rows: [
    {
      id: "k1",
      user_id: "a1b2c3d4",
      name: "Production Key",
      key_hash: "sha256:abc...",
      last_used: "2024-05-20"
    },
    {
      id: "k2",
      user_id: "e5f6g7h8",
      name: "Dev Key",
      key_hash: "sha256:def...",
      last_used: "2024-05-18"
    }
  ]
};
const analyticsTable = {
  name: "analytics_events",
  rowCount: 6,
  columns: [
    {
      name: "id",
      type: "BIGSERIAL",
      nullable: false,
      primaryKey: true,
      defaultValue: ""
    },
    {
      name: "event",
      type: "VARCHAR(100)",
      nullable: false,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: true,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "properties",
      type: "JSONB",
      nullable: true,
      primaryKey: false,
      defaultValue: ""
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()"
    }
  ],
  rows: [
    {
      id: 1,
      event: "page_view",
      user_id: "a1b2c3d4",
      properties: '{"path":"/"}',
      created_at: "2024-05-20"
    },
    {
      id: 2,
      event: "sign_up",
      user_id: "e5f6g7h8",
      properties: '{"method":"email"}',
      created_at: "2024-05-19"
    },
    {
      id: 3,
      event: "click",
      user_id: "a1b2c3d4",
      properties: '{"button":"deploy"}',
      created_at: "2024-05-20"
    },
    {
      id: 4,
      event: "page_view",
      user_id: null,
      properties: '{"path":"/login"}',
      created_at: "2024-05-20"
    },
    {
      id: 5,
      event: "login",
      user_id: "m3n4o5p6",
      properties: '{"method":"github"}',
      created_at: "2024-05-18"
    },
    {
      id: 6,
      event: "deploy",
      user_id: "a1b2c3d4",
      properties: '{"env":"prod"}',
      created_at: "2024-05-17"
    }
  ]
};
const useDatabaseStore = create()(
  persist(
    immer((set, get) => ({
      activeTab: "table",
      selectedTable: "users",
      tables: [
        usersTable,
        postsTable,
        commentsTable,
        sessionsTable,
        apiKeysTable,
        analyticsTable
      ],
      queryText: "SELECT * FROM users LIMIT 10;",
      queryResult: [],
      queryRunning: false,
      queryTime: 0,
      sortColumn: "",
      sortDir: "asc",
      page: 0,
      pageSize: 10,
      setActiveTab: (tab) => set((s) => {
        s.activeTab = tab;
      }),
      setSelectedTable: (name) => set((s) => {
        s.selectedTable = name;
        s.page = 0;
      }),
      setQueryText: (q) => set((s) => {
        s.queryText = q;
      }),
      runQuery: () => {
        set((s) => {
          s.queryRunning = true;
        });
        const start = Date.now();
        setTimeout(
          () => {
            const { tables, selectedTable } = get();
            const t = tables.find((tbl) => tbl.name === selectedTable);
            set((s) => {
              s.queryRunning = false;
              s.queryResult = t ? t.rows : [];
              s.queryTime = Date.now() - start;
            });
          },
          300 + Math.random() * 400
        );
      },
      setSort: (col) => set((s) => {
        if (s.sortColumn === col)
          s.sortDir = s.sortDir === "asc" ? "desc" : "asc";
        else {
          s.sortColumn = col;
          s.sortDir = "asc";
        }
      }),
      setPage: (p) => set((s) => {
        s.page = p;
      })
    })),
    { name: "void-database" }
  )
);
const TYPE_COLORS = {
  UUID: "text-purple-400",
  TEXT: "text-green-400",
  BOOLEAN: "text-orange-400",
  TIMESTAMP: "text-blue-400",
  BIGSERIAL: "text-cyan-400",
  JSONB: "text-yellow-400"
};
const typeColor = (t) => {
  for (const k of Object.keys(TYPE_COLORS))
    if (t.startsWith(k)) return TYPE_COLORS[k];
  return "text-muted-foreground";
};
function DbTree() {
  const { tables, selectedTable, setSelectedTable } = useDatabaseStore();
  const [expanded, setExpanded] = reactExports.useState([]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-48 shrink-0 border-r border-border bg-[#09090f] p-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-1.5 px-1 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { size: 12, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: "void_db" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px] text-muted-foreground", children: tables.length })
    ] }),
    tables.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setSelectedTable(t.name);
            setExpanded(
              (e) => e.includes(t.name) ? e.filter((x) => x !== t.name) : [...e, t.name]
            );
          },
          className: `flex w-full items-center gap-1.5 rounded px-2 py-1 text-xs transition-colors overflow-hidden ${selectedTable === t.name ? "bg-cyan-400/10 text-cyan-400" : "text-muted-foreground hover:text-foreground"}`,
          "data-ocid": `database.table_${t.name}_button`,
          children: [
            expanded.includes(t.name) ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 10 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 10 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Table, { size: 10 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate min-w-0", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[10px]", children: t.rowCount })
          ]
        }
      ),
      expanded.includes(t.name) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-4 border-l border-border/50 pl-2", children: t.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-1 py-0.5 text-[10px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `${typeColor(c.type)} shrink-0`, children: "◆" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate text-muted-foreground", children: c.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto shrink-0 font-mono text-[9px] text-muted-foreground/60", children: c.type.split("(")[0] })
          ]
        },
        c.name
      )) })
    ] }, t.name))
  ] });
}
function TableViewer({ table }) {
  const { sortColumn, sortDir, page, pageSize, setSort, setPage } = useDatabaseStore();
  const sorted = [...table.rows].sort((a, b) => {
    if (!sortColumn) return 0;
    const av = a[sortColumn] ?? "";
    const bv = b[sortColumn] ?? "";
    return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
  });
  const pageRows = sorted.slice(page * pageSize, (page + 1) * pageSize);
  const totalPages = Math.ceil(sorted.length / pageSize);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-border px-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Table, { size: 12, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: table.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-[10px]", children: [
        table.rowCount,
        " rows"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            className: "h-6 gap-1 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 10 }),
              "Insert row"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            className: "h-6 gap-1 text-xs",
            "data-ocid": "database.export_csv_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 10 }),
              "Export CSV"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-[#0a0a12]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: table.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          onClick: () => setSort(c.name),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") setSort(c.name);
          },
          className: "cursor-pointer whitespace-nowrap border-b border-r border-border px-3 py-2 text-left font-medium text-muted-foreground hover:text-foreground",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: typeColor(c.type), children: "◆" }),
            c.name,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[9px] text-muted-foreground/60", children: c.type.split("(")[0] }),
            sortColumn === c.name && (sortDir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 10 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 10 }))
          ] })
        },
        c.name
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pageRows.map((row, ri) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "tr",
        {
          className: "border-b border-border/30 hover:bg-white/[0.02]",
          children: table.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: "border-r border-border/20 px-3 py-1.5 font-mono",
              children: row[c.name] === null ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50 italic", children: "NULL" }) : row[c.name] === true ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400", children: "true" }) : row[c.name] === false ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-orange-400", children: "false" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground/80", children: String(row[c.name]) })
            },
            c.name
          ))
        },
        `row-${ri}-${table.name}`
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-t border-border px-4 py-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        sorted.length,
        " rows"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: page === 0,
            onClick: () => setPage(page - 1),
            className: "rounded border border-border px-2 py-0.5 disabled:opacity-40 hover:border-cyan-500/40",
            "data-ocid": "database.pagination_prev",
            children: "‹"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          page + 1,
          " / ",
          totalPages
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: page >= totalPages - 1,
            onClick: () => setPage(page + 1),
            className: "rounded border border-border px-2 py-0.5 disabled:opacity-40 hover:border-cyan-500/40",
            "data-ocid": "database.pagination_next",
            children: "›"
          }
        )
      ] })
    ] })
  ] });
}
function QueryEditor({ table }) {
  const {
    queryText,
    queryResult,
    queryRunning,
    queryTime,
    setQueryText,
    runQuery
  } = useDatabaseStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "SQL Query" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          "data-ocid": "database.run_query_button",
          onClick: runQuery,
          disabled: queryRunning,
          className: "ml-auto h-6 gap-1 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 10 }),
            queryRunning ? "Running…" : "Run Query"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        value: queryText,
        onChange: (e) => setQueryText(e.target.value),
        "data-ocid": "database.query_input",
        className: "h-32 resize-none border-b border-border bg-[#0a0a12] p-4 font-mono text-xs text-cyan-300 outline-none focus:border-cyan-500/30"
      }
    ),
    queryResult.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-border px-4 py-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400", children: "✓" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          queryResult.length,
          " rows"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          queryTime,
          "ms"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 bg-[#0a0a12]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: table.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "border-b border-r border-border px-3 py-2 text-left font-medium text-muted-foreground",
            children: c.name
          },
          c.name
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: queryResult.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            className: "border-b border-border/30 hover:bg-white/[0.02]",
            children: table.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                className: "border-r border-border/20 px-3 py-1.5 font-mono text-foreground/80",
                children: row[c.name] === null ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-muted-foreground/50", children: "NULL" }) : String(row[c.name])
              },
              c.name
            ))
          },
          `qrow-${i}-${table.name}`
        )) })
      ] })
    ] })
  ] });
}
function SchemaTab({ table }) {
  const sql = `CREATE TABLE ${table.name} (
${table.columns.map(
    (c) => `  ${c.name} ${c.type}${c.primaryKey ? " PRIMARY KEY" : ""}${!c.nullable ? " NOT NULL" : ""}${c.defaultValue ? ` DEFAULT ${c.defaultValue}` : ""}`
  ).join(",\n")}
);`;
  const [copied, setCopied] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "CREATE TABLE statement" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          className: "h-6 gap-1 text-xs",
          "data-ocid": "database.copy_schema_button",
          onClick: () => {
            navigator.clipboard.writeText(sql);
            setCopied(true);
            setTimeout(() => setCopied(false), 2e3);
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 10 }),
            copied ? "Copied!" : "Copy"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "rounded-lg border border-border bg-[#0a0a12] p-4 font-mono text-xs text-cyan-300/90 leading-relaxed", children: sql }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-[#0a0a12]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-muted-foreground", children: "Column" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-muted-foreground", children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-muted-foreground", children: "Constraints" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left text-muted-foreground", children: "Default" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: table.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-2 font-mono font-semibold", children: [
          c.name,
          c.primaryKey && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-yellow-400", children: "🔑" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: `px-3 py-2 font-mono ${typeColor(c.type)}`, children: c.type }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2", children: !c.nullable && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-[10px] border-orange-500/40 text-orange-400",
            children: "NOT NULL"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono text-muted-foreground", children: c.defaultValue || "—" })
      ] }, c.name)) })
    ] }) })
  ] });
}
function RelationshipsTab({ tables }) {
  const rels = [
    { from: "posts", col: "user_id", to: "users", refCol: "id" },
    { from: "comments", col: "post_id", to: "posts", refCol: "id" },
    { from: "comments", col: "user_id", to: "users", refCol: "id" },
    { from: "sessions", col: "user_id", to: "users", refCol: "id" },
    { from: "api_keys", col: "user_id", to: "users", refCol: "id" }
  ];
  const tableNames = tables.map((t) => t.name);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Table Relationships" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4", children: tableNames.map((name) => {
      var _a;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg border border-cyan-500/30 bg-cyan-500/5 px-4 py-3 min-w-[120px]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-cyan-400", children: name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 space-y-0.5", children: (_a = tables.find((t) => t.name === name)) == null ? void 0 : _a.columns.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-[10px] text-muted-foreground",
                children: c.name
              },
              c.name
            )) })
          ]
        },
        name
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground", children: "Foreign Keys" }),
      rels.map((r, _i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 rounded-md border border-border bg-[#0a0a12] px-3 py-2 text-xs",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cyan-400 font-mono", children: [
              r.from,
              ".",
              r.col
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "→" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-purple-400 font-mono", children: [
              r.to,
              ".",
              r.refCol
            ] })
          ]
        },
        `${r.from}-${r.col}-${r.to}`
      ))
    ] })
  ] });
}
function ConnectionTab() {
  const [testing, setTesting] = reactExports.useState(false);
  const [testResult, setTestResult] = reactExports.useState("idle");
  const testConn = () => {
    setTesting(true);
    setTestResult("idle");
    setTimeout(() => {
      setTesting(false);
      setTestResult("ok");
    }, 1200);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[#0a0a12] p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground", children: "Connection String" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "mt-2 text-xs text-cyan-300", children: "postgresql://void_user:••••••@localhost:5432/void_db" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 text-xs", children: [
      ["Host", "localhost"],
      ["Port", "5432"],
      ["Database", "void_db"],
      ["User", "void_user"]
    ].map(([l, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: `conn-${l}`, className: "text-muted-foreground", children: l }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: `conn-${l}`,
          readOnly: true,
          value: v,
          className: "h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 font-mono text-xs"
        }
      )
    ] }, l)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        "data-ocid": "database.test_connection_button",
        onClick: testConn,
        disabled: testing,
        className: "h-8 gap-2 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30",
        children: [
          testing ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin", children: "⟳" }) : null,
          testing ? "Testing…" : "Test Connection"
        ]
      }
    ),
    testResult === "ok" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-md border border-green-500/30 bg-green-500/10 px-3 py-2 text-xs text-green-400", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "✓" }),
      " Connection successful — latency 4ms"
    ] })
  ] });
}
const DB_TABS = [
  "table",
  "query",
  "schema",
  "relationships",
  "connection"
];
function DatabasePanel() {
  const { activeTab, setActiveTab, selectedTable, tables } = useDatabaseStore();
  const table = tables.find((t) => t.name === selectedTable) ?? tables[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col bg-[#0d0d14]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { size: 14, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Database Explorer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "outline",
          className: "ml-2 text-[10px] border-green-500/40 text-green-400",
          children: "Connected"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DbTree, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border", children: DB_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `database.${tab}_tab`,
            onClick: () => setActiveTab(tab),
            className: `px-3 py-2 text-xs capitalize transition-colors border-b-2 ${activeTab === tab ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
            children: tab
          },
          tab
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "h-full", children: [
          activeTab === "table" && /* @__PURE__ */ jsxRuntimeExports.jsx(TableViewer, { table }),
          activeTab === "query" && /* @__PURE__ */ jsxRuntimeExports.jsx(QueryEditor, { table }),
          activeTab === "schema" && /* @__PURE__ */ jsxRuntimeExports.jsx(SchemaTab, { table }),
          activeTab === "relationships" && /* @__PURE__ */ jsxRuntimeExports.jsx(RelationshipsTab, { tables }),
          activeTab === "connection" && /* @__PURE__ */ jsxRuntimeExports.jsx(ConnectionTab, {})
        ] }) })
      ] })
    ] })
  ] });
}
export {
  DatabasePanel,
  DatabasePanel as default
};
