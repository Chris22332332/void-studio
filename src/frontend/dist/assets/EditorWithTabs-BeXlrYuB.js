import { c as createLucideIcon, j as jsxRuntimeExports, m as useFileStore, n as useEditorStore, r as reactExports, X, R as ResizablePanelGroup, o as ResizablePanel, p as ResizableHandle } from "./index-Dq_6sG3e.js";
import { F as FileIcon } from "./FileIcon-Bl2ue1_t.js";
import "./folder-Pkfa93Sp.js";
import "./image-D310JlUZ.js";
import "./shield-gByyzLt1.js";
import "./file-text-CXcAuIXe.js";
import "./braces-jHX6w2EK.js";
import "./palette-C1E4LyC9.js";
import "./zap-IOXj0DOo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3", key: "lubmu8" }],
  ["path", { d: "M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3", key: "1ag34g" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
];
const SquareSplitHorizontal = createLucideIcon("square-split-horizontal", __iconNode);
function Breadcrumbs({ filePath }) {
  if (!filePath) return null;
  const parts = filePath.replace(/^\//, "").split("/");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "editor.breadcrumbs",
      className: "flex items-center gap-1 px-3 py-1 text-xs bg-[#0d0d14]/60 border-b border-white/5 overflow-hidden",
      children: parts.map((part, i) => {
        const isLast = i === parts.length - 1;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "flex items-center gap-1 min-w-0",
            children: [
              i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-600 flex-shrink-0", children: "›" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: isLast ? "truncate text-slate-100 font-medium" : "truncate text-slate-500 hover:text-slate-300 cursor-pointer transition-colors",
                  children: part
                }
              )
            ]
          },
          part + String(i)
        );
      })
    }
  );
}
function highlightCode(code, lang) {
  let html = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  html = html.replace(
    /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm,
    '<span class="text-slate-500 italic">$1</span>'
  );
  html = html.replace(
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,
    '<span class="text-green-400">$1</span>'
  );
  const keywords = /\b(function|const|let|var|if|else|for|while|return|import|export|from|class|extends|new|this|try|catch|finally|throw|async|await|typeof|instanceof|in|of|break|continue|switch|case|default|do|while|with|yield|debugger|delete|void)\b/g;
  html = html.replace(keywords, '<span class="text-cyan-400">$1</span>');
  html = html.replace(
    /\b(\d+(?:\.\d+)?)\b/g,
    '<span class="text-orange-400">$1</span>'
  );
  if (lang === "html" || lang === "xml") {
    html = html.replace(
      /(&lt;\/?[\w-]+)/g,
      '<span class="text-red-400">$1</span>'
    );
    html = html.replace(
      /(\s[\w-]+)(=)/g,
      '<span class="text-yellow-300">$1</span><span class="text-slate-300">$2</span>'
    );
  }
  return html;
}
function getLineCount(text) {
  return text.split("\n").length;
}
function CodeEditor({ fileId }) {
  const { files, updateFileContent } = useFileStore();
  const { setTabUnsaved } = useEditorStore();
  const file = files[fileId];
  const [content, setContent] = reactExports.useState((file == null ? void 0 : file.content) || "");
  const textareaRef = reactExports.useRef(null);
  const gutterRef = reactExports.useRef(null);
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (file) {
      setContent(file.content);
    }
  }, [file]);
  const handleChange = reactExports.useCallback(
    (e) => {
      const newContent = e.target.value;
      setContent(newContent);
      setTabUnsaved(fileId, true);
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(() => {
        updateFileContent(fileId, newContent);
        setTabUnsaved(fileId, false);
      }, 500);
    },
    [fileId, updateFileContent, setTabUnsaved]
  );
  const handleKeyDown = reactExports.useCallback(
    (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const target = e.currentTarget;
        const start = target.selectionStart;
        const end = target.selectionEnd;
        const newValue = `${content.substring(0, start)}  ${content.substring(end)}`;
        setContent(newValue);
        setTabUnsaved(fileId, true);
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = start + 2;
        });
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
          updateFileContent(fileId, newValue);
          setTabUnsaved(fileId, false);
        }, 500);
      }
    },
    [content, fileId, updateFileContent, setTabUnsaved]
  );
  const lines = getLineCount(content || "");
  const lineNumbers = Array.from(
    { length: Math.max(lines, 1) },
    (_, i) => i + 1
  );
  const highlighted = highlightCode(
    content || "",
    (file == null ? void 0 : file.language) || "plaintext"
  );
  if (!file) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full items-center justify-center text-[var(--muted-foreground)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "File not found" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "h-full overflow-auto bg-[var(--panel-bg)] cursor-text flex",
      "data-ocid": "editor.canvas_target",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: gutterRef,
            className: "w-[44px] min-w-[44px] bg-[var(--sidebar-bg)] text-[var(--muted-foreground)] text-right font-mono text-[13px] select-none pr-2 pt-2 flex-shrink-0 overflow-hidden border-r border-[var(--border)]",
            children: lineNumbers.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { lineHeight: "1.6" }, children: n }, n))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "pre",
            {
              className: "font-mono text-[14px] text-[var(--foreground)] pl-2 pt-2 whitespace-pre-wrap pointer-events-none absolute inset-0 z-[1] bg-transparent",
              style: { lineHeight: "1.6" },
              "aria-hidden": "true",
              dangerouslySetInnerHTML: { __html: `${highlighted}
` }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              ref: textareaRef,
              value: content,
              onChange: handleChange,
              onKeyDown: handleKeyDown,
              spellCheck: false,
              autoCapitalize: "off",
              autoComplete: "off",
              autoCorrect: "off",
              className: "absolute inset-0 z-[2] bg-transparent text-transparent font-mono resize-none outline-none border-0 p-0 pl-2 pt-2 overflow-hidden whitespace-pre-wrap text-[14px]",
              style: { lineHeight: "1.6", caretColor: "var(--foreground)" },
              "data-ocid": "editor.textarea",
              onScroll: (e) => {
                if (gutterRef.current)
                  gutterRef.current.scrollTop = e.currentTarget.scrollTop;
              }
            }
          )
        ] })
      ]
    }
  );
}
function TabBar() {
  const { tabs, activeTabId, splitMode, closeTab, setActiveTab, setSplitMode } = useEditorStore();
  const { files } = useFileStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center bg-[#0d0d14] border-b border-cyan-400/10 h-9 overflow-x-auto",
      "data-ocid": "editor.tab.list",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1 min-w-0", children: tabs.map((tab) => {
          const isActive = tab.fileId === activeTabId;
          const file = files[tab.fileId];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(tab.fileId),
              className: [
                "group flex items-center gap-1.5 px-3 h-full text-xs flex-shrink-0 transition-colors",
                isActive ? "bg-[#080810] border-t-2 border-cyan-400 text-slate-200" : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border-t-2 border-transparent"
              ].join(" "),
              "data-ocid": `editor.tab.item.${tab.fileId}`,
              children: [
                file && /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { name: file.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[120px]", children: tab.title }),
                tab.unsaved && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      closeTab(tab.fileId);
                    },
                    onKeyDown: (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.stopPropagation();
                        closeTab(tab.fileId);
                      }
                    },
                    className: "ml-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-red-400 bg-transparent border-0 p-0",
                    "data-ocid": `editor.tab.close.${tab.fileId}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                  }
                )
              ]
            },
            tab.fileId
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 px-2 ml-auto flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSplitMode(splitMode === "horizontal" ? "none" : "horizontal"),
              className: [
                "p-1 rounded transition-colors",
                splitMode === "horizontal" ? "text-cyan-400 bg-cyan-400/10" : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              ].join(" "),
              title: "Split horizontal",
              "data-ocid": "editor.split_horizontal.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareSplitHorizontal, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSplitMode(splitMode === "vertical" ? "none" : "vertical"),
              className: [
                "p-1 rounded transition-colors",
                splitMode === "vertical" ? "text-cyan-400 bg-cyan-400/10" : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              ].join(" "),
              title: "Split vertical",
              "data-ocid": "editor.split_vertical.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
function EditorWithTabs() {
  var _a;
  const { activeTabId, splitMode, splitActiveTabId, tabs } = useEditorStore();
  const activeFile = useFileStore(
    (s) => {
      var _a2;
      return activeTabId ? ((_a2 = s.files) == null ? void 0 : _a2[activeTabId]) ?? null : null;
    }
  );
  const secondTabId = splitActiveTabId && splitActiveTabId !== activeTabId ? splitActiveTabId : tabs.length > 1 ? tabs[tabs.length - 1].fileId === activeTabId ? ((_a = tabs[tabs.length - 2]) == null ? void 0 : _a.fileId) ?? null : tabs[tabs.length - 1].fileId : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    (activeFile == null ? void 0 : activeFile.name) && /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumbs, { filePath: activeFile.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TabBar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-h-0", children: !activeTabId ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full text-[var(--muted-foreground)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "// Open a file to start editing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Ctrl+P to search files" })
    ] }) : splitMode === "horizontal" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(ResizablePanelGroup, { direction: "horizontal", className: "h-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResizablePanel, { defaultSize: 50, minSize: 20, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CodeEditor, { fileId: activeTabId }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResizableHandle, { withHandle: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResizablePanel, { defaultSize: 50, minSize: 20, children: secondTabId && /* @__PURE__ */ jsxRuntimeExports.jsx(CodeEditor, { fileId: secondTabId }) })
    ] }) : splitMode === "vertical" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(ResizablePanelGroup, { direction: "vertical", className: "h-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResizablePanel, { defaultSize: 50, minSize: 20, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CodeEditor, { fileId: activeTabId }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResizableHandle, { withHandle: true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ResizablePanel, { defaultSize: 50, minSize: 20, children: secondTabId && /* @__PURE__ */ jsxRuntimeExports.jsx(CodeEditor, { fileId: secondTabId }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CodeEditor, { fileId: activeTabId }) })
  ] });
}
export {
  EditorWithTabs as default
};
