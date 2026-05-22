import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  type DependencyEntry,
  type ProjectSettingsTab,
  type ScriptEntry,
  useProjectSettingsStore,
} from "@/store/useProjectSettingsStore";
import {
  ChevronRight,
  Code2,
  FileCode,
  FileJson,
  FileText,
  GitBranch,
  Plus,
  Settings2,
  Trash2,
  X,
} from "lucide-react";
import type React from "react";
import { useState } from "react";

const TABS: {
  id: ProjectSettingsTab;
  label: string;
  icon: React.ElementType;
}[] = [
  { id: "package", label: "package.json", icon: FileJson },
  { id: "tsconfig", label: "tsconfig.json", icon: FileCode },
  { id: "vite", label: "vite.config.ts", icon: Settings2 },
  { id: "env", label: ".env", icon: FileText },
  { id: "gitignore", label: ".gitignore", icon: GitBranch },
];

const DEP_COLORS: Record<string, string> = {
  dep: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  devDep: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  peerDep: "bg-orange-500/20 text-orange-300 border-orange-500/30",
};

function JsonPreview({ data }: { data: unknown }) {
  return (
    <div className="h-full rounded-lg border border-border bg-[#0a0a12] p-4">
      <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
        <Code2 size={12} /> <span>JSON Preview</span>
      </div>
      <pre className="whitespace-pre-wrap font-mono text-xs text-cyan-300/80 leading-relaxed">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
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
    removeKeyword,
  } = useProjectSettingsStore();
  const [kwInput, setKwInput] = useState("");

  const previewData = {
    name: packageConfig.name,
    version: packageConfig.version,
    description: packageConfig.description,
    author: packageConfig.author,
    license: packageConfig.license,
    main: packageConfig.main,
    keywords: packageConfig.keywords,
    scripts: Object.fromEntries(
      packageConfig.scripts.map((s) => [s.key, s.value]),
    ),
    dependencies: Object.fromEntries(
      packageConfig.dependencies
        .filter((d) => d.type === "dep")
        .map((d) => [d.name, d.version]),
    ),
    devDependencies: Object.fromEntries(
      packageConfig.dependencies
        .filter((d) => d.type === "devDep")
        .map((d) => [d.name, d.version]),
    ),
  };

  return (
    <div className="flex h-full gap-4">
      <ScrollArea className="flex-1">
        <div className="space-y-6 pr-4">
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                "name",
                "version",
                "description",
                "author",
                "license",
                "main",
              ] as const
            ).map((field) => (
              <div key={field} className="space-y-1">
                <Label className="text-xs capitalize text-muted-foreground">
                  {field}
                </Label>
                <Input
                  data-ocid={`project_settings.pkg_${field}_input`}
                  value={packageConfig[field] as string}
                  onChange={(e) => setPackageField(field, e.target.value)}
                  className="h-7 border-border bg-[#0a0a12] text-xs font-mono"
                />
              </div>
            ))}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">
                Scripts
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                data-ocid="project_settings.add_script_button"
                className="h-6 gap-1 text-xs"
                onClick={addScript}
              >
                <Plus size={12} />
                Add
              </Button>
            </div>
            <div className="space-y-1">
              {packageConfig.scripts.map((s: ScriptEntry, i) => (
                <div
                  key={`script-${s.key}-${i}`}
                  className="flex items-center gap-2"
                >
                  <Input
                    value={s.key}
                    onChange={(e) => updateScript(i, "key", e.target.value)}
                    placeholder="key"
                    className="h-7 w-1/3 border-border bg-[#0a0a12] font-mono text-xs text-cyan-300"
                  />
                  <ChevronRight size={12} className="text-muted-foreground" />
                  <Input
                    value={s.value}
                    onChange={(e) => updateScript(i, "value", e.target.value)}
                    placeholder="command"
                    className="h-7 flex-1 border-border bg-[#0a0a12] font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeScript(i)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">
                Dependencies
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                data-ocid="project_settings.add_dep_button"
                className="h-6 gap-1 text-xs"
                onClick={addDependency}
              >
                <Plus size={12} />
                Add
              </Button>
            </div>
            <div className="space-y-1">
              {packageConfig.dependencies.map((d: DependencyEntry, i) => (
                <div
                  key={`dep-${d.name}-${i}`}
                  className="flex items-center gap-2"
                >
                  <Input
                    value={d.name}
                    onChange={(e) =>
                      updateDependency(i, "name", e.target.value)
                    }
                    placeholder="package"
                    className="h-7 flex-1 border-border bg-[#0a0a12] font-mono text-xs"
                  />
                  <Input
                    value={d.version}
                    onChange={(e) =>
                      updateDependency(i, "version", e.target.value)
                    }
                    placeholder="version"
                    className="h-7 w-24 border-border bg-[#0a0a12] font-mono text-xs"
                  />
                  <select
                    value={d.type}
                    onChange={(e) =>
                      updateDependency(
                        i,
                        "type",
                        e.target.value as DependencyEntry["type"],
                      )
                    }
                    className="h-7 rounded-md border border-border bg-[#0a0a12] px-1 text-xs"
                  >
                    <option value="dep">dep</option>
                    <option value="devDep">devDep</option>
                    <option value="peerDep">peerDep</option>
                  </select>
                  <span
                    className={`rounded border px-1.5 py-0.5 text-[10px] ${DEP_COLORS[d.type]}`}
                  >
                    {d.type}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeDependency(i)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold text-foreground">
              Keywords
            </span>
            <div className="mt-2 flex flex-wrap gap-1">
              {packageConfig.keywords.map((kw) => (
                <span
                  key={kw}
                  className="flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-xs text-cyan-300"
                >
                  {kw}
                  <button
                    type="button"
                    onClick={() => removeKeyword(kw)}
                    className="hover:text-white"
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
              <input
                value={kwInput}
                onChange={(e) => setKwInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && kwInput.trim()) {
                    addKeyword(kwInput.trim());
                    setKwInput("");
                  }
                }}
                placeholder="+ Add keyword"
                className="h-6 w-28 rounded-full border border-border bg-transparent px-2 text-xs outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="w-72 shrink-0">
        <ScrollArea className="h-full">
          <JsonPreview data={previewData} />
        </ScrollArea>
      </div>
    </div>
  );
}

function TsConfigTab() {
  const { tsConfig, setTsField } = useProjectSettingsStore();
  const boolFields = [
    "strict",
    "noImplicitAny",
    "strictNullChecks",
    "esModuleInterop",
    "skipLibCheck",
  ] as const;
  return (
    <div className="flex h-full gap-4">
      <ScrollArea className="flex-1">
        <div className="space-y-5 pr-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Target</Label>
              <select
                value={tsConfig.target}
                onChange={(e) => setTsField("target", e.target.value)}
                className="h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs"
              >
                {[
                  "ES5",
                  "ES2015",
                  "ES2017",
                  "ES2019",
                  "ES2020",
                  "ES2022",
                  "ESNext",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Module</Label>
              <select
                value={tsConfig.module}
                onChange={(e) => setTsField("module", e.target.value)}
                className="h-7 w-full rounded-md border border-border bg-[#0a0a12] px-2 text-xs"
              >
                {["CommonJS", "ESNext", "NodeNext", "Preserve"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">outDir</Label>
              <Input
                value={tsConfig.outDir}
                onChange={(e) => setTsField("outDir", e.target.value)}
                className="h-7 border-border bg-[#0a0a12] font-mono text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">rootDir</Label>
              <Input
                value={tsConfig.rootDir}
                onChange={(e) => setTsField("rootDir", e.target.value)}
                className="h-7 border-border bg-[#0a0a12] font-mono text-xs"
              />
            </div>
          </div>
          <div className="space-y-2">
            {boolFields.map((f) => (
              <div
                key={f}
                className="flex items-center justify-between rounded-md border border-border bg-[#0a0a12] px-3 py-2"
              >
                <Label className="text-xs font-mono text-foreground">{f}</Label>
                <Switch
                  checked={tsConfig[f] as boolean}
                  onCheckedChange={(v) => setTsField(f, v)}
                  data-ocid={`project_settings.ts_${f}_toggle`}
                />
              </div>
            ))}
          </div>
          <div>
            <span className="text-xs font-semibold">lib</span>
            <div className="mt-2 flex flex-wrap gap-1">
              {["ES2022", "DOM", "DOM.Iterable", "ESNext", "WebWorker"].map(
                (lib) => (
                  <button
                    key={lib}
                    type="button"
                    onClick={() => {
                      const libs = tsConfig.lib as string[];
                      setTsField(
                        "lib",
                        libs.includes(lib)
                          ? libs.filter((l) => l !== lib)
                          : [...libs, lib],
                      );
                    }}
                    className={`rounded-full border px-2 py-0.5 text-xs transition-colors ${
                      (tsConfig.lib as string[]).includes(lib)
                        ? "border-cyan-500/50 bg-cyan-500/20 text-cyan-300"
                        : "border-border text-muted-foreground hover:border-cyan-500/30"
                    }`}
                  >
                    {lib}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="w-72 shrink-0">
        <ScrollArea className="h-full">
          <JsonPreview data={{ compilerOptions: tsConfig }} />
        </ScrollArea>
      </div>
    </div>
  );
}

function ViteTab() {
  const { viteConfig, setViteField } = useProjectSettingsStore();
  const allPlugins = [
    "@vitejs/plugin-react",
    "tailwindcss",
    "@vitejs/plugin-legacy",
    "vite-plugin-pwa",
    "vite-plugin-svgr",
  ];
  return (
    <div className="flex h-full gap-4">
      <ScrollArea className="flex-1">
        <div className="space-y-4 pr-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Base URL</Label>
              <Input
                value={viteConfig.base}
                onChange={(e) => setViteField("base", e.target.value)}
                className="h-7 border-border bg-[#0a0a12] font-mono text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">
                Build outDir
              </Label>
              <Input
                value={viteConfig.outDir}
                onChange={(e) => setViteField("outDir", e.target.value)}
                className="h-7 border-border bg-[#0a0a12] font-mono text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">
                Dev Server Port
              </Label>
              <Input
                type="number"
                value={viteConfig.port}
                onChange={(e) => setViteField("port", Number(e.target.value))}
                className="h-7 border-border bg-[#0a0a12] font-mono text-xs"
              />
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold">Plugins</span>
            <div className="mt-2 space-y-1">
              {allPlugins.map((p) => (
                <label
                  key={p}
                  className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-[#0a0a12] px-3 py-2 hover:border-cyan-500/30"
                >
                  <input
                    type="checkbox"
                    checked={(viteConfig.plugins as string[]).includes(p)}
                    onChange={(e) => {
                      const ps = viteConfig.plugins as string[];
                      setViteField(
                        "plugins",
                        e.target.checked
                          ? [...ps, p]
                          : ps.filter((x) => x !== p),
                      );
                    }}
                    className="accent-cyan-400"
                  />
                  <span className="font-mono text-xs">{p}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold">Proxy Rules</span>
            <div className="mt-2 space-y-1">
              {(viteConfig.proxyRules as { from: string; to: string }[]).map(
                (r, i) => (
                  <div
                    key={`proxy-${r.from}-${i}`}
                    className="flex items-center gap-2"
                  >
                    <Input
                      value={r.from}
                      placeholder="/api"
                      onChange={(e) => {
                        const rules = [
                          ...(viteConfig.proxyRules as {
                            from: string;
                            to: string;
                          }[]),
                        ];
                        rules[i] = { ...rules[i], from: e.target.value };
                        setViteField("proxyRules", rules);
                      }}
                      className="h-7 w-1/3 border-border bg-[#0a0a12] font-mono text-xs"
                    />
                    <span className="text-xs text-muted-foreground">→</span>
                    <Input
                      value={r.to}
                      placeholder="http://localhost:3000"
                      onChange={(e) => {
                        const rules = [
                          ...(viteConfig.proxyRules as {
                            from: string;
                            to: string;
                          }[]),
                        ];
                        rules[i] = { ...rules[i], to: e.target.value };
                        setViteField("proxyRules", rules);
                      }}
                      className="h-7 flex-1 border-border bg-[#0a0a12] font-mono text-xs"
                    />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="w-72 shrink-0">
        <ScrollArea className="h-full">
          <JsonPreview
            data={{
              base: viteConfig.base,
              build: { outDir: viteConfig.outDir },
              server: {
                port: viteConfig.port,
                proxy: Object.fromEntries(
                  (viteConfig.proxyRules as { from: string; to: string }[]).map(
                    (r) => [r.from, r.to],
                  ),
                ),
              },
              plugins: viteConfig.plugins,
            }}
          />
        </ScrollArea>
      </div>
    </div>
  );
}

function EnvTab() {
  const { envVars, addEnvVar, updateEnvVar, removeEnvVar } =
    useProjectSettingsStore();
  const [showValues, setShowValues] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold">Environment Variables</span>
        <div className="flex items-center gap-2">
          <div className="flex cursor-pointer items-center gap-1 text-xs text-muted-foreground">
            <Switch
              id="env-show-values"
              checked={showValues}
              onCheckedChange={setShowValues}
              data-ocid="project_settings.show_env_toggle"
            />
            <label htmlFor="env-show-values">Show values</label>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            data-ocid="project_settings.add_env_button"
            className="h-6 gap-1 text-xs"
            onClick={addEnvVar}
          >
            <Plus size={12} />
            Add
          </Button>
        </div>
      </div>
      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-[#0a0a12]">
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Key
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Value
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Type
              </th>
              <th className="px-3 py-2 text-center font-medium text-muted-foreground">
                Required
              </th>
              <th className="px-3 py-2 text-left font-medium text-muted-foreground">
                Description
              </th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {envVars.map((v, i) => (
              <tr
                key={`env-${v.key}-${i}`}
                className="border-b border-border/50 hover:bg-white/[0.02]"
              >
                <td className="px-3 py-1.5">
                  <Input
                    value={v.key}
                    onChange={(e) => updateEnvVar(i, "key", e.target.value)}
                    className="h-6 border-border bg-transparent font-mono text-xs text-cyan-300"
                  />
                </td>
                <td className="px-3 py-1.5">
                  <Input
                    type={showValues ? "text" : "password"}
                    value={v.value}
                    onChange={(e) => updateEnvVar(i, "value", e.target.value)}
                    className="h-6 border-border bg-transparent font-mono text-xs"
                  />
                </td>
                <td className="px-3 py-1.5">
                  <select
                    value={v.type}
                    onChange={(e) => updateEnvVar(i, "type", e.target.value)}
                    className="h-6 rounded border border-border bg-[#0a0a12] px-1 text-xs"
                  >
                    <option>string</option>
                    <option>number</option>
                    <option>boolean</option>
                  </select>
                </td>
                <td className="px-3 py-1.5 text-center">
                  <Switch
                    checked={v.required}
                    onCheckedChange={(c) => updateEnvVar(i, "required", c)}
                  />
                </td>
                <td className="px-3 py-1.5">
                  <Input
                    value={v.description}
                    onChange={(e) =>
                      updateEnvVar(i, "description", e.target.value)
                    }
                    className="h-6 border-border bg-transparent text-xs"
                  />
                </td>
                <td className="px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => removeEnvVar(i)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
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
    ".next/",
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1">
        {quickAdd.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              if (!gitignoreContent.includes(p))
                setGitignore(`${gitignoreContent}\n${p}`);
            }}
            className="rounded border border-border bg-[#0a0a12] px-2 py-0.5 font-mono text-xs text-muted-foreground hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
          >
            + {p}
          </button>
        ))}
      </div>
      <div className="relative rounded-lg border border-border bg-[#0a0a12] overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="text-xs text-muted-foreground">.gitignore</span>
        </div>
        <Textarea
          value={gitignoreContent}
          onChange={(e) => setGitignore(e.target.value)}
          data-ocid="project_settings.gitignore_textarea"
          className="min-h-[380px] border-0 bg-transparent font-mono text-xs leading-relaxed text-foreground focus-visible:ring-0"
        />
      </div>
    </div>
  );
}

export function ProjectSettingsPanel() {
  const { activeTab, setActiveTab } = useProjectSettingsStore();
  return (
    <div className="flex h-full flex-col bg-[#0d0d14]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Settings2 size={14} className="text-cyan-400" />
        <span className="text-sm font-semibold">Project Settings</span>
      </div>
      <div className="flex border-b border-border">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            data-ocid={`project_settings.${id}_tab`}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs transition-colors ${
              activeTab === id
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon size={12} />
            {label}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-hidden p-4">
        {activeTab === "package" && <PackageTab />}
        {activeTab === "tsconfig" && <TsConfigTab />}
        {activeTab === "vite" && <ViteTab />}
        {activeTab === "env" && <EnvTab />}
        {activeTab === "gitignore" && <GitignoreTab />}
      </div>
    </div>
  );
}

export default ProjectSettingsPanel;
