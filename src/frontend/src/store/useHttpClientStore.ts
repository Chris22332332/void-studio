import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "HEAD"
  | "OPTIONS";
export type BodyType =
  | "none"
  | "json"
  | "xml"
  | "text"
  | "html"
  | "form-data"
  | "urlencoded";
export type AuthType =
  | "none"
  | "apikey"
  | "bearer"
  | "basic"
  | "oauth2"
  | "aws";

export interface KeyValuePair {
  id: string;
  key: string;
  value: string;
  enabled: boolean;
  description?: string;
}

export interface HttpRequest {
  id: string;
  name: string;
  method: HttpMethod;
  url: string;
  params: KeyValuePair[];
  headers: KeyValuePair[];
  bodyType: BodyType;
  bodyRaw: string;
  bodyFormData: KeyValuePair[];
  bodyUrlEncoded: KeyValuePair[];
  authType: AuthType;
  authApiKeyName: string;
  authApiKeyValue: string;
  authApiKeyIn: "header" | "query";
  authBearerToken: string;
  authBasicUser: string;
  authBasicPass: string;
  collectionId?: string;
  folderId?: string;
  createdAt: number;
}

export interface HttpResponse {
  status: number;
  statusText: string;
  time: number;
  size: number;
  headers: Record<string, string>;
  body: string;
  bodyParsed: unknown;
  timeline: TimelineEntry[];
  requestId: string;
  savedAt: number;
}

export interface TimelineEntry {
  phase: string;
  duration: number;
  startAt: number;
}

export interface HistoryEntry {
  id: string;
  request: HttpRequest;
  response: HttpResponse;
  timestamp: number;
}

export interface CollectionFolder {
  id: string;
  name: string;
  requestIds: string[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  folders: CollectionFolder[];
  requestIds: string[];
  color: string;
}

export interface Environment {
  id: string;
  name: string;
  variables: KeyValuePair[];
}

const DEFAULT_HEADERS: KeyValuePair[] = [
  { id: "h1", key: "Content-Type", value: "application/json", enabled: true },
  { id: "h2", key: "Accept", value: "application/json", enabled: true },
];

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

const EXAMPLE_REQUESTS: Record<string, HttpRequest> = {
  req1: {
    id: "req1",
    name: "List Users",
    method: "GET",
    url: "{{baseUrl}}/users",
    params: [
      { id: "p1", key: "page", value: "1", enabled: true },
      { id: "p2", key: "limit", value: "20", enabled: true },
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
    createdAt: Date.now(),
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
      2,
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
    createdAt: Date.now(),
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
    createdAt: Date.now(),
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
    createdAt: Date.now(),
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
    createdAt: Date.now(),
  },
  req6: {
    id: "req6",
    name: "GitHub Login",
    method: "POST",
    url: "https://github.com/login/oauth/access_token",
    params: [],
    headers: [
      { id: "h3", key: "Accept", value: "application/json", enabled: true },
    ],
    bodyType: "json",
    bodyRaw: JSON.stringify(
      { client_id: "{{githubClientId}}", code: "{{oauthCode}}" },
      null,
      2,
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
    createdAt: Date.now(),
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
        enabled: true,
      },
      {
        id: "h5",
        key: "Content-Type",
        value: "application/json",
        enabled: true,
      },
    ],
    bodyType: "json",
    bodyRaw: JSON.stringify(
      { type: "payment_intent.succeeded", data: { object: { id: "pi_test" } } },
      null,
      2,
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
    createdAt: Date.now(),
  },
};

const DEFAULT_COLLECTIONS: Collection[] = [
  {
    id: "col1",
    name: "REST APIs",
    description: "Core REST endpoints",
    color: "#06b6d4",
    folders: [
      { id: "f1", name: "Users", requestIds: ["req1", "req2", "req3", "req4"] },
    ],
    requestIds: [],
  },
  {
    id: "col2",
    name: "GraphQL",
    description: "GraphQL queries and mutations",
    color: "#a78bfa",
    folders: [{ id: "f2", name: "Queries", requestIds: ["req5"] }],
    requestIds: [],
  },
  {
    id: "col3",
    name: "Auth Flows",
    description: "OAuth and authentication",
    color: "#34d399",
    folders: [],
    requestIds: ["req6"],
  },
  {
    id: "col4",
    name: "Webhooks",
    description: "Incoming webhook testing",
    color: "#f59e0b",
    folders: [],
    requestIds: ["req7"],
  },
];

const DEFAULT_ENVIRONMENTS: Environment[] = [
  {
    id: "env1",
    name: "Development",
    variables: [
      {
        id: "v1",
        key: "baseUrl",
        value: "http://localhost:3000/api",
        enabled: true,
      },
      { id: "v2", key: "authToken", value: "dev-token-123", enabled: true },
      { id: "v3", key: "userId", value: "user_abc", enabled: true },
      {
        id: "v4",
        key: "graphqlUrl",
        value: "http://localhost:3000",
        enabled: true,
      },
    ],
  },
  {
    id: "env2",
    name: "Staging",
    variables: [
      {
        id: "v5",
        key: "baseUrl",
        value: "https://staging-api.example.com",
        enabled: true,
      },
      { id: "v6", key: "authToken", value: "stg-token-456", enabled: true },
      { id: "v7", key: "userId", value: "user_xyz", enabled: true },
    ],
  },
  {
    id: "env3",
    name: "Production",
    variables: [
      {
        id: "v8",
        key: "baseUrl",
        value: "https://api.example.com",
        enabled: true,
      },
      {
        id: "v9",
        key: "authToken",
        value: "",
        enabled: true,
        description: "Set before use",
      },
    ],
  },
];

interface HttpClientState {
  requests: Record<string, HttpRequest>;
  collections: Collection[];
  environments: Environment[];
  activeEnvironmentId: string | null;
  activeRequestId: string | null;
  activeResponse: HttpResponse | null;
  history: HistoryEntry[];
  isLoading: boolean;
  abortSignal: AbortController | null;
  leftTab: "collections" | "history";
  requestTab: "params" | "headers" | "body" | "auth" | "pre-request" | "tests";
  responseTab: "body" | "headers" | "cookies" | "timeline";
  rawResponseView: boolean;
  expandedCollections: Set<string>;
  expandedFolders: Set<string>;

  setActiveRequest: (id: string) => void;
  setActiveEnvironment: (id: string | null) => void;
  setLeftTab: (t: "collections" | "history") => void;
  setRequestTab: (t: HttpClientState["requestTab"]) => void;
  setResponseTab: (t: HttpClientState["responseTab"]) => void;
  toggleRawView: () => void;
  updateRequest: (id: string, patch: Partial<HttpRequest>) => void;
  addRequest: (collectionId?: string, folderId?: string) => string;
  deleteRequest: (id: string) => void;
  addCollection: () => void;
  deleteCollection: (id: string) => void;
  addFolder: (collectionId: string) => void;
  addEnvironment: () => void;
  deleteEnvironment: (id: string) => void;
  updateEnvironmentVar: (
    envId: string,
    varId: string,
    patch: Partial<KeyValuePair>,
  ) => void;
  addEnvironmentVar: (envId: string) => void;
  deleteEnvironmentVar: (envId: string, varId: string) => void;
  sendRequest: (requestId: string) => void;
  cancelRequest: () => void;
  addToHistory: (entry: HistoryEntry) => void;
  loadFromHistory: (entry: HistoryEntry) => void;
  toggleCollection: (id: string) => void;
  toggleFolder: (id: string) => void;
  resolveUrl: (url: string) => string;
}

export const useHttpClientStore = create<HttpClientState>()(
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
      expandedCollections: new Set(["col1", "col2"]),
      expandedFolders: new Set(["f1"]),

      setActiveRequest: (id) =>
        set((s) => {
          s.activeRequestId = id;
          s.activeResponse = null;
        }),
      setActiveEnvironment: (id) =>
        set((s) => {
          s.activeEnvironmentId = id;
        }),
      setLeftTab: (t) =>
        set((s) => {
          s.leftTab = t;
        }),
      setRequestTab: (t) =>
        set((s) => {
          s.requestTab = t;
        }),
      setResponseTab: (t) =>
        set((s) => {
          s.responseTab = t;
        }),
      toggleRawView: () =>
        set((s) => {
          s.rawResponseView = !s.rawResponseView;
        }),

      updateRequest: (id, patch) =>
        set((s) => {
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
            createdAt: Date.now(),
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

      deleteRequest: (id) =>
        set((s) => {
          delete s.requests[id];
          for (const col of s.collections) {
            col.requestIds = col.requestIds.filter((r) => r !== id);
            for (const folder of col.folders) {
              folder.requestIds = folder.requestIds.filter((r) => r !== id);
            }
          }
          if (s.activeRequestId === id) s.activeRequestId = null;
        }),

      addCollection: () =>
        set((s) => {
          const id = makeId();
          const colors = [
            "#06b6d4",
            "#a78bfa",
            "#34d399",
            "#f59e0b",
            "#f87171",
            "#60a5fa",
          ];
          s.collections.push({
            id,
            name: "New Collection",
            description: "",
            color: colors[s.collections.length % colors.length],
            folders: [],
            requestIds: [],
          });
        }),

      deleteCollection: (id) =>
        set((s) => {
          s.collections = s.collections.filter((c) => c.id !== id);
        }),

      addFolder: (collectionId) =>
        set((s) => {
          const col = s.collections.find((c) => c.id === collectionId);
          if (col)
            col.folders.push({
              id: makeId(),
              name: "New Folder",
              requestIds: [],
            });
        }),

      addEnvironment: () =>
        set((s) => {
          const id = makeId();
          s.environments.push({ id, name: "New Environment", variables: [] });
        }),

      deleteEnvironment: (id) =>
        set((s) => {
          s.environments = s.environments.filter((e) => e.id !== id);
          if (s.activeEnvironmentId === id) s.activeEnvironmentId = null;
        }),

      updateEnvironmentVar: (envId, varId, patch) =>
        set((s) => {
          const env = s.environments.find((e) => e.id === envId);
          if (env) {
            const v = env.variables.find((v) => v.id === varId);
            if (v) Object.assign(v, patch);
          }
        }),

      addEnvironmentVar: (envId) =>
        set((s) => {
          const env = s.environments.find((e) => e.id === envId);
          if (env)
            env.variables.push({
              id: makeId(),
              key: "",
              value: "",
              enabled: true,
            });
        }),

      deleteEnvironmentVar: (envId, varId) =>
        set((s) => {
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
          const status = resolvedUrl.includes("error")
            ? 500
            : req.method === "DELETE"
              ? 204
              : req.method === "POST"
                ? 201
                : 200;

          const mockBodies: Record<HttpMethod, unknown> = {
            GET: {
              data: [
                {
                  id: "usr_1",
                  name: "Alice Chen",
                  email: "alice@example.com",
                  role: "admin",
                  createdAt: "2024-01-15T10:00:00Z",
                },
                {
                  id: "usr_2",
                  name: "Bob Smith",
                  email: "bob@example.com",
                  role: "member",
                  createdAt: "2024-02-20T14:30:00Z",
                },
                {
                  id: "usr_3",
                  name: "Carol White",
                  email: "carol@example.com",
                  role: "viewer",
                  createdAt: "2024-03-10T09:15:00Z",
                },
              ],
              meta: { total: 3, page: 1, limit: 20, totalPages: 1 },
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
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            PUT: {
              success: true,
              message: "Resource updated",
              updatedAt: new Date().toISOString(),
            },
            PATCH: {
              success: true,
              message: "Resource patched",
              updatedAt: new Date().toISOString(),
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
                "HEAD",
              ],
            },
          };

          const body =
            status === 204
              ? ""
              : JSON.stringify(mockBodies[req.method], null, 2);
          const size = new Blob([body]).size;
          const requestId = `req-${makeId()}-${Date.now()}`;

          const response: HttpResponse = {
            status,
            statusText:
              status === 200
                ? "OK"
                : status === 201
                  ? "Created"
                  : status === 204
                    ? "No Content"
                    : "Internal Server Error",
            time: Math.round(delay),
            size,
            headers: {
              "content-type": "application/json; charset=utf-8",
              "x-request-id": requestId,
              "x-response-time": `${Math.round(delay)}ms`,
              "cache-control": "no-cache, no-store, must-revalidate",
              "x-powered-by": "VOID Studio Simulator",
              "access-control-allow-origin": "*",
              vary: "Accept-Encoding",
              "content-length": String(size),
              date: new Date().toUTCString(),
            },
            body,
            bodyParsed: body
              ? (() => {
                  try {
                    return JSON.parse(body);
                  } catch {
                    return null;
                  }
                })()
              : null,
            timeline: [
              { phase: "DNS Lookup", duration: Math.round(dns), startAt: 0 },
              {
                phase: "TCP Connect",
                duration: Math.round(tcp),
                startAt: Math.round(dns),
              },
              {
                phase: "TLS Handshake",
                duration: Math.round(tls),
                startAt: Math.round(dns + tcp),
              },
              {
                phase: "Request Sent",
                duration: 5,
                startAt: Math.round(dns + tcp + tls),
              },
              {
                phase: "Waiting (TTFB)",
                duration: Math.round(waiting),
                startAt: Math.round(dns + tcp + tls + 5),
              },
              {
                phase: "Content Download",
                duration: Math.round(download),
                startAt: Math.round(dns + tcp + tls + 5 + waiting),
              },
            ],
            requestId,
            savedAt: Date.now(),
          };

          const entry: HistoryEntry = {
            id: makeId(),
            request: { ...req },
            response,
            timestamp: Date.now(),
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

      addToHistory: (entry) =>
        set((s) => {
          s.history = [entry, ...s.history].slice(0, 50);
        }),

      loadFromHistory: (entry) =>
        set((s) => {
          const id = makeId();
          s.requests[id] = { ...entry.request, id };
          s.activeRequestId = id;
          s.activeResponse = entry.response;
        }),

      toggleCollection: (id) =>
        set((s) => {
          if (s.expandedCollections.has(id)) s.expandedCollections.delete(id);
          else s.expandedCollections.add(id);
        }),

      toggleFolder: (id) =>
        set((s) => {
          if (s.expandedFolders.has(id)) s.expandedFolders.delete(id);
          else s.expandedFolders.add(id);
        }),

      resolveUrl: (url: string) => {
        const { environments, activeEnvironmentId } = get();
        const env = environments.find((e) => e.id === activeEnvironmentId);
        if (!env) return url;
        let resolved = url;
        for (const v of env.variables) {
          if (v.enabled)
            resolved = resolved.replaceAll(`{{${v.key}}}`, v.value);
        }
        return resolved;
      },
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
        expandedFolders: Array.from(s.expandedFolders),
      }),
      merge: (persisted, current) => {
        const p = persisted as Partial<HttpClientState> & {
          expandedCollections?: string[];
          expandedFolders?: string[];
        };
        return {
          ...current,
          ...p,
          expandedCollections: new Set(p.expandedCollections ?? []),
          expandedFolders: new Set(p.expandedFolders ?? []),
        };
      },
    },
  ),
);
