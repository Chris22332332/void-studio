import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useSettingsStore } from "@/store/useSettingsStore";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SectionCard, SectionTitle, SettingRow } from "./SettingsShared";

export function TerminalSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <SectionTitle title="Terminal" />
      <SectionCard>
        <SettingRow label="Shell" desc="Default shell executable">
          <Input
            value={settings.terminalShell ?? "bash"}
            onChange={(e) =>
              settings.updateSettings({ terminalShell: e.target.value })
            }
            placeholder="bash"
            className="bg-muted border-border text-foreground text-sm h-8 w-44"
            data-ocid="settings.terminal_shell_input"
          />
        </SettingRow>
        <SettingRow label="Font Family">
          <Input
            value={settings.terminalFontFamily ?? "JetBrains Mono"}
            onChange={(e) =>
              settings.updateSettings({ terminalFontFamily: e.target.value })
            }
            placeholder="JetBrains Mono"
            className="bg-muted border-border text-foreground text-sm h-8 w-44"
            data-ocid="settings.terminal_font_family_input"
          />
        </SettingRow>
        <SettingRow label="Font Size">
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={settings.terminalFontSize ?? 13}
              onChange={(e) =>
                settings.updateSettings({
                  terminalFontSize: Number(e.target.value),
                })
              }
              className="bg-muted border-border text-foreground text-sm h-8 w-20"
              min={10}
              max={24}
              data-ocid="settings.terminal_font_size_input"
            />
            <span className="text-xs text-muted-foreground">px</span>
          </div>
        </SettingRow>
        <SettingRow label="Cursor Style">
          <Select
            value={settings.terminalCursorStyle ?? "block"}
            onValueChange={(v) =>
              settings.updateSettings({
                terminalCursorStyle: v as "block" | "line" | "underline",
              })
            }
          >
            <SelectTrigger
              className="bg-muted border-border text-foreground text-sm h-8 w-32"
              data-ocid="settings.terminal_cursor_style_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {["block", "line", "underline"].map((v) => (
                <SelectItem
                  key={v}
                  value={v}
                  className="text-xs text-foreground focus:bg-muted"
                >
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>
        <SettingRow label="Cursor Blinking">
          <Switch
            checked={settings.terminalCursorBlinking ?? true}
            onCheckedChange={(v) =>
              settings.updateSettings({ terminalCursorBlinking: v })
            }
            data-ocid="settings.terminal_cursor_blinking_switch"
          />
        </SettingRow>
        <SettingRow label="Scrollback Lines">
          <Input
            type="number"
            value={settings.terminalScrollback ?? 1000}
            onChange={(e) =>
              settings.updateSettings({
                terminalScrollback: Number(e.target.value),
              })
            }
            className="bg-muted border-border text-foreground text-sm h-8 w-24"
            data-ocid="settings.terminal_scrollback_input"
          />
        </SettingRow>
        <SettingRow label="Copy on Selection">
          <Switch
            checked={settings.terminalCopyOnSelection ?? true}
            onCheckedChange={(v) =>
              settings.updateSettings({ terminalCopyOnSelection: v })
            }
            data-ocid="settings.terminal_copy_on_selection_switch"
          />
        </SettingRow>
        <SettingRow label="Bell">
          <Select
            value={settings.terminalBell ?? "none"}
            onValueChange={(v) =>
              settings.updateSettings({
                terminalBell: v as "none" | "sound" | "visual",
              })
            }
          >
            <SelectTrigger
              className="bg-muted border-border text-foreground text-sm h-8 w-24"
              data-ocid="settings.terminal_bell_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {["none", "sound", "visual"].map((v) => (
                <SelectItem
                  key={v}
                  value={v}
                  className="text-xs text-foreground focus:bg-muted"
                >
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>
      </SectionCard>
    </div>
  );
}

export function GitSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <SectionTitle title="Git" />
      <SectionCard>
        <SettingRow label="Auto Fetch" desc="Periodically fetch from remote">
          <Switch
            checked={settings.gitAutoFetch ?? true}
            onCheckedChange={(v) =>
              settings.updateSettings({ gitAutoFetch: v })
            }
            data-ocid="settings.git_auto_fetch_switch"
          />
        </SettingRow>
        <SettingRow label="Auto Fetch Interval" desc="Minutes between fetches">
          <Input
            type="number"
            value={settings.gitAutoFetchInterval ?? 3}
            onChange={(e) =>
              settings.updateSettings({
                gitAutoFetchInterval: Number(e.target.value),
              })
            }
            className="bg-muted border-border text-foreground text-sm h-8 w-20"
            min={1}
            max={60}
            data-ocid="settings.git_auto_fetch_interval_input"
          />
        </SettingRow>
        <SettingRow label="Confirm Sync" desc="Confirm before push/pull">
          <Switch
            checked={settings.gitConfirmSync ?? false}
            onCheckedChange={(v) =>
              settings.updateSettings({ gitConfirmSync: v })
            }
            data-ocid="settings.git_confirm_sync_switch"
          />
        </SettingRow>
        <SettingRow label="Smart Commit" desc="Commit with message in one step">
          <Switch
            checked={settings.gitSmartCommit ?? true}
            onCheckedChange={(v) =>
              settings.updateSettings({ gitSmartCommit: v })
            }
            data-ocid="settings.git_smart_commit_switch"
          />
        </SettingRow>
        <SettingRow label="Merge Strategy">
          <Select
            value={settings.gitMergeStrategy ?? "merge"}
            onValueChange={(v) =>
              settings.updateSettings({
                gitMergeStrategy: v as "merge" | "rebase",
              })
            }
          >
            <SelectTrigger
              className="bg-muted border-border text-foreground text-sm h-8 w-28"
              data-ocid="settings.git_merge_strategy_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              <SelectItem
                value="merge"
                className="text-xs text-foreground focus:bg-muted"
              >
                Merge
              </SelectItem>
              <SelectItem
                value="rebase"
                className="text-xs text-foreground focus:bg-muted"
              >
                Rebase
              </SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>
        <SettingRow label="Inline Blame" desc="Show git blame annotations">
          <Switch
            checked={settings.gitInlineBlame ?? false}
            onCheckedChange={(v) =>
              settings.updateSettings({ gitInlineBlame: v })
            }
            data-ocid="settings.git_inline_blame_switch"
          />
        </SettingRow>
      </SectionCard>
    </div>
  );
}

export function WorkspaceSection() {
  const settings = useSettingsStore();
  const [newDomain, setNewDomain] = useState("");
  const trustedDomains = settings.trustedDomains ?? [];

  const addDomain = () => {
    if (!newDomain.trim()) return;
    settings.updateSettings({
      trustedDomains: [...trustedDomains, newDomain.trim()],
    });
    setNewDomain("");
  };
  const removeDomain = (i: number) => {
    settings.updateSettings({
      trustedDomains: trustedDomains.filter((_, idx) => idx !== i),
    });
  };

  return (
    <div className="space-y-4">
      <SectionTitle title="Workspace" />
      <SectionCard>
        <SettingRow label="Hot Exit" desc="Behavior on window close">
          <Select
            value={settings.hotExit ?? "onExit"}
            onValueChange={(v) =>
              settings.updateSettings({
                hotExit: v as "off" | "onExit" | "onExitAndWindowClose",
              })
            }
          >
            <SelectTrigger
              className="bg-muted border-border text-foreground text-sm h-8 w-48"
              data-ocid="settings.hot_exit_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              <SelectItem
                value="off"
                className="text-xs text-foreground focus:bg-muted"
              >
                Off
              </SelectItem>
              <SelectItem
                value="onExit"
                className="text-xs text-foreground focus:bg-muted"
              >
                On Exit
              </SelectItem>
              <SelectItem
                value="onExitAndWindowClose"
                className="text-xs text-foreground focus:bg-muted"
              >
                On Exit & Window Close
              </SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>
      </SectionCard>
      <SectionCard>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            Exclude Patterns
          </Label>
          <p className="text-[10px] text-muted-foreground">
            One pattern per line (e.g. node_modules)
          </p>
          <Textarea
            value={settings.excludePatterns ?? ""}
            onChange={(e) =>
              settings.updateSettings({ excludePatterns: e.target.value })
            }
            className="bg-muted border-border text-foreground text-sm font-mono resize-none h-24"
            data-ocid="settings.exclude_patterns_textarea"
          />
        </div>
      </SectionCard>
      <SectionCard>
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">
            Trusted Domains
          </Label>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {trustedDomains.length === 0 && (
              <p className="text-[10px] text-muted-foreground italic">
                No trusted domains added
              </p>
            )}
            {trustedDomains.map((d, i) => (
              <div
                key={`domain-${d}`}
                className="flex items-center justify-between py-1 px-2 rounded bg-muted"
              >
                <span className="text-xs text-foreground font-mono">{d}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5 text-muted-foreground hover:text-red-400"
                  onClick={() => removeDomain(i)}
                  data-ocid={`settings.trusted_domain_delete.${i + 1}`}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addDomain()}
              placeholder="https://example.com"
              className="flex-1 bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8"
              data-ocid="settings.trusted_domain_input"
            />
            <Button
              variant="outline"
              size="sm"
              className="h-8 border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--muted-foreground)]/10"
              onClick={addDomain}
              data-ocid="settings.trusted_domain_add_button"
            >
              <Plus className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

export function SnippetsSection() {
  const settings = useSettingsStore();
  const snippets = settings.snippets ?? [];
  const [form, setForm] = useState({
    language: "typescript",
    name: "",
    prefix: "",
    body: "",
  });

  const addSnippet = () => {
    if (!form.name.trim() || !form.prefix.trim()) {
      toast.error("Name and prefix are required");
      return;
    }
    settings.updateSettings({
      snippets: [...snippets, { id: Date.now().toString(), ...form }],
    });
    setForm({ language: "typescript", name: "", prefix: "", body: "" });
    toast.success("Snippet added");
  };
  const deleteSnippet = (id: string) => {
    settings.updateSettings({ snippets: snippets.filter((s) => s.id !== id) });
  };

  return (
    <div className="space-y-4">
      <SectionTitle title="Snippets" />
      <SectionCard>
        {snippets.length === 0 ? (
          <p className="text-xs text-muted-foreground italic">
            No snippets yet. Add one below.
          </p>
        ) : (
          <div className="space-y-1 max-h-48 overflow-y-auto">
            {snippets.map((s, i) => (
              <div
                key={s.id}
                className="flex items-center gap-2 py-1.5 px-2 rounded bg-muted"
                data-ocid={`settings.snippet.${i + 1}`}
              >
                <span className="text-[10px] text-cyan-500 w-20 shrink-0 font-mono">
                  {s.language}
                </span>
                <span className="text-xs text-foreground flex-1">{s.name}</span>
                <kbd className="text-[10px] font-mono bg-white/5 text-muted-foreground px-1.5 py-0.5 rounded border border-white/10">
                  {s.prefix}
                </kbd>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5 text-muted-foreground hover:text-red-400 shrink-0"
                  onClick={() => deleteSnippet(s.id)}
                  data-ocid={`settings.snippet_delete.${i + 1}`}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </SectionCard>
      <SectionCard>
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-medium">
            New Snippet
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-[10px] text-muted-foreground">
                Language
              </Label>
              <Input
                value={form.language}
                onChange={(e) =>
                  setForm((f) => ({ ...f, language: e.target.value }))
                }
                className="bg-muted border-border text-foreground text-xs h-7"
                data-ocid="settings.snippet_language_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-[10px] text-muted-foreground">Name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="bg-muted border-border text-foreground text-xs h-7"
                data-ocid="settings.snippet_name_input"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-[10px] text-muted-foreground">
                Prefix / Trigger
              </Label>
              <Input
                value={form.prefix}
                onChange={(e) =>
                  setForm((f) => ({ ...f, prefix: e.target.value }))
                }
                className="bg-muted border-border text-foreground text-xs h-7"
                data-ocid="settings.snippet_prefix_input"
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-[10px] text-muted-foreground">Body</Label>
            <Textarea
              value={form.body}
              onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
              placeholder="Code snippet body..."
              className="bg-muted border-border text-foreground text-xs font-mono resize-none h-20"
              data-ocid="settings.snippet_body_textarea"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--muted-foreground)]/10"
            onClick={addSnippet}
            data-ocid="settings.snippet_add_button"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add Snippet
          </Button>
        </div>
      </SectionCard>
    </div>
  );
}
