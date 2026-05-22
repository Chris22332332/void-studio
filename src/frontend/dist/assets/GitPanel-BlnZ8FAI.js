import { c as createLucideIcon, m as useFileStore, r as reactExports, j as jsxRuntimeExports, q as GitBranch, s as ue } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { u as useActivityStore } from "./useActivityStore-INuJsHY4.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { C as CircleCheck } from "./circle-check-BSANgqfv.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
const fakeCommits = [
  { hash: "a1b2c3d", msg: "feat: add VOID editor theme", time: "2h ago" },
  { hash: "e4f5a6b", msg: "fix: terminal tab close bug", time: "5h ago" },
  { hash: "c7d8e9f", msg: "chore: update deps", time: "1d ago" },
  { hash: "0a1b2c3", msg: "feat: add command palette", time: "2d ago" },
  { hash: "d4e5f6a", msg: "init: VOID Studio setup", time: "3d ago" }
];
const branches = ["main", "develop", "feature/void-ui"];
function GitPanel() {
  const files = useFileStore((s) => s.files);
  const addEvent = useActivityStore((s) => s.addEvent);
  const [staged, setStaged] = reactExports.useState([]);
  const [commitMessage, setCommitMessage] = reactExports.useState("");
  const [currentBranch, setCurrentBranch] = reactExports.useState("main");
  const fileList = Object.values(files);
  const unstaged = fileList.filter((f) => !staged.includes(f.id));
  const stageFile = (id) => setStaged((prev) => [...prev, id]);
  const unstageFile = (id) => setStaged((prev) => prev.filter((sid) => sid !== id));
  const handleCommit = () => {
    if (!commitMessage.trim()) {
      ue.error("Please enter a commit message");
      return;
    }
    if (staged.length === 0) {
      ue.error("No staged changes to commit");
      return;
    }
    setStaged([]);
    setCommitMessage("");
    ue.success("Committed to main");
    addEvent("commit", `Committed: ${commitMessage}`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full flex flex-col bg-[#0d0d14] text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-2 text-xs uppercase text-slate-500 border-b border-white/5 flex items-center gap-2 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GitBranch, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Source Control" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pt-3 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: [
        "Changes (",
        unstaged.length,
        ")"
      ] }),
      unstaged.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-slate-600 italic", children: "No unstaged changes" }),
      unstaged.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 px-3 py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors overflow-hidden",
          "data-ocid": "git.unstaged.item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate min-w-0 text-slate-300", children: f.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-orange-500/20 text-orange-400 border-0 text-[10px] px-1.5 py-0", children: "M" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => stageFile(f.id),
                className: "p-0.5 rounded hover:bg-white/10 text-slate-400 hover:text-green-400 transition-colors",
                "data-ocid": "git.stage_button",
                "aria-label": `Stage ${f.name}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
              }
            )
          ]
        },
        f.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pt-4 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: [
        "Staged Changes (",
        staged.length,
        ")"
      ] }),
      staged.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-slate-600 italic", children: "No staged changes" }),
      staged.map((id) => {
        const f = files[id];
        if (!f) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 px-3 py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors overflow-hidden",
            "data-ocid": "git.staged.item",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate min-w-0 text-slate-300", children: f.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/20 text-green-400 border-0 text-[10px] px-1.5 py-0", children: "staged" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => unstageFile(id),
                  className: "p-0.5 rounded hover:bg-white/10 text-slate-400 hover:text-orange-400 transition-colors",
                  "data-ocid": "git.unstage_button",
                  "aria-label": `Unstage ${f.name}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                }
              )
            ]
          },
          id
        );
      }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pt-4 pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            rows: 3,
            className: "bg-[#111] border border-white/10 rounded w-full text-slate-200 p-2 placeholder:text-slate-600 resize-none text-xs focus:outline-none focus:border-cyan-500/50",
            placeholder: "Commit message...",
            value: commitMessage,
            onChange: (e) => setCommitMessage(e.target.value),
            "data-ocid": "git.commit_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleCommit,
            className: "w-full mt-2 bg-cyan-700 hover:bg-cyan-600 text-white py-2 rounded text-xs",
            "data-ocid": "git.commit_button",
            children: "Commit & Push"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-4 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: "Branches" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-cyan-500/20 text-cyan-400 border-0 text-[10px] px-1.5 py-0", children: currentBranch }) }),
      branches.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setCurrentBranch(b),
          className: `w-full flex items-center gap-2 px-3 py-1.5 border-b border-white/5 hover:bg-white/5 transition-colors text-left ${currentBranch === b ? "text-cyan-400" : "text-slate-400"}`,
          "data-ocid": "git.branch_item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CircleCheck,
              {
                className: `w-3.5 h-3.5 ${currentBranch === b ? "opacity-100" : "opacity-0"}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: b })
          ]
        },
        b
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-4 pb-1 text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: "Recent Commits" }),
      fakeCommits.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 py-1.5 px-3 border-b border-white/5 overflow-hidden",
          "data-ocid": "git.commit.item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cyan-400 text-[10px] font-mono shrink-0", children: c.hash }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-300 text-xs truncate flex-1 min-w-0", children: c.msg }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-500 text-[10px] ml-auto shrink-0", children: c.time })
          ]
        },
        c.hash
      ))
    ] }) })
  ] });
}
export {
  GitPanel as default
};
