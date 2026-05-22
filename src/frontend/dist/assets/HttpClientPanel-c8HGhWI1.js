import { c as createLucideIcon, t as create, w as persist, v as immer, r as reactExports, j as jsxRuntimeExports, G as Globe, C as ChevronDown, a8 as Settings2, s as ue } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { I as Input } from "./input-C3PVuk6O.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { S as Separator } from "./separator-UZPezfZP.js";
import { T as Textarea } from "./textarea-BKjJ53g7.js";
import { a as FolderPlus, F as FilePlus } from "./folder-plus-D1WJKlOS.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { C as ChevronRight } from "./chevron-right-CAwjeeCN.js";
import { F as Folder } from "./folder-Pkfa93Sp.js";
import { C as Clock, L as LoaderCircle, a as CircleX } from "./loader-circle-CYXww-v3.js";
import { S as Square, L as Layers } from "./square-Dc-N3fwb.js";
import { S as Send } from "./send-DW4P-6D0.js";
import { Z as Zap } from "./zap-IOXj0DOo.js";
import { C as CircleCheck } from "./circle-check-BSANgqfv.js";
import { C as Copy } from "./copy-B47Ff66O.js";
import { D as Download } from "./download-BkCFCyey.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode);
const DEFAULT_HEADERS = [
  { id: "h1", key: "Content-Type", value: "application/json", enabled: true },
  { id: "h2", key: "Accept", value: "application/json", enabled: true }
];
function makeId() {
  return Math.random().toString(36).slice(2, 10);
}
const EXAMPLE_REQUESTS = {
  req1: {
    id: "req1",
    name: "List Users",
    method: "GET",
    url: "{{baseUrl}}/users",
    params: [
      { id: "p1", key: "page", value: "1", enabled: true },
      { id: "p2", key: "limit", value: "20", enabled: true }
    ],
    headers: DEFAULT_HEADERS,
    bodyType: "none",
    bodyRaw: "",
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "bearer",
    authApiKeyName: "",
    authApiKeyValue: "",
    authApiKeyIn: "header",
    authBearerToken: "{{authToken}}",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col1",
    createdAt: Date.now()
  },
  req2: {
    id: "req2",
    name: "Create User",
    method: "POST",
    url: "{{baseUrl}}/users",
    params: [],
    headers: DEFAULT_HEADERS,
    bodyType: "json",
    bodyRaw: JSON.stringify(
      { name: "Jane Doe", email: "jane@example.com", role: "admin" },
      null,
      2
    ),
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "bearer",
    authApiKeyName: "",
    authApiKeyValue: "",
    authApiKeyIn: "header",
    authBearerToken: "{{authToken}}",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col1",
    createdAt: Date.now()
  },
  req3: {
    id: "req3",
    name: "Get User by ID",
    method: "GET",
    url: "{{baseUrl}}/users/{{userId}}",
    params: [],
    headers: DEFAULT_HEADERS,
    bodyType: "none",
    bodyRaw: "",
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "bearer",
    authApiKeyName: "",
    authApiKeyValue: "",
    authApiKeyIn: "header",
    authBearerToken: "{{authToken}}",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col1",
    createdAt: Date.now()
  },
  req4: {
    id: "req4",
    name: "Delete User",
    method: "DELETE",
    url: "{{baseUrl}}/users/{{userId}}",
    params: [],
    headers: DEFAULT_HEADERS,
    bodyType: "none",
    bodyRaw: "",
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "bearer",
    authApiKeyName: "",
    authApiKeyValue: "",
    authApiKeyIn: "header",
    authBearerToken: "{{authToken}}",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col1",
    createdAt: Date.now()
  },
  req5: {
    id: "req5",
    name: "GraphQL Query",
    method: "POST",
    url: "{{graphqlUrl}}/graphql",
    params: [],
    headers: DEFAULT_HEADERS,
    bodyType: "json",
    bodyRaw: JSON.stringify({ query: "{ users { id name email } }" }, null, 2),
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "apikey",
    authApiKeyName: "X-API-Key",
    authApiKeyValue: "{{apiKey}}",
    authApiKeyIn: "header",
    authBearerToken: "",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col2",
    createdAt: Date.now()
  },
  req6: {
    id: "req6",
    name: "GitHub Login",
    method: "POST",
    url: "https://github.com/login/oauth/access_token",
    params: [],
    headers: [
      { id: "h3", key: "Accept", value: "application/json", enabled: true }
    ],
    bodyType: "json",
    bodyRaw: JSON.stringify(
      { client_id: "{{githubClientId}}", code: "{{oauthCode}}" },
      null,
      2
    ),
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "none",
    authApiKeyName: "",
    authApiKeyValue: "",
    authApiKeyIn: "header",
    authBearerToken: "",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col3",
    createdAt: Date.now()
  },
  req7: {
    id: "req7",
    name: "Stripe Webhook",
    method: "POST",
    url: "{{baseUrl}}/webhooks/stripe",
    params: [],
    headers: [
      {
        id: "h4",
        key: "Stripe-Signature",
        value: "{{stripeSignature}}",
        enabled: true
      },
      {
        id: "h5",
        key: "Content-Type",
        value: "application/json",
        enabled: true
      }
    ],
    bodyType: "json",
    bodyRaw: JSON.stringify(
      { type: "payment_intent.succeeded", data: { object: { id: "pi_test" } } },
      null,
      2
    ),
    bodyFormData: [],
    bodyUrlEncoded: [],
    authType: "none",
    authApiKeyName: "",
    authApiKeyValue: "",
    authApiKeyIn: "header",
    authBearerToken: "",
    authBasicUser: "",
    authBasicPass: "",
    collectionId: "col4",
    createdAt: Date.now()
  }
};
const DEFAULT_COLLECTIONS = [
  {
    id: "col1",
    name: "REST APIs",
    description: "Core REST endpoints",
    color: "#06b6d4",
    folders: [
      { id: "f1", name: "Users", requestIds: ["req1", "req2", "req3", "req4"] }
    ],
    requestIds: []
  },
  {
    id: "col2",
    name: "GraphQL",
    description: "GraphQL queries and mutations",
    color: "#a78bfa",
    folders: [{ id: "f2", name: "Queries", requestIds: ["req5"] }],
    requestIds: []
  },
  {
    id: "col3",
    name: "Auth Flows",
    description: "OAuth and authentication",
    color: "#34d399",
    folders: [],
    requestIds: ["req6"]
  },
  {
    id: "col4",
    name: "Webhooks",
    description: "Incoming webhook testing",
    color: "#f59e0b",
    folders: [],
    requestIds: ["req7"]
  }
];
const DEFAULT_ENVIRONMENTS = [
  {
    id: "env1",
    name: "Development",
    variables: [
      {
        id: "v1",
        key: "baseUrl",
        value: "http://localhost:3000/api",
        enabled: true
      },
      { id: "v2", key: "authToken", value: "dev-token-123", enabled: true },
      { id: "v3", key: "userId", value: "user_abc", enabled: true },
      {
        id: "v4",
        key: "graphqlUrl",
        value: "http://localhost:3000",
        enabled: true
      }
    ]
  },
  {
    id: "env2",
    name: "Staging",
    variables: [
      {
        id: "v5",
        key: "baseUrl",
        value: "https://staging-api.example.com",
        enabled: true
      },
      { id: "v6", key: "authToken", value: "stg-token-456", enabled: true },
      { id: "v7", key: "userId", value: "user_xyz", enabled: true }
    ]
  },
  {
    id: "env3",
    name: "Production",
    variables: [
      {
        id: "v8",
        key: "baseUrl",
        value: "https://api.example.com",
        enabled: true
      },
      {
        id: "v9",
        key: "authToken",
        value: "",
        enabled: true,
        description: "Set before use"
      }
    ]
  }
];
const useHttpClientStore = create()(
  persist(
    immer((set, get) => ({
      requests: EXAMPLE_REQUESTS,
      collections: DEFAULT_COLLECTIONS,
      environments: DEFAULT_ENVIRONMENTS,
      activeEnvironmentId: "env1",
      activeRequestId: "req1",
      activeResponse: null,
      history: [],
      isLoading: false,
      abortSignal: null,
      leftTab: "collections",
      requestTab: "params",
      responseTab: "body",
      rawResponseView: false,
      expandedCollections: /* @__PURE__ */ new Set(["col1", "col2"]),
      expandedFolders: /* @__PURE__ */ new Set(["f1"]),
      setActiveRequest: (id) => set((s) => {
        s.activeRequestId = id;
        s.activeResponse = null;
      }),
      setActiveEnvironment: (id) => set((s) => {
        s.activeEnvironmentId = id;
      }),
      setLeftTab: (t) => set((s) => {
        s.leftTab = t;
      }),
      setRequestTab: (t) => set((s) => {
        s.requestTab = t;
      }),
      setResponseTab: (t) => set((s) => {
        s.responseTab = t;
      }),
      toggleRawView: () => set((s) => {
        s.rawResponseView = !s.rawResponseView;
      }),
      updateRequest: (id, patch) => set((s) => {
        if (s.requests[id]) Object.assign(s.requests[id], patch);
      }),
      addRequest: (collectionId, folderId) => {
        const id = makeId();
        set((s) => {
          s.requests[id] = {
            id,
            name: "New Request",
            method: "GET",
            url: "",
            params: [],
            headers: [...DEFAULT_HEADERS],
            bodyType: "none",
            bodyRaw: "",
            bodyFormData: [],
            bodyUrlEncoded: [],
            authType: "none",
            authApiKeyName: "",
            authApiKeyValue: "",
            authApiKeyIn: "header",
            authBearerToken: "",
            authBasicUser: "",
            authBasicPass: "",
            collectionId,
            folderId,
            createdAt: Date.now()
          };
          if (collectionId) {
            const col = s.collections.find((c) => c.id === collectionId);
            if (col) {
              if (folderId) {
                const folder = col.folders.find((f) => f.id === folderId);
                if (folder) folder.requestIds.push(id);
              } else {
                col.requestIds.push(id);
              }
            }
          }
          s.activeRequestId = id;
          s.activeResponse = null;
        });
        return id;
      },
      deleteRequest: (id) => set((s) => {
        delete s.requests[id];
        for (const col of s.collections) {
          col.requestIds = col.requestIds.filter((r) => r !== id);
          for (const folder of col.folders) {
            folder.requestIds = folder.requestIds.filter((r) => r !== id);
          }
        }
        if (s.activeRequestId === id) s.activeRequestId = null;
      }),
      addCollection: () => set((s) => {
        const id = makeId();
        const colors = [
          "#06b6d4",
          "#a78bfa",
          "#34d399",
          "#f59e0b",
          "#f87171",
          "#60a5fa"
        ];
        s.collections.push({
          id,
          name: "New Collection",
          description: "",
          color: colors[s.collections.length % colors.length],
          folders: [],
          requestIds: []
        });
      }),
      deleteCollection: (id) => set((s) => {
        s.collections = s.collections.filter((c) => c.id !== id);
      }),
      addFolder: (collectionId) => set((s) => {
        const col = s.collections.find((c) => c.id === collectionId);
        if (col)
          col.folders.push({
            id: makeId(),
            name: "New Folder",
            requestIds: []
          });
      }),
      addEnvironment: () => set((s) => {
        const id = makeId();
        s.environments.push({ id, name: "New Environment", variables: [] });
      }),
      deleteEnvironment: (id) => set((s) => {
        s.environments = s.environments.filter((e) => e.id !== id);
        if (s.activeEnvironmentId === id) s.activeEnvironmentId = null;
      }),
      updateEnvironmentVar: (envId, varId, patch) => set((s) => {
        const env = s.environments.find((e) => e.id === envId);
        if (env) {
          const v = env.variables.find((v2) => v2.id === varId);
          if (v) Object.assign(v, patch);
        }
      }),
      addEnvironmentVar: (envId) => set((s) => {
        const env = s.environments.find((e) => e.id === envId);
        if (env)
          env.variables.push({
            id: makeId(),
            key: "",
            value: "",
            enabled: true
          });
      }),
      deleteEnvironmentVar: (envId, varId) => set((s) => {
        const env = s.environments.find((e) => e.id === envId);
        if (env) env.variables = env.variables.filter((v) => v.id !== varId);
      }),
      sendRequest: (requestId) => {
        const state = get();
        const req = state.requests[requestId];
        if (!req) return;
        const controller = new AbortController();
        set((s) => {
          s.isLoading = true;
          s.abortSignal = controller;
        });
        const delay = 300 + Math.random() * 500;
        const tls = 40 + Math.random() * 30;
        const dns = 10 + Math.random() * 20;
        const tcp = 20 + Math.random() * 25;
        const waiting = delay * 0.6;
        const download = delay * 0.15;
        const timer = setTimeout(() => {
          if (controller.signal.aborted) return;
          const resolvedUrl = state.resolveUrl(req.url);
          const status = resolvedUrl.includes("error") ? 500 : req.method === "DELETE" ? 204 : req.method === "POST" ? 201 : 200;
          const mockBodies = {
            GET: {
              data: [
                {
                  id: "usr_1",
                  name: "Alice Chen",
                  email: "alice@example.com",
                  role: "admin",
                  createdAt: "2024-01-15T10:00:00Z"
                },
                {
                  id: "usr_2",
                  name: "Bob Smith",
                  email: "bob@example.com",
                  role: "member",
                  createdAt: "2024-02-20T14:30:00Z"
                },
                {
                  id: "usr_3",
                  name: "Carol White",
                  email: "carol@example.com",
                  role: "viewer",
                  createdAt: "2024-03-10T09:15:00Z"
                }
              ],
              meta: { total: 3, page: 1, limit: 20, totalPages: 1 }
            },
            POST: {
              id: `usr_${makeId()}`,
              ...(() => {
                try {
                  return JSON.parse(req.bodyRaw);
                } catch {
                  return {};
                }
              })(),
              createdAt: (/* @__PURE__ */ new Date()).toISOString(),
              updatedAt: (/* @__PURE__ */ new Date()).toISOString()
            },
            PUT: {
              success: true,
              message: "Resource updated",
              updatedAt: (/* @__PURE__ */ new Date()).toISOString()
            },
            PATCH: {
              success: true,
              message: "Resource patched",
              updatedAt: (/* @__PURE__ */ new Date()).toISOString()
            },
            DELETE: null,
            HEAD: null,
            OPTIONS: {
              methods: [
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE",
                "OPTIONS",
                "HEAD"
              ]
            }
          };
          const body = status === 204 ? "" : JSON.stringify(mockBodies[req.method], null, 2);
          const size = new Blob([body]).size;
          const requestId2 = `req-${makeId()}-${Date.now()}`;
          const response = {
            status,
            statusText: status === 200 ? "OK" : status === 201 ? "Created" : status === 204 ? "No Content" : "Internal Server Error",
            time: Math.round(delay),
            size,
            headers: {
              "content-type": "application/json; charset=utf-8",
              "x-request-id": requestId2,
              "x-response-time": `${Math.round(delay)}ms`,
              "cache-control": "no-cache, no-store, must-revalidate",
              "x-powered-by": "VOID Studio Simulator",
              "access-control-allow-origin": "*",
              vary: "Accept-Encoding",
              "content-length": String(size),
              date: (/* @__PURE__ */ new Date()).toUTCString()
            },
            body,
            bodyParsed: body ? (() => {
              try {
                return JSON.parse(body);
              } catch {
                return null;
              }
            })() : null,
            timeline: [
              { phase: "DNS Lookup", duration: Math.round(dns), startAt: 0 },
              {
                phase: "TCP Connect",
                duration: Math.round(tcp),
                startAt: Math.round(dns)
              },
              {
                phase: "TLS Handshake",
                duration: Math.round(tls),
                startAt: Math.round(dns + tcp)
              },
              {
                phase: "Request Sent",
                duration: 5,
                startAt: Math.round(dns + tcp + tls)
              },
              {
                phase: "Waiting (TTFB)",
                duration: Math.round(waiting),
                startAt: Math.round(dns + tcp + tls + 5)
              },
              {
                phase: "Content Download",
                duration: Math.round(download),
                startAt: Math.round(dns + tcp + tls + 5 + waiting)
              }
            ],
            requestId: requestId2,
            savedAt: Date.now()
          };
          const entry = {
            id: makeId(),
            request: { ...req },
            response,
            timestamp: Date.now()
          };
          set((s) => {
            s.activeResponse = response;
            s.isLoading = false;
            s.history = [entry, ...s.history].slice(0, 50);
            s.responseTab = "body";
          });
        }, delay);
        controller.signal.addEventListener("abort", () => clearTimeout(timer));
      },
      cancelRequest: () => {
        const { abortSignal } = get();
        if (abortSignal) abortSignal.abort();
        set((s) => {
          s.isLoading = false;
          s.abortSignal = null;
        });
      },
      addToHistory: (entry) => set((s) => {
        s.history = [entry, ...s.history].slice(0, 50);
      }),
      loadFromHistory: (entry) => set((s) => {
        const id = makeId();
        s.requests[id] = { ...entry.request, id };
        s.activeRequestId = id;
        s.activeResponse = entry.response;
      }),
      toggleCollection: (id) => set((s) => {
        if (s.expandedCollections.has(id)) s.expandedCollections.delete(id);
        else s.expandedCollections.add(id);
      }),
      toggleFolder: (id) => set((s) => {
        if (s.expandedFolders.has(id)) s.expandedFolders.delete(id);
        else s.expandedFolders.add(id);
      }),
      resolveUrl: (url) => {
        const { environments, activeEnvironmentId } = get();
        const env = environments.find((e) => e.id === activeEnvironmentId);
        if (!env) return url;
        let resolved = url;
        for (const v of env.variables) {
          if (v.enabled)
            resolved = resolved.replaceAll(`{{${v.key}}}`, v.value);
        }
        return resolved;
      }
    })),
    {
      name: "void-http-client",
      partialize: (s) => ({
        requests: s.requests,
        collections: s.collections,
        environments: s.environments,
        activeEnvironmentId: s.activeEnvironmentId,
        history: s.history,
        leftTab: s.leftTab,
        expandedCollections: Array.from(s.expandedCollections),
        expandedFolders: Array.from(s.expandedFolders)
      }),
      merge: (persisted, current) => {
        const p = persisted;
        return {
          ...current,
          ...p,
          expandedCollections: new Set(p.expandedCollections ?? []),
          expandedFolders: new Set(p.expandedFolders ?? [])
        };
      }
    }
  )
);
const METHOD_COLORS = {
  GET: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  POST: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  PUT: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  PATCH: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  DELETE: "text-red-400 bg-red-400/10 border-red-400/30",
  HEAD: "text-purple-400 bg-purple-400/10 border-purple-400/30",
  OPTIONS: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30"
};
const HTTP_METHODS = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS"
];
function statusColor(code) {
  if (code >= 500) return "text-red-400";
  if (code >= 400) return "text-orange-400";
  if (code >= 300) return "text-yellow-400";
  if (code >= 200) return "text-emerald-400";
  return "text-muted-foreground";
}
function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
function KvTable({
  rows,
  onChange,
  onAdd,
  onRemove,
  placeholder = "Key"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
    rows.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "checkbox",
          checked: row.enabled,
          onChange: (e) => onChange(row.id, "enabled", e.target.checked),
          className: "h-3.5 w-3.5 flex-shrink-0 accent-cyan-400",
          "data-ocid": `http.kv_checkbox.${i + 1}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: row.key,
          onChange: (e) => onChange(row.id, "key", e.target.value),
          placeholder,
          className: "h-7 flex-1 bg-background/60 text-xs border-border/50"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: row.value,
          onChange: (e) => onChange(row.id, "value", e.target.value),
          placeholder: "Value",
          className: "h-7 flex-1 bg-background/60 text-xs border-border/50"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onRemove(row.id),
          className: "p-1 text-muted-foreground hover:text-red-400 transition-colors",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
        }
      )
    ] }, row.id)),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: onAdd,
        className: "flex items-center gap-1.5 text-xs text-cyan-400/70 hover:text-cyan-400 transition-colors mt-1 self-start",
        "data-ocid": "http.kv_add_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
          " Add Row"
        ]
      }
    )
  ] });
}
function JsonHighlight({ json }) {
  const lines = json.split("\n");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-xs font-mono leading-5 whitespace-pre-wrap break-words", children: lines.map((line, i) => {
    const highlighted = line.replace(/("[^"]*")(?=\s*:)/g, '<span class="text-sky-300">$1</span>').replace(
      /:\s*("[^"]*")/g,
      ': <span class="text-emerald-300">$1</span>'
    ).replace(
      /:\s*(\d+\.?\d*)/g,
      ': <span class="text-amber-300">$1</span>'
    ).replace(
      /:\s*(true|false)/g,
      ': <span class="text-purple-300">$1</span>'
    ).replace(/:\s*(null)/g, ': <span class="text-red-300">$1</span>');
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 flex-shrink-0 select-none text-right pr-3 text-muted-foreground/40 text-[10px] leading-5", children: i + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-foreground/80",
          dangerouslySetInnerHTML: { __html: highlighted }
        }
      )
    ] }, `json-${i}-${line.length}`);
  }) });
}
function TimelineView({ timeline }) {
  const total = timeline.reduce((a, b) => a + b.duration, 0);
  const colors = [
    "bg-purple-400",
    "bg-blue-400",
    "bg-cyan-400",
    "bg-green-400",
    "bg-amber-400",
    "bg-emerald-400"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-4 w-full rounded overflow-hidden gap-px", children: timeline.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        title: `${t.phase}: ${t.duration}ms`,
        style: { width: `${t.duration / total * 100}%` },
        className: `${colors[i % colors.length]} transition-all`
      },
      t.phase
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: timeline.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-2.5 w-2.5 rounded-sm flex-shrink-0 ${colors[i % colors.length]}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-xs text-foreground", children: t.phase }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
        t.duration,
        "ms"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 h-1.5 bg-muted rounded overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-full rounded ${colors[i % colors.length]}`,
          style: { width: `${t.duration / total * 100}%` }
        }
      ) })
    ] }, t.phase)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground border-t border-border/50 pt-2 mt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
        total,
        "ms"
      ] })
    ] })
  ] });
}
function CollectionsSidebar() {
  const store = useHttpClientStore();
  const {
    collections,
    requests,
    activeRequestId,
    expandedCollections,
    expandedFolders
  } = store;
  const renderRequest = (reqId, depth = 1) => {
    const req = requests[reqId];
    if (!req) return null;
    const isActive = activeRequestId === reqId;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => store.setActiveRequest(reqId),
        "data-ocid": "http.request_item",
        style: { paddingLeft: `${depth * 16}px` },
        className: `flex w-full items-center gap-2 py-1 pr-2 text-xs rounded transition-colors ${isActive ? "bg-cyan-400/10 text-cyan-400" : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-[10px] font-bold w-10 flex-shrink-0 ${METHOD_COLORS[req.method].split(" ")[0]}`,
              children: req.method
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: req.name })
        ]
      },
      reqId
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground uppercase tracking-wider", children: "Collections" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          title: "New Collection",
          onClick: () => store.addCollection(),
          className: "p-1 text-muted-foreground hover:text-cyan-400 transition-colors",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 })
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-1", children: collections.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => store.toggleCollection(col.id),
          "data-ocid": "http.collection_toggle",
          className: "flex w-full items-center gap-2 px-2 py-1.5 text-xs font-medium text-foreground hover:bg-muted/30 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "h-2 w-2 rounded-full flex-shrink-0",
                style: { background: col.color }
              }
            ),
            expandedCollections.has(col.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate text-left", children: col.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  store.addRequest(col.id);
                },
                className: "opacity-0 group-hover:opacity-100 p-0.5 hover:text-cyan-400",
                title: "Add Request",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilePlus, { size: 11 })
              }
            )
          ]
        }
      ),
      expandedCollections.has(col.id) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        col.folders.map((folder) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => store.toggleFolder(folder.id),
              className: "flex w-full items-center gap-1.5 pl-4 pr-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/20 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Folder, { size: 11 }),
                expandedFolders.has(folder.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 11 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate text-left", children: folder.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60", children: folder.requestIds.length })
              ]
            }
          ),
          expandedFolders.has(folder.id) && folder.requestIds.map((rid) => renderRequest(rid, 2))
        ] }, folder.id)),
        col.requestIds.map((rid) => renderRequest(rid, 1)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => store.addRequest(col.id),
            className: "flex w-full items-center gap-1.5 pl-6 pr-2 py-1 text-xs text-muted-foreground/50 hover:text-cyan-400 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11 }),
              " New Request"
            ]
          }
        )
      ] })
    ] }, col.id)) }) })
  ] });
}
function HistorySidebar() {
  const { history, loadFromHistory } = useHttpClientStore();
  if (history.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-full gap-2 text-muted-foreground px-4",
        "data-ocid": "http.history_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 28, className: "opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center", children: "No requests yet. Send a request to see history." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-2 border-b border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-foreground", children: "History" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-[10px] text-muted-foreground", children: [
        history.length,
        " / 50"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-1", children: history.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => loadFromHistory(entry),
        "data-ocid": "http.history_item",
        className: "flex w-full flex-col gap-0.5 px-3 py-2 text-xs hover:bg-muted/30 transition-colors border-b border-border/20 last:border-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-bold text-[10px] ${METHOD_COLORS[entry.request.method].split(" ")[0]}`,
                children: entry.request.method
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-mono text-[11px] font-semibold ${statusColor(entry.response.status)}`,
                children: entry.response.status
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-[10px] ml-auto", children: [
              entry.response.time,
              "ms"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-left truncate text-muted-foreground", children: entry.request.url })
        ]
      },
      entry.id
    )) }) })
  ] });
}
function EnvironmentBar() {
  const { environments, activeEnvironmentId, setActiveEnvironment } = useHttpClientStore();
  const [showEditor, setShowEditor] = reactExports.useState(false);
  const activeEnv = environments.find(
    (e) => e.id === activeEnvironmentId
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 border-b border-border/50 bg-card/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 13, className: "text-muted-foreground flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        value: activeEnvironmentId ?? "",
        onChange: (e) => setActiveEnvironment(e.target.value || null),
        className: "flex-1 bg-transparent text-xs text-foreground border-none outline-none cursor-pointer",
        "data-ocid": "http.environment_select",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "No Environment" }),
          environments.map((env) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: env.id, children: env.name }, env.id))
        ]
      }
    ),
    activeEnv && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Badge,
      {
        variant: "outline",
        className: "text-[10px] h-4 px-1.5 border-cyan-400/30 text-cyan-400",
        children: [
          activeEnv.variables.filter((v) => v.enabled).length,
          " ",
          "vars"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setShowEditor((v) => !v),
        className: "p-1 text-muted-foreground hover:text-foreground transition-colors",
        "data-ocid": "http.env_editor_toggle",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { size: 13 })
      }
    ),
    showEditor && activeEnv && /* @__PURE__ */ jsxRuntimeExports.jsx(EnvEditor, { env: activeEnv, onClose: () => setShowEditor(false) })
  ] });
}
function EnvEditor({
  env,
  onClose
}) {
  const { updateEnvironmentVar, addEnvironmentVar, deleteEnvironmentVar } = useHttpClientStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "absolute top-12 right-4 z-50 w-[500px] bg-card border border-border rounded-lg shadow-2xl shadow-black/50 p-4",
      "data-ocid": "http.env_editor",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: env.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 15 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_1fr_24px] gap-1 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wider", children: "Variable" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground uppercase tracking-wider", children: "Current Value" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-64", children: env.variables.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_1fr_24px] gap-1 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: v.key,
              onChange: (e) => updateEnvironmentVar(env.id, v.id, { key: e.target.value }),
              placeholder: "variable",
              className: "h-7 text-xs bg-background/60 border-border/50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: v.value,
              onChange: (e) => updateEnvironmentVar(env.id, v.id, { value: e.target.value }),
              placeholder: "value",
              className: "h-7 text-xs bg-background/60 border-border/50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => deleteEnvironmentVar(env.id, v.id),
              className: "flex items-center justify-center text-muted-foreground hover:text-red-400 transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
            }
          )
        ] }, v.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => addEnvironmentVar(env.id),
            className: "mt-2 flex items-center gap-1.5 text-xs text-cyan-400/70 hover:text-cyan-400 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
              " Add Variable"
            ]
          }
        )
      ]
    }
  );
}
function RequestBuilder({ req }) {
  const store = useHttpClientStore();
  const [showMethodMenu, setShowMethodMenu] = reactExports.useState(false);
  const { requestTab, isLoading } = store;
  const update = reactExports.useCallback(
    (patch) => store.updateRequest(req.id, patch),
    [req.id, store]
  );
  const makeId2 = () => Math.random().toString(36).slice(2, 10);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 border-b border-border/50", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setShowMethodMenu((v) => !v),
            "data-ocid": "http.method_selector",
            className: `flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-bold transition-colors ${METHOD_COLORS[req.method]}`,
            children: [
              req.method,
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 })
            ]
          }
        ),
        showMethodMenu && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 mt-1 z-50 bg-card border border-border rounded-lg shadow-2xl overflow-hidden w-36", children: HTTP_METHODS.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              update({ method: m });
              setShowMethodMenu(false);
            },
            className: `flex w-full items-center gap-2 px-3 py-1.5 text-xs font-bold hover:bg-muted/30 transition-colors ${METHOD_COLORS[m].split(" ")[0]} ${req.method === m ? "bg-muted/30" : ""}`,
            children: m
          },
          m
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: req.url,
          onChange: (e) => update({ url: e.target.value }),
          placeholder: "{{baseUrl}}/endpoint",
          "data-ocid": "http.url_input",
          className: "flex-1 font-mono text-xs h-9 bg-background/60 border-border/60 focus:border-cyan-400/50"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: () => isLoading ? store.cancelRequest() : store.sendRequest(req.id),
          "data-ocid": isLoading ? "http.cancel_button" : "http.send_button",
          className: `h-9 px-5 gap-2 text-xs font-semibold transition-all ${isLoading ? "bg-red-500/20 text-red-400 border border-red-500/40 hover:bg-red-500/30" : "bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_12px_rgba(6,182,212,0.4)]"}`,
          children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { size: 13 }),
            " Cancel"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 13 }),
            " Send"
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border/50 bg-card/20", children: ["params", "headers", "body", "auth", "pre-request", "tests"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => store.setRequestTab(tab),
        "data-ocid": `http.req_tab_${tab}`,
        className: `px-4 py-2 text-xs capitalize transition-colors border-b-2 ${requestTab === tab ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        children: tab === "pre-request" ? "Pre-request" : tab.charAt(0).toUpperCase() + tab.slice(1)
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
      requestTab === "params" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        KvTable,
        {
          rows: req.params,
          onAdd: () => update({
            params: [
              ...req.params,
              { id: makeId2(), key: "", value: "", enabled: true }
            ]
          }),
          onRemove: (id) => update({ params: req.params.filter((p) => p.id !== id) }),
          onChange: (id, field, val) => update({
            params: req.params.map(
              (p) => p.id === id ? { ...p, [field]: val } : p
            )
          }),
          placeholder: "Parameter"
        }
      ),
      requestTab === "headers" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            onChange: (e) => {
              if (!e.target.value) return;
              const preset = e.target.value;
              const presets = {
                json: [
                  {
                    id: makeId2(),
                    key: "Content-Type",
                    value: "application/json",
                    enabled: true
                  },
                  {
                    id: makeId2(),
                    key: "Accept",
                    value: "application/json",
                    enabled: true
                  }
                ],
                xml: [
                  {
                    id: makeId2(),
                    key: "Content-Type",
                    value: "application/xml",
                    enabled: true
                  }
                ],
                form: [
                  {
                    id: makeId2(),
                    key: "Content-Type",
                    value: "application/x-www-form-urlencoded",
                    enabled: true
                  }
                ]
              };
              if (presets[preset])
                update({ headers: [...req.headers, ...presets[preset]] });
              e.target.value = "";
            },
            className: "text-xs bg-card border border-border rounded px-2 py-1 text-muted-foreground",
            "data-ocid": "http.headers_preset_select",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "+ Preset" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "json", children: "JSON" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "xml", children: "XML" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "form", children: "Form" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KvTable,
          {
            rows: req.headers,
            onAdd: () => update({
              headers: [
                ...req.headers,
                { id: makeId2(), key: "", value: "", enabled: true }
              ]
            }),
            onRemove: (id) => update({ headers: req.headers.filter((h) => h.id !== id) }),
            onChange: (id, field, val) => update({
              headers: req.headers.map(
                (h) => h.id === id ? { ...h, [field]: val } : h
              )
            }),
            placeholder: "Header Name"
          }
        )
      ] }),
      requestTab === "body" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: [
          "none",
          "json",
          "xml",
          "text",
          "html",
          "form-data",
          "urlencoded"
        ].map((bt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => update({ bodyType: bt }),
            "data-ocid": `http.body_type_${bt}`,
            className: `px-2.5 py-1 rounded text-xs transition-colors ${req.bodyType === bt ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/40" : "bg-muted/30 text-muted-foreground hover:bg-muted/50"}`,
            children: bt
          },
          bt
        )) }),
        (req.bodyType === "json" || req.bodyType === "xml" || req.bodyType === "text" || req.bodyType === "html") && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: req.bodyRaw,
            onChange: (e) => update({ bodyRaw: e.target.value }),
            placeholder: req.bodyType === "json" ? '{\n  "key": "value"\n}' : "Body content...",
            "data-ocid": "http.body_textarea",
            className: "min-h-[200px] font-mono text-xs bg-background/60 border-border/50 resize-y"
          }
        ),
        req.bodyType === "form-data" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          KvTable,
          {
            rows: req.bodyFormData,
            onAdd: () => update({
              bodyFormData: [
                ...req.bodyFormData,
                { id: makeId2(), key: "", value: "", enabled: true }
              ]
            }),
            onRemove: (id) => update({
              bodyFormData: req.bodyFormData.filter((r) => r.id !== id)
            }),
            onChange: (id, field, val) => update({
              bodyFormData: req.bodyFormData.map(
                (r) => r.id === id ? { ...r, [field]: val } : r
              )
            }),
            placeholder: "Field Name"
          }
        ),
        req.bodyType === "urlencoded" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          KvTable,
          {
            rows: req.bodyUrlEncoded,
            onAdd: () => update({
              bodyUrlEncoded: [
                ...req.bodyUrlEncoded,
                { id: makeId2(), key: "", value: "", enabled: true }
              ]
            }),
            onRemove: (id) => update({
              bodyUrlEncoded: req.bodyUrlEncoded.filter(
                (r) => r.id !== id
              )
            }),
            onChange: (id, field, val) => update({
              bodyUrlEncoded: req.bodyUrlEncoded.map(
                (r) => r.id === id ? { ...r, [field]: val } : r
              )
            }),
            placeholder: "Field Name"
          }
        ),
        req.bodyType === "none" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "This request has no body." })
      ] }),
      requestTab === "auth" && /* @__PURE__ */ jsxRuntimeExports.jsx(AuthTab, { req, update }),
      requestTab === "pre-request" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Script runs before the request is sent." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            readOnly: true,
            value: `// Pre-request script
const token = pm.environment.get('authToken');
if (!token) {
  pm.environment.set('authToken', 'auto-refreshed-token');
}

// Set dynamic timestamp
pm.request.headers.add({
  key: 'X-Request-Time',
  value: new Date().toISOString()
});`,
            className: "min-h-[180px] font-mono text-xs bg-background/60 border-border/50 text-muted-foreground resize-y"
          }
        )
      ] }),
      requestTab === "tests" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Assertions run after the response is received." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            readOnly: true,
            value: `// Test assertions
pm.test('Status 200', () => {
  pm.expect(pm.response.status).to.equal(200);
});

pm.test('Response has data', () => {
  const json = pm.response.json();
  pm.expect(json.data).to.be.an('array');
  pm.expect(json.data.length).to.be.greaterThan(0);
});

pm.test('Response time < 1s', () => {
  pm.expect(pm.response.time).to.be.lessThan(1000);
});`,
            className: "min-h-[180px] font-mono text-xs bg-background/60 border-border/50 text-muted-foreground resize-y"
          }
        )
      ] })
    ] }) })
  ] });
}
function AuthTab({
  req,
  update
}) {
  const authTypes = [
    { value: "none", label: "None" },
    { value: "apikey", label: "API Key" },
    { value: "bearer", label: "Bearer Token" },
    { value: "basic", label: "Basic Auth" },
    { value: "oauth2", label: "OAuth 2.0" },
    { value: "aws", label: "AWS Signature" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: authTypes.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => update({ authType: t.value }),
        "data-ocid": `http.auth_type_${t.value}`,
        className: `px-3 py-1.5 rounded text-xs transition-colors ${req.authType === t.value ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/40" : "bg-muted/30 text-muted-foreground hover:bg-muted/50"}`,
        children: t.label
      },
      t.value
    )) }),
    req.authType === "apikey" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "auth-apikey-name",
            className: "text-xs text-muted-foreground mb-1 block",
            children: "Key"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "auth-apikey-name",
            value: req.authApiKeyName,
            onChange: (e) => update({ authApiKeyName: e.target.value }),
            placeholder: "X-API-Key",
            className: "h-8 text-xs bg-background/60"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "auth-apikey-value",
            className: "text-xs text-muted-foreground mb-1 block",
            children: "Value"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "auth-apikey-value",
            value: req.authApiKeyValue,
            onChange: (e) => update({ authApiKeyValue: e.target.value }),
            placeholder: "your-api-key",
            type: "password",
            className: "h-8 text-xs bg-background/60"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "auth-apikey-in",
            className: "text-xs text-muted-foreground mb-1 block",
            children: "Add to"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            value: req.authApiKeyIn,
            onChange: (e) => update({ authApiKeyIn: e.target.value }),
            id: "auth-apikey-in",
            className: "w-full bg-card border border-border rounded px-3 py-1.5 text-xs text-foreground",
            "data-ocid": "http.auth_apikey_in",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "header", children: "Header" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "query", children: "Query Param" })
            ]
          }
        )
      ] })
    ] }),
    req.authType === "bearer" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "auth-bearer-token",
          className: "text-xs text-muted-foreground mb-1 block",
          children: "Token"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "auth-bearer-token",
          value: req.authBearerToken,
          onChange: (e) => update({ authBearerToken: e.target.value }),
          placeholder: "{{authToken}}",
          className: "h-8 text-xs bg-background/60 font-mono",
          "data-ocid": "http.auth_bearer_input"
        }
      )
    ] }),
    req.authType === "basic" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "auth-basic-user",
            className: "text-xs text-muted-foreground mb-1 block",
            children: "Username"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "auth-basic-user",
            value: req.authBasicUser,
            onChange: (e) => update({ authBasicUser: e.target.value }),
            placeholder: "username",
            className: "h-8 text-xs bg-background/60"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "auth-basic-pass",
            className: "text-xs text-muted-foreground mb-1 block",
            children: "Password"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "auth-basic-pass",
            value: req.authBasicPass,
            onChange: (e) => update({ authBasicPass: e.target.value }),
            placeholder: "password",
            type: "password",
            className: "h-8 text-xs bg-background/60",
            "data-ocid": "http.auth_basic_pass"
          }
        )
      ] })
    ] }),
    (req.authType === "oauth2" || req.authType === "aws") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border/50 bg-muted/20 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: req.authType === "oauth2" ? "OAuth 2.0: Configure your authorization server URL, client ID, and scope in the environment variables. Use the token in requests via {{accessToken}}." : "AWS Signature v4: Set AWS_ACCESS_KEY, AWS_SECRET_KEY, AWS_REGION, and AWS_SERVICE in your environment variables." }) })
  ] });
}
function ResponseViewer({
  response,
  loading
}) {
  const { responseTab, rawResponseView, setResponseTab, toggleRawView } = useHttpClientStore();
  const copyBody = reactExports.useCallback(() => {
    if (response) {
      navigator.clipboard.writeText(response.body);
      ue.success("Response copied");
    }
  }, [response]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-full gap-3",
        "data-ocid": "http.response_loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 32, className: "animate-spin text-cyan-400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sending request..." })
        ]
      }
    );
  }
  if (!response) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-full gap-3 text-muted-foreground",
        "data-ocid": "http.response_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 36, className: "opacity-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Hit Send to see the response" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-60", children: "Or press ⌘↵ to send the current request" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-4 py-2 border-b border-border/50 bg-card/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        response.status < 400 ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14, className: "text-emerald-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 14, className: "text-red-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-sm font-bold font-mono ${statusColor(response.status)}`,
            children: response.status
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: response.statusText })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
          response.time,
          "ms"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { size: 11 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatSize(response.size) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: toggleRawView,
            "data-ocid": "http.raw_toggle",
            className: `px-2 py-0.5 rounded text-xs transition-colors ${rawResponseView ? "bg-cyan-400/20 text-cyan-400" : "text-muted-foreground hover:text-foreground"}`,
            children: "Raw"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: copyBody,
            "data-ocid": "http.copy_response_button",
            className: "p-1 text-muted-foreground hover:text-foreground transition-colors",
            title: "Copy body",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              const blob = new Blob([response.body], {
                type: "application/json"
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "response.json";
              a.click();
              URL.revokeObjectURL(url);
            },
            "data-ocid": "http.save_response_button",
            className: "p-1 text-muted-foreground hover:text-foreground transition-colors",
            title: "Save response",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border/50 bg-card/20", children: ["body", "headers", "cookies", "timeline"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setResponseTab(tab),
        "data-ocid": `http.res_tab_${tab}`,
        className: `px-4 py-2 text-xs capitalize transition-colors border-b-2 ${responseTab === tab ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        children: tab
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(ScrollArea, { className: "flex-1", children: [
      responseTab === "body" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: rawResponseView ? /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-xs font-mono text-foreground whitespace-pre-wrap break-words", children: response.body || "(empty)" }) : response.body ? /* @__PURE__ */ jsxRuntimeExports.jsx(JsonHighlight, { json: response.body }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(empty)" }) }),
      responseTab === "headers" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-1.5 pr-4 text-muted-foreground font-normal uppercase text-[10px] tracking-wider", children: "Header" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-1.5 text-muted-foreground font-normal uppercase text-[10px] tracking-wider", children: "Value" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: Object.entries(response.headers).map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border/20 hover:bg-muted/10",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4 font-mono text-sky-300", children: k }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 font-mono text-foreground break-all", children: v })
            ]
          },
          k
        )) })
      ] }) }),
      responseTab === "cookies" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-col items-center justify-center py-16 gap-2 text-muted-foreground",
          "data-ocid": "http.cookies_empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "No cookies were returned in this response." })
        }
      ),
      responseTab === "timeline" && /* @__PURE__ */ jsxRuntimeExports.jsx(TimelineView, { timeline: response.timeline })
    ] })
  ] });
}
function HttpClientPanel() {
  const store = useHttpClientStore();
  const { activeRequestId, activeResponse, isLoading, leftTab, requests } = store;
  const activeRequest = activeRequestId ? requests[activeRequestId] : null;
  const resolvedUrl = reactExports.useMemo(
    () => activeRequest ? store.resolveUrl(activeRequest.url) : "",
    [activeRequest, store]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full bg-background relative", "data-ocid": "http.panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col w-64 flex-shrink-0 border-r border-border/50 bg-card/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex border-b border-border/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => store.setLeftTab("collections"),
            "data-ocid": "http.left_tab_collections",
            className: `flex-1 flex items-center justify-center gap-1.5 py-2 text-xs transition-colors border-b-2 ${leftTab === "collections" ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FolderPlus, { size: 13 }),
              " Collections"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => store.setLeftTab("history"),
            "data-ocid": "http.left_tab_history",
            className: `flex-1 flex items-center justify-center gap-1.5 py-2 text-xs transition-colors border-b-2 ${leftTab === "history" ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 13 }),
              " History"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden", children: leftTab === "collections" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CollectionsSidebar, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(HistorySidebar, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EnvironmentBar, {}),
      activeRequest && resolvedUrl !== activeRequest.url && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-1 bg-cyan-400/5 border-b border-cyan-400/10 text-[11px] font-mono text-cyan-400/70 truncate", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50 mr-1", children: "Resolved:" }),
        resolvedUrl
      ] }),
      activeRequest ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 min-h-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col w-[55%] min-w-0 border-r border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RequestBuilder, { req: activeRequest }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponseViewer, { response: activeResponse, loading: isLoading }) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center flex-1 gap-4 text-muted-foreground",
          "data-ocid": "http.no_request_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 48, className: "opacity-10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Select a request from the sidebar, or create a new one" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => store.addRequest(),
                "data-ocid": "http.new_request_button",
                className: "gap-2 border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
                  " New Request"
                ]
              }
            )
          ]
        }
      )
    ] })
  ] });
}
export {
  HttpClientPanel as default
};
