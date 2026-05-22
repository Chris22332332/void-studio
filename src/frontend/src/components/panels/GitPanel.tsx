import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useActivityStore } from "@/store/useActivityStore";
import { useFileStore } from "@/store/useFileStore";
import { CheckCircle2, GitBranch, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const fakeCommits = [
  { hash: "a1b2c3d", msg: "feat: add VOID editor theme", time: "2h ago" },
  { hash: "e4f5a6b", msg: "fix: terminal tab close bug", time: "5h ago" },
  { hash: "c7d8e9f", msg: "chore: update deps", time: "1d ago" },
  { hash: "0a1b2c3", msg: "feat: add command palette", time: "2d ago" },
  { hash: "d4e5f6a", msg: "init: VOID Studio setup", time: "3d ago" },
];

const branches = ["main", "develop", "feature/void-ui"];

export default function GitPanel() {
  const files = useFileStore((s) => s.files);
  const addEvent = useActivityStore((s) => s.addEvent);

  const [staged, setStaged] = useState<string[]>([]);
  const [commitMessage, setCommitMessage] = useState("");
  const [currentBranch, setCurrentBranch] = useState("main");

  const fileList = Object.values(files);
  const unstaged = fileList.filter((f) => !staged.includes(f.id));

  const stageFile = (id: string) => setStaged((prev) => [...prev, id]);
  const unstageFile = (id: string) =>
    setStaged((prev) => prev.filter((sid) => sid !== id));

  const handleCommit = () => {
    if (!commitMessage.trim()) {
      toast.error("Please enter a commit message");
      return;
    }
    if (staged.length === 0) {
      toast.error("No staged changes to commit");
      return;
    }
    setStaged([]);
    setCommitMessage("");
    toast.success("Committed to main");
    addEvent("commit", `Committed: ${commitMessage}`);
  };

  return (
    <div className="h-full flex flex-col bg-[#0d0d14] text-sm">
      {/* Header */}
      <div className="px-3 py-2 text-xs uppercase text-slate-500 border-b border-white/5 flex items-center gap-2 shrink-0">
        <GitBranch className="w-3.5 h-3.5" />
        <span>Source Control</span>
      </div>

      <ScrollArea className="flex-1">
        <div className="pb-4">
          {/* Changes */}
          <div className="px-3 pt-3 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            Changes ({unstaged.length})
          </div>
          {unstaged.length === 0 && (
            <div className="px-3 py-2 text-xs text-slate-600 italic">
              No unstaged changes
            </div>
          )}
          {unstaged.map((f) => (
            <div
              key={f.id}
              className="flex items-center gap-2 px-3 py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors overflow-hidden"
              data-ocid="git.unstaged.item"
            >
              <span className="flex-1 truncate min-w-0 text-slate-300">
                {f.name}
              </span>
              <Badge className="bg-orange-500/20 text-orange-400 border-0 text-[10px] px-1.5 py-0">
                M
              </Badge>
              <button
                type="button"
                onClick={() => stageFile(f.id)}
                className="p-0.5 rounded hover:bg-white/10 text-slate-400 hover:text-green-400 transition-colors"
                data-ocid="git.stage_button"
                aria-label={`Stage ${f.name}`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {/* Staged */}
          <div className="px-3 pt-4 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            Staged Changes ({staged.length})
          </div>
          {staged.length === 0 && (
            <div className="px-3 py-2 text-xs text-slate-600 italic">
              No staged changes
            </div>
          )}
          {staged.map((id) => {
            const f = files[id];
            if (!f) return null;
            return (
              <div
                key={id}
                className="flex items-center gap-2 px-3 py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors overflow-hidden"
                data-ocid="git.staged.item"
              >
                <span className="flex-1 truncate min-w-0 text-slate-300">
                  {f.name}
                </span>
                <Badge className="bg-green-500/20 text-green-400 border-0 text-[10px] px-1.5 py-0">
                  staged
                </Badge>
                <button
                  type="button"
                  onClick={() => unstageFile(id)}
                  className="p-0.5 rounded hover:bg-white/10 text-slate-400 hover:text-orange-400 transition-colors"
                  data-ocid="git.unstage_button"
                  aria-label={`Unstage ${f.name}`}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}

          {/* Commit */}
          <div className="px-3 pt-4 pb-2">
            <textarea
              rows={3}
              className="bg-[#111] border border-white/10 rounded w-full text-slate-200 p-2 placeholder:text-slate-600 resize-none text-xs focus:outline-none focus:border-cyan-500/50"
              placeholder="Commit message..."
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              data-ocid="git.commit_input"
            />
            <Button
              onClick={handleCommit}
              className="w-full mt-2 bg-cyan-700 hover:bg-cyan-600 text-white py-2 rounded text-xs"
              data-ocid="git.commit_button"
            >
              Commit &amp; Push
            </Button>
          </div>

          {/* Branches */}
          <div className="px-3 pt-4 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            Branches
          </div>
          <div className="px-3 pb-1">
            <Badge className="bg-cyan-500/20 text-cyan-400 border-0 text-[10px] px-1.5 py-0">
              {currentBranch}
            </Badge>
          </div>
          {branches.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setCurrentBranch(b)}
              className={`w-full flex items-center gap-2 px-3 py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors text-left ${
                currentBranch === b ? "text-cyan-400" : "text-slate-400"
              }`}
              data-ocid="git.branch_item"
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 ${currentBranch === b ? "opacity-100" : "opacity-0"}`}
              />
              <span className="text-xs">{b}</span>
            </button>
          ))}

          {/* Recent Commits */}
          <div className="px-3 pt-4 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            Recent Commits
          </div>
          {fakeCommits.map((c) => (
            <div
              key={c.hash}
              className="flex items-center gap-2 py-1.5 px-3 border-b border-white/5 overflow-hidden"
              data-ocid="git.commit.item"
            >
              <span className="text-cyan-400 text-[10px] font-mono shrink-0">
                {c.hash}
              </span>
              <span className="text-slate-300 text-xs truncate flex-1 min-w-0">
                {c.msg}
              </span>
              <span className="text-slate-500 text-[10px] ml-auto shrink-0">
                {c.time}
              </span>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
