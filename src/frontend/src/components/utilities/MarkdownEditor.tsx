import { useState } from "react";

function renderMarkdown(md: string): string {
  const escaped = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const withCodeBlocks = escaped.replace(
    /```([\s\S]*?)```/g,
    (_match, code: string) =>
      `<pre class="md-pre"><code>${code.trim()}</code></pre>`,
  );

  const withHeaders = withCodeBlocks
    .replace(/^### (.+)$/gm, '<h3 class="md-h3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="md-h2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="md-h1">$1</h1>');

  const withInline = withHeaders
    .replace(/\*\*(.+?)\*\*/g, '<strong class="md-bold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="md-em">$1</em>')
    .replace(/`([^`]+)`/g, '<code class="md-code">$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote class="md-blockquote">$1</blockquote>')
    .replace(
      /\[(.+?)\]\((.+?)\)/g,
      '<a class="md-link" href="$2" target="_blank" rel="noopener">$1</a>',
    )
    .replace(/^- (.+)$/gm, '<li class="md-li">$1</li>')
    .replace(/\n{2,}/g, '</p><p class="md-p">');

  return `<p class="md-p">${withInline}</p>`;
}

const INITIAL_MD = `# Welcome to Markdown Editor

Start typing here to preview your markdown.

## Features
- **Bold** and *italic* text
- inline code and fenced blocks
- [Links](https://void.studio)
- Blockquotes below

> This is a blockquote`;

export default function MarkdownEditor() {
  const [source, setSource] = useState(INITIAL_MD);
  const [activePane, setActivePane] = useState<"both" | "editor" | "preview">(
    "both",
  );

  return (
    <div
      data-ocid="markdown_editor"
      className="flex flex-col h-full bg-[#0d0d14]"
    >
      <div className="flex items-center gap-1 px-3 py-1.5 border-b border-white/5 bg-[#111118] flex-shrink-0">
        <span className="text-xs font-semibold text-slate-400 mr-2">
          Markdown
        </span>
        {(["both", "editor", "preview"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setActivePane(mode)}
            className={`px-3 py-1 rounded text-xs capitalize transition-colors ${
              activePane === mode
                ? "bg-cyan-500/20 text-cyan-400"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {mode}
          </button>
        ))}
        <div className="flex-1" />
        <span className="text-xs text-slate-600">{source.length} chars</span>
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {(activePane === "both" || activePane === "editor") && (
          <div
            className={`flex flex-col ${
              activePane === "both" ? "w-1/2 border-r border-white/5" : "w-full"
            }`}
          >
            <div className="text-[10px] text-slate-600 px-3 py-1 bg-[#111118] border-b border-white/5">
              EDITOR
            </div>
            <textarea
              data-ocid="markdown_editor.textarea"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="flex-1 resize-none bg-[#0d0d14] text-slate-200 text-sm font-mono p-4 outline-none leading-relaxed scrollbar-custom"
              spellCheck={false}
            />
          </div>
        )}
        {(activePane === "both" || activePane === "preview") && (
          <div
            className={`flex flex-col ${
              activePane === "both" ? "w-1/2" : "w-full"
            }`}
          >
            <div className="text-[10px] text-slate-600 px-3 py-1 bg-[#111118] border-b border-white/5">
              PREVIEW
            </div>
            <div
              data-ocid="markdown_editor.preview"
              className="flex-1 overflow-y-auto p-4 markdown-preview scrollbar-custom"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: user-authored markdown
              dangerouslySetInnerHTML={{ __html: renderMarkdown(source) }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
