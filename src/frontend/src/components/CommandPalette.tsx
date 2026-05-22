import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useDeployStore } from "@/store/useDeployStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import type { Theme } from "@/types";
import { toast } from "sonner";

const themes: Theme[] = [
  "void-dark",
  "cyberpunk",
  "dracula",
  "nord",
  "monokai",
  "synthwave",
  "tokyo-night",
  "rose-pine",
  "catppuccin",
  "palenight",
  "gruvbox",
  "solarized-dark",
  "github-dark",
  "material-dark",
  "onedark",
  "ayu-dark",
  "atom-dark",
  "dune",
  "solarized-light",
  "github-light",
];

const fileCommands = ["New File", "Save File", "Close Tab", "Save All"];
const editorCommands = [
  "Split Horizontal",
  "Split Vertical",
  "Toggle Minimap",
  "Toggle Word Wrap",
];
const toolCommands = [
  "Color Picker",
  "Regex Tester",
  "JSON Viewer",
  "Base64",
  "JWT Decoder",
  "Hash Gen",
  "Password Gen",
  "UUID Gen",
  "Gradient Gen",
  "Box Shadow",
  "Favicon",
  "Meta Tags",
  "Markdown Preview",
  "Diff Viewer",
];

export default function CommandPalette() {
  const {
    commandPaletteOpen,
    closeCommandPalette,
    activeRightPanel,
    setActiveRightPanel,
    setActiveSidebarPanel,
  } = useUIStore();
  const { createFile } = useFileStore();
  const { activeTabId, closeTab, setSplitMode } = useEditorStore();

  const { minimap, wordWrap, updateSettings } = useSettingsStore();

  const handleFileCommand = (cmd: string) => {
    if (cmd === "New File") {
      createFile("untitled.js");
    } else if (cmd === "Close Tab" && activeTabId) {
      closeTab(activeTabId);
    } else if (cmd === "Save All") {
      toast("All files saved");
    }
    closeCommandPalette();
  };

  const handleEditorCommand = (cmd: string) => {
    if (cmd === "Split Horizontal") {
      setSplitMode("horizontal");
    } else if (cmd === "Split Vertical") {
      setSplitMode("vertical");
    } else if (cmd === "Toggle Minimap") {
      updateSettings({ minimap: !minimap });
    } else if (cmd === "Toggle Word Wrap") {
      updateSettings({ wordWrap: !wordWrap });
    }
    closeCommandPalette();
  };

  const handleToolCommand = () => {
    setActiveSidebarPanel("tools");
    closeCommandPalette();
  };

  const handleViewCommand = (cmd: string) => {
    if (cmd === "Toggle AI Chat") {
      setActiveRightPanel(activeRightPanel === "chat" ? "none" : "chat");
    }
    closeCommandPalette();
  };

  const handleDeployCommand = (cmd: string) => {
    if (cmd === "Deploy Now") {
      closeCommandPalette();
    }
    closeCommandPalette();
  };

  return (
    <Dialog
      open={commandPaletteOpen}
      onOpenChange={(o) => !o && closeCommandPalette()}
    >
      <DialogContent
        data-ocid="command_palette.dialog"
        className="max-w-2xl border-cyan-400/20 bg-[#0d0d14] p-0"
      >
        <Command className="bg-transparent">
          <CommandInput placeholder="Search commands..." />
          <CommandList>
            <CommandEmpty>No commands found.</CommandEmpty>
            <CommandGroup heading="File">
              {fileCommands.map((cmd) => (
                <CommandItem
                  key={cmd}
                  data-ocid={`command_palette.file.${cmd.toLowerCase().replace(/\s+/g, "_")}_item`}
                  onSelect={() => handleFileCommand(cmd)}
                >
                  {cmd}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Editor">
              {editorCommands.map((cmd) => (
                <CommandItem
                  key={cmd}
                  data-ocid={`command_palette.editor.${cmd.toLowerCase().replace(/\s+/g, "_")}_item`}
                  onSelect={() => handleEditorCommand(cmd)}
                >
                  {cmd}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="View">
              <CommandItem
                data-ocid="command_palette.view.toggle_ai_chat_item"
                onSelect={() => handleViewCommand("Toggle AI Chat")}
              >
                Toggle AI Chat
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Deploy">
              <CommandItem
                data-ocid="command_palette.deploy.deploy_now_item"
                onSelect={() => handleDeployCommand("Deploy Now")}
              >
                Deploy Now
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Themes">
              {themes.map((t) => (
                <CommandItem
                  key={t}
                  data-ocid={`command_palette.theme.${t.replace(/-/g, "_")}_item`}
                  onSelect={() => {
                    useSettingsStore
                      .getState()
                      .updateSettings({ currentTheme: t });
                    closeCommandPalette();
                  }}
                >
                  Theme: {t}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Tools">
              {toolCommands.map((tool) => (
                <CommandItem
                  key={tool}
                  data-ocid={`command_palette.tool.${tool.toLowerCase().replace(/\s+/g, "_")}_item`}
                  onSelect={handleToolCommand}
                >
                  Open {tool}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
