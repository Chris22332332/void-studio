import { useAuthStore } from "@/store/useAuthStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function UserMenu() {
  const { identity, login, clear: iiClear } = useInternetIdentity();
  const authStore = useAuthStore();
  const {
    isAuthenticated,
    userProfile,
    saveSettingsToBackend,
    logout: authLogout,
  } = authStore;
  const displayName = useSettingsStore((s) => s.displayName);
  const accountEmail = useSettingsStore((s) => s.accountEmail);
  const avatarUrl = useSettingsStore((s) => s.avatarUrl);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (identity) {
      authStore.syncFromBackend(identity).catch(console.error);
    }
  }, [identity, authStore]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleSave = async () => {
    if (!identity) return;
    try {
      await saveSettingsToBackend(identity);
      toast.success("Settings saved to cloud");
    } catch {
      toast.error("Failed to save settings");
    }
  };

  const handleSignOut = () => {
    iiClear();
    authLogout();
    setOpen(false);
    toast.success("Signed out");
  };

  const name = userProfile?.displayName || displayName || "VOID User";
  const email = userProfile?.email || accountEmail || "";
  const principalId = userProfile?.principalId ?? "";

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        data-ocid="topbar.sign_in_button"
        onClick={() => login()}
        className="rounded-[6px] border border-[oklch(0.72_0.18_195)] bg-transparent px-3 py-1.5 text-sm text-[oklch(0.72_0.18_195)] transition-all duration-150 hover:bg-[oklch(0.72_0.18_195/0.08)] hover:shadow-[0_0_8px_oklch(0.72_0.18_195/0.3)]"
      >
        Sign In
      </button>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        data-ocid="topbar.user_avatar_button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open user menu"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[oklch(0.58_0.22_285)] text-sm font-semibold text-white transition-all duration-150 hover:ring-2 hover:ring-[oklch(0.72_0.18_195/0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.72_0.18_195)]"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={name}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <span>{name.charAt(0).toUpperCase()}</span>
        )}
      </button>

      {open && (
        <div
          data-ocid="topbar.user_dropdown"
          className="absolute right-0 top-full z-50 mt-1 min-w-48 rounded-[6px] border border-white/10 bg-[#0d0d14] p-3 shadow-xl"
        >
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[oklch(0.58_0.22_285)] text-sm font-semibold text-white">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={name}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <span>{name.charAt(0).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-[Space_Grotesk] text-sm font-semibold text-slate-100">
                {name}
              </p>
              {email && (
                <p className="truncate text-xs text-white/60">{email}</p>
              )}
              {principalId && (
                <p className="truncate font-mono text-[10px] text-white/40">
                  {principalId.length > 20
                    ? `${principalId.slice(0, 10)}…${principalId.slice(-6)}`
                    : principalId}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              data-ocid="topbar.user_save_button"
              onClick={handleSave}
              className="w-full rounded-[6px] bg-white/5 px-3 py-2 text-left text-sm text-slate-300 transition-colors duration-150 hover:bg-white/10"
            >
              Save to Cloud
            </button>
            <button
              type="button"
              data-ocid="topbar.user_signout_button"
              onClick={handleSignOut}
              className="w-full rounded-[6px] bg-white/5 px-3 py-2 text-left text-sm text-red-400 transition-colors duration-150 hover:bg-red-500/10"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
