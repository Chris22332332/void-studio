import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type TeamRole = "Owner" | "Admin" | "Developer" | "Viewer";
export type MemberStatus = "online" | "offline" | "away";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  status: MemberStatus;
  lastActive: string;
  avatarColor: string;
}

export interface PendingInvite {
  id: string;
  email: string;
  role: TeamRole;
  sentAt: string;
}

export interface ActivityEntry {
  id: string;
  memberName: string;
  avatarColor: string;
  action: string;
  timeAgo: string;
}

export interface TeamSession {
  id: string;
  memberName: string;
  device: string;
  location: string;
  lastActive: string;
}

const seedMembers: TeamMember[] = [
  {
    id: "m1",
    name: "Alex Chen",
    email: "alex@void.dev",
    role: "Owner",
    status: "online",
    lastActive: "now",
    avatarColor: "bg-cyan-500",
  },
  {
    id: "m2",
    name: "Sarah Park",
    email: "sarah@void.dev",
    role: "Admin",
    status: "online",
    lastActive: "2m ago",
    avatarColor: "bg-purple-500",
  },
  {
    id: "m3",
    name: "Marcus Rivera",
    email: "marcus@void.dev",
    role: "Developer",
    status: "away",
    lastActive: "15m ago",
    avatarColor: "bg-orange-500",
  },
  {
    id: "m4",
    name: "Priya Nair",
    email: "priya@void.dev",
    role: "Viewer",
    status: "offline",
    lastActive: "2h ago",
    avatarColor: "bg-green-500",
  },
];

const seedActivity: ActivityEntry[] = [
  {
    id: "a1",
    memberName: "Sarah Park",
    avatarColor: "bg-purple-500",
    action: "deployed to production",
    timeAgo: "2m ago",
  },
  {
    id: "a2",
    memberName: "Marcus Rivera",
    avatarColor: "bg-orange-500",
    action: "pushed 3 commits to main",
    timeAgo: "15m ago",
  },
  {
    id: "a3",
    memberName: "Alex Chen",
    avatarColor: "bg-cyan-500",
    action: "updated project settings",
    timeAgo: "1h ago",
  },
  {
    id: "a4",
    memberName: "Priya Nair",
    avatarColor: "bg-green-500",
    action: "viewed the analytics dashboard",
    timeAgo: "2h ago",
  },
  {
    id: "a5",
    memberName: "Sarah Park",
    avatarColor: "bg-purple-500",
    action: "added 2 new secrets to vault",
    timeAgo: "3h ago",
  },
  {
    id: "a6",
    memberName: "Marcus Rivera",
    avatarColor: "bg-orange-500",
    action: "created branch feature/auth",
    timeAgo: "5h ago",
  },
];

const seedSessions: TeamSession[] = [
  {
    id: "ss1",
    memberName: "Alex Chen",
    device: "MacBook Pro (Chrome 124)",
    location: "San Francisco, US",
    lastActive: "now",
  },
  {
    id: "ss2",
    memberName: "Sarah Park",
    device: "Windows 11 (Firefox 125)",
    location: "Seoul, KR",
    lastActive: "2m ago",
  },
  {
    id: "ss3",
    memberName: "Marcus Rivera",
    device: "Linux (VS Code Remote)",
    location: "Mexico City, MX",
    lastActive: "15m ago",
  },
];

interface TeamState {
  members: TeamMember[];
  pendingInvites: PendingInvite[];
  activityFeed: ActivityEntry[];
  sessions: TeamSession[];
  teamName: string;
  teamPlan: string;
  storageUsed: number;
  storageTotal: number;
  seatCount: number;
  inviteEmail: string;
  inviteRole: TeamRole;
  activeTab: "members" | "permissions" | "activity" | "sessions" | "settings";
  setActiveTab: (tab: TeamState["activeTab"]) => void;
  setInviteEmail: (e: string) => void;
  setInviteRole: (r: TeamRole) => void;
  sendInvite: () => void;
  revokeInvite: (id: string) => void;
  removeMember: (id: string) => void;
  revokeSession: (id: string) => void;
  setTeamName: (name: string) => void;
}

export const useTeamStore = create<TeamState>()(
  persist(
    immer((set, get) => ({
      members: seedMembers,
      pendingInvites: [],
      activityFeed: seedActivity,
      sessions: seedSessions,
      teamName: "VOID Studio Team",
      teamPlan: "Pro",
      storageUsed: 3.2,
      storageTotal: 20,
      seatCount: 4,
      inviteEmail: "",
      inviteRole: "Developer",
      activeTab: "members",

      setActiveTab: (tab) =>
        set((s) => {
          s.activeTab = tab;
        }),
      setInviteEmail: (e) =>
        set((s) => {
          s.inviteEmail = e;
        }),
      setInviteRole: (r) =>
        set((s) => {
          s.inviteRole = r;
        }),
      sendInvite: () => {
        const { inviteEmail, inviteRole } = get();
        if (!inviteEmail) return;
        set((s) => {
          s.pendingInvites.push({
            id: crypto.randomUUID(),
            email: inviteEmail,
            role: inviteRole,
            sentAt: new Date().toLocaleString(),
          });
          s.inviteEmail = "";
        });
      },
      revokeInvite: (id) =>
        set((s) => {
          s.pendingInvites = s.pendingInvites.filter((x) => x.id !== id);
        }),
      removeMember: (id) =>
        set((s) => {
          s.members = s.members.filter((x) => x.id !== id);
        }),
      revokeSession: (id) =>
        set((s) => {
          s.sessions = s.sessions.filter((x) => x.id !== id);
        }),
      setTeamName: (name) =>
        set((s) => {
          s.teamName = name;
        }),
    })),
    { name: "void-team" },
  ),
);
