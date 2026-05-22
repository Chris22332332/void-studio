import UserMenu from "@/components/auth/UserMenu";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import { Rocket, Settings2, Sparkles } from "lucide-react";

export default function TopBar() {
  const currentTheme = useSettingsStore((s) => s.currentTheme);
  const godMode = useSettingsStore((s) => s.godMode);
  const toggleGodMode = useSettingsStore((s) => s.toggleGodMode);
  const setActiveSidebarPanel = useUIStore((s) => s.setActiveSidebarPanel);

  return (
    <div
      data-ocid="topbar"
      className="flex h-11 flex-row items-center border-b border-border bg-card pl-4 pr-3"
    >
      {/* Wordmark — hand-picked tracking, intentionally mismatched weights */}
      <div className="flex items-baseline gap-[0.35em] select-none">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text font-[Space_Grotesk] text-[15px] font-[800] tracking-[0.12em] text-transparent uppercase">
          VOID
        </span>
        <span className="font-[Space_Grotesk] text-[13px] font-[400] tracking-[0.04em] text-muted-foreground uppercase text-[0.72rem]">
          Studio
        </span>
      </div>
      <span className="mx-3 h-3.5 w-px bg-white/10" />
      <span className="text-[13px] font-medium text-muted-foreground">
        void-project
      </span>
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] tracking-wider text-muted-foreground">
          {currentTheme}
        </span>
        <button
          type="button"
          data-ocid="topbar.god_mode_button"
          onClick={() => {
            try {
              toggleGodMode();
            } catch (e) {
              console.error("Toggle God Mode failed", e);
            }
          }}
          aria-label="Toggle God Mode"
          className={`transition-colors duration-150 ${
            godMode
              ? "animate-pulse text-yellow-400"
              : "text-muted-foreground hover:text-foreground"
          }`}
          title="Toggle God Mode"
        >
          <Sparkles size={15} />
        </button>
        <button
          type="button"
          data-ocid="topbar.deploy_button"
          onClick={() => {}}
          className="flex items-center gap-1.5 rounded bg-green-600/90 px-2.5 py-1 text-[12px] font-medium text-white transition-colors duration-150 hover:bg-green-500"
        >
          <Rocket size={13} />
          Deploy
        </button>
        <button
          type="button"
          data-ocid="topbar.settings_button"
          onClick={() => {
            try {
              setActiveSidebarPanel("settings");
            } catch (e) {
              console.error("Open settings failed", e);
            }
          }}
          aria-label="Open Settings"
          className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
          title="Settings"
        >
          <Settings2 size={15} />
        </button>
        <UserMenu />
      </div>
    </div>
  );
}
