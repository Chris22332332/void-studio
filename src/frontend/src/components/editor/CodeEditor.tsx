import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import { useCallback, useEffect, useRef, useState } from "react";

interface CodeEditorProps {
  fileId: string;
}

function highlightCode(code: string, lang: string): string {
  let html = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Comments
  html = html.replace(
    /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm,
    '<span class="text-slate-500 italic">$1</span>',
  );

  // Strings
  html = html.replace(
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,
    '<span class="text-green-400">$1</span>',
  );

  // Keywords
  const keywords =
    /\b(function|const|let|var|if|else|for|while|return|import|export|from|class|extends|new|this|try|catch|finally|throw|async|await|typeof|instanceof|in|of|break|continue|switch|case|default|do|while|with|yield|debugger|delete|void)\b/g;
  html = html.replace(keywords, '<span class="text-cyan-400">$1</span>');

  // Numbers
  html = html.replace(
    /\b(\d+(?:\.\d+)?)\b/g,
    '<span class="text-orange-400">$1</span>',
  );

  // HTML tags (for html language)
  if (lang === "html" || lang === "xml") {
    html = html.replace(
      /(&lt;\/?[\w-]+)/g,
      '<span class="text-red-400">$1</span>',
    );
    html = html.replace(
      /(\s[\w-]+)(=)/g,
      '<span class="text-yellow-300">$1</span><span class="text-slate-300">$2</span>',
    );
  }

  return html;
}

function getLineCount(text: string): number {
  return text.split("\n").length;
}

export default function CodeEditor({ fileId }: CodeEditorProps) {
  const { files, updateFileContent } = useFileStore();
  const { setTabUnsaved } = useEditorStore();
  const file = files[fileId];

  const [content, setContent] = useState(file?.content || "");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (file) {
      setContent(file.content);
    }
  }, [file]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
    [fileId, updateFileContent, setTabUnsaved],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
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
    [content, fileId, updateFileContent, setTabUnsaved],
  );

  const lines = getLineCount(content || "");
  const lineNumbers = Array.from(
    { length: Math.max(lines, 1) },
    (_, i) => i + 1,
  );
  const highlighted = highlightCode(
    content || "",
    file?.language || "plaintext",
  );

  if (!file) {
    return (
      <div className="flex h-full items-center justify-center text-[var(--muted-foreground)]">
        <p>File not found</p>
      </div>
    );
  }

  return (
    <div
      className="h-full overflow-auto bg-[var(--panel-bg)] cursor-text flex"
      data-ocid="editor.canvas_target"
    >
      {/* Line number gutter */}
      <div
        ref={gutterRef}
        className="w-[44px] min-w-[44px] bg-[var(--sidebar-bg)] text-[var(--muted-foreground)] text-right font-mono text-[13px] select-none pr-2 pt-2 flex-shrink-0 overflow-hidden border-r border-[var(--border)]"
      >
        {lineNumbers.map((n) => (
          <div key={n} style={{ lineHeight: "1.6" }}>
            {n}
          </div>
        ))}
      </div>

      {/* Code content area — relative so textarea can overlay pre exactly */}
      <div className="relative flex-1 min-w-0">
        {/* Syntax highlighted overlay */}
        <pre
          className="font-mono text-[14px] text-[var(--foreground)] pl-2 pt-2 whitespace-pre-wrap pointer-events-none absolute inset-0 z-[1] bg-transparent"
          style={{ lineHeight: "1.6" }}
          aria-hidden="true"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: syntax highlighting requires HTML injection
          dangerouslySetInnerHTML={{ __html: `${highlighted}\n` }}
        />

        {/* Editable textarea — absolute over the pre so it fills the full content height */}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="absolute inset-0 z-[2] bg-transparent text-transparent font-mono resize-none outline-none border-0 p-0 pl-2 pt-2 overflow-hidden whitespace-pre-wrap text-[14px]"
          style={{ lineHeight: "1.6", caretColor: "var(--foreground)" }}
          data-ocid="editor.textarea"
          onScroll={(e) => {
            if (gutterRef.current)
              gutterRef.current.scrollTop = e.currentTarget.scrollTop;
          }}
        />
      </div>
    </div>
  );
}
