import CommandPalette from "@/components/CommandPalette";
import WelcomeScreen from "@/components/WelcomeScreen";
import ActivityBar from "@/components/layout/ActivityBar";
import StatusBar from "@/components/layout/StatusBar";
import TopBar from "@/components/layout/TopBar";
import AIMindPanel from "@/components/panels/AIMindPanel";
import { ToastContainer } from "@/components/ui/Toast";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import useKeyboard from "@/hooks/useKeyboard";
import useTheme from "@/hooks/useTheme";
import { ToastProvider } from "@/hooks/useToast";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import React from "react";
import { Component, Suspense, lazy } from "react";
import { Toaster } from "sonner";
import { GodModeEffects } from "./components/GodModeEffects";

class ErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("VOID Studio ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-[var(--background)] text-[var(--foreground)] gap-4 p-8">
          <div className="text-4xl mb-2">⚠️</div>
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Something went wrong
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] text-center max-w-md">
            VOID Studio hit an unexpected error. Click below to reload the app.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-2 px-4 py-2 rounded bg-[var(--accent)] text-[var(--accent-foreground)] text-sm hover:opacity-90 transition-colors"
            data-ocid="error_boundary.retry_button"
          >
            Reload App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const FileExplorer = lazy(() => import("./components/explorer/FileExplorer"));
const EditorWithTabs = lazy(() => import("./components/editor/EditorWithTabs"));
const GitPanel = lazy(() => import("./components/panels/GitPanel"));
const ToolsHub = lazy(() => import("./components/panels/ToolsHub"));
const KanbanBoard = lazy(() => import("./components/panels/KanbanBoard"));
const NotesPanel = lazy(() => import("./components/panels/NotesPanel"));
const ActivityPanel = lazy(() => import("./components/panels/ActivityPanel"));
const SettingsPanel = lazy(() => import("./components/panels/SettingsPanel"));
const ChatPanel = lazy(() => import("./components/panels/ChatPanel"));
const ProjectSettingsPanel = lazy(
  () => import("./components/panels/ProjectSettingsPanel"),
);
const DatabasePanel = lazy(() => import("./components/panels/DatabasePanel"));
const SecretsPanel = lazy(() => import("./components/panels/SecretsPanel"));
const PerformancePanel = lazy(
  () => import("./components/panels/PerformancePanel"),
);
const TeamPanel = lazy(() => import("./components/panels/TeamPanel"));
const HttpClientPanel = lazy(
  () => import("./components/panels/HttpClientPanel"),
);
const CiCdPanel = lazy(() => import("./components/panels/CiCdPanel"));
const DockerPanel = lazy(() => import("./components/panels/DockerPanel"));

function Spinner() {
  return (
    <div className="flex h-full items-center justify-center text-2xl text-cyan-400 animate-spin">
      ⟳
    </div>
  );
}

function getSidebarPanel(panel: string) {
  switch (panel) {
    case "files":
      return <FileExplorer />;
    case "git":
      return <GitPanel />;
    case "tools":
      return <ToolsHub />;
    case "kanban":
      return <KanbanBoard />;
    case "notes":
      return <NotesPanel />;
    case "activity":
      return <ActivityPanel />;
    case "http":
      return <HttpClientPanel />;
    case "cicd":
      return <CiCdPanel />;
    case "docker":
      return <DockerPanel />;
    case "settings":
      return null;
    case "project-settings":
      return <ProjectSettingsPanel />;
    case "database":
      return <DatabasePanel />;
    case "secrets":
      return <SecretsPanel />;
    case "performance":
      return <PerformancePanel />;
    case "team":
      return <TeamPanel />;
    default:
      return (
        <div className="p-4 text-sm text-[var(--muted-foreground)]">
          Coming soon
        </div>
      );
  }
}

export default function App() {
  useTheme();
  useKeyboard();
  const { activeSidebarPanel, activeRightPanel } = useUIStore();
  const { godMode, currentTheme } = useSettingsStore();
  const [welcomed, setWelcomed] = React.useState(() => {
    return localStorage.getItem("void_welcomed") === "true";
  });

  return (
    <ErrorBoundary>
      <ToastProvider>
        <div
          data-theme={currentTheme}
          className={cn(
            "h-screen flex flex-col bg-background text-foreground overflow-hidden font-sans",
            godMode && "god-mode",
          )}
        >
          {!welcomed && <WelcomeScreen onDismiss={() => setWelcomed(true)} />}
          <TopBar />
          <div className="flex flex-1 overflow-hidden relative">
            <ActivityBar />
            {activeSidebarPanel === "settings" && (
              <div
                className="absolute inset-0 z-50 flex"
                style={{ left: "4rem" }}
              >
                <Suspense fallback={<Spinner />}>
                  <SettingsPanel />
                </Suspense>
              </div>
            )}
            <ResizablePanelGroup
              direction="horizontal"
              className="flex-1 gap-1"
            >
              <ResizablePanel defaultSize={18} minSize={15} maxSize={35}>
                <div className="h-full overflow-hidden bg-[var(--sidebar-bg)]">
                  <Suspense fallback={<Spinner />}>
                    {getSidebarPanel(activeSidebarPanel)}
                  </Suspense>
                </div>
              </ResizablePanel>
              <ResizableHandle
                withHandle
                className="bg-cyan-400/5 hover:bg-cyan-400/20"
              />
              <ResizablePanel
                defaultSize={activeRightPanel === "chat" ? 57 : 82}
              >
                <Suspense fallback={<Spinner />}>
                  <EditorWithTabs />
                </Suspense>
              </ResizablePanel>
              {activeRightPanel === "chat" && (
                <>
                  <ResizableHandle
                    withHandle
                    className="bg-cyan-400/5 hover:bg-cyan-400/20"
                  />
                  <ResizablePanel defaultSize={25} minSize={18} maxSize={40}>
                    <Suspense fallback={<Spinner />}>
                      <ChatPanel />
                    </Suspense>
                  </ResizablePanel>
                </>
              )}
            </ResizablePanelGroup>
          </div>
          <AIMindPanel />
          <StatusBar />
          <CommandPalette />
          <Toaster theme="dark" richColors />
          <ToastContainer />
          <GodModeEffects />
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}
