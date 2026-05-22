import { c as createLucideIcon, t as create, w as persist, v as immer, j as jsxRuntimeExports, a8 as Settings2, q as GitBranch, r as reactExports, X, N as CodeXml } from "./index-Dq_6sG3e.js";
import { B as Button } from "./button-BAU79zGX.js";
import { I as Input } from "./input-C3PVuk6O.js";
import { L as Label, S as Switch } from "./switch-D6y0isrL.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { T as Textarea } from "./textarea-BKjJ53g7.js";
import { F as FileText } from "./file-text-CXcAuIXe.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { C as ChevronRight } from "./chevron-right-CAwjeeCN.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import "./index-CO9RiIsi.js";
import "./index-T20w_DFi.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10 12.5 8 15l2 2.5", key: "1tg20x" }],
  ["path", { d: "m14 12.5 2 2.5-2 2.5", key: "yinavb" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", key: "1mlx9k" }]
];
const FileCode = createLucideIcon("file-code", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  [
    "path",
    { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
  ],
  [
    "path",
    { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
  ]
];
const FileJson = createLucideIcon("file-json", __iconNode);
const defaultPackage = {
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
    { key: "test", value: "vitest" }
  ],
  dependencies: [
    { name: "react", version: "^19.0.0", type: "dep" },
    { name: "react-dom", version: "^19.0.0", type: "dep" },
    { name: "typescript", version: "^5.6.0", type: "devDep" },
    { name: "vite", version: "^6.0.0", type: "devDep" }
  ],
  keywords: ["react", "typescript", "vite"]
};
const defaultTs = {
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
  lib: ["ES2022", "DOM", "DOM.Iterable"]
};
const defaultVite = {
  base: "/",
  outDir: "dist",
  port: 5173,
  proxyRules: [{ from: "/api", to: "http://localhost:3000" }],
  plugins: ["@vitejs/plugin-react", "tailwindcss"],
  optimizeDepsInclude: "react,react-dom",
  optimizeDepsExclude: ""
};
const defaultEnvVars = [
  {
    key: "VITE_APP_TITLE",
    value: "VOID Studio",
    type: "string",
    required: true,
    description: "App display name"
  },
  {
    key: "VITE_API_URL",
    value: "http://localhost:3000",
    type: "string",
    required: true,
    description: "API base URL"
  },
  {
    key: "VITE_DEBUG",
    value: "false",
    type: "boolean",
    required: false,
    description: "Enable debug mode"
  }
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
const useProjectSettingsStore = create()(
  persist(
    immer((set) => ({
      activeTab: "package",
      packageConfig: defaultPackage,
      tsConfig: defaultTs,
      viteConfig: defaultVite,
      envVars: defaultEnvVars,
      gitignoreContent: defaultGitignore,
      setActiveTab: (tab) => set((s) => {
        s.activeTab = tab;
      }),
      setPackageField: (field, value) => set((s) => {
        s.packageConfig[field] = value;
      }),
      addScript: () => set((s) => {
        s.packageConfig.scripts.push({ key: "", value: "" });
      }),
      updateScript: (i, field, value) => set((s) => {
        s.packageConfig.scripts[i][field] = value;
      }),
      removeScript: (i) => set((s) => {
        s.packageConfig.scripts.splice(i, 1);
      }),
      addDependency: () => set((s) => {
        s.packageConfig.dependencies.push({
          name: "",
          version: "",
          type: "dep"
        });
      }),
      updateDependency: (i, field, value) => set((s) => {
        s.packageConfig.dependencies[i][field] = value;
      }),
      removeDependency: (i) => set((s) => {
        s.packageConfig.dependencies.splice(i, 1);
      }),
      addKeyword: (kw) => set((s) => {
        if (!s.packageConfig.keywords.includes(kw))
          s.packageConfig.keywords.push(kw);
      }),
      removeKeyword: (kw) => set((s) => {
        s.packageConfig.keywords = s.packageConfig.keywords.filter(
          (k) => k !== kw
        );
      }),
      setTsField: (field, value) => set((s) => {
        s.tsConfig[field] = value;
      }),
      setViteField: (field, value) => set((s) => {
        s.viteConfig[field] = value;
      }),
      addEnvVar: () => set((s) => {
        s.envVars.push({
          key: "",
          value: "",
          type: "string",
          required: false,
          description: ""
        });
      }),
      updateEnvVar: (i, field, value) => set((s) => {
        s.envVars[i][field] = value;
      }),
      removeEnvVar: (i) => set((s) => {
        s.envVars.splice(i, 1);
      }),
      setGitignore: (content) => set((s) => {
        s.gitignoreContent = content;
      })
    })),
    { name: "void-project-settings" }
  )
);
const TABS = [
  { id: "package", label: "package.json", icon: FileJson },
  { id: "tsconfig", label: "tsconfig.json", icon: FileCode },
  { id: "vite", label: "vite.config.ts", icon: Settings2 },
  { id: "env", label: ".env", icon: FileText },
  { id: "gitignore", label: ".gitignore", icon: GitBranch }
];
const DEP_COLORS = {
  dep: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  devDep: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  peerDep: "bg-orange-500/20 text-orange-300 border-orange-500/30"
};
function JsonPreview({ data }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full rounded-lg border border-border bg-[#0a0a12] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { size: 12 }),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "JSON Preview" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "whitespace-pre-wrap font-mono text-xs text-cyan-300/80 leading-relaxed", children: JSON.stringify(data, null, 2) })
  ] });
}
function PackageTab() {
  const {
    packageConfig,
    setPackageField,
    addScript,
    updateScript,
    removeScript,
    addDependency,
    updateDependency,
    removeDependency,
    addKeyword,
    removeKeyword
  } = useProjectSettingsStore();
  const [kwInput, setKwInput] = reactExports.useState("");
  const previewData = {
    name: packageConfig.name,
    version: packageConfig.version,
    description: packageConfig.description,
    author: packageConfig.author,
    license: packageConfig.license,
    main: packageConfig.main,
    keywords: packageConfig.keywords,
    scripts: Object.fromEntries(
      packageConfig.scripts.map((s) => [s.key, s.value])
    ),
    dependencies: Object.fromEntries(
      packageConfig.dependencies.filter((d) => d.type === "dep").map((d) => [d.name, d.version])
    ),
    devDependencies: Object.fromEntries(
      packageConfig.dependencies.filter((d) => d.type === "devDep").map((d) => [d.name, d.version])
    )
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 pr-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
        "name",
        "version",
        "description",
        "author",
        "license",
        "main"
      ].map((field) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs capitalize text-muted-foreground", children: field }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": `project_settings.pkg_${field}_input`,
            value: packageConfig[field],
            onChange: (e) => setPackageField(field, e.target.value),
            className: "h-7 border-border bg-[#0a0a12] text-xs font-mono"
          }
        )
      ] }, field)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: "Scripts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              "data-ocid": "project_settings.add_script_button",
              className: "h-6 gap-1 text-xs",
              onClick: addScript,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                "Add"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: packageConfig.scripts.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: s.key,
                  onChange: (e) => updateScript(i, "key", e.target.value),
                  placeholder: "key",
                  className: "h-7 w-1/3 border-border bg-[#0a0a12] font-mono text-xs text-cyan-300"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12, className: "text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: s.value,
                  onChange: (e) => updateScript(i, "value", e.target.value),
                  placeholder: "command",
                  className: "h-7 flex-1 border-border bg-[#0a0a12] font-mono text-xs"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => removeScript(i),
                  className: "text-muted-foreground hover:text-destructive",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
                }
              )
            ]
          },
          `script-${s.key}-${i}`
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: "Dependencies" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              "data-ocid": "project_settings.add_dep_button",
              className: "h-6 gap-1 text-xs",
              onClick: addDependency,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                "Add"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: packageConfig.dependencies.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: d.name,
                  onChange: (e) => updateDependency(i, "name", e.target.value),
                  placeholder: "package",
                  className: "h-7 flex-1 border-border bg-[#0a0a12] font-mono text-xs"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: d.version,
                  onChange: (e) => updateDependency(i, "version", e.target.value),
                  placeholder: "version",
                  className: "h-7 w-24 border-border bg-[#0a0a12] font-mono text-xs"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  value: d.type,
                  onChange: (e) => updateDependency(
                    i,
                    "type",
                    e.target.value
                  ),
                  className: "h-7 rounded-md border border-border bg-[#0a0a12] px-1 text-xs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "dep", children: "dep" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "devDep", children: "devDep" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "peerDep", children: "peerDep" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `rounded border px-1.5 py-0.5 text-[10px] ${DEP_COLORS[d.type]}`,
                  children: d.type
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => removeDependency(i),
                  className: "text-muted-foreground hover:text-destructive",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
                }
              )
            ]
          },
          `dep-${d.name}-${i}`
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: "Keywords" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap gap-1", children: [
          packageConfig.keywords.map((kw) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-xs text-cyan-300",
              children: [
                kw,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeKeyword(kw),
                    className: "hover:text-white",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
                  }
                )
              ]
            },
            kw
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: kwInput,
              onChange: (e) => setKwInput(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter" && kwInput.trim()) {
                  addKeyword(kwInput.trim());
                  setKwInput("");
                }
              },
              placeholder: "+ Add keyword",
              className: "h-6 w-28 rounded-full border border-border bg-transparent px-2 text-xs outline-none placeholder:text-muted-foreground"
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-72 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(JsonPreview, { data: previewData }) }) })
  ] });
}
function TsConfigTab() {
  const { tsConfig, setTsField } = useProjectSettingsStore();
  const boolFields = [
    "strict",
    "noImplicitAny",
    "strictNullChecks",
    "esModuleInterop",
    "skipLibCheck"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 pr-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Target" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: tsConfig.target,
              onChange: (e) => setTsField("target", e.target.value),
              className: "h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs",
              children: [
                "ES5",
                "ES2015",
                "ES2017",
                "ES2019",
                "ES2020",
                "ES2022",
                "ESNext"
              ].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: v }, v))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Module" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: tsConfig.module,
              onChange: (e) => setTsField("module", e.target.value),
              className: "h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs",
              children: ["CommonJS", "ESNext", "NodeNext", "Preserve"].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: v }, v))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "outDir" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: tsConfig.outDir,
              onChange: (e) => setTsField("outDir", e.target.value),
              className: "h-7 border-border bg-[#0a0a12] font-mono text-xs"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "rootDir" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: tsConfig.rootDir,
              onChange: (e) => setTsField("rootDir", e.target.value),
              className: "h-7 border-border bg-[#0a0a12] font-mono text-xs"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: boolFields.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between rounded-md border border-border bg-[#0a0a12] px-3 py-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-mono text-foreground", children: f }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: tsConfig[f],
                onCheckedChange: (v) => setTsField(f, v),
                "data-ocid": `project_settings.ts_${f}_toggle`
              }
            )
          ]
        },
        f
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "lib" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-1", children: ["ES2022", "DOM", "DOM.Iterable", "ESNext", "WebWorker"].map(
          (lib) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                const libs = tsConfig.lib;
                setTsField(
                  "lib",
                  libs.includes(lib) ? libs.filter((l) => l !== lib) : [...libs, lib]
                );
              },
              className: `rounded-full border px-2 py-0.5 text-xs transition-colors ${tsConfig.lib.includes(lib) ? "border-cyan-500/50 bg-cyan-500/20 text-cyan-300" : "border-border text-muted-foreground hover:border-cyan-500/30"}`,
              children: lib
            },
            lib
          )
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-72 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(JsonPreview, { data: { compilerOptions: tsConfig } }) }) })
  ] });
}
function ViteTab() {
  const { viteConfig, setViteField } = useProjectSettingsStore();
  const allPlugins = [
    "@vitejs/plugin-react",
    "tailwindcss",
    "@vitejs/plugin-legacy",
    "vite-plugin-pwa",
    "vite-plugin-svgr"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pr-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Base URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: viteConfig.base,
              onChange: (e) => setViteField("base", e.target.value),
              className: "h-7 border-border bg-[#0a0a12] font-mono text-xs"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Build outDir" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: viteConfig.outDir,
              onChange: (e) => setViteField("outDir", e.target.value),
              className: "h-7 border-border bg-[#0a0a12] font-mono text-xs"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Dev Server Port" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: viteConfig.port,
              onChange: (e) => setViteField("port", Number(e.target.value)),
              className: "h-7 border-border bg-[#0a0a12] font-mono text-xs"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Plugins" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1", children: allPlugins.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: "flex cursor-pointer items-center gap-2 rounded-md border border-border bg-[#0a0a12] px-3 py-2 hover:border-cyan-500/30",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: viteConfig.plugins.includes(p),
                  onChange: (e) => {
                    const ps = viteConfig.plugins;
                    setViteField(
                      "plugins",
                      e.target.checked ? [...ps, p] : ps.filter((x) => x !== p)
                    );
                  },
                  className: "accent-cyan-400"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: p })
            ]
          },
          p
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Proxy Rules" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1", children: viteConfig.proxyRules.map(
          (r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: r.from,
                    placeholder: "/api",
                    onChange: (e) => {
                      const rules = [
                        ...viteConfig.proxyRules
                      ];
                      rules[i] = { ...rules[i], from: e.target.value };
                      setViteField("proxyRules", rules);
                    },
                    className: "h-7 w-1/3 border-border bg-[#0a0a12] font-mono text-xs"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "→" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: r.to,
                    placeholder: "http://localhost:3000",
                    onChange: (e) => {
                      const rules = [
                        ...viteConfig.proxyRules
                      ];
                      rules[i] = { ...rules[i], to: e.target.value };
                      setViteField("proxyRules", rules);
                    },
                    className: "h-7 flex-1 border-border bg-[#0a0a12] font-mono text-xs"
                  }
                )
              ]
            },
            `proxy-${r.from}-${i}`
          )
        ) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-72 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      JsonPreview,
      {
        data: {
          base: viteConfig.base,
          build: { outDir: viteConfig.outDir },
          server: {
            port: viteConfig.port,
            proxy: Object.fromEntries(
              viteConfig.proxyRules.map(
                (r) => [r.from, r.to]
              )
            )
          },
          plugins: viteConfig.plugins
        }
      }
    ) }) })
  ] });
}
function EnvTab() {
  const { envVars, addEnvVar, updateEnvVar, removeEnvVar } = useProjectSettingsStore();
  const [showValues, setShowValues] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: "Environment Variables" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex cursor-pointer items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              id: "env-show-values",
              checked: showValues,
              onCheckedChange: setShowValues,
              "data-ocid": "project_settings.show_env_toggle"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "env-show-values", children: "Show values" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            "data-ocid": "project_settings.add_env_button",
            className: "h-6 gap-1 text-xs",
            onClick: addEnvVar,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
              "Add"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-[#0a0a12]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Key" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Value" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-center font-medium text-muted-foreground", children: "Required" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2 text-left font-medium text-muted-foreground", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-8" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: envVars.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "border-b border-border/50 hover:bg-white/[0.02]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: v.key,
                onChange: (e) => updateEnvVar(i, "key", e.target.value),
                className: "h-6 border-border bg-transparent font-mono text-xs text-cyan-300"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: showValues ? "text" : "password",
                value: v.value,
                onChange: (e) => updateEnvVar(i, "value", e.target.value),
                className: "h-6 border-border bg-transparent font-mono text-xs"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                value: v.type,
                onChange: (e) => updateEnvVar(i, "type", e.target.value),
                className: "h-6 rounded border border-border bg-[#0a0a12] px-1 text-xs",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "string" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "number" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "boolean" })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: v.required,
                onCheckedChange: (c) => updateEnvVar(i, "required", c)
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: v.description,
                onChange: (e) => updateEnvVar(i, "description", e.target.value),
                className: "h-6 border-border bg-transparent text-xs"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeEnvVar(i),
                className: "text-muted-foreground hover:text-destructive",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
              }
            ) })
          ]
        },
        `env-${v.key}-${i}`
      )) })
    ] }) })
  ] });
}
function GitignoreTab() {
  const { gitignoreContent, setGitignore } = useProjectSettingsStore();
  const quickAdd = [
    "node_modules/",
    "dist/",
    ".env",
    ".DS_Store",
    "*.log",
    ".vscode/",
    "coverage/",
    ".next/"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1", children: quickAdd.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => {
          if (!gitignoreContent.includes(p))
            setGitignore(`${gitignoreContent}
${p}`);
        },
        className: "rounded border border-border bg-[#0a0a12] px-2 py-0.5 font-mono text-xs text-muted-foreground hover:border-cyan-500/40 hover:text-cyan-300 transition-colors",
        children: [
          "+ ",
          p
        ]
      },
      p
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-lg border border-border bg-[#0a0a12] overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-3 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-red-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: ".gitignore" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: gitignoreContent,
          onChange: (e) => setGitignore(e.target.value),
          "data-ocid": "project_settings.gitignore_textarea",
          className: "min-h-[380px] border-0 bg-transparent font-mono text-xs leading-relaxed text-foreground focus-visible:ring-0"
        }
      )
    ] })
  ] });
}
function ProjectSettingsPanel() {
  const { activeTab, setActiveTab } = useProjectSettingsStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col bg-[#0d0d14]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { size: 14, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Project Settings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border", children: TABS.map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `project_settings.${id}_tab`,
        onClick: () => setActiveTab(id),
        className: `flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs transition-colors ${activeTab === id ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 12 }),
          label
        ]
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-hidden p-4", children: [
      activeTab === "package" && /* @__PURE__ */ jsxRuntimeExports.jsx(PackageTab, {}),
      activeTab === "tsconfig" && /* @__PURE__ */ jsxRuntimeExports.jsx(TsConfigTab, {}),
      activeTab === "vite" && /* @__PURE__ */ jsxRuntimeExports.jsx(ViteTab, {}),
      activeTab === "env" && /* @__PURE__ */ jsxRuntimeExports.jsx(EnvTab, {}),
      activeTab === "gitignore" && /* @__PURE__ */ jsxRuntimeExports.jsx(GitignoreTab, {})
    ] })
  ] });
}
export {
  ProjectSettingsPanel,
  ProjectSettingsPanel as default
};
