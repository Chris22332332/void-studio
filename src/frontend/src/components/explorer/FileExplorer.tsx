import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import type { VoidFile, VoidFolder } from "@/types";
import JSZip from "jszip";
import {
  ChevronRight,
  Download,
  FilePlus,
  Folder,
  FolderOpen,
  FolderPlus,
  PackageOpen,
  Trash2,
} from "lucide-react";
import { useCallback, useState } from "react";
import FileIcon from "./FileIcon";

export default function FileExplorer() {
  const {
    files,
    folders,
    createFile,
    createFolder,
    renameFile,
    renameFolder,
    deleteFile,
    deleteFolder,
    duplicateFile,
    clearAllFiles,
  } = useFileStore();
  const { openTab } = useEditorStore();

  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(),
  );
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renamingValue, setRenamingValue] = useState("");
  const [newItemParent, setNewItemParent] = useState<string | null>(null);
  const [newItemType, setNewItemType] = useState<"file" | "folder" | null>(
    null,
  );
  const [newItemName, setNewItemName] = useState("");
  const [selectedFileIds, setSelectedFileIds] = useState<Set<string>>(
    new Set(),
  );
  const [lastSelectedId, setLastSelectedId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const toggleFolder = useCallback((id: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const startRename = useCallback((id: string, currentName: string) => {
    setRenamingId(id);
    setRenamingValue(currentName);
  }, []);

  const commitRename = useCallback(() => {
    if (!renamingId || !renamingValue.trim()) {
      setRenamingId(null);
      return;
    }
    if (files[renamingId]) {
      renameFile(renamingId, renamingValue.trim());
    } else if (folders[renamingId]) {
      renameFolder(renamingId, renamingValue.trim());
    }
    setRenamingId(null);
    setRenamingValue("");
  }, [renamingId, renamingValue, files, folders, renameFile, renameFolder]);

  const startNewItem = useCallback(
    (parentId: string | null, type: "file" | "folder") => {
      setNewItemParent(parentId);
      setNewItemType(type);
      setNewItemName("");
    },
    [],
  );

  const commitNewItem = useCallback(() => {
    if (!newItemType || !newItemName.trim()) {
      setNewItemType(null);
      setNewItemParent(null);
      return;
    }
    if (newItemType === "file") {
      createFile(newItemName.trim(), newItemParent);
    } else {
      const id = createFolder(newItemName.trim(), newItemParent);
      setExpandedFolders((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    }
    setNewItemType(null);
    setNewItemParent(null);
    setNewItemName("");
  }, [newItemType, newItemName, newItemParent, createFile, createFolder]);

  const allFiles = Object.values(files) as VoidFile[];
  const allFolders = Object.values(folders) as VoidFolder[];

  const downloadFile = useCallback((file: VoidFile) => {
    const blob = new Blob([file.content || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const downloadAllAsZip = useCallback(async () => {
    const buildPath = (file: VoidFile): string => {
      const parts: string[] = [file.name];
      let pid = file.parentId;
      while (pid) {
        const folder = folders[pid];
        if (!folder) break;
        parts.unshift(folder.name);
        pid = folder.parentId;
      }
      return parts.join("/");
    };

    try {
      const zip = new JSZip();
      for (const file of allFiles) {
        zip.file(buildPath(file), file.content || "");
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "project.zip";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback: download files one by one
      for (const file of allFiles) {
        downloadFile(file);
      }
    }
  }, [allFiles, folders, downloadFile]);

  const getChildren = useCallback(
    (parentId: string | null) => {
      const childFolders = allFolders
        .filter((f) => f.parentId === parentId)
        .sort((a, b) => a.name.localeCompare(b.name));
      const childFiles = allFiles
        .filter((f) => f.parentId === parentId)
        .sort((a, b) => a.name.localeCompare(b.name));
      return { childFolders, childFiles };
    },
    [allFiles, allFolders],
  );

  const getFlatFileIds = useCallback((): string[] => {
    const result: string[] = [];
    const traverse = (parentId: string | null) => {
      const { childFolders, childFiles } = getChildren(parentId);
      for (const folder of childFolders) {
        traverse(folder.id);
      }
      for (const file of childFiles) {
        result.push(file.id);
      }
    };
    traverse(null);
    return result;
  }, [getChildren]);

  const handleFileClick = useCallback(
    (file: VoidFile, event?: React.MouseEvent) => {
      if (event?.shiftKey && lastSelectedId) {
        const flatIds = getFlatFileIds();
        const startIdx = flatIds.indexOf(lastSelectedId);
        const endIdx = flatIds.indexOf(file.id);
        if (startIdx !== -1 && endIdx !== -1) {
          const [min, max] =
            startIdx < endIdx ? [startIdx, endIdx] : [endIdx, startIdx];
          setSelectedFileIds((prev) => {
            const next = new Set(prev);
            for (let i = min; i <= max; i++) {
              next.add(flatIds[i]);
            }
            return next;
          });
        }
        setLastSelectedId(file.id);
      } else if (event?.ctrlKey || event?.metaKey) {
        setSelectedFileIds((prev) => {
          const next = new Set(prev);
          if (next.has(file.id)) next.delete(file.id);
          else next.add(file.id);
          return next;
        });
        setLastSelectedId(file.id);
      } else {
        openTab(file.id, file.name);
      }
    },
    [openTab, lastSelectedId, getFlatFileIds],
  );

  const renderTree = useCallback(
    (parentId: string | null, depth: number) => {
      const { childFolders, childFiles } = getChildren(parentId);

      return (
        <div>
          {childFolders.map((folder) => {
            const isOpen = expandedFolders.has(folder.id);
            const isRenaming = renamingId === folder.id;
            const isCreatingHere =
              newItemParent === folder.id && newItemType !== null;

            return (
              <div key={folder.id}>
                <ContextMenu>
                  <ContextMenuTrigger asChild>
                    <Collapsible
                      open={isOpen}
                      onOpenChange={() => toggleFolder(folder.id)}
                    >
                      <CollapsibleTrigger asChild>
                        <div
                          className="flex items-center gap-1.5 px-2 py-1 text-xs text-slate-400 hover:bg-white/5 cursor-pointer select-none overflow-hidden"
                          style={{ paddingLeft: `${depth * 12 + 8}px` }}
                          data-ocid={`explorer.folder.${folder.id}`}
                        >
                          <ChevronRight
                            className={[
                              "w-3 h-3 transition-transform flex-shrink-0",
                              isOpen ? "rotate-90" : "",
                            ].join(" ")}
                          />
                          {isOpen ? (
                            <FolderOpen className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                          ) : (
                            <Folder className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                          )}
                          {isRenaming ? (
                            <Input
                              value={renamingValue}
                              onChange={(e) => setRenamingValue(e.target.value)}
                              onBlur={commitRename}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") commitRename();
                                if (e.key === "Escape") setRenamingId(null);
                              }}
                              autoFocus
                              className="h-5 text-xs py-0 px-1 bg-[#1a1a2e] border-cyan-400/30"
                              data-ocid="explorer.rename_input"
                            />
                          ) : (
                            <span className="truncate min-w-0">
                              {folder.name}
                            </span>
                          )}
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        {isCreatingHere && (
                          <div
                            className="flex items-center gap-1.5 px-2 py-1"
                            style={{ paddingLeft: `${(depth + 1) * 12 + 8}px` }}
                          >
                            {newItemType === "file" ? (
                              <FilePlus className="w-3 h-3 text-slate-500" />
                            ) : (
                              <FolderPlus className="w-3 h-3 text-slate-500" />
                            )}
                            <Input
                              value={newItemName}
                              onChange={(e) => setNewItemName(e.target.value)}
                              onBlur={commitNewItem}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") commitNewItem();
                                if (e.key === "Escape") {
                                  setNewItemType(null);
                                  setNewItemParent(null);
                                }
                              }}
                              autoFocus
                              placeholder={`New ${newItemType}...`}
                              className="h-5 text-xs py-0 px-1 bg-[#1a1a2e] border-cyan-400/30"
                              data-ocid="explorer.new_item_input"
                            />
                          </div>
                        )}
                        {renderTree(folder.id, depth + 1)}
                      </CollapsibleContent>
                    </Collapsible>
                  </ContextMenuTrigger>
                  <ContextMenuContent className="bg-[#1a1a2e] border-cyan-400/20">
                    <ContextMenuItem
                      onClick={() => startNewItem(folder.id, "file")}
                      className="text-xs text-slate-300 focus:bg-cyan-400/10 focus:text-cyan-300"
                      data-ocid="explorer.context_new_file"
                    >
                      New File
                    </ContextMenuItem>
                    <ContextMenuItem
                      onClick={() => startNewItem(folder.id, "folder")}
                      className="text-xs text-slate-300 focus:bg-cyan-400/10 focus:text-cyan-300"
                      data-ocid="explorer.context_new_folder"
                    >
                      New Folder
                    </ContextMenuItem>
                    <ContextMenuItem
                      onClick={() => startRename(folder.id, folder.name)}
                      className="text-xs text-slate-300 focus:bg-cyan-400/10 focus:text-cyan-300"
                      data-ocid="explorer.context_rename"
                    >
                      Rename
                    </ContextMenuItem>
                    <ContextMenuItem
                      onClick={() => deleteFolder(folder.id)}
                      className="text-xs text-red-400 focus:bg-red-400/10 focus:text-red-300"
                      data-ocid="explorer.context_delete"
                    >
                      Delete
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              </div>
            );
          })}

          {childFiles.map((file) => {
            const isRenaming = renamingId === file.id;
            return (
              <ContextMenu key={file.id}>
                <ContextMenuTrigger asChild>
                  <div
                    className={`group flex items-center gap-1.5 px-2 py-1 text-xs text-slate-400 hover:bg-white/5 cursor-pointer select-none overflow-hidden ${selectedFileIds.has(file.id) ? "bg-cyan-400/10" : ""}`}
                    style={{ paddingLeft: `${depth * 12 + 8}px` }}
                    onClick={(e) => handleFileClick(file, e)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleFileClick(file)
                    }
                    data-ocid={`explorer.file.${file.id}`}
                  >
                    <input
                      type="checkbox"
                      className={`w-3 h-3 accent-cyan-400 shrink-0 transition-opacity ${selectedFileIds.has(file.id) ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                      checked={selectedFileIds.has(file.id)}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => {
                        e.stopPropagation();
                        setSelectedFileIds((prev) => {
                          const next = new Set(prev);
                          if (e.target.checked) next.add(file.id);
                          else next.delete(file.id);
                          return next;
                        });
                        setLastSelectedId(file.id);
                      }}
                      data-ocid={`explorer.checkbox.${file.id}`}
                    />
                    <FileIcon name={file.name} />
                    {isRenaming ? (
                      <Input
                        value={renamingValue}
                        onChange={(e) => setRenamingValue(e.target.value)}
                        onBlur={commitRename}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") commitRename();
                          if (e.key === "Escape") setRenamingId(null);
                        }}
                        autoFocus
                        className="h-5 text-xs py-0 px-1 bg-[#1a1a2e] border-cyan-400/30"
                        data-ocid="explorer.rename_input"
                      />
                    ) : (
                      <span className="truncate min-w-0 flex-1">
                        {file.name}
                      </span>
                    )}
                    {!isRenaming && (
                      <button
                        type="button"
                        className="opacity-0 group-hover:opacity-100 ml-auto shrink-0 text-slate-500 hover:text-cyan-400 transition-opacity"
                        title={`Download ${file.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadFile(file);
                        }}
                        data-ocid="explorer.download_button"
                      >
                        <Download className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </ContextMenuTrigger>
                <ContextMenuContent className="bg-[#1a1a2e] border-cyan-400/20">
                  <ContextMenuItem
                    onClick={() => startRename(file.id, file.name)}
                    className="text-xs text-slate-300 focus:bg-cyan-400/10 focus:text-cyan-300"
                    data-ocid="explorer.context_rename"
                  >
                    Rename
                  </ContextMenuItem>
                  <ContextMenuItem
                    onClick={() => duplicateFile(file.id)}
                    className="text-xs text-slate-300 focus:bg-cyan-400/10 focus:text-cyan-300"
                    data-ocid="explorer.context_duplicate"
                  >
                    Duplicate
                  </ContextMenuItem>
                  <ContextMenuItem
                    onClick={() => downloadFile(file)}
                    className="text-xs text-slate-300 focus:bg-cyan-400/10 focus:text-cyan-300"
                    data-ocid="explorer.context_download"
                  >
                    Download
                  </ContextMenuItem>
                  <ContextMenuItem
                    onClick={() => deleteFile(file.id)}
                    className="text-xs text-red-400 focus:bg-red-400/10 focus:text-red-300"
                    data-ocid="explorer.context_delete"
                  >
                    Delete
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            );
          })}
        </div>
      );
    },
    [
      expandedFolders,
      renamingId,
      renamingValue,
      newItemParent,
      newItemType,
      newItemName,
      getChildren,
      toggleFolder,
      startRename,
      commitRename,
      startNewItem,
      commitNewItem,
      handleFileClick,
      deleteFile,
      deleteFolder,
      duplicateFile,
      downloadFile,
      selectedFileIds,
    ],
  );

  const rootCreating = newItemParent === null && newItemType !== null;

  return (
    <div className="flex flex-col h-full bg-[#0d0d14] border-r border-cyan-400/10">
      <div className="px-3 py-2 flex items-center gap-2">
        <span className="text-[10px] uppercase text-slate-500 font-semibold tracking-wider flex-1">
          Explorer
        </span>
        {selectedFileIds.size > 0 && (
          <button
            type="button"
            onClick={() => {
              for (const id of Array.from(selectedFileIds)) {
                deleteFile(id);
              }
              setSelectedFileIds(new Set());
              setLastSelectedId(null);
            }}
            className="text-[10px] text-red-400 hover:text-red-300 transition-colors font-medium"
            title={`Delete ${selectedFileIds.size} selected`}
            data-ocid="explorer.delete_selected_button"
          >
            Delete ({selectedFileIds.size})
          </button>
        )}
        {showClearConfirm ? (
          <>
            <span className="text-[10px] text-red-400 font-medium">
              Clear all?
            </span>
            <button
              type="button"
              onClick={() => {
                clearAllFiles();
                setSelectedFileIds(new Set());
                setLastSelectedId(null);
                setShowClearConfirm(false);
              }}
              className="text-[10px] text-red-400 hover:text-red-300 font-bold"
              data-ocid="explorer.confirm_clear_button"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setShowClearConfirm(false)}
              className="text-[10px] text-slate-400 hover:text-slate-300"
              data-ocid="explorer.cancel_clear_button"
            >
              No
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setShowClearConfirm(true)}
            className="text-slate-500 hover:text-red-400 transition-colors"
            title="Clear All Files"
            data-ocid="explorer.clear_all_button"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
        <button
          type="button"
          onClick={() => startNewItem(null, "file")}
          className="text-slate-500 hover:text-slate-300 transition-colors"
          title="New File"
          data-ocid="explorer.new_file_button"
        >
          <FilePlus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => startNewItem(null, "folder")}
          className="text-slate-500 hover:text-slate-300 transition-colors"
          title="New Folder"
          data-ocid="explorer.new_folder_button"
        >
          <FolderPlus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={downloadAllAsZip}
          className="text-slate-500 hover:text-cyan-400 transition-colors"
          title="Download All as ZIP"
          data-ocid="explorer.download_zip_button"
        >
          <PackageOpen className="w-3.5 h-3.5" />
        </button>
      </div>

      <ScrollArea className="flex-1">
        {rootCreating && (
          <div
            className="flex items-center gap-1.5 px-2 py-1"
            style={{ paddingLeft: "8px" }}
          >
            {newItemType === "file" ? (
              <FilePlus className="w-3 h-3 text-slate-500" />
            ) : (
              <FolderPlus className="w-3 h-3 text-slate-500" />
            )}
            <Input
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onBlur={commitNewItem}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitNewItem();
                if (e.key === "Escape") {
                  setNewItemType(null);
                  setNewItemParent(null);
                }
              }}
              autoFocus
              placeholder={`New ${newItemType}...`}
              className="h-5 text-xs py-0 px-1 bg-[#1a1a2e] border-cyan-400/30"
              data-ocid="explorer.new_item_input"
            />
          </div>
        )}
        {renderTree(null, 0)}
      </ScrollArea>
    </div>
  );
}
