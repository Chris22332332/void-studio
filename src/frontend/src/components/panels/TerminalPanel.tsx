import { Button } from "@/components/ui/button";
import { useTerminalStore } from "@/store/useTerminalStore";
import { Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export default function TerminalPanel() {
  const { tabs, activeTabId, createTab, closeTab, setActiveTab, runCommand } =
    useTerminalStore();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeTab = tabs.find((t) => t.id === activeTabId);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll-on-output is intentional
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeTab]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim() || !activeTabId) return;
      runCommand(activeTabId, input);
      setInput("");
    },
    [input, activeTabId, runCommand],
  );

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] font-mono text-sm">
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* Tab bar */}
      <div className="flex items-center border-b border-white/5 bg-[#0d0d14]">
        <div className="flex items-center overflow-x-auto">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs border-r border-white/5 transition-colors ${
                tab.id === activeTabId
                  ? "bg-[#0a0a0f] text-cyan-400"
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              }`}
              data-ocid={`terminal.tab.${tab.id}`}
            >
              <span>{tab.name}</span>
              {tabs.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tab.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.stopPropagation();
                      closeTab(tab.id);
                    }
                  }}
                  className="ml-1 p-0.5 rounded hover:bg-white/10"
                  data-ocid={`terminal.close_tab.${tab.id}`}
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 ml-1 text-slate-500 hover:text-cyan-400"
          onClick={() => createTab()}
          data-ocid="terminal.add_tab_button"
        >
          <Plus className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Output area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 flex flex-col gap-0.5"
      >
        {activeTab?.output.length === 0 && (
          <div className="text-cyan-400 text-xs mb-2">
            Welcome to VOID Terminal v2.0
          </div>
        )}
        {activeTab?.output.map((line, i) => {
          const isPrompt = line.startsWith("$ ");
          return (
            <div
              key={`${activeTab.id}-${i}`}
              className={`break-words ${
                isPrompt ? "text-white" : "text-slate-400"
              }`}
            >
              {isPrompt ? (
                <>
                  <span className="text-green-400">user@void:~$ </span>
                  <span>{line.slice(2)}</span>
                </>
              ) : (
                line
              )}
            </div>
          );
        })}
      </div>

      {/* Input area */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center px-3 py-2 border-t border-white/5"
      >
        <span className="text-green-400 mr-2 shrink-0">user@void:~$ </span>
        <div className="flex-1 flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent text-white focus:outline-none"
            autoComplete="off"
            spellCheck={false}
            data-ocid="terminal.input"
          />
          <span
            className="w-2 h-4 bg-white ml-0.5"
            style={{ animation: "blink 1s step-end infinite" }}
          />
        </div>
      </form>
    </div>
  );
}
