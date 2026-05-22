import { c as createLucideIcon, t as create, w as persist, v as immer, j as jsxRuntimeExports, ac as Users, X } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { I as Input } from "./input-C3PVuk6O.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { C as Check } from "./check-B-uSZ8v4.js";
import { S as Shield } from "./shield-gByyzLt1.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
];
const Monitor = createLucideIcon("monitor", __iconNode);
const seedMembers = [
  {
    id: "m1",
    name: "Alex Chen",
    email: "alex@void.dev",
    role: "Owner",
    status: "online",
    lastActive: "now",
    avatarColor: "bg-cyan-500"
  },
  {
    id: "m2",
    name: "Sarah Park",
    email: "sarah@void.dev",
    role: "Admin",
    status: "online",
    lastActive: "2m ago",
    avatarColor: "bg-purple-500"
  },
  {
    id: "m3",
    name: "Marcus Rivera",
    email: "marcus@void.dev",
    role: "Developer",
    status: "away",
    lastActive: "15m ago",
    avatarColor: "bg-orange-500"
  },
  {
    id: "m4",
    name: "Priya Nair",
    email: "priya@void.dev",
    role: "Viewer",
    status: "offline",
    lastActive: "2h ago",
    avatarColor: "bg-green-500"
  }
];
const seedActivity = [
  {
    id: "a1",
    memberName: "Sarah Park",
    avatarColor: "bg-purple-500",
    action: "deployed to production",
    timeAgo: "2m ago"
  },
  {
    id: "a2",
    memberName: "Marcus Rivera",
    avatarColor: "bg-orange-500",
    action: "pushed 3 commits to main",
    timeAgo: "15m ago"
  },
  {
    id: "a3",
    memberName: "Alex Chen",
    avatarColor: "bg-cyan-500",
    action: "updated project settings",
    timeAgo: "1h ago"
  },
  {
    id: "a4",
    memberName: "Priya Nair",
    avatarColor: "bg-green-500",
    action: "viewed the analytics dashboard",
    timeAgo: "2h ago"
  },
  {
    id: "a5",
    memberName: "Sarah Park",
    avatarColor: "bg-purple-500",
    action: "added 2 new secrets to vault",
    timeAgo: "3h ago"
  },
  {
    id: "a6",
    memberName: "Marcus Rivera",
    avatarColor: "bg-orange-500",
    action: "created branch feature/auth",
    timeAgo: "5h ago"
  }
];
const seedSessions = [
  {
    id: "ss1",
    memberName: "Alex Chen",
    device: "MacBook Pro (Chrome 124)",
    location: "San Francisco, US",
    lastActive: "now"
  },
  {
    id: "ss2",
    memberName: "Sarah Park",
    device: "Windows 11 (Firefox 125)",
    location: "Seoul, KR",
    lastActive: "2m ago"
  },
  {
    id: "ss3",
    memberName: "Marcus Rivera",
    device: "Linux (VS Code Remote)",
    location: "Mexico City, MX",
    lastActive: "15m ago"
  }
];
const useTeamStore = create()(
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
      setActiveTab: (tab) => set((s) => {
        s.activeTab = tab;
      }),
      setInviteEmail: (e) => set((s) => {
        s.inviteEmail = e;
      }),
      setInviteRole: (r) => set((s) => {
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
            sentAt: (/* @__PURE__ */ new Date()).toLocaleString()
          });
          s.inviteEmail = "";
        });
      },
      revokeInvite: (id) => set((s) => {
        s.pendingInvites = s.pendingInvites.filter((x) => x.id !== id);
      }),
      removeMember: (id) => set((s) => {
        s.members = s.members.filter((x) => x.id !== id);
      }),
      revokeSession: (id) => set((s) => {
        s.sessions = s.sessions.filter((x) => x.id !== id);
      }),
      setTeamName: (name) => set((s) => {
        s.teamName = name;
      })
    })),
    { name: "void-team" }
  )
);
const STATUS_COLORS = {
  online: "bg-green-400",
  away: "bg-yellow-400",
  offline: "bg-slate-500"
};
const ROLE_STYLES = {
  Owner: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
  Admin: "border-purple-500/40 text-purple-400 bg-purple-500/10",
  Developer: "border-blue-500/40 text-blue-400 bg-blue-500/10",
  Viewer: "border-border text-muted-foreground bg-white/5"
};
const PERMISSIONS = [
  { label: "Deploy", owner: true, admin: true, developer: true, viewer: false },
  {
    label: "Delete files",
    owner: true,
    admin: true,
    developer: false,
    viewer: false
  },
  {
    label: "Manage secrets",
    owner: true,
    admin: true,
    developer: false,
    viewer: false
  },
  {
    label: "Invite members",
    owner: true,
    admin: true,
    developer: false,
    viewer: false
  },
  {
    label: "Edit settings",
    owner: true,
    admin: false,
    developer: false,
    viewer: false
  },
  {
    label: "View analytics",
    owner: true,
    admin: true,
    developer: true,
    viewer: true
  }
];
function Avatar({
  member
}) {
  const initials = member.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${member.avatarColor}`,
      children: initials
    }
  );
}
function MembersTab() {
  const { members, removeMember } = useTeamStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-[#0a0a12]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Member" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Role" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Last Active" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: members.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        "data-ocid": `team.member.item.${i + 1}`,
        className: "border-b border-border/30 hover:bg-white/[0.02]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { member: m }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-foreground", children: m.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: m.email })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `rounded border px-1.5 py-0.5 text-[10px] ${ROLE_STYLES[m.role]}`,
              children: m.role
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `h-1.5 w-1.5 rounded-full ${STATUS_COLORS[m.status]}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "capitalize text-muted-foreground", children: m.status })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: m.lastActive }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: m.role !== "Owner" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `team.remove_member_button.${i + 1}`,
              onClick: () => removeMember(m.id),
              className: "rounded p-1 text-muted-foreground hover:text-destructive transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 })
            }
          ) })
        ]
      },
      m.id
    )) })
  ] }) });
}
function InviteRow() {
  const {
    inviteEmail,
    inviteRole,
    pendingInvites,
    setInviteEmail,
    setInviteRole,
    sendInvite,
    revokeInvite
  } = useTeamStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "invite-email",
            className: "text-xs text-muted-foreground",
            children: "Email address"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "invite-email",
            value: inviteEmail,
            onChange: (e) => setInviteEmail(e.target.value),
            placeholder: "colleague@company.com",
            "data-ocid": "team.invite_email_input",
            className: "h-8 border-border bg-[#0a0a12] text-xs"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "invite-role",
            className: "text-xs text-muted-foreground",
            children: "Role"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "invite-role",
            value: inviteRole,
            onChange: (e) => setInviteRole(e.target.value),
            "data-ocid": "team.invite_role_select",
            className: "h-8 rounded-md border border-border bg-[#0a0a12] px-2 text-xs",
            children: ["Admin", "Developer", "Viewer"].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: r }, r))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          size: "sm",
          "data-ocid": "team.send_invite_button",
          onClick: sendInvite,
          disabled: !inviteEmail,
          className: "h-8 gap-1 bg-cyan-500/20 text-xs text-cyan-300 hover:bg-cyan-500/30",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11 }),
            "Send Invite"
          ]
        }
      )
    ] }),
    pendingInvites.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border bg-[#0a0a12] px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground", children: [
        "Pending Invites (",
        pendingInvites.length,
        ")"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: pendingInvites.map((inv, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `team.pending_invite.item.${i + 1}`,
          className: "border-b border-border/30 hover:bg-white/[0.02]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono", children: inv.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `rounded border px-1.5 py-0.5 text-[10px] ${ROLE_STYLES[inv.role]}`,
                children: inv.role
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: inv.sentAt }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `team.revoke_invite_button.${i + 1}`,
                onClick: () => revokeInvite(inv.id),
                className: "rounded p-1 text-muted-foreground hover:text-destructive",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 })
              }
            ) })
          ]
        },
        inv.id
      )) }) })
    ] })
  ] });
}
function PermissionsTab() {
  const roles = [
    { key: "owner", label: "Owner" },
    { key: "admin", label: "Admin" },
    { key: "developer", label: "Developer" },
    { key: "viewer", label: "Viewer" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-[#0a0a12]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Feature" }),
      roles.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center font-medium", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `rounded border px-1.5 py-0.5 text-[10px] ${ROLE_STYLES[r.label]}`,
          children: r.label
        }
      ) }, r.key))
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PERMISSIONS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "border-b border-border/30 hover:bg-white/[0.02]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: p.label }),
          [p.owner, p.admin, p.developer, p.viewer].map((allowed, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: "px-4 py-2.5 text-center",
              children: allowed ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 13, className: "mx-auto text-green-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13, className: "mx-auto text-muted-foreground/40" })
            },
            `perm-${p.label}-${j}`
          ))
        ]
      },
      p.label
    )) })
  ] }) });
}
function ActivityFeedTab() {
  const { activityFeed } = useTeamStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: activityFeed.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `team.activity.item.${i + 1}`,
      className: "flex items-start gap-3 rounded-lg border border-border/50 bg-[#0a0a12] p-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${entry.avatarColor}`,
            children: entry.memberName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: entry.memberName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-xs text-muted-foreground", children: entry.action })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-[10px] text-muted-foreground", children: entry.timeAgo })
      ]
    },
    entry.id
  )) });
}
function SessionsTab() {
  const { sessions, revokeSession } = useTeamStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-border overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-[#0a0a12]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Member" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Device" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Location" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left font-medium text-muted-foreground", children: "Last Active" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-20" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sessions.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        "data-ocid": `team.session.item.${i + 1}`,
        className: "border-b border-border/30 hover:bg-white/[0.02]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-semibold", children: s.memberName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { size: 11, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: s.device })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: s.location }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground", children: s.lastActive }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              "data-ocid": `team.revoke_session_button.${i + 1}`,
              onClick: () => revokeSession(s.id),
              className: "h-6 text-xs text-muted-foreground hover:text-destructive",
              children: "Revoke"
            }
          ) })
        ]
      },
      s.id
    )) })
  ] }) });
}
function TeamSettingsTab() {
  const {
    teamName,
    teamPlan,
    storageUsed,
    storageTotal,
    seatCount,
    members,
    setTeamName
  } = useTeamStore();
  const storePct = storageUsed / storageTotal * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "team-name", className: "text-xs text-muted-foreground", children: "Team Name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "team-name",
          value: teamName,
          onChange: (e) => setTeamName(e.target.value),
          "data-ocid": "team.settings_name_input",
          className: "h-8 border-border bg-[#0a0a12] text-sm"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border bg-[#0a0a12] px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold", children: "Current Plan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground", children: "Billed monthly" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-auto border-purple-500/40 bg-purple-500/10 text-purple-300", children: teamPlan })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Storage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
          storageUsed,
          " GB / ",
          storageTotal,
          " GB"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 overflow-hidden rounded-full bg-[#0a0a12]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full bg-cyan-400 transition-all duration-700",
          style: { width: `${storePct}%` }
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border bg-[#0a0a12] px-4 py-3 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Seats used" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold", children: [
        members.length,
        " / ",
        seatCount,
        " seats"
      ] })
    ] })
  ] });
}
const TEAM_TABS = [
  { id: "members", label: "Members" },
  { id: "permissions", label: "Permissions" },
  { id: "activity", label: "Activity" },
  { id: "sessions", label: "Sessions" },
  { id: "settings", label: "Settings" }
];
function TeamPanel() {
  const { activeTab, setActiveTab } = useTeamStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col bg-[#0d0d14]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 14, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Team" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border overflow-x-auto", children: TEAM_TABS.map(({ id, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `team.${id}_tab`,
        onClick: () => setActiveTab(id),
        className: `whitespace-nowrap px-3 py-2 text-xs transition-colors border-b-2 ${activeTab === id ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        children: label
      },
      id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
      activeTab === "members" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MembersTab, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Invite Member" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InviteRow, {})
        ] })
      ] }),
      activeTab === "permissions" && /* @__PURE__ */ jsxRuntimeExports.jsx(PermissionsTab, {}),
      activeTab === "activity" && /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityFeedTab, {}),
      activeTab === "sessions" && /* @__PURE__ */ jsxRuntimeExports.jsx(SessionsTab, {}),
      activeTab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(TeamSettingsTab, {})
    ] }) })
  ] });
}
export {
  TeamPanel,
  TeamPanel as default
};
