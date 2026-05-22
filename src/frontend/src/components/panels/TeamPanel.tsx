import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type TeamMember,
  type TeamRole,
  useTeamStore,
} from "@/store/useTeamStore";
import { Check, Monitor, Plus, Shield, Trash2, Users, X } from "lucide-react";
import React from "react";

const STATUS_COLORS: Record<string, string> = {
  online: "bg-green-400",
  away: "bg-yellow-400",
  offline: "bg-slate-500",
};

const ROLE_STYLES: Record<TeamRole, string> = {
  Owner: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
  Admin: "border-purple-500/40 text-purple-400 bg-purple-500/10",
  Developer: "border-blue-500/40 text-blue-400 bg-blue-500/10",
  Viewer: "border-border text-muted-foreground bg-white/5",
};

const PERMISSIONS: {
  label: string;
  owner: boolean;
  admin: boolean;
  developer: boolean;
  viewer: boolean;
}[] = [
  { label: "Deploy", owner: true, admin: true, developer: true, viewer: false },
  {
    label: "Delete files",
    owner: true,
    admin: true,
    developer: false,
    viewer: false,
  },
  {
    label: "Manage secrets",
    owner: true,
    admin: true,
    developer: false,
    viewer: false,
  },
  {
    label: "Invite members",
    owner: true,
    admin: true,
    developer: false,
    viewer: false,
  },
  {
    label: "Edit settings",
    owner: true,
    admin: false,
    developer: false,
    viewer: false,
  },
  {
    label: "View analytics",
    owner: true,
    admin: true,
    developer: true,
    viewer: true,
  },
];

function Avatar({
  member,
}: { member: Pick<TeamMember, "name" | "avatarColor"> }) {
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return (
    <div
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${member.avatarColor}`}
    >
      {initials}
    </div>
  );
}

function MembersTab() {
  const { members, removeMember } = useTeamStore();
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border bg-[#0a0a12]">
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Member
            </th>
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Role
            </th>
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Status
            </th>
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Last Active
            </th>
            <th className="w-10" />
          </tr>
        </thead>
        <tbody>
          {members.map((m, i) => (
            <tr
              key={m.id}
              data-ocid={`team.member.item.${i + 1}`}
              className="border-b border-border/30 hover:bg-white/[0.02]"
            >
              <td className="px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Avatar member={m} />
                  <div>
                    <div className="font-semibold text-foreground">
                      {m.name}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {m.email}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-2.5">
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] ${ROLE_STYLES[m.role]}`}
                >
                  {m.role}
                </span>
              </td>
              <td className="px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${STATUS_COLORS[m.status]}`}
                  />
                  <span className="capitalize text-muted-foreground">
                    {m.status}
                  </span>
                </div>
              </td>
              <td className="px-4 py-2.5 text-muted-foreground">
                {m.lastActive}
              </td>
              <td className="px-4 py-2.5">
                {m.role !== "Owner" && (
                  <button
                    type="button"
                    data-ocid={`team.remove_member_button.${i + 1}`}
                    onClick={() => removeMember(m.id)}
                    className="rounded p-1 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InviteRow() {
  const {
    inviteEmail,
    inviteRole,
    pendingInvites,
    setInviteEmail,
    setInviteRole,
    sendInvite,
    revokeInvite,
  } = useTeamStore();
  return (
    <div className="space-y-4">
      <div className="flex items-end gap-2">
        <div className="flex-1 space-y-1">
          <label
            htmlFor="invite-email"
            className="text-xs text-muted-foreground"
          >
            Email address
          </label>
          <Input
            id="invite-email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="colleague@company.com"
            data-ocid="team.invite_email_input"
            className="h-8 border-border bg-[#0a0a12] text-xs"
          />
        </div>
        <div className="space-y-1">
          <label
            htmlFor="invite-role"
            className="text-xs text-muted-foreground"
          >
            Role
          </label>
          <select
            id="invite-role"
            value={inviteRole}
            onChange={(e) => setInviteRole(e.target.value as TeamRole)}
            data-ocid="team.invite_role_select"
            className="h-8 rounded-md border border-border bg-[#0a0a12] px-2 text-xs"
          >
            {(["Admin", "Developer", "Viewer"] as TeamRole[]).map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <Button
          type="button"
          size="sm"
          data-ocid="team.send_invite_button"
          onClick={sendInvite}
          disabled={!inviteEmail}
          className="h-8 gap-1 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30"
        >
          <Plus size={11} />
          Send Invite
        </Button>
      </div>

      {pendingInvites.length > 0 && (
        <div className="rounded-lg border border-border overflow-hidden">
          <div className="border-b border-border bg-[#0a0a12] px-4 py-2">
            <span className="text-xs font-semibold text-muted-foreground">
              Pending Invites ({pendingInvites.length})
            </span>
          </div>
          <table className="w-full text-xs">
            <tbody>
              {pendingInvites.map((inv, i) => (
                <tr
                  key={inv.id}
                  data-ocid={`team.pending_invite.item.${i + 1}`}
                  className="border-b border-border/30 hover:bg-white/[0.02]"
                >
                  <td className="px-4 py-2.5 font-mono">{inv.email}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] ${ROLE_STYLES[inv.role]}`}
                    >
                      {inv.role}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {inv.sentAt}
                  </td>
                  <td className="px-4 py-2.5">
                    <button
                      type="button"
                      data-ocid={`team.revoke_invite_button.${i + 1}`}
                      onClick={() => revokeInvite(inv.id)}
                      className="rounded p-1 text-muted-foreground hover:text-destructive"
                    >
                      <X size={11} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function PermissionsTab() {
  const roles: { key: string; label: TeamRole }[] = [
    { key: "owner", label: "Owner" },
    { key: "admin", label: "Admin" },
    { key: "developer", label: "Developer" },
    { key: "viewer", label: "Viewer" },
  ];
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border bg-[#0a0a12]">
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Feature
            </th>
            {roles.map((r) => (
              <th key={r.key} className="px-4 py-2.5 text-center font-medium">
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] ${ROLE_STYLES[r.label]}`}
                >
                  {r.label}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PERMISSIONS.map((p) => (
            <tr
              key={p.label}
              className="border-b border-border/30 hover:bg-white/[0.02]"
            >
              <td className="px-4 py-2.5 font-medium">{p.label}</td>
              {[p.owner, p.admin, p.developer, p.viewer].map((allowed, j) => (
                <td
                  key={`perm-${p.label}-${j}`}
                  className="px-4 py-2.5 text-center"
                >
                  {allowed ? (
                    <Check size={13} className="mx-auto text-green-400" />
                  ) : (
                    <X size={13} className="mx-auto text-muted-foreground/40" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ActivityFeedTab() {
  const { activityFeed } = useTeamStore();
  return (
    <div className="space-y-2">
      {activityFeed.map((entry, i) => (
        <div
          key={entry.id}
          data-ocid={`team.activity.item.${i + 1}`}
          className="flex items-start gap-3 rounded-lg border border-border/50 bg-[#0a0a12] p-3"
        >
          <div
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${entry.avatarColor}`}
          >
            {entry.memberName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)}
          </div>
          <div className="flex-1">
            <span className="font-semibold text-foreground">
              {entry.memberName}
            </span>
            <span className="ml-1 text-xs text-muted-foreground">
              {entry.action}
            </span>
          </div>
          <span className="shrink-0 text-[10px] text-muted-foreground">
            {entry.timeAgo}
          </span>
        </div>
      ))}
    </div>
  );
}

function SessionsTab() {
  const { sessions, revokeSession } = useTeamStore();
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border bg-[#0a0a12]">
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Member
            </th>
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Device
            </th>
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Location
            </th>
            <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
              Last Active
            </th>
            <th className="w-20" />
          </tr>
        </thead>
        <tbody>
          {sessions.map((s, i) => (
            <tr
              key={s.id}
              data-ocid={`team.session.item.${i + 1}`}
              className="border-b border-border/30 hover:bg-white/[0.02]"
            >
              <td className="px-4 py-2.5 font-semibold">{s.memberName}</td>
              <td className="px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <Monitor size={11} className="text-muted-foreground" />
                  <span className="text-muted-foreground">{s.device}</span>
                </div>
              </td>
              <td className="px-4 py-2.5 text-muted-foreground">
                {s.location}
              </td>
              <td className="px-4 py-2.5 text-muted-foreground">
                {s.lastActive}
              </td>
              <td className="px-4 py-2.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  data-ocid={`team.revoke_session_button.${i + 1}`}
                  onClick={() => revokeSession(s.id)}
                  className="h-6 text-xs text-muted-foreground hover:text-destructive"
                >
                  Revoke
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TeamSettingsTab() {
  const {
    teamName,
    teamPlan,
    storageUsed,
    storageTotal,
    seatCount,
    members,
    setTeamName,
  } = useTeamStore();
  const storePct = (storageUsed / storageTotal) * 100;
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="team-name" className="text-xs text-muted-foreground">
          Team Name
        </label>
        <Input
          id="team-name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          data-ocid="team.settings_name_input"
          className="h-8 border-border bg-[#0a0a12] text-sm"
        />
      </div>
      <div className="flex items-center gap-3 rounded-lg border border-border bg-[#0a0a12] px-4 py-3">
        <Shield size={16} className="text-cyan-400" />
        <div>
          <div className="text-xs font-semibold">Current Plan</div>
          <div className="text-[10px] text-muted-foreground">
            Billed monthly
          </div>
        </div>
        <Badge className="ml-auto border-purple-500/40 bg-purple-500/10 text-purple-300">
          {teamPlan}
        </Badge>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Storage</span>
          <span className="font-mono">
            {storageUsed} GB / {storageTotal} GB
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[#0a0a12]">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-700"
            style={{ width: `${storePct}%` }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border bg-[#0a0a12] px-4 py-3 text-xs">
        <span className="text-muted-foreground">Seats used</span>
        <span className="font-mono font-bold">
          {members.length} / {seatCount} seats
        </span>
      </div>
    </div>
  );
}

const TEAM_TABS: { id: TeamState["activeTab"]; label: string }[] = [
  { id: "members", label: "Members" },
  { id: "permissions", label: "Permissions" },
  { id: "activity", label: "Activity" },
  { id: "sessions", label: "Sessions" },
  { id: "settings", label: "Settings" },
];

type TeamState = ReturnType<typeof useTeamStore.getState>;

export function TeamPanel() {
  const { activeTab, setActiveTab } = useTeamStore();
  return (
    <div className="flex h-full flex-col bg-[#0d0d14]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Users size={14} className="text-cyan-400" />
        <span className="text-sm font-semibold">Team</span>
      </div>
      <div className="flex border-b border-border overflow-x-auto">
        {TEAM_TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            data-ocid={`team.${id}_tab`}
            onClick={() => setActiveTab(id)}
            className={`whitespace-nowrap px-3 py-2 text-xs transition-colors border-b-2 ${
              activeTab === id
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {activeTab === "members" && (
            <>
              <MembersTab />
              <div>
                <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Invite Member
                </h3>
                <InviteRow />
              </div>
            </>
          )}
          {activeTab === "permissions" && <PermissionsTab />}
          {activeTab === "activity" && <ActivityFeedTab />}
          {activeTab === "sessions" && <SessionsTab />}
          {activeTab === "settings" && <TeamSettingsTab />}
        </div>
      </ScrollArea>
    </div>
  );
}

export default TeamPanel;
