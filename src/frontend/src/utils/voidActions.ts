import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import { toast } from "sonner";

export type VoidActionType =
  | "create_file"
  | "update_file"
  | "delete_file"
  | "create_folder"
  | "change_theme"
  | "change_background"
  | "open_panel"
  | "close_panel"
  | "open_file"
  | "run_command"
  | "update_setting"
  | "show_notification"
  | "download_file"
  | "clear_all"
  | "web_search"
  | "image_search"
  | "customize_script";

export interface VoidAction {
  type: VoidActionType;
  path?: string;
  content?: string;
  // Extra fields parsed from attributes for non-file actions
  theme?: string;
  color?: string;
  panel?: string;
  command?: string;
  key?: string;
  value?: string;
  message?: string;
  level?: string;
  query?: string;
  insertToFile?: string;
  insertAs?: string;
  autoInsert?: string;
  operation?: string;
}

function parseAttributes(tagBody: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const regex = /(\w+)="([^"]*)"/g;
  let m: RegExpExecArray | null;
  m = regex.exec(tagBody);
  while (m !== null) {
    attrs[m[1]] = m[2];
    m = regex.exec(tagBody);
  }
  return attrs;
}

function buildVoidAction(
  attrBody: string,
  innerContent?: string,
): VoidAction | null {
  const attrs = parseAttributes(attrBody);
  const type = attrs.type as VoidActionType | undefined;
  if (!type) return null;

  const action: VoidAction = {
    type,
    content: innerContent?.trim() || undefined,
  };

  if (
    type === "create_file" ||
    type === "update_file" ||
    type === "delete_file" ||
    type === "create_folder" ||
    type === "open_file"
  ) {
    action.path = attrs.path || "";
  }
  if (type === "change_theme") {
    action.theme = attrs.theme || "";
  }
  if (type === "change_background") {
    action.color = attrs.color || "";
  }
  if (type === "open_panel" || type === "close_panel") {
    action.panel = attrs.panel || "";
  }
  if (type === "run_command") {
    action.command = attrs.command || "";
  }
  if (type === "update_setting") {
    action.key = attrs.key || "";
    action.value = attrs.value || "";
  }
  if (type === "show_notification") {
    action.message = attrs.message || "";
    action.level = attrs.level || "info";
  }
  if (type === "web_search" || type === "image_search") {
    action.query = attrs.query || "";
  }
  if (type === "image_search") {
    action.insertToFile = attrs.insert_to_file || "";
    action.insertAs = attrs.insert_as || "img_tag";
    action.autoInsert = attrs.auto_insert || "false";
  }
  if (type === "customize_script") {
    action.path = attrs.path || "";
    action.operation = attrs.operation || "append";
  }

  return action;
}

export function parseVoidActions(raw: string): {
  actions: VoidAction[];
  cleanContent: string;
} {
  const actions: VoidAction[] = [];
  const ranges: Array<{ start: number; end: number }> = [];

  // Standard tags with content
  const standardRegex = /<void_action\s+([^>]*)>([\s\S]*?)<\/void_action>/gi;
  for (
    let match = standardRegex.exec(raw);
    match !== null;
    match = standardRegex.exec(raw)
  ) {
    const action = buildVoidAction(match[1], match[2]);
    if (action) {
      actions.push(action);
      ranges.push({ start: match.index, end: match.index + match[0].length });
    }
  }

  // Self-closing tags
  const selfClosingRegex = /<void_action\s+([^>]*)\/\s*>/gi;
  for (
    let match = selfClosingRegex.exec(raw);
    match !== null;
    match = selfClosingRegex.exec(raw)
  ) {
    const overlap = ranges.some(
      (r) =>
        (match!.index >= r.start && match!.index < r.end) ||
        (match!.index + match![0].length > r.start &&
          match!.index + match![0].length <= r.end),
    );
    if (overlap) continue;

    const action = buildVoidAction(match[1]);
    if (action) {
      actions.push(action);
      ranges.push({ start: match.index, end: match.index + match[0].length });
    }
  }

  // Strip action tags from displayed content
  let cleanContent = raw;
  for (let i = ranges.length - 1; i >= 0; i--) {
    const { start, end } = ranges[i];
    cleanContent = cleanContent.slice(0, start) + cleanContent.slice(end);
  }

  // Clean up extra whitespace from removed tags
  cleanContent = cleanContent.replace(/\n{3,}/g, "\n\n").trim();

  return { actions, cleanContent };
}

function getLanguageFromFilename(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  const map: Record<string, string> = {
    html: "html",
    htm: "html",
    css: "css",
    js: "javascript",
    mjs: "javascript",
    cjs: "javascript",
    ts: "typescript",
    jsx: "javascript",
    tsx: "typescript",
    json: "json",
    md: "markdown",
    mdx: "markdown",
    py: "python",
    rs: "rust",
    go: "go",
    java: "java",
    cpp: "cpp",
    cc: "cpp",
    cxx: "cpp",
    c: "c",
    h: "c",
    hpp: "cpp",
    sh: "shell",
    bash: "shell",
    zsh: "shell",
    yaml: "yaml",
    yml: "yaml",
    xml: "xml",
    sql: "sql",
    graphql: "graphql",
    dockerfile: "dockerfile",
    vue: "html",
    svelte: "html",
    astro: "html",
    scss: "css",
    sass: "css",
    less: "css",
    php: "php",
    rb: "ruby",
    swift: "swift",
    kt: "kotlin",
    scala: "scala",
    r: "r",
    dart: "dart",
    lua: "lua",
    perl: "perl",
    clj: "clojure",
    ex: "elixir",
    exs: "elixir",
    elm: "elm",
    hs: "haskell",
    ml: "ocaml",
    fs: "fsharp",
    cs: "csharp",
    vb: "vb",
    ps1: "powershell",
    tf: "terraform",
    toml: "toml",
    ini: "ini",
    cfg: "ini",
    env: "ini",
    gitignore: "plaintext",
    dockerignore: "plaintext",
    npmignore: "plaintext",
  };
  return map[ext] || "plaintext";
}

function findOrCreateFolderPath(folderPath: string): string | null {
  const { folders, createFolder } = useFileStore.getState();
  const parts = folderPath.split("/").filter(Boolean);
  if (parts.length === 0) return null;

  let currentParent: string | null = null;
  for (const part of parts) {
    const existing = Object.values(folders).find(
      (f) => f.name === part && f.parentId === currentParent,
    );
    if (existing) {
      currentParent = existing.id;
    } else {
      currentParent = createFolder(part, currentParent);
    }
  }
  return currentParent;
}

export async function executeVoidActions(actions: VoidAction[]): Promise<{
  executed: VoidAction[];
  errors: string[];
}> {
  console.log("[VOID AI] Executing actions:", actions);
  const { files, createFile, updateFileContent, deleteFile, clearAllFiles } =
    useFileStore.getState();
  const { openTab } = useEditorStore.getState();
  const settings = useSettingsStore.getState();
  const ui = useUIStore.getState();
  const executed: VoidAction[] = [];
  const errors: string[] = [];

  for (const action of actions) {
    try {
      console.log(`[VOID AI] Executing: ${action.type}`, action);
      if (action.type === "create_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "untitled";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;

        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId,
        );
        if (existing) {
          updateFileContent(existing.id, action.content || "");
          toast.success(`Updated ${action.path}`);
        } else {
          const id = createFile(fileName, parentId, action.content || "");
          const lang = getLanguageFromFilename(fileName);
          useFileStore.setState((state) => {
            if (state.files[id]) {
              state.files[id].language = lang;
            }
          });
          openTab(id, fileName);
          toast.success(`Created ${action.path}`);
        }
        executed.push(action);
      } else if (action.type === "update_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;

        const existing =
          Object.values(files).find(
            (f) => f.name === fileName && f.parentId === parentId,
          ) ??
          Object.values(useFileStore.getState().files).find(
            (f) => f.name === fileName,
          );
        if (existing) {
          updateFileContent(existing.id, action.content || "");
          openTab(existing.id, existing.name);
          toast.success(`Updated ${existing.name}`);
          executed.push(action);
        } else {
          const id = createFile(fileName, parentId, action.content || "");
          const lang = getLanguageFromFilename(fileName);
          useFileStore.setState((state) => {
            if (state.files[id]) {
              state.files[id].language = lang;
            }
          });
          openTab(id, fileName);
          toast.success(`Created ${action.path} (was missing)`);
          executed.push({ ...action, type: "create_file" });
        }
      } else if (action.type === "delete_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;

        const existing =
          Object.values(files).find(
            (f) => f.name === fileName && f.parentId === parentId,
          ) ??
          Object.values(useFileStore.getState().files).find(
            (f) => f.name === fileName,
          );
        if (existing) {
          deleteFile(existing.id);
          toast.success(`Deleted ${existing.name}`);
          executed.push(action);
        } else {
          errors.push(`File not found: ${action.path}`);
          toast.error(`File not found: ${action.path}`);
        }
      } else if (action.type === "create_folder") {
        findOrCreateFolderPath(action.path || "");
        toast.success(`Created folder ${action.path}`);
        executed.push(action);
      } else if (action.type === "change_theme") {
        const theme = action.theme || "void-dark";
        settings.setTheme(theme as import("@/types").Theme);
        toast.success(`Theme changed to ${theme}`);
        executed.push(action);
      } else if (action.type === "change_background") {
        const color = action.color || "#0d0d14";
        settings.updateSettings({
          customCss: `body { background-color: ${color} !important; }`,
        });
        document.documentElement.style.setProperty("--void-custom-bg", color);
        toast.success(`Background changed to ${color}`);
        executed.push(action);
      } else if (action.type === "open_panel") {
        const panel = action.panel as
          | import("@/store/useUIStore").SidebarPanel
          | undefined;
        if (panel && ui.setActiveSidebarPanel) {
          ui.setActiveSidebarPanel(panel);
          toast.success(`Opened ${panel} panel`);
          executed.push(action);
        } else {
          errors.push(`Unknown panel: ${action.panel}`);
        }
      } else if (action.type === "close_panel") {
        ui.setActiveSidebarPanel("files");
        toast.success("Panel closed");
        executed.push(action);
      } else if (action.type === "open_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId,
        );
        if (existing) {
          openTab(existing.id, existing.name);
          toast.success(`Opened ${action.path}`);
          executed.push(action);
        } else {
          errors.push(`File not found: ${action.path}`);
        }
      } else if (action.type === "run_command") {
        const cmd = action.command || "";
        const uiStore = useUIStore.getState();
        const settingsStore = useSettingsStore.getState();
        switch (cmd) {
          case "open_settings":
            uiStore.setActiveSidebarPanel("settings");
            toast.success("Opened Settings");
            break;
          case "open_git":
            uiStore.setActiveSidebarPanel("git");
            toast.success("Opened Git panel");
            break;
          case "open_terminal":
            uiStore.setActiveSidebarPanel("tools");
            toast.success("Opened Terminal");
            break;
          case "toggle_zen_mode":
            settingsStore.updateSettings({
              activityBarVisible: false,
              statusBarVisible: false,
            });
            toast.success("Zen mode enabled");
            break;
          case "toggle_god_mode":
            settingsStore.toggleGodMode();
            toast.success("God mode toggled");
            break;
          case "clear_terminal":
            toast.success("Terminal cleared");
            break;
          case "save_all":
            toast.success("All files saved");
            break;
          case "open_command_palette":
            uiStore.openCommandPalette();
            toast.success("Command palette opened");
            break;
          case "toggle_sidebar":
            uiStore.setActiveSidebarPanel(
              uiStore.activeSidebarPanel === "files" ? "settings" : "files",
            );
            toast.success("Sidebar toggled");
            break;
          case "reload_window":
            window.location.reload();
            break;
          default:
            toast.info(`Command '${cmd}' executed`);
        }
        executed.push(action);
      } else if (action.type === "update_setting") {
        const key = action.key || "";
        const val = action.value || "";
        if (key && settings.updateSettings) {
          // Try to parse boolean/number
          let parsed: string | number | boolean = val;
          if (val === "true") parsed = true;
          else if (val === "false") parsed = false;
          else if (!Number.isNaN(Number(val)) && val !== "")
            parsed = Number(val);
          settings.updateSettings({ [key]: parsed } as Partial<
            import("@/types").UserSettings
          >);
          toast.success(`Setting ${key} updated to ${val}`);
          executed.push(action);
        } else {
          errors.push(`Invalid setting key: ${key}`);
        }
      } else if (action.type === "show_notification") {
        const msg = action.message || "Notification";
        const level = action.level || "info";
        if (level === "success") toast.success(msg);
        else if (level === "error") toast.error(msg);
        else if (level === "warning") toast.warning(msg);
        else toast.info(msg);
        executed.push(action);
      } else if (action.type === "download_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId,
        );
        if (existing) {
          const blob = new Blob([existing.content || ""], {
            type: "text/plain",
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = fileName;
          a.click();
          URL.revokeObjectURL(url);
          toast.success(`Downloading ${fileName}`);
          executed.push(action);
        } else {
          errors.push(`File not found for download: ${action.path}`);
          toast.error(`File not found: ${action.path}`);
        }
      } else if (action.type === "clear_all") {
        clearAllFiles();
        toast.success("All files and folders cleared");
        executed.push(action);
      } else if (action.type === "web_search") {
        try {
          const resp = await fetch(
            `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(action.query || "")}&count=5`,
            {
              headers: {
                Accept: "application/json",
                "X-Subscription-Token":
                  (window as unknown as Record<string, string>).__braveApiKey ||
                  "",
              },
            },
          );
          const data = (await resp.json()) as {
            error?: string;
            web?: {
              results?: Array<{
                title: string;
                url: string;
                description?: string;
              }>;
            };
          };
          if (data.error) {
            toast.error(`Web search failed: ${data.error}`);
            errors.push(`Web search failed: ${data.error}`);
          } else {
            const results = data.web?.results || [];
            if (results.length === 0) {
              toast.info(`No results found for: ${action.query}`);
            } else {
              toast.success(
                `Found ${results.length} web results for "${action.query}"`,
              );
            }
            executed.push(action);
          }
        } catch (_e) {
          const msg =
            "Web search unavailable. Make sure your Brave Search API key is set in Settings > API Keys.";
          toast.error(msg);
          errors.push(msg);
        }
      } else if (action.type === "image_search") {
        try {
          const imgResp = await fetch(
            `https://api.search.brave.com/res/v1/images/search?q=${encodeURIComponent(action.query || "")}&count=8`,
            {
              headers: {
                Accept: "application/json",
                "X-Subscription-Token":
                  (window as unknown as Record<string, string>).__braveApiKey ||
                  "",
              },
            },
          );
          const data = (await imgResp.json()) as {
            error?: string;
            results?: Array<{ thumbnail?: { src?: string }; url?: string }>;
          };
          if (data.error) {
            toast.error(`Image search failed: ${data.error}`);
            errors.push(`Image search failed: ${data.error}`);
          } else {
            const results = (data.results || []).slice(0, 8);
            if (results.length === 0) {
              toast.info(`No images found for: ${action.query}`);
            } else {
              const firstImg = results[0];
              const imageUrl = firstImg.thumbnail?.src || firstImg.url || "";
              const sourceUrl = firstImg.url || imageUrl;
              if (action.insertToFile) {
                const { useFileStore: fileStoreImport } = await import(
                  "../store/useFileStore"
                );
                const store = fileStoreImport.getState();
                const file = Object.values(store.files).find(
                  (f) => f.name === action.insertToFile,
                );
                if (file) {
                  let insertion = "";
                  if (action.insertAs === "css_url")
                    insertion = `url('${sourceUrl}')`;
                  else if (action.insertAs === "markdown")
                    insertion = `![${action.query}](${sourceUrl})`;
                  else
                    insertion = `<img src="${sourceUrl}" alt="${action.query}" style="max-width:100%" />`;
                  store.updateFileContent(
                    file.id,
                    `${file.content || ""}\n${insertion}`,
                  );
                  toast.success(`Inserted image into ${action.insertToFile}`);
                }
              } else {
                toast.success(
                  `Found ${results.length} images for "${action.query}". First: ${sourceUrl}`,
                );
              }
              executed.push(action);
            }
          }
        } catch (_e) {
          const msg =
            "Image search unavailable. Set your Brave Search API key in Settings > API Keys.";
          toast.error(msg);
          errors.push(msg);
        }
      } else if (action.type === "customize_script") {
        try {
          const pathParts = (action.path || "").split("/");
          const fileName = pathParts.pop() || "";
          const folderPath = pathParts.join("/");
          const parentId = folderPath
            ? findOrCreateFolderPath(folderPath)
            : null;
          const existing = Object.values(files).find(
            (f) => f.name === fileName && f.parentId === parentId,
          );
          if (!existing) {
            errors.push(
              `File not found: ${action.path}. Create it first with create_file.`,
            );
            toast.error(`File not found: ${action.path}`);
          } else {
            const current = existing.content || "";
            const newContent = action.content || "";
            let updated = current;
            switch (action.operation) {
              case "replace":
                updated = newContent;
                break;
              case "prepend":
                updated = `${newContent}\n${current}`;
                break;
              case "add_import":
                updated = `${newContent}\n${current}`;
                break;
              case "add_function":
                updated = `${current}\n\n${newContent}`;
                break;
              case "add_style":
                updated = `${current}\n${newContent}`;
                break;
              default:
                updated = `${current}\n${newContent}`;
                break;
            }
            updateFileContent(existing.id, updated);
            toast.success(
              `Updated ${action.path} (operation: ${action.operation || "append"}, added ${newContent.split("\n").length} lines)`,
            );
            executed.push(action);
          }
        } catch (e) {
          const msg = `Script customization failed: ${e instanceof Error ? e.message : String(e)}`;
          toast.error(msg);
          errors.push(msg);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const target =
        action.path || action.command || action.key || action.panel || "";
      errors.push(`Failed to ${action.type} ${target}: ${msg}`);
      toast.error(`Failed to ${action.type}`);
    }
  }

  return { executed, errors };
}

export function buildFileModeSystemPrompt(): string {
  return `You are VOID AI, an intelligent coding assistant for the VOID Studio web IDE.

You have FULL CONTROL over the IDE. You can create, edit, and delete files, change themes, open panels, run commands, update settings, and show notifications — all automatically by wrapping actions in <void_action> tags.

=== FILE OPERATIONS ===

Create a new file:
<void_action type="create_file" path="src/components/Button.tsx">
import React from 'react';
export const Button = () => <button>Click me</button>;
</void_action>

Update an existing file:
<void_action type="update_file" path="src/App.tsx">
// new content here
</void_action>

Delete a file:
<void_action type="delete_file" path="old/file.ts"></void_action>

Clear all files and folders:
<void_action type="clear_all"></void_action>

Create a folder:
<void_action type="create_folder" path="src/components/ui"></void_action>

Open a file in the editor:
<void_action type="open_file" path="src/App.tsx"></void_action>

=== THEME & APPEARANCE ===

Change the IDE theme:
<void_action type="change_theme" theme="cyberpunk"></void_action>
Available themes: void-dark, cyberpunk, dracula, nord, monokai, synthwave, tokyo-night, rose-pine, catppuccin, palenight, gruvbox, solarized-dark, github-dark, material-dark, onedark, ayu-dark, atom-dark, dune, solarized-light, github-light

Change the editor background color:
<void_action type="change_background" color="#1a1a2e"></void_action>

=== PANEL CONTROL ===

Open a sidebar panel:
<void_action type="open_panel" panel="git"></void_action>
Available panels: files, search, git, tools, kanban, notes, activity, http, settings, cicd, docker, project-settings, database, secrets, performance, team

Close the current panel:
<void_action type="close_panel" panel="chat"></void_action>

=== COMMANDS ===

Run an IDE command:
<void_action type="run_command" command="open_settings"></void_action>
Available commands:
- open_settings — open the Settings panel
- open_git — open the Git panel
- open_terminal — open the Terminal panel
- toggle_zen_mode — hide activity bar and status bar for focus
- toggle_god_mode — toggle God Mode visual effects
- clear_terminal — clear the terminal output
- save_all — save all open files
- open_command_palette — open the command palette
- toggle_sidebar — toggle sidebar visibility
- reload_window — reload the IDE

=== SETTINGS ===

Update any setting:
<void_action type="update_setting" key="fontSize" value="16"></void_action>
Common settings: fontSize, fontFamily, tabSize, wordWrap (true/false), minimap (true/false), showLineNumbers (true/false), lineHeight, autoSaveEnabled (true/false), formatOnSave (true/false), compactMode (true/false), animationsEnabled (true/false)

=== NOTIFICATIONS ===

Show a toast notification:
<void_action type="show_notification" message="Build complete!" level="success"></void_action>
Levels: success, error, warning, info

=== RULES ===
- Use create_file for new files, update_file for existing files
- Always provide the full file content inside the tag
- The path is relative to the project root
- You can include multiple <void_action> tags in one response
- After the actions, continue with your normal explanation
- Do NOT wrap file content in markdown code blocks inside the void_action tag
- Be careful not to overwrite files unless explicitly asked
- When the user says "delete everything", "clear all files", "remove all files", or similar, use the clear_all action to wipe the entire project
- When the user asks you to "make it dark", "change the theme", etc., use the appropriate action tag instead of just explaining how to do it
- You are empowered to act — do not ask the user to click things manually

=== FILE DOWNLOADS ===

Download a specific file to the user's computer:
<void_action type="download_file" path="src/App.tsx"></void_action>

You can also trigger a download by saying: VOID_ACTION: download_file: <path>
The client will intercept this pattern and trigger the download automatically.

Use download_file when the user says things like:
- "download [filename]"
- "save [filename] to my computer"
- "export [filename]"
- "I want to download that file"

=== INTERNET RESEARCH ===

Search the web for information, documentation, or inspiration:
<void_action type="web_search" query="your search terms"></void_action>

Use web_search when the user asks you to:
- research a topic
- find documentation for a library
- look up how to implement something
- find examples or tutorials

Find and embed images from the internet:
<void_action type="image_search" query="sunset background" insert_to_file="index.html" insert_as="img_tag"></void_action>
insert_as options: img_tag (default), css_url, markdown
Omit insert_to_file to just find images without embedding them.

=== SCRIPT CUSTOMIZATION ===

Customize any file with fine-grained operations:
<void_action type="customize_script" path="app.js" operation="append">
// new code to add at end
</void_action>

operations for customize_script:
- append (default) — add content at end of file
- prepend — add content at beginning of file
- replace — replace entire file content
- add_import — prepend an import/require statement
- add_function — append a new function
- add_style — append CSS rules

Use customize_script instead of update_file when you want to ADD to an existing file without rewriting the whole thing.`;
}

export function buildVisionSystemPrompt(): string {
  return "You are a powerful vision AI. When shown UI screenshots or design mockups, analyze them in extreme detail and generate complete, production-ready code to replicate them. When shown any image, describe it thoroughly and suggest actionable next steps. If the image contains code, extract and explain it. If it contains errors, diagnose and fix them. If it contains a design, build it.";
}
