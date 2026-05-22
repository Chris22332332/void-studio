import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { GitBranch } from "lucide-react";

export default function StatusBar() {
  const tab = useEditorStore((s) =>
    s.tabs.find((t) => t.fileId === s.activeTabId),
  );
  const file = useFileStore((s) => (tab ? s.files?.[tab.fileId] : null));
  const currentTheme = useSettingsStore((s) => s.currentTheme);
  const fontSize = useSettingsStore((s) => s.fontSize);

  const langColors: Record<string, string> = {
    typescript: "text-blue-400",
    javascript: "text-yellow-400",
    css: "text-cyan-400",
    html: "text-orange-400",
    json: "text-green-400",
    python: "text-blue-300",
    rust: "text-orange-300",
    markdown: "text-purple-400",
  };
  const lang = file?.language ?? "";
  const langColor = langColors[lang] ?? "text-muted-foreground";

  return (
    <div
      data-ocid="statusbar"
      className="flex h-6 flex-row items-center gap-3 bg-card border-t border-border px-3 text-muted-foreground overflow-hidden select-none"
      style={{ fontSize: "11px" }}
    >
      {/* Branch name — intentionally bold */}
      <div className="flex items-center gap-1.5 text-cyan-400">
        <GitBranch className="h-3 w-3" />
        <span className="font-bold">main*</span>
      </div>
      <span className="h-3 w-px bg-white/10" />
      {file && (
        <>
          <span className="truncate max-w-[200px] font-medium text-foreground">
            {file.name}
          </span>
          <span className="h-3 w-px bg-white/10" />
          {/* Language label — medium weight, upper */}
          <span className={`font-medium uppercase tracking-wide ${langColor}`}>
            {lang || "plain"}
          </span>
          <span className="h-3 w-px bg-white/10" />
        </>
      )}
      <div className="flex-1" />
      {/* Line:col — monospace specifically */}
      <span className="font-mono text-muted-foreground">Ln 1, Col 1</span>
      <span className="h-3 w-px bg-white/10" />
      <span className="text-muted-foreground">UTF-8</span>
      <span className="h-3 w-px bg-white/10" />
      <span className="text-muted-foreground">{fontSize}px</span>
      <span className="h-3 w-px bg-white/10" />
      <span className="font-medium capitalize text-primary">
        {currentTheme}
      </span>
      <span className="h-3 w-px bg-white/10" />
      <span className="font-mono text-muted-foreground/60">VOID Studio</span>
    </div>
  );
}
