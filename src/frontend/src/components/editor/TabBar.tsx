import FileIcon from "@/components/explorer/FileIcon";
import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import { ArrowUpDown, SplitSquareHorizontal, X } from "lucide-react";

export default function TabBar() {
  const { tabs, activeTabId, splitMode, closeTab, setActiveTab, setSplitMode } =
    useEditorStore();
  const { files } = useFileStore();

  return (
    <div
      className="flex items-center bg-[#0d0d14] border-b border-cyan-400/10 h-9 overflow-x-auto"
      data-ocid="editor.tab.list"
    >
      <div className="flex flex-1 min-w-0">
        {tabs.map((tab) => {
          const isActive = tab.fileId === activeTabId;
          const file = files[tab.fileId];
          return (
            <button
              type="button"
              key={tab.fileId}
              onClick={() => setActiveTab(tab.fileId)}
              className={[
                "group flex items-center gap-1.5 px-3 h-full text-xs flex-shrink-0 transition-colors",
                isActive
                  ? "bg-[#080810] border-t-2 border-cyan-400 text-slate-200"
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border-t-2 border-transparent",
              ].join(" ")}
              data-ocid={`editor.tab.item.${tab.fileId}`}
            >
              {file && <FileIcon name={file.name} />}
              <span className="truncate max-w-[120px]">{tab.title}</span>
              {tab.unsaved && (
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(tab.fileId);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.stopPropagation();
                    closeTab(tab.fileId);
                  }
                }}
                className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-red-400 bg-transparent border-0 p-0"
                data-ocid={`editor.tab.close.${tab.fileId}`}
              >
                <X className="w-3 h-3" />
              </button>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1 px-2 ml-auto flex-shrink-0">
        <button
          type="button"
          onClick={() =>
            setSplitMode(splitMode === "horizontal" ? "none" : "horizontal")
          }
          className={[
            "p-1 rounded transition-colors",
            splitMode === "horizontal"
              ? "text-cyan-400 bg-cyan-400/10"
              : "text-slate-500 hover:text-slate-300 hover:bg-white/5",
          ].join(" ")}
          title="Split horizontal"
          data-ocid="editor.split_horizontal.button"
        >
          <SplitSquareHorizontal className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() =>
            setSplitMode(splitMode === "vertical" ? "none" : "vertical")
          }
          className={[
            "p-1 rounded transition-colors",
            splitMode === "vertical"
              ? "text-cyan-400 bg-cyan-400/10"
              : "text-slate-500 hover:text-slate-300 hover:bg-white/5",
          ].join(" ")}
          title="Split vertical"
          data-ocid="editor.split_vertical.button"
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
