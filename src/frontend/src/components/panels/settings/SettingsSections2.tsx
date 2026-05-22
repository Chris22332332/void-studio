import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/store/useAuthStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Download, RefreshCw, RotateCcw, Upload } from "lucide-react";
import { toast } from "sonner";
import { SectionCard, SectionTitle, SettingRow } from "./SettingsShared";

export function AccountSection() {
  const settings = useSettingsStore();
  const {
    isAuthenticated,
    login,
    clear: iiClear,
    identity,
  } = useInternetIdentity();
  const {
    userProfile,
    saveSettingsToBackend,
    logout: authLogout,
  } = useAuthStore();

  const handleSaveCloud = async () => {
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
    toast.success("Signed out");
  };

  const name = userProfile?.displayName || settings.displayName || "VOID User";
  const email = userProfile?.email || settings.accountEmail || "";
  const principalId = userProfile?.principalId ?? "";

  return (
    <div className="space-y-4">
      <SectionTitle title="Account" />

      {/* Cloud Sync card */}
      <div className="rounded-[6px] border border-[var(--border)] bg-[var(--muted)] p-4 mb-6">
        <p className="text-[10px] text-[var(--muted-foreground)] mb-3 uppercase tracking-wider font-semibold">
          Cloud Sync
        </p>
        {isAuthenticated ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[oklch(0.58_0.22_285)] text-sm font-semibold text-white">
                {settings.avatarUrl ? (
                  <img
                    src={settings.avatarUrl}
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
                      ? `${principalId.slice(0, 10)}\u2026${principalId.slice(-6)}`
                      : principalId}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                data-ocid="settings.cloud_save_button"
                onClick={handleSaveCloud}
                className="w-full rounded-[6px] border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-left text-sm text-cyan-400 transition-colors duration-150 hover:bg-cyan-500/20"
              >
                Save Settings to Cloud
              </button>
              <button
                type="button"
                data-ocid="settings.cloud_signout_button"
                onClick={handleSignOut}
                className="w-full rounded-[6px] border border-red-500/20 bg-red-500/5 px-3 py-2 text-left text-sm text-red-400 transition-colors duration-150 hover:bg-red-500/10"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-[var(--foreground)] opacity-70">
              Sign in to sync your settings across devices.
            </p>
            <button
              type="button"
              data-ocid="settings.cloud_signin_button"
              onClick={() => login()}
              className="rounded-[6px] border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-400 transition-colors duration-150 hover:bg-cyan-500/20"
            >
              Sign In
            </button>
          </div>
        )}
      </div>

      <SectionCard>
        <div className="flex items-start gap-4 mb-4">
          {settings.avatarUrl ? (
            <img
              src={settings.avatarUrl}
              alt="Avatar"
              className="w-14 h-14 rounded-full object-cover border border-white/10"
            />
          ) : (
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold border border-white/10"
              style={{ backgroundColor: settings.profileColor ?? "#6366f1" }}
            >
              {(settings.displayName || "V").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex-1 space-y-2">
            <div className="space-y-1">
              <Label className="text-[10px] text-[var(--muted-foreground)]">
                Profile Color
              </Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={settings.profileColor ?? "#6366f1"}
                  onChange={(e) =>
                    settings.updateSettings({ profileColor: e.target.value })
                  }
                  className="w-8 h-8 rounded cursor-pointer bg-transparent border border-white/10"
                  data-ocid="settings.profile_color_input"
                />
                <span className="text-xs text-[var(--muted-foreground)] font-mono">
                  {settings.profileColor ?? "#6366f1"}
                </span>
              </div>
            </div>
          </div>
        </div>
        <SettingRow label="Display Name">
          <Input
            value={settings.displayName ?? ""}
            onChange={(e) =>
              settings.updateSettings({ displayName: e.target.value })
            }
            placeholder="VOID User"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-48"
            data-ocid="settings.account_display_name_input"
          />
        </SettingRow>
        <SettingRow label="Email">
          <Input
            type="email"
            value={settings.accountEmail ?? ""}
            onChange={(e) =>
              settings.updateSettings({ accountEmail: e.target.value })
            }
            placeholder="you@example.com"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-48"
            data-ocid="settings.account_email_input"
          />
        </SettingRow>
        <SettingRow label="Avatar URL">
          <Input
            value={settings.avatarUrl ?? ""}
            onChange={(e) =>
              settings.updateSettings({ avatarUrl: e.target.value })
            }
            placeholder="https://..."
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-48"
            data-ocid="settings.account_avatar_url_input"
          />
        </SettingRow>
        <div className="space-y-1.5">
          <Label className="text-xs text-[var(--muted-foreground)]">Bio</Label>
          <Textarea
            value={settings.bio ?? ""}
            onChange={(e) => settings.updateSettings({ bio: e.target.value })}
            placeholder="A short bio..."
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm resize-none h-16"
            data-ocid="settings.account_bio_textarea"
          />
        </div>
      </SectionCard>
      <SectionCard>
        <p className="text-[10px] text-[var(--muted-foreground)] mb-3 uppercase tracking-wider font-semibold">
          Social Links
        </p>
        <SettingRow label="GitHub">
          <Input
            value={settings.githubUsername ?? ""}
            onChange={(e) =>
              settings.updateSettings({ githubUsername: e.target.value })
            }
            placeholder="username"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-40"
            data-ocid="settings.account_github_input"
          />
        </SettingRow>
        <SettingRow label="Twitter / X">
          <Input
            value={settings.twitterHandle ?? ""}
            onChange={(e) =>
              settings.updateSettings({ twitterHandle: e.target.value })
            }
            placeholder="@handle"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-40"
            data-ocid="settings.account_twitter_input"
          />
        </SettingRow>
        <SettingRow label="Website">
          <Input
            value={settings.websiteUrl ?? ""}
            onChange={(e) =>
              settings.updateSettings({ websiteUrl: e.target.value })
            }
            placeholder="https://yoursite.com"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-48"
            data-ocid="settings.account_website_input"
          />
        </SettingRow>
      </SectionCard>
    </div>
  );
}

export function SyncSection() {
  const settings = useSettingsStore();

  const handleExport = () => {
    const data = { ...settings } as Record<string, unknown>;
    for (const m of [
      "updateSettings",
      "setTheme",
      "toggleGodMode",
      "toggleDebugMode",
    ])
      delete data[m];
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "void-studio-settings.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Settings exported");
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        settings.updateSettings(JSON.parse(text));
        toast.success("Settings imported");
      } catch {
        toast.error("Invalid settings file");
      }
    };
    input.click();
  };

  const handleReset = () => {
    settings.updateSettings({
      currentTheme: "void-dark",
      fontSize: 14,
      fontFamily: "Geist Mono",
      tabSize: 2,
      wordWrap: false,
      minimap: true,
      keybindingMode: "default",
      lineHeight: 1.5,
      debugMode: false,
      godMode: false,
      autoSaveEnabled: true,
      showLineNumbers: true,
      bracketColorization: true,
    });
    toast.success("Settings reset to defaults");
  };

  return (
    <div className="space-y-4">
      <SectionTitle title="Sync" />
      <SectionCard>
        <SettingRow label="Settings Sync" desc="Sync settings across sessions">
          <Switch
            checked={settings.settingsSyncEnabled ?? false}
            onCheckedChange={(v) =>
              settings.updateSettings({ settingsSyncEnabled: v })
            }
            data-ocid="settings.sync_enabled_switch"
          />
        </SettingRow>
        {settings.lastSynced && (
          <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
            <RefreshCw className="w-3 h-3" />
            Last synced: {settings.lastSynced}
          </div>
        )}
      </SectionCard>
      <SectionCard>
        <p className="text-xs text-[var(--foreground)] opacity-70 mb-3 font-medium">
          Import / Export
        </p>
        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--muted-foreground)]/10 justify-start"
            onClick={handleExport}
            data-ocid="settings.sync_export_button"
          >
            <Download className="w-3.5 h-3.5 mr-2" />
            Export All Settings as JSON
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)] hover:bg-[var(--muted-foreground)]/10 justify-start"
            onClick={handleImport}
            data-ocid="settings.sync_import_button"
          >
            <Upload className="w-3.5 h-3.5 mr-2" />
            Import Settings from JSON
          </Button>
          <Separator className="bg-white/5 my-1" />
          <Button
            variant="outline"
            size="sm"
            className="w-full border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 justify-start"
            onClick={handleReset}
            data-ocid="settings.sync_reset_button"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-2" />
            Reset All to Defaults
          </Button>
        </div>
      </SectionCard>
    </div>
  );
}

export function PrivacySection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <SectionTitle title="Privacy" />
      <SectionCard>
        <SettingRow
          label="Telemetry Level"
          desc="Usage data sent to improve VOID"
        >
          <Select
            value={settings.telemetryLevel ?? "off"}
            onValueChange={(v) =>
              settings.updateSettings({
                telemetryLevel: v as "off" | "crash" | "error" | "all",
              })
            }
          >
            <SelectTrigger
              className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-24"
              data-ocid="settings.telemetry_level_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[var(--popover)] border-[var(--border)]">
              {["off", "crash", "error", "all"].map((v) => (
                <SelectItem
                  key={v}
                  value={v}
                  className="text-xs text-[var(--foreground)] focus:bg-[var(--muted)]"
                >
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SettingRow>
      </SectionCard>
      <SectionCard>
        <p className="text-xs text-[var(--foreground)] opacity-70 mb-3 font-medium">
          Proxy Settings
        </p>
        <SettingRow label="Proxy Address">
          <Input
            value={settings.proxyAddress ?? ""}
            onChange={(e) =>
              settings.updateSettings({ proxyAddress: e.target.value })
            }
            placeholder="http://proxy.example.com"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-52"
            data-ocid="settings.proxy_address_input"
          />
        </SettingRow>
        <SettingRow label="Proxy Port">
          <Input
            value={settings.proxyPort ?? ""}
            onChange={(e) =>
              settings.updateSettings({ proxyPort: e.target.value })
            }
            placeholder="8080"
            className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-24"
            data-ocid="settings.proxy_port_input"
          />
        </SettingRow>
      </SectionCard>
    </div>
  );
}

export function NotificationsSection() {
  const settings = useSettingsStore();
  return (
    <div className="space-y-4">
      <SectionTitle title="Notifications" />
      <SectionCard>
        <SettingRow
          label="Notification Level"
          desc="What notifications to show"
        >
          <Select
            value={settings.notificationLevel ?? "all"}
            onValueChange={(v) =>
              settings.updateSettings({
                notificationLevel: v as "all" | "error" | "off",
              })
            }
          >
            <SelectTrigger
              className="bg-[var(--input-bg,var(--muted))] border-[var(--border)] text-[var(--foreground)] text-sm h-8 w-24"
              data-ocid="settings.notification_level_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[var(--popover)] border-[var(--border)]">
              <SelectItem
                value="all"
                className="text-xs text-[var(--foreground)] focus:bg-[var(--muted)]"
              >
                All
              </SelectItem>
              <SelectItem
                value="error"
                className="text-xs text-[var(--foreground)] focus:bg-[var(--muted)]"
              >
                Errors only
              </SelectItem>
              <SelectItem
                value="off"
                className="text-xs text-[var(--foreground)] focus:bg-[var(--muted)]"
              >
                Off
              </SelectItem>
            </SelectContent>
          </Select>
        </SettingRow>
        <SettingRow label="Do Not Disturb" desc="Silence all notifications">
          <Switch
            checked={settings.doNotDisturb ?? false}
            onCheckedChange={(v) =>
              settings.updateSettings({ doNotDisturb: v })
            }
            data-ocid="settings.do_not_disturb_switch"
          />
        </SettingRow>
      </SectionCard>
    </div>
  );
}
