import { type SidebarPanel, useUIStore } from "@/store/useUIStore";
import {
  Activity,
  BookOpen,
  Bot,
  Box,
  Database,
  FolderOpen,
  Gauge,
  GitBranch,
  GitMerge,
  LayoutGrid,
  Lock,
  Network,
  Search,
  Settings2,
  SlidersHorizontal,
  Users,
  Wrench,
} from "lucide-react";

const topItems: {
  panel: SidebarPanel;
  icon: React.ElementType;
  label: string;
  shortLabel: string;
}[] = [
  { panel: "files", icon: FolderOpen, label: "Explorer", shortLabel: "Files" },
  { panel: "search", icon: Search, label: "Search", shortLabel: "Search" },
  { panel: "git", icon: GitBranch, label: "Source Control", shortLabel: "Git" },
  { panel: "tools", icon: Wrench, label: "Tools", shortLabel: "Tools" },
  { panel: "kanban", icon: LayoutGrid, label: "Kanban", shortLabel: "Board" },
  { panel: "notes", icon: BookOpen, label: "Notes", shortLabel: "Notes" },
  {
    panel: "activity",
    icon: Activity,
    label: "Activity",
    shortLabel: "Activity",
  },
  { panel: "http", icon: Network, label: "HTTP Client", shortLabel: "HTTP" },
  {
    panel: "cicd",
    icon: GitMerge,
    label: "CI/CD Pipeline",
    shortLabel: "CI/CD",
  },
  { panel: "docker", icon: Box, label: "Docker", shortLabel: "Docker" },
  {
    panel: "project-settings",
    icon: SlidersHorizontal,
    label: "Project Settings",
    shortLabel: "Project",
  },
  {
    panel: "database",
    icon: Database,
    label: "Database Explorer",
    shortLabel: "DB",
  },
  {
    panel: "secrets",
    icon: Lock,
    label: "Secrets Vault",
    shortLabel: "Secrets",
  },
  {
    panel: "performance",
    icon: Gauge,
    label: "Performance",
    shortLabel: "Perf",
  },
  { panel: "team", icon: Users, label: "Team", shortLabel: "Team" },
];

export default function ActivityBar() {
  const activePanel = useUIStore((s) => s.activeSidebarPanel);
  const setActiveSidebarPanel = useUIStore((s) => s.setActiveSidebarPanel);
  const setActiveRightPanel = useUIStore((s) => s.setActiveRightPanel);

  return (
    <div
      data-testid="activity-bar"
      className="flex h-full w-16 flex-col items-center border-r border-[var(--border)] bg-[var(--sidebar-bg)] py-2 overflow-y-auto"
    >
      <div className="flex flex-1 flex-col gap-0.5">
        {topItems.map(({ panel, icon: Icon, label, shortLabel }) => {
          const isActive = activePanel === panel;
          return (
            <div key={panel} className="relative flex items-center">
              {/* Active indicator */}
              {isActive && (
                <span className="absolute -left-[1px] top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-r-sm bg-[var(--accent)]" />
              )}
              <button
                type="button"
                title={label}
                data-ocid={`activity_bar.${panel}_button`}
                onClick={() => {
                  try {
                    setActiveSidebarPanel(panel);
                  } catch {
                    /* noop */
                  }
                }}
                className={`ml-[2px] flex flex-col h-auto w-full items-center justify-center py-1.5 px-1 gap-0.5 rounded-md transition-colors duration-150 ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--muted-foreground)] opacity-60 hover:opacity-100 hover:text-[var(--foreground)]"
                }`}
              >
                <Icon size={20} strokeWidth={1.5} />
                <span className="text-[9px] leading-none truncate max-w-full opacity-70">
                  {shortLabel}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-1">
        <button
          type="button"
          title="AI Chat"
          data-ocid="activity_bar.ai_chat_button"
          onClick={() => {
            try {
              setActiveRightPanel("chat");
            } catch {
              /* noop */
            }
          }}
          className="flex flex-col h-auto w-full items-center justify-center py-1.5 px-1 gap-0.5 rounded-md text-[var(--muted-foreground)] opacity-60 transition-colors duration-150 hover:opacity-100 hover:text-[var(--foreground)]"
        >
          <Bot size={20} strokeWidth={1.5} />
          <span className="text-[9px] leading-none truncate max-w-full opacity-70">
            AI
          </span>
        </button>
        <div className="relative flex items-center">
          {activePanel === "settings" && (
            <span className="absolute -left-[1px] top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-r-sm bg-[var(--accent)]" />
          )}
          <button
            type="button"
            title="Settings"
            data-ocid="activity_bar.settings_button"
            onClick={() => {
              try {
                setActiveSidebarPanel("settings");
              } catch {
                /* noop */
              }
            }}
            className={`ml-[2px] flex flex-col h-auto w-full items-center justify-center py-1.5 px-1 gap-0.5 rounded-md transition-colors duration-150 ${
              activePanel === "settings"
                ? "text-[var(--accent)]"
                : "text-[var(--muted-foreground)] opacity-60 hover:opacity-100 hover:text-[var(--foreground)]"
            }`}
          >
            <Settings2 size={20} strokeWidth={1.5} />
            <span className="text-[9px] leading-none truncate max-w-full opacity-70">
              Settings
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
