import {
  Bot,
  Code2,
  FolderOpen,
  Globe,
  Rocket,
  Terminal,
  X,
} from "lucide-react";
import { useState } from "react";

const FEATURES = [
  {
    icon: FolderOpen,
    title: "File Explorer",
    desc: "Nested files, drag and drop, context menus, and full CRUD in a VS Code-style sidebar.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    icon: Code2,
    title: "Monaco Editor",
    desc: "30+ language support, IntelliSense, multi-tab editing, and split view.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    icon: Globe,
    title: "Live Preview",
    desc: "Instant hot-reload preview of HTML, CSS, and JavaScript projects.",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    icon: Terminal,
    title: "Terminal",
    desc: "Multi-tab terminal with bash, logs, and deployment output streams.",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    desc: "Chat with Claude, GPT, Gemini and more. Ask it to create files or refactor code.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: Rocket,
    title: "Deploy",
    desc: "One-click Netlify and Vercel deployments with real build logs and live preview URLs.",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
  },
];

export default function WelcomeScreen({
  onDismiss,
}: { onDismiss: () => void }) {
  const [showOnStartup, setShowOnStartup] = useState(true);

  function handleStart() {
    if (!showOnStartup) {
      localStorage.setItem("void_welcomed", "true");
    }
    onDismiss();
  }

  return (
    <div
      data-ocid="welcome_screen"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
    >
      <div className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0d0d14]/95 shadow-2xl px-8 py-8">
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-200 transition-colors"
          aria-label="Close welcome screen"
          data-ocid="welcome_screen.close_button"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 mb-4">
            <Code2 className="h-8 w-8 text-cyan-400" />
          </div>
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              VOID Studio
            </span>
          </h1>
          <p className="text-slate-400 text-lg">The Ultimate Web IDE</p>
          <p className="text-slate-600 text-sm mt-1">
            Free &bull; Open Source &bull; No Limits
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-white/5 bg-white/[0.03] p-4 hover:border-white/10 hover:bg-white/5 transition-all duration-200"
            >
              <div
                className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${f.bg} mb-3`}
              >
                <f.icon className={`h-5 w-5 ${f.color}`} />
              </div>
              <h3 className="text-sm font-semibold text-slate-100 mb-1">
                {f.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleStart}
            data-ocid="welcome_screen.start_button"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-base hover:opacity-90 active:scale-[0.98] transition-all duration-200 shadow-lg"
          >
            Start Coding
          </button>
          <label className="flex items-center gap-2 cursor-pointer text-slate-500 text-sm hover:text-slate-300 transition-colors">
            <input
              type="checkbox"
              className="rounded border-white/20"
              checked={showOnStartup}
              onChange={(e) => setShowOnStartup(e.target.checked)}
              data-ocid="welcome_screen.show_on_startup_checkbox"
            />
            Show on startup
          </label>
        </div>
      </div>
    </div>
  );
}
