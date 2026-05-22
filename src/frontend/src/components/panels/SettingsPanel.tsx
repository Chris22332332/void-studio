import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useSettingsStore } from "@/store/useSettingsStore";
import type { Theme } from "@/types";
import {
  Bell,
  Code2,
  Download,
  Eye,
  EyeOff,
  GitBranch,
  KeyRound,
  Keyboard,
  Lock,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Scissors,
  Search,
  Settings,
  Terminal,
  Upload,
  User,
  Workflow,
  Zap,
} from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";
import {
  GitSection,
  SnippetsSection,
  TerminalSection,
  WorkspaceSection,
} from "./settings/SettingsSections1";
import {
  AccountSection,
  NotificationsSection,
  PrivacySection,
  SyncSection,
} from "./settings/SettingsSections2";

const THEMES: { value: Theme; label: string }[] = [
  { value: "void-dark", label: "Void Dark" },
  { value: "cyberpunk", label: "Cyberpunk" },
  { value: "dracula", label: "Dracula" },
  { value: "nord", label: "Nord" },
  { value: "monokai", label: "Monokai" },
  { value: "synthwave", label: "Synthwave" },
  { value: "tokyo-night", label: "Tokyo Night" },
  { value: "rose-pine", label: "Rose Pine" },
  { value: "catppuccin", label: "Catppuccin" },
  { value: "palenight", label: "Palenight" },
  { value: "gruvbox", label: "Gruvbox" },
  { value: "solarized-dark", label: "Solarized Dark" },
  { value: "github-dark", label: "GitHub Dark" },
  { value: "material-dark", label: "Material Dark" },
  { value: "onedark", label: "OneDark" },
  { value: "ayu-dark", label: "Ayu Dark" },
  { value: "atom-dark", label: "Atom Dark" },
  { value: "dune", label: "Dune" },
  { value: "solarized-light", label: "Solarized Light" },
  { value: "github-light", label: "GitHub Light" },
];

const FONTS = [
  "Geist Mono",
  "Space Grotesk",
  "General Sans",
  "Fira Code",
  "JetBrains Mono",
  "Cascadia Code",
  "Source Code Pro",
  "IBM Plex Mono",
  "Ubuntu Mono",
  "Consolas",
];

const KEYBOARD_SHORTCUTS = [
  { key: "Ctrl/Cmd + K", action: "Open Command Palette" },
  { key: "Ctrl/Cmd + P", action: "Quick Open File" },
  { key: "Ctrl/Cmd + Shift + P", action: "Show All Commands" },
  { key: "Ctrl/Cmd + B", action: "Toggle Sidebar" },
  { key: "Ctrl/Cmd + J", action: "Toggle Panel" },
  { key: "Ctrl/Cmd + Shift + E", action: "Show Explorer" },
  { key: "Ctrl/Cmd + Shift + F", action: "Search Across Files" },
  { key: "Ctrl/Cmd + Shift + G", action: "Show Source Control" },
  { key: "Ctrl/Cmd + Shift + D", action: "Show Debug" },
  { key: "Ctrl/Cmd + Shift + X", action: "Show Extensions" },
  { key: "Ctrl/Cmd + N", action: "New File" },
  { key: "Ctrl/Cmd + S", action: "Save File" },
  { key: "Ctrl/Cmd + Z", action: "Undo" },
  { key: "Ctrl/Cmd + Shift + Z", action: "Redo" },
  { key: "Ctrl/Cmd + /", action: "Toggle Line Comment" },
  { key: "Ctrl/Cmd + D", action: "Add Selection to Next Find Match" },
  { key: "Ctrl/Cmd + Shift + L", action: "Select All Occurrences" },
  { key: "Alt + Up/Down", action: "Move Line Up/Down" },
  { key: "Ctrl/Cmd + Shift + K", action: "Delete Line" },
  { key: "F12", action: "Go to Definition" },
];

type SectionId =
  | "appearance"
  | "editor"
  | "keybindings"
  | "terminal"
  | "git"
  | "workspace"
  | "snippets"
  | "extensions"
  | "notifications"
  | "account"
  | "sync"
  | "privacy"
  | "api-keys";

const SECTIONS: { id: SectionId; label: string; icon: React.ReactNode }[] = [
  {
    id: "appearance",
    label: "Appearance",
    icon: <Eye className="w-3.5 h-3.5" />,
  },
  { id: "editor", label: "Editor", icon: <Code2 className="w-3.5 h-3.5" /> },
  {
    id: "keybindings",
    label: "Keybindings",
    icon: <Keyboard className="w-3.5 h-3.5" />,
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: <Terminal className="w-3.5 h-3.5" />,
  },
  { id: "git", label: "Git", icon: <GitBranch className="w-3.5 h-3.5" /> },
  {
    id: "workspace",
    label: "Workspace",
    icon: <Workflow className="w-3.5 h-3.5" />,
  },
  {
    id: "snippets",
    label: "Snippets",
    icon: <Scissors className="w-3.5 h-3.5" />,
  },
  {
    id: "extensions",
    label: "Extensions",
    icon: <Puzzle className="w-3.5 h-3.5" />,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <Bell className="w-3.5 h-3.5" />,
  },
  { id: "account", label: "Account", icon: <User className="w-3.5 h-3.5" /> },
  { id: "sync", label: "Sync", icon: <RefreshCw className="w-3.5 h-3.5" /> },
  { id: "privacy", label: "Privacy", icon: <Lock className="w-3.5 h-3.5" /> },
  {
    id: "api-keys",
    label: "API Keys",
    icon: <KeyRound className="w-3.5 h-3.5" />,
  },
];

function Badge({ tier }: { tier: "FREE" | "FREE TIER" | "PAID" }) {
  if (tier === "FREE")
    return (
      <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
        FREE
      </span>
    );
  if (tier === "FREE TIER")
    return (
      <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/25">
        FREE TIER
      </span>
    );
  return (
    <span className="ml-1.5 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/25">
      PAID
    </span>
  );
}

function CategoryHeading({ title }: { title: string }) {
  return (
    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-6 mb-3 border-b border-border pb-1 first:mt-0">
      {title}
    </div>
  );
}

function ApiKeyInput({
  label,
  value,
  onChange,
  placeholder,
  ocid,
  href,
  badge,
  isUrl,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  ocid: string;
  href?: string;
  badge?: "FREE" | "FREE TIER" | "PAID";
  isUrl?: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-0.5 flex-wrap">
        <Label className="text-[13px] text-muted-foreground">{label}</Label>
        {badge && <Badge tier={badge} />}
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto text-[10px] text-cyan-500 hover:text-cyan-300 transition-colors"
          >
            Get key →
          </a>
        )}
      </div>
      <div className="flex gap-2">
        <Input
          type={isUrl || show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-muted border-border text-foreground text-sm placeholder:text-muted-foreground h-8"
          data-ocid={ocid}
        />
        {!isUrl && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={() => setShow(!show)}
            data-ocid={`${ocid}.toggle_visibility`}
          >
            {show ? (
              <EyeOff className="w-3.5 h-3.5" />
            ) : (
              <Eye className="w-3.5 h-3.5" />
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

function AppearanceSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Appearance</h3>
      <Card className="bg-card border-border">
        <CardContent className="pt-4 pb-4 space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Theme</Label>
            <Select
              value={settings.currentTheme}
              onValueChange={(v) => settings.setTheme(v as Theme)}
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8"
                data-ocid="settings.theme_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border max-h-60">
                {THEMES.map((t) => (
                  <SelectItem
                    key={t.value}
                    value={t.value}
                    className="text-xs text-foreground focus:bg-muted focus:text-foreground"
                  >
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Font Family</Label>
            <Select
              value={settings.fontFamily}
              onValueChange={(v) => settings.updateSettings({ fontFamily: v })}
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8"
                data-ocid="settings.font_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {FONTS.map((f) => (
                  <SelectItem
                    key={f}
                    value={f}
                    className="text-xs text-foreground focus:bg-muted focus:text-foreground"
                  >
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">Font Size</Label>
              <span className="text-xs text-muted-foreground">
                {settings.fontSize}px
              </span>
            </div>
            <Slider
              value={[settings.fontSize]}
              onValueChange={([v]) => settings.updateSettings({ fontSize: v })}
              min={10}
              max={24}
              step={1}
              className="w-full"
              data-ocid="settings.font_size_slider"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">
                Line Height
              </Label>
              <span className="text-xs text-muted-foreground">
                {settings.lineHeight.toFixed(1)}
              </span>
            </div>
            <Slider
              value={[settings.lineHeight]}
              onValueChange={([v]) =>
                settings.updateSettings({ lineHeight: v })
              }
              min={1.2}
              max={2.0}
              step={0.1}
              className="w-full"
              data-ocid="settings.line_height_slider"
            />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Animations</Label>
            <Switch
              checked={settings.animationsEnabled ?? true}
              onCheckedChange={(v) =>
                settings.updateSettings({ animationsEnabled: v })
              }
              data-ocid="settings.animations_switch"
            />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">
              Compact Mode
            </Label>
            <Switch
              checked={settings.compactMode ?? false}
              onCheckedChange={(v) =>
                settings.updateSettings({ compactMode: v })
              }
              data-ocid="settings.compact_mode_switch"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">UI Zoom</Label>
              <span className="text-xs text-muted-foreground">
                {settings.uiZoom ?? 100}%
              </span>
            </div>
            <Slider
              value={[settings.uiZoom ?? 100]}
              onValueChange={([v]) => settings.updateSettings({ uiZoom: v })}
              min={75}
              max={150}
              step={5}
              className="w-full"
              data-ocid="settings.ui_zoom_slider"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">
              Accent Color
            </Label>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { color: "#00d4ff", label: "Cyan" },
                { color: "#ff0080", label: "Pink" },
                { color: "#bd93f9", label: "Purple" },
                { color: "#a6e22e", label: "Lime" },
                { color: "#ff9500", label: "Orange" },
                { color: "#ff5555", label: "Red" },
                { color: "#7aa2f7", label: "Blue" },
                { color: "#f1fa8c", label: "Yellow" },
              ].map(({ color, label }) => (
                <button
                  key={color}
                  type="button"
                  title={label}
                  data-ocid="settings.accent_color_button"
                  className="w-7 h-7 rounded-full cursor-pointer border-2 border-transparent hover:border-white transition-all focus:outline-none focus:ring-2 focus:ring-white/40"
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    document.documentElement.style.setProperty(
                      "--primary",
                      color,
                    );
                    document.documentElement.style.setProperty(
                      "--accent",
                      color,
                    );
                    document.documentElement.style.setProperty("--ring", color);
                    settings.updateSettings({ accentColor: color });
                  }}
                />
              ))}
              <div className="flex flex-col items-center gap-0.5">
                <input
                  type="color"
                  data-ocid="settings.accent_color_custom_input"
                  className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
                  onChange={(e) => {
                    document.documentElement.style.setProperty(
                      "--primary",
                      e.target.value,
                    );
                    document.documentElement.style.setProperty(
                      "--accent",
                      e.target.value,
                    );
                    document.documentElement.style.setProperty(
                      "--ring",
                      e.target.value,
                    );
                    settings.updateSettings({ accentColor: e.target.value });
                  }}
                />
                <span className="text-[10px] text-muted-foreground">
                  Custom
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">
              Sidebar Position
            </Label>
            <Select
              value={settings.sidebarPosition ?? "left"}
              onValueChange={(v) =>
                settings.updateSettings({
                  sidebarPosition: v as "left" | "right",
                })
              }
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8 w-24"
                data-ocid="settings.sidebar_position_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem
                  value="left"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  Left
                </SelectItem>
                <SelectItem
                  value="right"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  Right
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function EditorSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Editor</h3>
      <Card className="bg-card border-border">
        <CardContent className="pt-4 pb-4 space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Tab Size</Label>
            <Select
              value={String(settings.tabSize)}
              onValueChange={(v) =>
                settings.updateSettings({ tabSize: Number(v) })
              }
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8 w-24"
                data-ocid="settings.tab_size_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem
                  value="2"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  2 spaces
                </SelectItem>
                <SelectItem
                  value="4"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  4 spaces
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          {[
            { label: "Word Wrap", key: "wordWrap", value: settings.wordWrap },
            { label: "Minimap", key: "minimap", value: settings.minimap },
            {
              label: "Bracket Colorization",
              key: "bracketColorization",
              value: settings.bracketColorization,
            },
            {
              label: "Show Line Numbers",
              key: "showLineNumbers",
              value: settings.showLineNumbers,
            },
            {
              label: "Auto Save (Legacy)",
              key: "autoSaveEnabled",
              value: settings.autoSaveEnabled,
            },
            {
              label: "Font Ligatures",
              key: "fontLigatures",
              value: settings.fontLigatures ?? true,
            },
            {
              label: "Bracket Pair Colorization",
              key: "bracketPairColorization",
              value: settings.bracketPairColorization ?? true,
            },
            {
              label: "Indent Guides",
              key: "indentGuides",
              value: settings.indentGuides ?? true,
            },
            {
              label: "Sticky Scroll",
              key: "stickyScroll",
              value: settings.stickyScroll ?? true,
            },
            {
              label: "Smooth Scrolling",
              key: "smoothScrolling",
              value: settings.smoothScrolling ?? true,
            },
            {
              label: "Mouse Wheel Zoom",
              key: "mouseWheelZoom",
              value: settings.mouseWheelZoom ?? false,
            },
            {
              label: "Format on Save",
              key: "formatOnSave",
              value: settings.formatOnSave ?? false,
            },
            {
              label: "Format on Paste",
              key: "formatOnPaste",
              value: settings.formatOnPaste ?? false,
            },
            {
              label: "Detect Indentation",
              key: "detectIndentation",
              value: settings.detectIndentation ?? true,
            },
            {
              label: "Trim Trailing Whitespace",
              key: "trimTrailingWhitespace",
              value: settings.trimTrailingWhitespace ?? true,
            },
            {
              label: "Insert Final Newline",
              key: "insertFinalNewline",
              value: settings.insertFinalNewline ?? true,
            },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between">
              <Label className="text-xs text-muted-foreground">
                {item.label}
              </Label>
              <Switch
                checked={!!item.value}
                onCheckedChange={(v) =>
                  settings.updateSettings({ [item.key]: v } as Parameters<
                    typeof settings.updateSettings
                  >[0])
                }
                data-ocid={`settings.${item.key}_switch`}
              />
            </div>
          ))}
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Auto Save Mode
            </Label>
            <Select
              value={settings.autoSave ?? "off"}
              onValueChange={(v) =>
                settings.updateSettings({
                  autoSave: v as
                    | "off"
                    | "afterDelay"
                    | "onWindowChange"
                    | "onFocusChange",
                })
              }
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8"
                data-ocid="settings.auto_save_select"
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
                  value="afterDelay"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  After Delay
                </SelectItem>
                <SelectItem
                  value="onWindowChange"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  On Window Change
                </SelectItem>
                <SelectItem
                  value="onFocusChange"
                  className="text-xs text-foreground focus:bg-muted"
                >
                  On Focus Change
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Cursor Style
            </Label>
            <Select
              value={settings.cursorStyle ?? "line"}
              onValueChange={(v) =>
                settings.updateSettings({
                  cursorStyle: v as "line" | "block" | "underline",
                })
              }
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8"
                data-ocid="settings.cursor_style_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {["line", "block", "underline"].map((v) => (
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
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Render Whitespace
            </Label>
            <Select
              value={settings.renderWhitespace ?? "none"}
              onValueChange={(v) =>
                settings.updateSettings({
                  renderWhitespace: v as
                    | "none"
                    | "boundary"
                    | "selection"
                    | "trailing"
                    | "all",
                })
              }
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8"
                data-ocid="settings.render_whitespace_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {["none", "boundary", "selection", "trailing", "all"].map(
                  (v) => (
                    <SelectItem
                      key={v}
                      value={v}
                      className="text-xs text-foreground focus:bg-muted"
                    >
                      {v}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              Ruler Columns
            </Label>
            <Input
              value={settings.rulerColumns ?? "80,120"}
              onChange={(e) =>
                settings.updateSettings({ rulerColumns: e.target.value })
              }
              placeholder="80,120"
              className="bg-muted border-border text-foreground text-sm h-8"
              data-ocid="settings.ruler_columns_input"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function KeybindingsSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Keybindings</h3>
      <Card className="bg-card border-border">
        <CardContent className="pt-4 pb-4 space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Vim Mode</Label>
            <Switch
              checked={settings.keybindingMode === "vim"}
              onCheckedChange={(v) =>
                settings.updateSettings({
                  keybindingMode: v ? "vim" : "default",
                })
              }
              data-ocid="settings.vim_mode_switch"
            />
          </div>
          <Separator className="bg-muted" />
          <div>
            <p className="text-xs text-muted-foreground mb-2">
              Keyboard Shortcuts
            </p>
            <div className="space-y-1 max-h-64 overflow-auto">
              {KEYBOARD_SHORTCUTS.map((shortcut) => (
                <div
                  key={shortcut.key}
                  className="flex items-center justify-between py-1 px-2 rounded hover:bg-muted"
                >
                  <span className="text-xs text-foreground">
                    {shortcut.action}
                  </span>
                  <kbd className="text-[10px] font-mono bg-muted text-muted-foreground px-1.5 py-0.5 rounded border border-border">
                    {shortcut.key}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ExtensionsSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Extensions</h3>
      <Card className="bg-card border-border">
        <CardContent className="pt-4 pb-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs text-muted-foreground">
                Auto Update Extensions
              </Label>
              <p className="text-[10px] text-muted-foreground">
                Keep installed extensions up to date
              </p>
            </div>
            <Switch
              checked={settings.extensionsAutoUpdate ?? true}
              onCheckedChange={(v) =>
                settings.updateSettings({ extensionsAutoUpdate: v })
              }
              data-ocid="settings.extensions_auto_update_switch"
            />
          </div>
          <Separator className="bg-muted" />
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Installed Extensions
            </p>
            {[
              { name: "Prettier", desc: "Code formatter", active: true },
              { name: "ESLint", desc: "JavaScript linter", active: true },
              {
                name: "Tailwind CSS IntelliSense",
                desc: "CSS class autocomplete",
                active: true,
              },
              { name: "GitLens", desc: "Git supercharged", active: false },
              {
                name: "Auto Rename Tag",
                desc: "Rename HTML tags",
                active: true,
              },
            ].map((ext) => (
              <div
                key={ext.name}
                className="flex items-center justify-between py-1.5 px-2 rounded bg-muted"
              >
                <div>
                  <p className="text-xs text-foreground">{ext.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {ext.desc}
                  </p>
                </div>
                <Switch
                  checked={ext.active}
                  onCheckedChange={() => toast.info(`Toggle ${ext.name}`)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ApiKeysSection() {
  const settings = useSettingsStore();
  const [apiSearch, setApiSearch] = React.useState("");
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">API Keys</h3>
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
          style={{ color: "var(--muted-foreground)" }}
        />
        <input
          type="text"
          placeholder="Search APIs..."
          value={apiSearch}
          onChange={(e) => setApiSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg text-sm outline-none"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            color: "var(--foreground)",
          }}
        />
      </div>
      <Card className="bg-card border-border">
        <CardHeader className="pb-2 pt-3">
          <CardTitle className="text-xs font-normal text-muted-foreground">
            🔒 Stored locally · never sent to our servers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pb-4">
          <CategoryHeading title="AI & LLM" />
          <div className="space-y-1">
            <label
              htmlFor="ai-provider-select"
              className="text-xs text-muted-foreground font-medium block"
            >
              Active AI Provider
            </label>
            <select
              id="ai-provider-select"
              value={settings.aiProvider ?? "openai"}
              onChange={(e) =>
                settings.updateSettings({ aiProvider: e.target.value })
              }
              className="w-full h-8 px-2 rounded bg-muted border border-border text-xs text-foreground focus:outline-none focus:border-cyan-400/40"
              data-ocid="settings.ai_provider_select"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="gemini">Google Gemini</option>
              <option value="mistral">Mistral</option>
              <option value="groq">Groq</option>
              <option value="together">Together AI</option>
              <option value="perplexity">Perplexity</option>
              <option value="deepseek">Deepseek</option>
              <option value="xai">xAI / Grok</option>
              <option value="ollama">Ollama (local)</option>
              <option value="fireworks">Fireworks AI</option>
              <option value="openrouter">OpenRouter</option>
            </select>
          </div>
          <ApiKeyInput
            label="OpenAI"
            value={settings.openaiApiKey}
            onChange={(v) => settings.updateSettings({ openaiApiKey: v })}
            placeholder="sk-..."
            ocid="settings.openai_key_input"
            href="https://platform.openai.com/api-keys"
            badge="PAID"
          />
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">
              OpenAI Model
            </Label>
            <Select
              value={settings.openaiModel}
              onValueChange={(v) => settings.updateSettings({ openaiModel: v })}
            >
              <SelectTrigger
                className="bg-muted border-border text-foreground text-sm h-8"
                data-ocid="settings.openai_model_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"].map(
                  (m) => (
                    <SelectItem
                      key={m}
                      value={m}
                      className="text-xs text-foreground focus:bg-muted"
                    >
                      {m}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
          </div>
          <ApiKeyInput
            label="Anthropic"
            value={settings.anthropicApiKey}
            onChange={(v) => settings.updateSettings({ anthropicApiKey: v })}
            placeholder="sk-ant-..."
            ocid="settings.anthropic_key_input"
            href="https://console.anthropic.com/settings/keys"
            badge="PAID"
          />
          <ApiKeyInput
            label="Google Gemini"
            value={settings.geminiApiKey}
            onChange={(v) => settings.updateSettings({ geminiApiKey: v })}
            placeholder="AIza..."
            ocid="settings.gemini_key_input"
            href="https://aistudio.google.com/app/apikey"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Mistral AI"
            value={settings.mistralApiKey}
            onChange={(v) => settings.updateSettings({ mistralApiKey: v })}
            placeholder="..."
            ocid="settings.mistral_key_input"
            href="https://console.mistral.ai/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Cohere"
            value={settings.cohereApiKey}
            onChange={(v) => settings.updateSettings({ cohereApiKey: v })}
            placeholder="..."
            ocid="settings.cohere_key_input"
            href="https://dashboard.cohere.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Groq"
            value={settings.groqApiKey}
            onChange={(v) => settings.updateSettings({ groqApiKey: v })}
            placeholder="gsk_..."
            ocid="settings.groq_key_input"
            href="https://console.groq.com/"
            badge="FREE"
          />
          <ApiKeyInput
            label="Together AI"
            value={settings.togetherApiKey}
            onChange={(v) => settings.updateSettings({ togetherApiKey: v })}
            placeholder="..."
            ocid="settings.together_key_input"
            href="https://api.together.xyz/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Perplexity AI"
            value={settings.perplexityApiKey}
            onChange={(v) => settings.updateSettings({ perplexityApiKey: v })}
            placeholder="pplx-..."
            ocid="settings.perplexity_key_input"
            href="https://www.perplexity.ai/settings/api"
            badge="PAID"
          />
          <ApiKeyInput
            label="Hugging Face"
            value={settings.huggingFaceApiKey}
            onChange={(v) => settings.updateSettings({ huggingFaceApiKey: v })}
            placeholder="hf_..."
            ocid="settings.huggingface_key_input"
            href="https://huggingface.co/settings/tokens"
            badge="FREE"
          />
          <ApiKeyInput
            label="Replicate"
            value={settings.replicateApiKey}
            onChange={(v) => settings.updateSettings({ replicateApiKey: v })}
            placeholder="r8_..."
            ocid="settings.replicate_key_input"
            href="https://replicate.com/account/api-tokens"
            badge="PAID"
          />
          <ApiKeyInput
            label="Fireworks AI"
            value={settings.fireworksApiKey}
            onChange={(v) => settings.updateSettings({ fireworksApiKey: v })}
            placeholder="fw_..."
            ocid="settings.fireworks_key_input"
            href="https://fireworks.ai/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Deepseek"
            value={settings.deepseekApiKey}
            onChange={(v) => settings.updateSettings({ deepseekApiKey: v })}
            placeholder="sk-..."
            ocid="settings.deepseek_key_input"
            href="https://platform.deepseek.com/"
            badge="PAID"
          />
          <ApiKeyInput
            label="xAI / Grok"
            value={settings.xaiApiKey}
            onChange={(v) => settings.updateSettings({ xaiApiKey: v })}
            placeholder="xai-..."
            ocid="settings.xai_key_input"
            href="https://x.ai/api"
            badge="PAID"
          />
          <ApiKeyInput
            label="Ollama Base URL"
            value={settings.ollamaBaseUrl}
            onChange={(v) => settings.updateSettings({ ollamaBaseUrl: v })}
            placeholder="http://localhost:11434"
            ocid="settings.ollama_url_input"
            href="https://ollama.ai"
            badge="FREE"
            isUrl
          />

          <CategoryHeading title="Image & Video AI" />
          <ApiKeyInput
            label="Stability AI"
            value={settings.stabilityApiKey}
            onChange={(v) => settings.updateSettings({ stabilityApiKey: v })}
            placeholder="sk-..."
            ocid="settings.stability_key_input"
            href="https://platform.stability.ai/account/keys"
            badge="PAID"
          />
          <ApiKeyInput
            label="Ideogram"
            value={settings.ideogramApiKey}
            onChange={(v) => settings.updateSettings({ ideogramApiKey: v })}
            placeholder="..."
            ocid="settings.ideogram_key_input"
            href="https://ideogram.ai/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Fal.ai"
            value={settings.falApiKey}
            onChange={(v) => settings.updateSettings({ falApiKey: v })}
            placeholder="..."
            ocid="settings.fal_key_input"
            href="https://fal.ai/"
            badge="PAID"
          />
          <ApiKeyInput
            label="RunwayML"
            value={settings.runwayApiKey}
            onChange={(v) => settings.updateSettings({ runwayApiKey: v })}
            placeholder="..."
            ocid="settings.runway_key_input"
            href="https://app.runwayml.com/"
            badge="PAID"
          />

          <CategoryHeading title="Audio & Speech AI" />
          <ApiKeyInput
            label="ElevenLabs"
            value={settings.elevenLabsApiKey}
            onChange={(v) => settings.updateSettings({ elevenLabsApiKey: v })}
            placeholder="..."
            ocid="settings.elevenlabs_key_input"
            href="https://elevenlabs.io/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="AssemblyAI"
            value={settings.assemblyAiApiKey}
            onChange={(v) => settings.updateSettings({ assemblyAiApiKey: v })}
            placeholder="..."
            ocid="settings.assemblyai_key_input"
            href="https://www.assemblyai.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Deepgram"
            value={settings.deepgramApiKey}
            onChange={(v) => settings.updateSettings({ deepgramApiKey: v })}
            placeholder="..."
            ocid="settings.deepgram_key_input"
            href="https://console.deepgram.com/"
            badge="FREE TIER"
          />

          <CategoryHeading title="Cloud & Hosting" />
          <ApiKeyInput
            label="GitHub Token"
            value={settings.githubToken}
            onChange={(v) => settings.updateSettings({ githubToken: v })}
            placeholder="ghp_..."
            ocid="settings.github_token_input"
            href="https://github.com/settings/tokens"
            badge="FREE"
          />
          <ApiKeyInput
            label="GitLab Token"
            value={settings.gitlabToken}
            onChange={(v) => settings.updateSettings({ gitlabToken: v })}
            placeholder="glpat-..."
            ocid="settings.gitlab_token_input"
            href="https://gitlab.com/-/user_settings/personal_access_tokens"
            badge="FREE"
          />
          <ApiKeyInput
            label="Bitbucket App Password"
            value={settings.bitbucketToken}
            onChange={(v) => settings.updateSettings({ bitbucketToken: v })}
            placeholder="..."
            ocid="settings.bitbucket_token_input"
            href="https://bitbucket.org/account/settings/app-passwords/"
            badge="FREE"
          />
          <ApiKeyInput
            label="Netlify Token"
            value={settings.netlifyToken}
            onChange={(v) => settings.updateSettings({ netlifyToken: v })}
            placeholder="..."
            ocid="settings.netlify_token_input"
            href="https://app.netlify.com/user/applications"
            badge="FREE"
          />
          <ApiKeyInput
            label="Vercel Token"
            value={settings.vercelToken}
            onChange={(v) => settings.updateSettings({ vercelToken: v })}
            placeholder="..."
            ocid="settings.vercel_token_input"
            href="https://vercel.com/account/tokens"
            badge="FREE"
          />
          <ApiKeyInput
            label="Cloudflare Token"
            value={settings.cloudflareToken}
            onChange={(v) => settings.updateSettings({ cloudflareToken: v })}
            placeholder="..."
            ocid="settings.cloudflare_token_input"
            href="https://dash.cloudflare.com/profile/api-tokens"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Railway Token"
            value={settings.railwayToken}
            onChange={(v) => settings.updateSettings({ railwayToken: v })}
            placeholder="..."
            ocid="settings.railway_token_input"
            href="https://railway.app/account/tokens"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Render API Key"
            value={settings.renderApiKey}
            onChange={(v) => settings.updateSettings({ renderApiKey: v })}
            placeholder="rnd_..."
            ocid="settings.render_key_input"
            href="https://dashboard.render.com/u/settings"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Fly.io Token"
            value={settings.flyioToken}
            onChange={(v) => settings.updateSettings({ flyioToken: v })}
            placeholder="fo1_..."
            ocid="settings.flyio_token_input"
            href="https://fly.io/user/personal_access_tokens"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="AWS Access Key ID"
            value={settings.awsAccessKeyId}
            onChange={(v) => settings.updateSettings({ awsAccessKeyId: v })}
            placeholder="AKIA..."
            ocid="settings.aws_access_key_input"
            href="https://console.aws.amazon.com/iam/"
            badge="PAID"
          />
          <ApiKeyInput
            label="AWS Secret Access Key"
            value={settings.awsSecretAccessKey}
            onChange={(v) => settings.updateSettings({ awsSecretAccessKey: v })}
            placeholder="..."
            ocid="settings.aws_secret_key_input"
            href="https://console.aws.amazon.com/iam/"
            badge="PAID"
          />
          <ApiKeyInput
            label="Google Cloud API Key"
            value={settings.gcpApiKey}
            onChange={(v) => settings.updateSettings({ gcpApiKey: v })}
            placeholder="AIza..."
            ocid="settings.gcp_key_input"
            href="https://console.cloud.google.com/apis/credentials"
            badge="PAID"
          />
          <ApiKeyInput
            label="Azure API Key"
            value={settings.azureApiKey}
            onChange={(v) => settings.updateSettings({ azureApiKey: v })}
            placeholder="..."
            ocid="settings.azure_key_input"
            href="https://portal.azure.com/"
            badge="PAID"
          />
          <ApiKeyInput
            label="DigitalOcean Token"
            value={settings.digitalOceanToken}
            onChange={(v) => settings.updateSettings({ digitalOceanToken: v })}
            placeholder="dop_v1_..."
            ocid="settings.digitalocean_token_input"
            href="https://cloud.digitalocean.com/account/api/tokens"
            badge="PAID"
          />

          <CategoryHeading title="Database & Backend" />
          <ApiKeyInput
            label="Supabase URL"
            value={settings.supabaseUrl}
            onChange={(v) => settings.updateSettings({ supabaseUrl: v })}
            placeholder="https://xxx.supabase.co"
            ocid="settings.supabase_url_input"
            href="https://supabase.com/dashboard"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Supabase Anon Key"
            value={settings.supabaseAnonKey}
            onChange={(v) => settings.updateSettings({ supabaseAnonKey: v })}
            placeholder="eyJ..."
            ocid="settings.supabase_anon_key_input"
            href="https://supabase.com/dashboard"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Firebase API Key"
            value={settings.firebaseApiKey}
            onChange={(v) => settings.updateSettings({ firebaseApiKey: v })}
            placeholder="AIza..."
            ocid="settings.firebase_key_input"
            href="https://console.firebase.google.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="PlanetScale Token"
            value={settings.planetScaleToken}
            onChange={(v) => settings.updateSettings({ planetScaleToken: v })}
            placeholder="pscale_tkn_..."
            ocid="settings.planetscale_token_input"
            href="https://app.planetscale.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Neon API Key"
            value={settings.neonApiKey}
            onChange={(v) => settings.updateSettings({ neonApiKey: v })}
            placeholder="..."
            ocid="settings.neon_key_input"
            href="https://console.neon.tech/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Turso Auth Token"
            value={settings.tursoAuthToken}
            onChange={(v) => settings.updateSettings({ tursoAuthToken: v })}
            placeholder="..."
            ocid="settings.turso_token_input"
            href="https://turso.tech/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Upstash Redis URL"
            value={settings.upstashRedisUrl}
            onChange={(v) => settings.updateSettings({ upstashRedisUrl: v })}
            placeholder="https://...upstash.io"
            ocid="settings.upstash_url_input"
            href="https://console.upstash.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Upstash Redis Token"
            value={settings.upstashRedisToken}
            onChange={(v) => settings.updateSettings({ upstashRedisToken: v })}
            placeholder="AX..."
            ocid="settings.upstash_token_input"
            href="https://console.upstash.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="MongoDB URI"
            value={settings.mongodbUri}
            onChange={(v) => settings.updateSettings({ mongodbUri: v })}
            placeholder="mongodb+srv://..."
            ocid="settings.mongodb_uri_input"
            href="https://cloud.mongodb.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Convex Deployment URL"
            value={settings.convexUrl}
            onChange={(v) => settings.updateSettings({ convexUrl: v })}
            placeholder="https://xxx.convex.cloud"
            ocid="settings.convex_url_input"
            href="https://dashboard.convex.dev/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Xata API Key"
            value={settings.xataApiKey}
            onChange={(v) => settings.updateSettings({ xataApiKey: v })}
            placeholder="xau_..."
            ocid="settings.xata_key_input"
            href="https://app.xata.io/"
            badge="FREE TIER"
          />

          <CategoryHeading title="Payments" />
          <ApiKeyInput
            label="Stripe Publishable Key"
            value={settings.stripePublishableKey}
            onChange={(v) =>
              settings.updateSettings({ stripePublishableKey: v })
            }
            placeholder="pk_..."
            ocid="settings.stripe_pk_input"
            href="https://dashboard.stripe.com/apikeys"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Stripe Secret Key"
            value={settings.stripeSecretKey}
            onChange={(v) => settings.updateSettings({ stripeSecretKey: v })}
            placeholder="sk_..."
            ocid="settings.stripe_sk_input"
            href="https://dashboard.stripe.com/apikeys"
            badge="PAID"
          />
          <ApiKeyInput
            label="Lemon Squeezy API Key"
            value={settings.lemonSqueezyApiKey}
            onChange={(v) => settings.updateSettings({ lemonSqueezyApiKey: v })}
            placeholder="..."
            ocid="settings.lemonsqueezy_key_input"
            href="https://app.lemonsqueezy.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Paddle API Key"
            value={settings.paddleApiKey}
            onChange={(v) => settings.updateSettings({ paddleApiKey: v })}
            placeholder="..."
            ocid="settings.paddle_key_input"
            href="https://vendors.paddle.com/authentication"
            badge="PAID"
          />
          <ApiKeyInput
            label="PayPal Client ID"
            value={settings.paypalClientId}
            onChange={(v) => settings.updateSettings({ paypalClientId: v })}
            placeholder="AX..."
            ocid="settings.paypal_client_id_input"
            href="https://developer.paypal.com/dashboard/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="PayPal Secret"
            value={settings.paypalSecret}
            onChange={(v) => settings.updateSettings({ paypalSecret: v })}
            placeholder="EK..."
            ocid="settings.paypal_secret_input"
            href="https://developer.paypal.com/dashboard/"
            badge="PAID"
          />

          <CategoryHeading title="Email & SMS" />
          <ApiKeyInput
            label="Resend API Key"
            value={settings.resendApiKey}
            onChange={(v) => settings.updateSettings({ resendApiKey: v })}
            placeholder="re_..."
            ocid="settings.resend_key_input"
            href="https://resend.com/api-keys"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="SendGrid API Key"
            value={settings.sendGridApiKey}
            onChange={(v) => settings.updateSettings({ sendGridApiKey: v })}
            placeholder="SG...."
            ocid="settings.sendgrid_key_input"
            href="https://app.sendgrid.com/settings/api_keys"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Mailgun API Key"
            value={settings.mailgunApiKey}
            onChange={(v) => settings.updateSettings({ mailgunApiKey: v })}
            placeholder="..."
            ocid="settings.mailgun_key_input"
            href="https://app.mailgun.com/settings/api_security"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Postmark Token"
            value={settings.postmarkToken}
            onChange={(v) => settings.updateSettings({ postmarkToken: v })}
            placeholder="..."
            ocid="settings.postmark_token_input"
            href="https://account.postmarkapp.com/api_tokens"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Loops API Key"
            value={settings.loopsApiKey}
            onChange={(v) => settings.updateSettings({ loopsApiKey: v })}
            placeholder="..."
            ocid="settings.loops_key_input"
            href="https://app.loops.so/settings?page=api"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Twilio Account SID"
            value={settings.twilioAccountSid}
            onChange={(v) => settings.updateSettings({ twilioAccountSid: v })}
            placeholder="AC..."
            ocid="settings.twilio_sid_input"
            href="https://console.twilio.com/"
            badge="PAID"
            isUrl
          />
          <ApiKeyInput
            label="Twilio Auth Token"
            value={settings.twilioAuthToken}
            onChange={(v) => settings.updateSettings({ twilioAuthToken: v })}
            placeholder="..."
            ocid="settings.twilio_token_input"
            href="https://console.twilio.com/"
            badge="PAID"
          />
          <ApiKeyInput
            label="Vonage API Key"
            value={settings.vonageApiKey}
            onChange={(v) => settings.updateSettings({ vonageApiKey: v })}
            placeholder="..."
            ocid="settings.vonage_key_input"
            href="https://dashboard.nexmo.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Vonage API Secret"
            value={settings.vonageApiSecret}
            onChange={(v) => settings.updateSettings({ vonageApiSecret: v })}
            placeholder="..."
            ocid="settings.vonage_secret_input"
            href="https://dashboard.nexmo.com/"
            badge="FREE TIER"
          />

          <CategoryHeading title="Storage & Media" />
          <ApiKeyInput
            label="Cloudinary Cloud Name"
            value={settings.cloudinaryCloudName}
            onChange={(v) =>
              settings.updateSettings({ cloudinaryCloudName: v })
            }
            placeholder="my-cloud"
            ocid="settings.cloudinary_name_input"
            href="https://cloudinary.com/console"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Cloudinary API Key"
            value={settings.cloudinaryApiKey}
            onChange={(v) => settings.updateSettings({ cloudinaryApiKey: v })}
            placeholder="..."
            ocid="settings.cloudinary_key_input"
            href="https://cloudinary.com/console"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Cloudinary API Secret"
            value={settings.cloudinaryApiSecret}
            onChange={(v) =>
              settings.updateSettings({ cloudinaryApiSecret: v })
            }
            placeholder="..."
            ocid="settings.cloudinary_secret_input"
            href="https://cloudinary.com/console"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="AWS S3 Bucket"
            value={settings.awsS3Bucket}
            onChange={(v) => settings.updateSettings({ awsS3Bucket: v })}
            placeholder="my-bucket-name"
            ocid="settings.s3_bucket_input"
            href="https://s3.console.aws.amazon.com/"
            badge="PAID"
            isUrl
          />
          <ApiKeyInput
            label="Uploadthing Secret"
            value={settings.uploadthingSecret}
            onChange={(v) => settings.updateSettings({ uploadthingSecret: v })}
            placeholder="sk_live_..."
            ocid="settings.uploadthing_secret_input"
            href="https://uploadthing.com/dashboard"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Imgix Domain"
            value={settings.imgixDomain}
            onChange={(v) => settings.updateSettings({ imgixDomain: v })}
            placeholder="mysite.imgix.net"
            ocid="settings.imgix_domain_input"
            href="https://dashboard.imgix.com/"
            badge="PAID"
            isUrl
          />
          <ApiKeyInput
            label="Unsplash Access Key"
            value={settings.unsplashAccessKey}
            onChange={(v) => settings.updateSettings({ unsplashAccessKey: v })}
            placeholder="..."
            ocid="settings.unsplash_key_input"
            href="https://unsplash.com/developers"
            badge="FREE"
          />
          <ApiKeyInput
            label="Pexels API Key"
            value={settings.pexelsApiKey}
            onChange={(v) => settings.updateSettings({ pexelsApiKey: v })}
            placeholder="..."
            ocid="settings.pexels_key_input"
            href="https://www.pexels.com/api/"
            badge="FREE"
          />

          <CategoryHeading title="Maps & Location" />
          <ApiKeyInput
            label="Mapbox Token"
            value={settings.mapboxToken}
            onChange={(v) => settings.updateSettings({ mapboxToken: v })}
            placeholder="pk.eyJ1..."
            ocid="settings.mapbox_token_input"
            href="https://account.mapbox.com/access-tokens/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Google Maps API Key"
            value={settings.googleMapsApiKey}
            onChange={(v) => settings.updateSettings({ googleMapsApiKey: v })}
            placeholder="AIza..."
            ocid="settings.googlemaps_key_input"
            href="https://console.cloud.google.com/apis/credentials"
            badge="PAID"
          />
          <ApiKeyInput
            label="HERE Maps API Key"
            value={settings.hereMapsApiKey}
            onChange={(v) => settings.updateSettings({ hereMapsApiKey: v })}
            placeholder="..."
            ocid="settings.here_key_input"
            href="https://developer.here.com/"
            badge="FREE TIER"
          />

          <CategoryHeading title="Vector DBs & Search" />
          <ApiKeyInput
            label="Pinecone API Key"
            value={settings.pineconeApiKey}
            onChange={(v) => settings.updateSettings({ pineconeApiKey: v })}
            placeholder="..."
            ocid="settings.pinecone_key_input"
            href="https://app.pinecone.io/"
            badge="PAID"
          />
          <ApiKeyInput
            label="Weaviate API Key"
            value={settings.weaviateApiKey}
            onChange={(v) => settings.updateSettings({ weaviateApiKey: v })}
            placeholder="..."
            ocid="settings.weaviate_key_input"
            href="https://console.weaviate.cloud/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Qdrant API Key"
            value={settings.qdrantApiKey}
            onChange={(v) => settings.updateSettings({ qdrantApiKey: v })}
            placeholder="..."
            ocid="settings.qdrant_key_input"
            href="https://cloud.qdrant.io/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Algolia App ID"
            value={settings.algoliaAppId}
            onChange={(v) => settings.updateSettings({ algoliaAppId: v })}
            placeholder="XXXXXXXXXX"
            ocid="settings.algolia_appid_input"
            href="https://www.algolia.com/users/sign_in"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Algolia API Key"
            value={settings.algoliaApiKey}
            onChange={(v) => settings.updateSettings({ algoliaApiKey: v })}
            placeholder="..."
            ocid="settings.algolia_key_input"
            href="https://www.algolia.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Elasticsearch API Key"
            value={settings.elasticApiKey}
            onChange={(v) => settings.updateSettings({ elasticApiKey: v })}
            placeholder="..."
            ocid="settings.elastic_key_input"
            href="https://www.elastic.co/"
            badge="FREE TIER"
          />

          <CategoryHeading title="Analytics & Monitoring" />
          <ApiKeyInput
            label="PostHog API Key"
            value={settings.posthogApiKey}
            onChange={(v) => settings.updateSettings({ posthogApiKey: v })}
            placeholder="phc_..."
            ocid="settings.posthog_key_input"
            href="https://app.posthog.com/settings"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Mixpanel Token"
            value={settings.mixpanelToken}
            onChange={(v) => settings.updateSettings({ mixpanelToken: v })}
            placeholder="..."
            ocid="settings.mixpanel_token_input"
            href="https://mixpanel.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Amplitude API Key"
            value={settings.amplitudeApiKey}
            onChange={(v) => settings.updateSettings({ amplitudeApiKey: v })}
            placeholder="..."
            ocid="settings.amplitude_key_input"
            href="https://analytics.amplitude.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Datadog API Key"
            value={settings.datadogApiKey}
            onChange={(v) => settings.updateSettings({ datadogApiKey: v })}
            placeholder="..."
            ocid="settings.datadog_key_input"
            href="https://app.datadoghq.com/organization-settings/api-keys"
            badge="PAID"
          />
          <ApiKeyInput
            label="Sentry DSN"
            value={settings.sentryDsn}
            onChange={(v) => settings.updateSettings({ sentryDsn: v })}
            placeholder="https://xxx@xxx.ingest.sentry.io/xxx"
            ocid="settings.sentry_dsn_input"
            href="https://sentry.io/settings/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="LogRocket App ID"
            value={settings.logRocketAppId}
            onChange={(v) => settings.updateSettings({ logRocketAppId: v })}
            placeholder="app/xxx"
            ocid="settings.logrocket_appid_input"
            href="https://app.logrocket.com/"
            badge="FREE TIER"
            isUrl
          />

          <CategoryHeading title="Communication & Realtime" />
          <ApiKeyInput
            label="Pusher App ID"
            value={settings.pusherAppId}
            onChange={(v) => settings.updateSettings({ pusherAppId: v })}
            placeholder="..."
            ocid="settings.pusher_appid_input"
            href="https://dashboard.pusher.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Pusher Key"
            value={settings.pusherKey}
            onChange={(v) => settings.updateSettings({ pusherKey: v })}
            placeholder="..."
            ocid="settings.pusher_key_input"
            href="https://dashboard.pusher.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Pusher Secret"
            value={settings.pusherSecret}
            onChange={(v) => settings.updateSettings({ pusherSecret: v })}
            placeholder="..."
            ocid="settings.pusher_secret_input"
            href="https://dashboard.pusher.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Ably API Key"
            value={settings.ablyApiKey}
            onChange={(v) => settings.updateSettings({ ablyApiKey: v })}
            placeholder="xxx.yyy:zzz"
            ocid="settings.ably_key_input"
            href="https://ably.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Liveblocks Secret"
            value={settings.liveblocksSecret}
            onChange={(v) => settings.updateSettings({ liveblocksSecret: v })}
            placeholder="sk_..."
            ocid="settings.liveblocks_secret_input"
            href="https://liveblocks.io/dashboard"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Stream API Key"
            value={settings.streamApiKey}
            onChange={(v) => settings.updateSettings({ streamApiKey: v })}
            placeholder="..."
            ocid="settings.stream_key_input"
            href="https://getstream.io/dashboard/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Stream API Secret"
            value={settings.streamApiSecret}
            onChange={(v) => settings.updateSettings({ streamApiSecret: v })}
            placeholder="..."
            ocid="settings.stream_secret_input"
            href="https://getstream.io/dashboard/"
            badge="FREE TIER"
          />

          <CategoryHeading title="Auth & Identity" />
          <ApiKeyInput
            label="Clerk Publishable Key"
            value={settings.clerkPublishableKey}
            onChange={(v) =>
              settings.updateSettings({ clerkPublishableKey: v })
            }
            placeholder="pk_test_..."
            ocid="settings.clerk_pk_input"
            href="https://dashboard.clerk.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Clerk Secret Key"
            value={settings.clerkSecretKey}
            onChange={(v) => settings.updateSettings({ clerkSecretKey: v })}
            placeholder="sk_test_..."
            ocid="settings.clerk_sk_input"
            href="https://dashboard.clerk.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Auth0 Domain"
            value={settings.auth0Domain}
            onChange={(v) => settings.updateSettings({ auth0Domain: v })}
            placeholder="xxx.us.auth0.com"
            ocid="settings.auth0_domain_input"
            href="https://manage.auth0.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Auth0 Client ID"
            value={settings.auth0ClientId}
            onChange={(v) => settings.updateSettings({ auth0ClientId: v })}
            placeholder="..."
            ocid="settings.auth0_client_id_input"
            href="https://manage.auth0.com/"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Auth0 Client Secret"
            value={settings.auth0ClientSecret}
            onChange={(v) => settings.updateSettings({ auth0ClientSecret: v })}
            placeholder="..."
            ocid="settings.auth0_client_secret_input"
            href="https://manage.auth0.com/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Okta Domain"
            value={settings.oktaDomain}
            onChange={(v) => settings.updateSettings({ oktaDomain: v })}
            placeholder="xxx.okta.com"
            ocid="settings.okta_domain_input"
            href="https://developer.okta.com/"
            badge="FREE TIER"
            isUrl
          />

          <CategoryHeading title="Translation & NLP" />
          <ApiKeyInput
            label="DeepL API Key"
            value={settings.deepLApiKey}
            onChange={(v) => settings.updateSettings({ deepLApiKey: v })}
            placeholder="..."
            ocid="settings.deepl_key_input"
            href="https://www.deepl.com/account/summary"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Google Translate API Key"
            value={settings.googleTranslateApiKey}
            onChange={(v) =>
              settings.updateSettings({ googleTranslateApiKey: v })
            }
            placeholder="AIza..."
            ocid="settings.googletranslate_key_input"
            href="https://console.cloud.google.com/apis/credentials"
            badge="PAID"
          />

          <CategoryHeading title="Dev Tools & Misc" />
          <ApiKeyInput
            label="Linear API Key"
            value={settings.linearApiKey}
            onChange={(v) => settings.updateSettings({ linearApiKey: v })}
            placeholder="lin_api_..."
            ocid="settings.linear_key_input"
            href="https://linear.app/settings/api"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Notion API Key"
            value={settings.notionApiKey}
            onChange={(v) => settings.updateSettings({ notionApiKey: v })}
            placeholder="secret_..."
            ocid="settings.notion_key_input"
            href="https://www.notion.so/my-integrations"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Airtable API Key"
            value={settings.airtableApiKey}
            onChange={(v) => settings.updateSettings({ airtableApiKey: v })}
            placeholder="pat..."
            ocid="settings.airtable_key_input"
            href="https://airtable.com/create/tokens"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Zapier API Key"
            value={settings.zapierApiKey}
            onChange={(v) => settings.updateSettings({ zapierApiKey: v })}
            placeholder="..."
            ocid="settings.zapier_key_input"
            href="https://zapier.com/app/settings/api"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Make (Integromat) API Key"
            value={settings.makeApiKey}
            onChange={(v) => settings.updateSettings({ makeApiKey: v })}
            placeholder="..."
            ocid="settings.make_key_input"
            href="https://www.make.com/en/api-documentation"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="n8n API Key"
            value={settings.n8nApiKey}
            onChange={(v) => settings.updateSettings({ n8nApiKey: v })}
            placeholder="..."
            ocid="settings.n8n_key_input"
            href="https://docs.n8n.io/api/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Slack Bot Token"
            value={settings.slackBotToken}
            onChange={(v) => settings.updateSettings({ slackBotToken: v })}
            placeholder="xoxb-..."
            ocid="settings.slack_token_input"
            href="https://api.slack.com/apps"
            badge="FREE TIER"
            isUrl
          />
          <ApiKeyInput
            label="Discord Bot Token"
            value={settings.discordBotToken}
            onChange={(v) => settings.updateSettings({ discordBotToken: v })}
            placeholder="..."
            ocid="settings.discord_token_input"
            href="https://discord.com/developers/applications"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Telegram Bot Token"
            value={settings.telegramBotToken}
            onChange={(v) => settings.updateSettings({ telegramBotToken: v })}
            placeholder="..."
            ocid="settings.telegram_token_input"
            href="https://t.me/BotFather"
            badge="FREE"
            isUrl
          />
          <ApiKeyInput
            label="OpenWeatherMap API Key"
            value={settings.openWeatherApiKey}
            onChange={(v) => settings.updateSettings({ openWeatherApiKey: v })}
            placeholder="..."
            ocid="settings.openweather_key_input"
            href="https://openweathermap.org/api"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="NewsAPI Key"
            value={settings.newsApiKey}
            onChange={(v) => settings.updateSettings({ newsApiKey: v })}
            placeholder="..."
            ocid="settings.newsapi_key_input"
            href="https://newsapi.org/"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="Hunter.io API Key"
            value={settings.hunterApiKey}
            onChange={(v) => settings.updateSettings({ hunterApiKey: v })}
            placeholder="..."
            ocid="settings.hunter_key_input"
            href="https://hunter.io/api-keys"
            badge="FREE TIER"
          />
          <ApiKeyInput
            label="GitHub Copilot Token"
            value={settings.githubCopilotToken}
            onChange={(v) => settings.updateSettings({ githubCopilotToken: v })}
            placeholder="ghp_..."
            ocid="settings.copilot_token_input"
            href="https://github.com/settings/tokens"
            badge="PAID"
          />
          {(!apiSearch ||
            "Search & Research"
              .toLowerCase()
              .includes(apiSearch.toLowerCase()) ||
            [
              "Brave Search",
              "SerpAPI",
              "Bing Search",
              "Google Custom Search",
              "Tavily",
              "Exa",
              "You.com",
              "Serper",
              "Kagi",
            ].some((n) =>
              n.toLowerCase().includes(apiSearch.toLowerCase()),
            )) && (
            <>
              <CategoryHeading title="Search & Research" />
              <ApiKeyInput
                label="Brave Search API"
                value={settings.braveSearchApiKey}
                onChange={(v) =>
                  settings.updateSettings({ braveSearchApiKey: v })
                }
                placeholder="BSA..."
                ocid="settings.brave_search_key_input"
                href="https://api.search.brave.com"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="SerpAPI"
                value={settings.serpApiKey}
                onChange={(v) => settings.updateSettings({ serpApiKey: v })}
                placeholder="..."
                ocid="settings.serpapi_key_input"
                href="https://serpapi.com"
                badge="PAID"
              />
              <ApiKeyInput
                label="Bing Search API"
                value={settings.bingSearchApiKey}
                onChange={(v) =>
                  settings.updateSettings({ bingSearchApiKey: v })
                }
                placeholder="..."
                ocid="settings.bing_search_key_input"
                href="https://azure.microsoft.com/en-us/products/ai-services/bing-search"
                badge="PAID"
              />
              <ApiKeyInput
                label="Google Custom Search"
                value={settings.googleCustomSearchKey}
                onChange={(v) =>
                  settings.updateSettings({ googleCustomSearchKey: v })
                }
                placeholder="..."
                ocid="settings.google_search_key_input"
                href="https://developers.google.com/custom-search"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Tavily AI Search"
                value={settings.tavilyApiKey}
                onChange={(v) => settings.updateSettings({ tavilyApiKey: v })}
                placeholder="tvly-..."
                ocid="settings.tavily_key_input"
                href="https://tavily.com"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Exa AI Search"
                value={settings.exaApiKey}
                onChange={(v) => settings.updateSettings({ exaApiKey: v })}
                placeholder="..."
                ocid="settings.exa_key_input"
                href="https://exa.ai"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="You.com Search"
                value={settings.youComApiKey}
                onChange={(v) => settings.updateSettings({ youComApiKey: v })}
                placeholder="..."
                ocid="settings.youcom_key_input"
                href="https://you.com/api"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Serper API"
                value={settings.serperApiKey}
                onChange={(v) => settings.updateSettings({ serperApiKey: v })}
                placeholder="..."
                ocid="settings.serper_key_input"
                href="https://serper.dev"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Kagi Search"
                value={settings.kagiApiKey}
                onChange={(v) => settings.updateSettings({ kagiApiKey: v })}
                placeholder="..."
                ocid="settings.kagi_key_input"
                href="https://kagi.com"
                badge="PAID"
              />
            </>
          )}
          {(!apiSearch ||
            "Web Scraping & Browser"
              .toLowerCase()
              .includes(apiSearch.toLowerCase()) ||
            [
              "Firecrawl",
              "Apify",
              "ScrapingBee",
              "Browserless",
              "Bright Data",
              "ZenRows",
              "Spider Cloud",
              "Crawlbase",
            ].some((n) =>
              n.toLowerCase().includes(apiSearch.toLowerCase()),
            )) && (
            <>
              <CategoryHeading title="Web Scraping & Browser" />
              <ApiKeyInput
                label="Firecrawl"
                value={settings.firecrawlApiKey}
                onChange={(v) =>
                  settings.updateSettings({ firecrawlApiKey: v })
                }
                placeholder="fc-..."
                ocid="settings.firecrawl_key_input"
                href="https://firecrawl.dev"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Apify"
                value={settings.apifyApiKey}
                onChange={(v) => settings.updateSettings({ apifyApiKey: v })}
                placeholder="apify_api_..."
                ocid="settings.apify_key_input"
                href="https://apify.com"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="ScrapingBee"
                value={settings.scrapingBeeApiKey}
                onChange={(v) =>
                  settings.updateSettings({ scrapingBeeApiKey: v })
                }
                placeholder="..."
                ocid="settings.scrapingbee_key_input"
                href="https://scrapingbee.com"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Browserless"
                value={settings.browserlessApiKey}
                onChange={(v) =>
                  settings.updateSettings({ browserlessApiKey: v })
                }
                placeholder="..."
                ocid="settings.browserless_key_input"
                href="https://browserless.io"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Bright Data"
                value={settings.brightDataApiKey}
                onChange={(v) =>
                  settings.updateSettings({ brightDataApiKey: v })
                }
                placeholder="..."
                ocid="settings.brightdata_key_input"
                href="https://brightdata.com"
                badge="PAID"
              />
              <ApiKeyInput
                label="ZenRows"
                value={settings.zenRowsApiKey}
                onChange={(v) => settings.updateSettings({ zenRowsApiKey: v })}
                placeholder="..."
                ocid="settings.zenrows_key_input"
                href="https://zenrows.com"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Spider Cloud"
                value={settings.spiderCloudApiKey}
                onChange={(v) =>
                  settings.updateSettings({ spiderCloudApiKey: v })
                }
                placeholder="..."
                ocid="settings.spidercloud_key_input"
                href="https://spider.cloud"
                badge="FREE TIER"
              />
              <ApiKeyInput
                label="Crawlbase"
                value={settings.crawlbaseApiKey}
                onChange={(v) =>
                  settings.updateSettings({ crawlbaseApiKey: v })
                }
                placeholder="..."
                ocid="settings.crawlbase_key_input"
                href="https://crawlbase.com"
                badge="FREE TIER"
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function AdvancedSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground">Advanced</h3>
      <Card className="bg-card border-border">
        <CardContent className="pt-4 pb-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs text-muted-foreground">God Mode</Label>
              <p className="text-[10px] text-muted-foreground">
                Enables extreme visual effects and particle animations
              </p>
            </div>
            <Switch
              checked={settings.godMode}
              onCheckedChange={() => settings.toggleGodMode()}
              data-ocid="settings.god_mode_switch"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs text-muted-foreground">
                Debug Mode
              </Label>
              <p className="text-[10px] text-muted-foreground">
                Shows additional debug information in the UI
              </p>
            </div>
            <Switch
              checked={settings.debugMode}
              onCheckedChange={() => settings.toggleDebugMode()}
              data-ocid="settings.debug_mode_switch"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SettingsPanel() {
  const [activeSection, setActiveSection] = useState<SectionId>("appearance");

  const renderSection = () => {
    switch (activeSection) {
      case "appearance":
        return <AppearanceSection />;
      case "editor":
        return <EditorSection />;
      case "keybindings":
        return <KeybindingsSection />;
      case "terminal":
        return <TerminalSection />;
      case "git":
        return <GitSection />;
      case "workspace":
        return <WorkspaceSection />;
      case "snippets":
        return <SnippetsSection />;
      case "extensions":
        return <ExtensionsSection />;
      case "notifications":
        return <NotificationsSection />;
      case "account":
        return <AccountSection />;
      case "sync":
        return <SyncSection />;
      case "privacy":
        return <PrivacySection />;
      case "api-keys":
        return <ApiKeysSection />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex bg-background" data-ocid="settings.panel">
      {/* Sidebar */}
      <div
        className="w-52 shrink-0 border-r border-border flex flex-col py-2"
        style={{ background: "var(--sidebar-bg,#111827)" }}
      >
        <div className="flex items-center gap-1.5 px-3 py-2 mb-1">
          <Settings className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-semibold text-foreground">
            Settings
          </span>
        </div>
        <Separator className="bg-muted mb-2" />
        <nav className="flex-1 overflow-y-auto space-y-0.5 px-1.5">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSection(s.id)}
              data-ocid={`settings.nav.${s.id}`}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-colors overflow-hidden ${
                activeSection === s.id
                  ? "bg-primary/20 text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="shrink-0">{s.icon}</span>
              <span className="truncate min-w-0">{s.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Content */}
      <div
        className="flex-1 overflow-y-auto p-4"
        style={{
          background: "var(--panel-bg,#0d1117)",
          color: "var(--foreground,#f0f6fc)",
        }}
      >
        <div className="max-w-xl">
          {renderSection()}
          {activeSection === "editor" && (
            <div className="mt-4">
              <AdvancedSection />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
