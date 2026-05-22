import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import Breadcrumbs from "./Breadcrumbs";
import CodeEditor from "./CodeEditor";
import TabBar from "./TabBar";

export default function EditorWithTabs() {
  const { activeTabId, splitMode, splitActiveTabId, tabs } = useEditorStore();
  const activeFile = useFileStore((s) =>
    activeTabId
      ? ((s.files as Record<string, import("@/types").VoidFile> | undefined)?.[
          activeTabId
        ] ?? null)
      : null,
  );

  const secondTabId =
    splitActiveTabId && splitActiveTabId !== activeTabId
      ? splitActiveTabId
      : tabs.length > 1
        ? tabs[tabs.length - 1].fileId === activeTabId
          ? (tabs[tabs.length - 2]?.fileId ?? null)
          : tabs[tabs.length - 1].fileId
        : null;

  return (
    <div className="flex flex-col h-full">
      {activeFile?.name && <Breadcrumbs filePath={activeFile.name} />}
      <TabBar />
      <div className="flex-1 min-h-0">
        {!activeTabId ? (
          <div className="flex flex-col items-center justify-center h-full text-[var(--muted-foreground)]">
            <p className="text-sm">{"// Open a file to start editing"}</p>
            <p className="text-xs mt-1">Ctrl+P to search files</p>
          </div>
        ) : splitMode === "horizontal" ? (
          <ResizablePanelGroup direction="horizontal" className="h-full">
            <ResizablePanel defaultSize={50} minSize={20}>
              <CodeEditor fileId={activeTabId} />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={20}>
              {secondTabId && <CodeEditor fileId={secondTabId} />}
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : splitMode === "vertical" ? (
          <ResizablePanelGroup direction="vertical" className="h-full">
            <ResizablePanel defaultSize={50} minSize={20}>
              <CodeEditor fileId={activeTabId} />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={20}>
              {secondTabId && <CodeEditor fileId={secondTabId} />}
            </ResizablePanel>
          </ResizablePanelGroup>
        ) : (
          <CodeEditor fileId={activeTabId} />
        )}
      </div>
    </div>
  );
}
