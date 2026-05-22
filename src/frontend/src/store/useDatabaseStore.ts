import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type DBTab =
  | "table"
  | "query"
  | "schema"
  | "relationships"
  | "connection";

export interface DBColumn {
  name: string;
  type: string;
  nullable: boolean;
  primaryKey: boolean;
  defaultValue: string;
}
export interface DBTable {
  name: string;
  rowCount: number;
  columns: DBColumn[];
  rows: Record<string, string | number | boolean | null>[];
}

const usersTable: DBTable = {
  name: "users",
  rowCount: 5,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()",
    },
    {
      name: "email",
      type: "VARCHAR(255)",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "name",
      type: "VARCHAR(100)",
      nullable: true,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()",
    },
    {
      name: "is_active",
      type: "BOOLEAN",
      nullable: false,
      primaryKey: false,
      defaultValue: "true",
    },
  ],
  rows: [
    {
      id: "a1b2c3d4",
      email: "alex@void.dev",
      name: "Alex Chen",
      created_at: "2024-01-15",
      is_active: true,
    },
    {
      id: "e5f6g7h8",
      email: "sarah@void.dev",
      name: "Sarah Park",
      created_at: "2024-02-20",
      is_active: true,
    },
    {
      id: "i9j0k1l2",
      email: "marcus@void.dev",
      name: "Marcus Rivera",
      created_at: "2024-03-10",
      is_active: true,
    },
    {
      id: "m3n4o5p6",
      email: "priya@void.dev",
      name: "Priya Nair",
      created_at: "2024-04-05",
      is_active: false,
    },
    {
      id: "q7r8s9t0",
      email: "admin@void.dev",
      name: "System Admin",
      created_at: "2024-01-01",
      is_active: true,
    },
  ],
};

const postsTable: DBTable = {
  name: "posts",
  rowCount: 3,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()",
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "title",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "body",
      type: "TEXT",
      nullable: true,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "published",
      type: "BOOLEAN",
      nullable: false,
      primaryKey: false,
      defaultValue: "false",
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()",
    },
  ],
  rows: [
    {
      id: "p1",
      user_id: "a1b2c3d4",
      title: "Getting Started with VOID",
      body: "...",
      published: true,
      created_at: "2024-05-01",
    },
    {
      id: "p2",
      user_id: "e5f6g7h8",
      title: "Advanced TypeScript Patterns",
      body: "...",
      published: true,
      created_at: "2024-05-10",
    },
    {
      id: "p3",
      user_id: "i9j0k1l2",
      title: "Draft Post",
      body: "...",
      published: false,
      created_at: "2024-05-15",
    },
  ],
};

const commentsTable: DBTable = {
  name: "comments",
  rowCount: 4,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()",
    },
    {
      name: "post_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "body",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()",
    },
  ],
  rows: [
    {
      id: "c1",
      post_id: "p1",
      user_id: "e5f6g7h8",
      body: "Great post!",
      created_at: "2024-05-02",
    },
    {
      id: "c2",
      post_id: "p1",
      user_id: "m3n4o5p6",
      body: "Very helpful.",
      created_at: "2024-05-03",
    },
    {
      id: "c3",
      post_id: "p2",
      user_id: "a1b2c3d4",
      body: "Nice patterns!",
      created_at: "2024-05-11",
    },
    {
      id: "c4",
      post_id: "p2",
      user_id: "i9j0k1l2",
      body: "Thanks for sharing.",
      created_at: "2024-05-12",
    },
  ],
};

const sessionsTable: DBTable = {
  name: "sessions",
  rowCount: 2,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()",
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "token",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "expires_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
  ],
  rows: [
    {
      id: "s1",
      user_id: "a1b2c3d4",
      token: "tok_abc123",
      expires_at: "2024-12-31",
    },
    {
      id: "s2",
      user_id: "e5f6g7h8",
      token: "tok_def456",
      expires_at: "2024-12-31",
    },
  ],
};

const apiKeysTable: DBTable = {
  name: "api_keys",
  rowCount: 2,
  columns: [
    {
      name: "id",
      type: "UUID",
      nullable: false,
      primaryKey: true,
      defaultValue: "gen_random_uuid()",
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "name",
      type: "VARCHAR(100)",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "key_hash",
      type: "TEXT",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "last_used",
      type: "TIMESTAMP",
      nullable: true,
      primaryKey: false,
      defaultValue: "",
    },
  ],
  rows: [
    {
      id: "k1",
      user_id: "a1b2c3d4",
      name: "Production Key",
      key_hash: "sha256:abc...",
      last_used: "2024-05-20",
    },
    {
      id: "k2",
      user_id: "e5f6g7h8",
      name: "Dev Key",
      key_hash: "sha256:def...",
      last_used: "2024-05-18",
    },
  ],
};

const analyticsTable: DBTable = {
  name: "analytics_events",
  rowCount: 6,
  columns: [
    {
      name: "id",
      type: "BIGSERIAL",
      nullable: false,
      primaryKey: true,
      defaultValue: "",
    },
    {
      name: "event",
      type: "VARCHAR(100)",
      nullable: false,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "user_id",
      type: "UUID",
      nullable: true,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "properties",
      type: "JSONB",
      nullable: true,
      primaryKey: false,
      defaultValue: "",
    },
    {
      name: "created_at",
      type: "TIMESTAMP",
      nullable: false,
      primaryKey: false,
      defaultValue: "NOW()",
    },
  ],
  rows: [
    {
      id: 1,
      event: "page_view",
      user_id: "a1b2c3d4",
      properties: '{"path":"/"}',
      created_at: "2024-05-20",
    },
    {
      id: 2,
      event: "sign_up",
      user_id: "e5f6g7h8",
      properties: '{"method":"email"}',
      created_at: "2024-05-19",
    },
    {
      id: 3,
      event: "click",
      user_id: "a1b2c3d4",
      properties: '{"button":"deploy"}',
      created_at: "2024-05-20",
    },
    {
      id: 4,
      event: "page_view",
      user_id: null,
      properties: '{"path":"/login"}',
      created_at: "2024-05-20",
    },
    {
      id: 5,
      event: "login",
      user_id: "m3n4o5p6",
      properties: '{"method":"github"}',
      created_at: "2024-05-18",
    },
    {
      id: 6,
      event: "deploy",
      user_id: "a1b2c3d4",
      properties: '{"env":"prod"}',
      created_at: "2024-05-17",
    },
  ],
};

interface DatabaseState {
  activeTab: DBTab;
  selectedTable: string;
  tables: DBTable[];
  queryText: string;
  queryResult: Record<string, string | number | boolean | null>[];
  queryRunning: boolean;
  queryTime: number;
  sortColumn: string;
  sortDir: "asc" | "desc";
  page: number;
  pageSize: number;
  setActiveTab: (tab: DBTab) => void;
  setSelectedTable: (name: string) => void;
  setQueryText: (q: string) => void;
  runQuery: () => void;
  setSort: (col: string) => void;
  setPage: (p: number) => void;
}

export const useDatabaseStore = create<DatabaseState>()(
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
        analyticsTable,
      ],
      queryText: "SELECT * FROM users LIMIT 10;",
      queryResult: [],
      queryRunning: false,
      queryTime: 0,
      sortColumn: "",
      sortDir: "asc",
      page: 0,
      pageSize: 10,
      setActiveTab: (tab) =>
        set((s) => {
          s.activeTab = tab;
        }),
      setSelectedTable: (name) =>
        set((s) => {
          s.selectedTable = name;
          s.page = 0;
        }),
      setQueryText: (q) =>
        set((s) => {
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
          300 + Math.random() * 400,
        );
      },
      setSort: (col) =>
        set((s) => {
          if (s.sortColumn === col)
            s.sortDir = s.sortDir === "asc" ? "desc" : "asc";
          else {
            s.sortColumn = col;
            s.sortDir = "asc";
          }
        }),
      setPage: (p) =>
        set((s) => {
          s.page = p;
        }),
    })),
    { name: "void-database" },
  ),
);
