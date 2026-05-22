import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export interface ScriptEntry {
  key: string;
  value: string;
}
export interface DependencyEntry {
  name: string;
  version: string;
  type: "dep" | "devDep" | "peerDep";
}
export interface PathAlias {
  alias: string;
  paths: string;
}
export interface ProxyRule {
  from: string;
  to: string;
}
export interface EnvVarEntry {
  key: string;
  value: string;
  type: "string" | "number" | "boolean";
  required: boolean;
  description: string;
}

export type ProjectSettingsTab =
  | "package"
  | "tsconfig"
  | "vite"
  | "env"
  | "gitignore";

interface PackageConfig {
  name: string;
  version: string;
  description: string;
  author: string;
  license: string;
  main: string;
  scripts: ScriptEntry[];
  dependencies: DependencyEntry[];
  keywords: string[];
}

interface TsConfig {
  target: string;
  module: string;
  strict: boolean;
  noImplicitAny: boolean;
  strictNullChecks: boolean;
  esModuleInterop: boolean;
  skipLibCheck: boolean;
  outDir: string;
  rootDir: string;
  paths: PathAlias[];
  lib: string[];
}

interface ViteConfig {
  base: string;
  outDir: string;
  port: number;
  proxyRules: ProxyRule[];
  plugins: string[];
  optimizeDepsInclude: string;
  optimizeDepsExclude: string;
}

interface ProjectSettingsState {
  activeTab: ProjectSettingsTab;
  packageConfig: PackageConfig;
  tsConfig: TsConfig;
  viteConfig: ViteConfig;
  envVars: EnvVarEntry[];
  gitignoreContent: string;
  setActiveTab: (tab: ProjectSettingsTab) => void;
  setPackageField: (
    field: keyof PackageConfig,
    value: PackageConfig[keyof PackageConfig],
  ) => void;
  addScript: () => void;
  updateScript: (index: number, field: "key" | "value", value: string) => void;
  removeScript: (index: number) => void;
  addDependency: () => void;
  updateDependency: (
    index: number,
    field: keyof DependencyEntry,
    value: string,
  ) => void;
  removeDependency: (index: number) => void;
  addKeyword: (kw: string) => void;
  removeKeyword: (kw: string) => void;
  setTsField: (field: keyof TsConfig, value: TsConfig[keyof TsConfig]) => void;
  setViteField: (
    field: keyof ViteConfig,
    value: ViteConfig[keyof ViteConfig],
  ) => void;
  addEnvVar: () => void;
  updateEnvVar: (
    index: number,
    field: keyof EnvVarEntry,
    value: string | boolean,
  ) => void;
  removeEnvVar: (index: number) => void;
  setGitignore: (content: string) => void;
}

const defaultPackage: PackageConfig = {
  name: "void-studio-project",
  version: "1.0.0",
  description: "A project built with VOID Studio",
  author: "VOID User",
  license: "MIT",
  main: "src/main.tsx",
  scripts: [
    { key: "dev", value: "vite" },
    { key: "build", value: "tsc && vite build" },
    { key: "preview", value: "vite preview" },
    { key: "test", value: "vitest" },
  ],
  dependencies: [
    { name: "react", version: "^19.0.0", type: "dep" },
    { name: "react-dom", version: "^19.0.0", type: "dep" },
    { name: "typescript", version: "^5.6.0", type: "devDep" },
    { name: "vite", version: "^6.0.0", type: "devDep" },
  ],
  keywords: ["react", "typescript", "vite"],
};

const defaultTs: TsConfig = {
  target: "ES2022",
  module: "ESNext",
  strict: true,
  noImplicitAny: true,
  strictNullChecks: true,
  esModuleInterop: true,
  skipLibCheck: true,
  outDir: "./dist",
  rootDir: "./src",
  paths: [{ alias: "@/*", paths: "src/*" }],
  lib: ["ES2022", "DOM", "DOM.Iterable"],
};

const defaultVite: ViteConfig = {
  base: "/",
  outDir: "dist",
  port: 5173,
  proxyRules: [{ from: "/api", to: "http://localhost:3000" }],
  plugins: ["@vitejs/plugin-react", "tailwindcss"],
  optimizeDepsInclude: "react,react-dom",
  optimizeDepsExclude: "",
};

const defaultEnvVars: EnvVarEntry[] = [
  {
    key: "VITE_APP_TITLE",
    value: "VOID Studio",
    type: "string",
    required: true,
    description: "App display name",
  },
  {
    key: "VITE_API_URL",
    value: "http://localhost:3000",
    type: "string",
    required: true,
    description: "API base URL",
  },
  {
    key: "VITE_DEBUG",
    value: "false",
    type: "boolean",
    required: false,
    description: "Enable debug mode",
  },
];

const defaultGitignore = `# Dependencies
node_modules/
.pnp
.pnp.js

# Build outputs
dist/
build/
.output/

# Environment variables
.env
.env.local
.env.*.local

# Editor
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*
`;

export const useProjectSettingsStore = create<ProjectSettingsState>()(
  persist(
    immer((set) => ({
      activeTab: "package",
      packageConfig: defaultPackage,
      tsConfig: defaultTs,
      viteConfig: defaultVite,
      envVars: defaultEnvVars,
      gitignoreContent: defaultGitignore,

      setActiveTab: (tab) =>
        set((s) => {
          s.activeTab = tab;
        }),
      setPackageField: (field, value) =>
        set((s) => {
          (s.packageConfig as Record<string, unknown>)[field as string] = value;
        }),
      addScript: () =>
        set((s) => {
          s.packageConfig.scripts.push({ key: "", value: "" });
        }),
      updateScript: (i, field, value) =>
        set((s) => {
          s.packageConfig.scripts[i][field] = value;
        }),
      removeScript: (i) =>
        set((s) => {
          s.packageConfig.scripts.splice(i, 1);
        }),
      addDependency: () =>
        set((s) => {
          s.packageConfig.dependencies.push({
            name: "",
            version: "",
            type: "dep",
          });
        }),
      updateDependency: (i, field, value) =>
        set((s) => {
          (s.packageConfig.dependencies[i] as Record<string, unknown>)[field] =
            value;
        }),
      removeDependency: (i) =>
        set((s) => {
          s.packageConfig.dependencies.splice(i, 1);
        }),
      addKeyword: (kw) =>
        set((s) => {
          if (!s.packageConfig.keywords.includes(kw))
            s.packageConfig.keywords.push(kw);
        }),
      removeKeyword: (kw) =>
        set((s) => {
          s.packageConfig.keywords = s.packageConfig.keywords.filter(
            (k) => k !== kw,
          );
        }),
      setTsField: (field, value) =>
        set((s) => {
          (s.tsConfig as Record<string, unknown>)[field as string] = value;
        }),
      setViteField: (field, value) =>
        set((s) => {
          (s.viteConfig as Record<string, unknown>)[field as string] = value;
        }),
      addEnvVar: () =>
        set((s) => {
          s.envVars.push({
            key: "",
            value: "",
            type: "string",
            required: false,
            description: "",
          });
        }),
      updateEnvVar: (i, field, value) =>
        set((s) => {
          (s.envVars[i] as Record<string, unknown>)[field] = value;
        }),
      removeEnvVar: (i) =>
        set((s) => {
          s.envVars.splice(i, 1);
        }),
      setGitignore: (content) =>
        set((s) => {
          s.gitignoreContent = content;
        }),
    })),
    { name: "void-project-settings" },
  ),
);
