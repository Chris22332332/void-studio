import { c as createLucideIcon, t as create, v as immer, w as persist, j as jsxRuntimeExports, r as reactExports, a8 as Settings2, s as ue, q as GitBranch, C as ChevronDown } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { P as Play } from "./play-CbK-pKDR.js";
import { A as AnimatePresence, m as motion } from "./proxy-1EGMh8qs.js";
import { C as ChevronRight } from "./chevron-right-CAwjeeCN.js";
import { L as LoaderCircle, a as CircleX, C as Clock } from "./loader-circle-CYXww-v3.js";
import { K as KeyRound } from "./key-round-CkR3N35b.js";
import { a as EyeOff, E as Eye } from "./eye-DnJXa-r9.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { C as CircleCheck } from "./circle-check-BSANgqfv.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode);
const defaultStages = [
  {
    id: "source",
    name: "Source",
    icon: "📦",
    status: "success",
    lastRunTime: Date.now() - 36e5,
    duration: 2,
    steps: [
      {
        id: "s1",
        name: "Checkout code",
        command: "git checkout $BRANCH",
        enabled: true
      },
      {
        id: "s2",
        name: "Fetch submodules",
        command: "git submodule update --init",
        enabled: false
      }
    ],
    envVars: [{ key: "BRANCH", value: "main" }],
    timeout: 5,
    continueOnError: false
  },
  {
    id: "build",
    name: "Build",
    icon: "🔨",
    status: "success",
    lastRunTime: Date.now() - 358e4,
    duration: 45,
    steps: [
      {
        id: "b1",
        name: "Install dependencies",
        command: "npm ci",
        enabled: true
      },
      {
        id: "b2",
        name: "Compile TypeScript",
        command: "npm run build:ts",
        enabled: true
      },
      {
        id: "b3",
        name: "Bundle assets",
        command: "npm run build",
        enabled: true
      }
    ],
    envVars: [{ key: "NODE_ENV", value: "production" }],
    timeout: 15,
    continueOnError: false
  },
  {
    id: "test",
    name: "Test",
    icon: "🧪",
    status: "success",
    lastRunTime: Date.now() - 353e4,
    duration: 62,
    steps: [
      {
        id: "t1",
        name: "Unit tests",
        command: "npm run test:unit",
        enabled: true
      },
      {
        id: "t2",
        name: "Integration tests",
        command: "npm run test:integration",
        enabled: true
      },
      {
        id: "t3",
        name: "E2E tests",
        command: "npx playwright test",
        enabled: false
      }
    ],
    envVars: [{ key: "TEST_ENV", value: "ci" }],
    timeout: 20,
    continueOnError: false
  },
  {
    id: "security",
    name: "Security Scan",
    icon: "🔒",
    status: "success",
    lastRunTime: Date.now() - 346e4,
    duration: 18,
    steps: [
      {
        id: "sec1",
        name: "Dependency audit",
        command: "npm audit --audit-level=high",
        enabled: true
      },
      {
        id: "sec2",
        name: "SAST scan",
        command: "snyk code test",
        enabled: true
      },
      {
        id: "sec3",
        name: "Container scan",
        command: "trivy image $IMAGE",
        enabled: false
      }
    ],
    envVars: [{ key: "SNYK_TOKEN", value: "${{ secrets.SNYK_TOKEN }}" }],
    timeout: 10,
    continueOnError: true
  },
  {
    id: "deploy",
    name: "Deploy",
    icon: "🚀",
    status: "success",
    lastRunTime: Date.now() - 344e4,
    duration: 23,
    steps: [
      {
        id: "d1",
        name: "Build Docker image",
        command: "docker build -t $IMAGE .",
        enabled: true
      },
      {
        id: "d2",
        name: "Push to registry",
        command: "docker push $IMAGE",
        enabled: true
      },
      {
        id: "d3",
        name: "Deploy to production",
        command: "kubectl apply -f k8s/",
        enabled: true
      }
    ],
    envVars: [
      { key: "IMAGE", value: "ghcr.io/void-studio/app" },
      { key: "KUBECONFIG", value: "${{ secrets.KUBECONFIG }}" }
    ],
    timeout: 30,
    continueOnError: false
  },
  {
    id: "notify",
    name: "Notify",
    icon: "🔔",
    status: "success",
    lastRunTime: Date.now() - 3414e3,
    duration: 3,
    steps: [
      {
        id: "n1",
        name: "Slack notification",
        command: "curl -X POST $SLACK_WEBHOOK -d '{...}'",
        enabled: true
      },
      {
        id: "n2",
        name: "Update status badge",
        command: "./scripts/update-badge.sh",
        enabled: false
      }
    ],
    envVars: [{ key: "SLACK_WEBHOOK", value: "${{ secrets.SLACK_WEBHOOK }}" }],
    timeout: 5,
    continueOnError: true
  }
];
const defaultHistory = [
  {
    id: "run-8",
    runNumber: 8,
    trigger: "push",
    branch: "main",
    status: "success",
    duration: 153,
    timestamp: Date.now() - 72e5,
    logs: [
      "[00:00] Pipeline started",
      "[00:02] Source: OK",
      "[00:47] Build: OK",
      "[02:09] Test: OK",
      "[02:27] Security: OK",
      "[02:50] Deploy: OK",
      "[02:53] Notify: OK",
      "[02:33] Pipeline completed successfully"
    ]
  },
  {
    id: "run-7",
    runNumber: 7,
    trigger: "manual",
    branch: "feature/auth",
    status: "failed",
    duration: 98,
    timestamp: Date.now() - 864e5,
    logs: [
      "[00:00] Pipeline started",
      "[00:02] Source: OK",
      "[00:44] Build: OK",
      "[01:38] Test: FAILED",
      "[01:38] 3 tests failed",
      "[01:38] Pipeline failed"
    ]
  },
  {
    id: "run-6",
    runNumber: 6,
    trigger: "push",
    branch: "develop",
    status: "success",
    duration: 162,
    timestamp: Date.now() - 1728e5,
    logs: [
      "[00:00] Pipeline started",
      "[00:01] Source: OK",
      "[00:49] Build: OK",
      "[02:11] Test: OK",
      "[02:29] Security: OK",
      "[02:52] Deploy: OK",
      "[02:42] Pipeline completed"
    ]
  },
  {
    id: "run-5",
    runNumber: 5,
    trigger: "pull_request",
    branch: "feature/dashboard",
    status: "success",
    duration: 144,
    timestamp: Date.now() - 2592e5,
    logs: [
      "[00:00] Pipeline started (PR)",
      "[00:02] Source: OK",
      "[00:46] Build: OK",
      "[02:04] Test: OK",
      "[02:22] Security: OK",
      "[02:44] Pipeline completed"
    ]
  },
  {
    id: "run-4",
    runNumber: 4,
    trigger: "schedule",
    branch: "main",
    status: "success",
    duration: 158,
    timestamp: Date.now() - 3456e5,
    logs: [
      "[00:00] Scheduled pipeline started",
      "[00:02] Source: OK",
      "[00:47] Build: OK",
      "[02:05] Test: OK",
      "[02:24] Security: OK",
      "[02:47] Deploy: OK",
      "[02:38] Pipeline completed"
    ]
  }
];
const useCiCdStore = create()(
  immer(
    persist(
      (set, get) => ({
        stages: defaultStages,
        config: {
          name: "void-studio-ci",
          trigger: "push",
          branch: "main",
          cron: "0 2 * * *",
          concurrentJobs: false
        },
        runHistory: defaultHistory,
        secrets: [
          { key: "SNYK_TOKEN", value: "snyk-secret-xxxx" },
          { key: "KUBECONFIG", value: "base64-encoded-kubeconfig" },
          {
            key: "SLACK_WEBHOOK",
            value: "https://hooks.slack.com/services/xxx"
          },
          { key: "NPM_TOKEN", value: "npm-token-xxxx" }
        ],
        isRunning: false,
        activeRunLogs: [],
        runDuration: 0,
        expandedStage: null,
        activeTab: "pipeline",
        setExpandedStage: (id) => set((s) => {
          s.expandedStage = s.expandedStage === id ? null : id;
        }),
        setActiveTab: (tab) => set((s) => {
          s.activeTab = tab;
        }),
        updateStageName: (id, name) => set((s) => {
          const stage = s.stages.find((st) => st.id === id);
          if (stage) stage.name = name;
        }),
        updateStageStatus: (id, status) => set((s) => {
          const stage = s.stages.find((st) => st.id === id);
          if (stage) stage.status = status;
        }),
        addStep: (stageId) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (stage)
            stage.steps.push({
              id: `step-${Date.now()}`,
              name: "New Step",
              command: "echo 'hello'",
              enabled: true
            });
        }),
        updateStep: (stageId, stepId, partial) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (!stage) return;
          const step = stage.steps.find((st) => st.id === stepId);
          if (step) Object.assign(step, partial);
        }),
        removeStep: (stageId, stepId) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (stage)
            stage.steps = stage.steps.filter((st) => st.id !== stepId);
        }),
        toggleStep: (stageId, stepId) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (!stage) return;
          const step = stage.steps.find((st) => st.id === stepId);
          if (step) step.enabled = !step.enabled;
        }),
        addStageEnvVar: (stageId, key, value) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (stage) stage.envVars.push({ key, value });
        }),
        removeStageEnvVar: (stageId, key) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (stage)
            stage.envVars = stage.envVars.filter((v) => v.key !== key);
        }),
        updateStageTimeout: (stageId, timeout) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (stage) stage.timeout = timeout;
        }),
        updateStageContinueOnError: (stageId, val) => set((s) => {
          const stage = s.stages.find((st) => st.id === stageId);
          if (stage) stage.continueOnError = val;
        }),
        updateConfig: (partial) => set((s) => {
          Object.assign(s.config, partial);
        }),
        runPipeline: () => {
          const stages = get().stages;
          set((s) => {
            s.isRunning = true;
            s.activeRunLogs = [];
            s.runDuration = 0;
            for (const st of s.stages) st.status = "pending";
          });
          const logLines = [
            "[CI] Pipeline started",
            "[CI] Runner: void-runner-01",
            `[CI] Branch: ${get().config.branch}`,
            "[CI] Trigger: manual"
          ];
          let delay = 0;
          const addLog = (line, d) => {
            delay = d;
            setTimeout(() => {
              set((s) => {
                s.activeRunLogs.push(line);
                s.runDuration += 1;
              });
            }, d);
          };
          for (let i = 0; i < logLines.length; i++) {
            addLog(logLines[i], (i + 1) * 300);
          }
          for (const [stageIdx, stage] of stages.entries()) {
            const stageStart = delay + 600 + stageIdx * 3e3;
            setTimeout(() => {
              set((s) => {
                const st = s.stages.find((x) => x.id === stage.id);
                if (st) st.status = "running";
                s.activeRunLogs.push(
                  `[${stage.icon}] ${stage.name}: starting...`
                );
              });
              const stepLogs = [
                "  → Installing packages... OK",
                "  → Running commands... OK",
                `  → ${stage.name} step 1 completed in ${Math.floor(Math.random() * 20) + 5}s`,
                `  → ${stage.name} step 2 completed in ${Math.floor(Math.random() * 15) + 3}s`
              ];
              for (const [li, line] of stepLogs.entries()) {
                setTimeout(
                  () => {
                    set((s) => {
                      s.activeRunLogs.push(line);
                    });
                  },
                  stageStart + (li + 1) * 500
                );
              }
              setTimeout(() => {
                set((s) => {
                  const st = s.stages.find((x) => x.id === stage.id);
                  if (st) {
                    st.status = "success";
                    st.lastRunTime = Date.now();
                    st.duration = Math.floor(Math.random() * 60) + 5;
                  }
                  s.activeRunLogs.push(
                    `[${stage.icon}] ${stage.name}: ✓ completed`
                  );
                });
                if (stageIdx === stages.length - 1) {
                  setTimeout(() => {
                    set((s) => {
                      s.isRunning = false;
                      s.activeRunLogs.push(
                        "[CI] ✓ Pipeline completed successfully"
                      );
                      const run = {
                        id: `run-${Date.now()}`,
                        runNumber: s.runHistory.length + 1,
                        trigger: "manual",
                        branch: s.config.branch,
                        status: "success",
                        duration: s.runDuration,
                        timestamp: Date.now(),
                        logs: [...s.activeRunLogs]
                      };
                      s.runHistory.unshift(run);
                    });
                  }, 500);
                }
              }, stageStart + 2500);
            }, stageStart);
          }
        },
        addLog: (line) => set((s) => {
          s.activeRunLogs.push(line);
        }),
        clearLogs: () => set((s) => {
          s.activeRunLogs = [];
        }),
        setRunning: (v) => set((s) => {
          s.isRunning = v;
        }),
        addSecret: (key, value) => set((s) => {
          s.secrets.push({ key, value });
        }),
        removeSecret: (key) => set((s) => {
          s.secrets = s.secrets.filter((sec) => sec.key !== key);
        }),
        applyTemplate: (template) => set((s) => {
          const templates = {
            "nodejs-ci": {
              name: "nodejs-ci",
              trigger: "push",
              branch: "main"
            },
            "react-deploy": {
              name: "react-deploy",
              trigger: "push",
              branch: "main"
            },
            "docker-build": {
              name: "docker-build",
              trigger: "push",
              branch: "main"
            },
            "fullstack-deploy": {
              name: "fullstack-deploy",
              trigger: "push",
              branch: "main"
            },
            "mobile-build": {
              name: "mobile-build",
              trigger: "pull_request",
              branch: "develop"
            }
          };
          const t = templates[template];
          if (t) Object.assign(s.config, t);
        })
      }),
      { name: "void-studio-cicd", version: 1 }
    )
  )
);
const TEMPLATES = [
  { id: "nodejs-ci", label: "Node.js CI" },
  { id: "react-deploy", label: "React Deploy" },
  { id: "docker-build", label: "Docker Build" },
  { id: "fullstack-deploy", label: "Full Stack Deploy" },
  { id: "mobile-build", label: "Mobile Build" }
];
function StatusIcon({ status }) {
  if (status === "running")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 text-cyan-400 animate-spin" });
  if (status === "success")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-green-400" });
  if (status === "failed") return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 text-red-400" });
  if (status === "skipped")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-4 h-4 text-slate-600" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-4 h-4 text-slate-500" });
}
function StatusBadge({ status }) {
  const map = {
    pending: "bg-slate-700/50 text-slate-400",
    running: "bg-cyan-400/20 text-cyan-300",
    success: "bg-green-500/20 text-green-400",
    failed: "bg-red-500/20 text-red-400",
    skipped: "bg-slate-700/30 text-slate-600"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      className: `border-0 text-[9px] px-1.5 py-0 font-mono ${map[status]}`,
      children: status.toUpperCase()
    }
  );
}
function StageDrawer({ stage }) {
  const {
    addStep,
    updateStep,
    removeStep,
    toggleStep,
    addStageEnvVar,
    removeStageEnvVar,
    updateStageTimeout,
    updateStageContinueOnError
  } = useCiCdStore();
  const [newEnvKey, setNewEnvKey] = reactExports.useState("");
  const [newEnvVal, setNewEnvVal] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, height: 0 },
      animate: { opacity: 1, height: "auto" },
      exit: { opacity: 0, height: 0 },
      className: "overflow-hidden",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0a0a12] border border-white/5 rounded-b-md p-3 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: "Steps" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => addStep(stage.id),
                className: "flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors",
                "data-ocid": `cicd.stage_${stage.id}.add_step_button`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }),
                  " Add Step"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: stage.steps.map((step) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2 p-2 bg-[#111] border border-white/5 rounded",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: step.enabled,
                    onChange: () => toggleStep(stage.id, step.id),
                    className: "mt-0.5 accent-cyan-500 shrink-0",
                    "aria-label": `Enable ${step.name}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      className: "w-full bg-transparent text-xs text-slate-200 font-medium border-b border-transparent focus:border-white/20 focus:outline-none placeholder:text-slate-600",
                      value: step.name,
                      onChange: (e) => updateStep(stage.id, step.id, { name: e.target.value }),
                      placeholder: "Step name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      className: "w-full bg-transparent text-[11px] font-mono text-slate-400 border-b border-transparent focus:border-white/20 focus:outline-none placeholder:text-slate-600",
                      value: step.command,
                      onChange: (e) => updateStep(stage.id, step.id, { command: e.target.value }),
                      placeholder: "$ command"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeStep(stage.id, step.id),
                    className: "p-0.5 rounded hover:bg-white/10 text-slate-600 hover:text-red-400 transition-colors shrink-0",
                    "aria-label": "Remove step",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                  }
                )
              ]
            },
            step.id
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-2", children: "Environment Variables" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1 mb-2", children: stage.envVars.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 px-2 py-1 bg-[#111] border border-white/5 rounded",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cyan-400 text-[11px] font-mono shrink-0", children: ev.key }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400 text-[11px] font-mono flex-1 truncate", children: ev.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeStageEnvVar(stage.id, ev.key),
                    className: "text-slate-600 hover:text-red-400 transition-colors",
                    "aria-label": `Remove ${ev.key}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                  }
                )
              ]
            },
            ev.key
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "flex-1 bg-[#111] border border-white/10 rounded px-2 py-1 text-[11px] text-slate-200 font-mono placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
                placeholder: "KEY",
                value: newEnvKey,
                onChange: (e) => setNewEnvKey(e.target.value)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "flex-1 bg-[#111] border border-white/10 rounded px-2 py-1 text-[11px] text-slate-200 font-mono placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
                placeholder: "value",
                value: newEnvVal,
                onChange: (e) => setNewEnvVal(e.target.value)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (newEnvKey.trim()) {
                    addStageEnvVar(stage.id, newEnvKey.trim(), newEnvVal.trim());
                    setNewEnvKey("");
                    setNewEnvVal("");
                  }
                },
                className: "px-2 py-1 bg-cyan-700/50 hover:bg-cyan-600/50 text-cyan-300 rounded text-[11px] transition-colors",
                children: "Add"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-[11px] text-slate-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
            "Timeout:",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "number",
                min: 1,
                max: 120,
                value: stage.timeout,
                onChange: (e) => updateStageTimeout(stage.id, Number(e.target.value)),
                className: "w-10 bg-[#111] border border-white/10 rounded px-1 py-0.5 text-[11px] text-slate-200 focus:outline-none focus:border-cyan-500/50"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-600", children: "min" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: stage.continueOnError,
                onChange: (e) => updateStageContinueOnError(stage.id, e.target.checked),
                className: "accent-cyan-500"
              }
            ),
            "Continue on error"
          ] })
        ] })
      ] })
    }
  );
}
function PipelineStageBlock({ stage }) {
  const { expandedStage, setExpandedStage, updateStageName } = useCiCdStore();
  const isExpanded = expandedStage === stage.id;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[140px] max-w-[160px] shrink-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setExpandedStage(stage.id),
        className: `w-full p-3 rounded-t-md border transition-all duration-200 text-left ${isExpanded ? "bg-[#0f0f1e] border-cyan-400/30 border-b-transparent" : "bg-[#111] border-white/10 rounded-md hover:border-white/20"}`,
        "data-ocid": `cicd.stage_${stage.id}.toggle_button`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: stage.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { status: stage.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "w-full bg-transparent text-xs font-semibold text-slate-200 focus:outline-none focus:border-b focus:border-cyan-500/50 mb-1",
              value: stage.name,
              onClick: (e) => e.stopPropagation(),
              onChange: (e) => updateStageName(stage.id, e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: stage.status }),
          stage.lastRunTime && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[9px] text-slate-600 mt-1 font-mono", children: [
            stage.duration,
            "s ago"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx(StageDrawer, { stage }) })
  ] });
}
function PipelineTab() {
  const {
    stages,
    config,
    updateConfig,
    runPipeline,
    applyTemplate,
    isRunning,
    activeRunLogs
  } = useCiCdStore();
  const logsEndRef = reactExports.useRef(null);
  const [showTemplate, setShowTemplate] = reactExports.useState(false);
  const handleRun = () => {
    runPipeline();
    ue.success("Pipeline started!");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#111] border border-white/5 rounded-md p-3 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: "Pipeline Config" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowTemplate((s) => !s),
              className: "flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors",
              "data-ocid": "cicd.template_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-3 h-3" }),
                " Templates"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showTemplate && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: -4 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -4 },
              className: "absolute right-0 top-5 z-10 bg-[#1a1a2e] border border-white/10 rounded-md shadow-xl min-w-[150px]",
              children: TEMPLATES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    applyTemplate(t.id);
                    setShowTemplate(false);
                    ue.success(`Template "${t.label}" applied`);
                  },
                  className: "block w-full text-left px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5 hover:text-cyan-300 transition-colors",
                  children: t.label
                },
                t.id
              ))
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cicd-name",
              className: "text-[10px] text-slate-500 block mb-0.5",
              children: "Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cicd-name",
              className: "w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50",
              value: config.name,
              onChange: (e) => updateConfig({ name: e.target.value }),
              "data-ocid": "cicd.config_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cicd-branch",
              className: "text-[10px] text-slate-500 block mb-0.5",
              children: "Branch"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cicd-branch",
              className: "w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50",
              value: config.branch,
              onChange: (e) => updateConfig({ branch: e.target.value }),
              "data-ocid": "cicd.config_branch_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cicd-trigger",
              className: "text-[10px] text-slate-500 block mb-0.5",
              children: "Trigger"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "cicd-trigger",
              className: "w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50",
              value: config.trigger,
              onChange: (e) => updateConfig({
                trigger: e.target.value
              }),
              "data-ocid": "cicd.config_trigger_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "push", children: "Push" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "pull_request", children: "Pull Request" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "manual", children: "Manual" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "schedule", children: "Schedule" })
              ]
            }
          )
        ] }),
        config.trigger === "schedule" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "cicd-cron",
              className: "text-[10px] text-slate-500 block mb-0.5",
              children: "Cron"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cicd-cron",
              className: "w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50",
              value: config.cron,
              onChange: (e) => updateConfig({ cron: e.target.value }),
              placeholder: "0 2 * * *",
              "data-ocid": "cicd.config_cron_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs text-slate-400 cursor-pointer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: config.concurrentJobs,
            onChange: (e) => updateConfig({ concurrentJobs: e.target.checked }),
            className: "accent-cyan-500",
            "data-ocid": "cicd.concurrent_jobs_checkbox"
          }
        ),
        "Allow concurrent jobs"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start gap-0.5 min-w-max", children: stages.map((stage, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PipelineStageBlock, { stage }),
      idx < stages.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center mt-5 mx-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-slate-600" }) })
    ] }, stage.id)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        onClick: handleRun,
        disabled: isRunning,
        className: "w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white py-2 text-xs font-semibold flex items-center gap-2 justify-center disabled:opacity-50",
        "data-ocid": "cicd.run_pipeline_button",
        children: [
          isRunning ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5" }),
          isRunning ? "Running Pipeline..." : "Run Pipeline"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: (isRunning || activeRunLogs.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#080810] border border-cyan-400/10 rounded-md p-2 max-h-48 overflow-auto font-mono text-[10px] text-slate-300", children: [
          activeRunLogs.map((line, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `py-0.5 ${line.includes("✓") ? "text-green-400" : line.includes("FAILED") || line.includes("failed") ? "text-red-400" : line.startsWith("  →") ? "text-slate-500" : "text-slate-300"}`,
              children: line
            },
            `log-${i}-${line.slice(0, 8)}`
          )),
          isRunning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-cyan-400 animate-pulse", children: "▋" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: logsEndRef })
        ] })
      }
    ) })
  ] });
}
function HistoryRunRow({ run }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const triggerColors = {
    push: "bg-blue-500/20 text-blue-400",
    pull_request: "bg-purple-500/20 text-purple-400",
    manual: "bg-orange-500/20 text-orange-400",
    schedule: "bg-green-500/20 text-green-400"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border border-white/5 rounded-md overflow-hidden",
      "data-ocid": `cicd.history.item.${run.runNumber}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setExpanded((s) => !s),
            className: "w-full flex items-center gap-2 px-3 py-2 bg-[#111] hover:bg-white/5 transition-colors text-left",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-slate-500 font-mono w-6", children: [
                "#",
                run.runNumber
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `border-0 text-[9px] px-1.5 py-0 ${triggerColors[run.trigger] ?? "bg-slate-700 text-slate-400"}`,
                  children: run.trigger.replace("_", " ")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-slate-300 flex items-center gap-1 flex-1 min-w-0 truncate", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GitBranch, { className: "w-3 h-3 shrink-0" }),
                run.branch
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-slate-500 font-mono shrink-0", children: [
                run.duration,
                "s"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `border-0 text-[9px] px-1.5 py-0 shrink-0 ${run.status === "success" ? "bg-green-500/20 text-green-400" : run.status === "failed" ? "bg-red-500/20 text-red-400" : run.status === "cancelled" ? "bg-yellow-500/20 text-yellow-400" : "bg-cyan-500/20 text-cyan-400"}`,
                  children: run.status
                }
              ),
              expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 text-slate-500 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 text-slate-500 shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0 },
            animate: { height: "auto" },
            exit: { height: 0 },
            className: "overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#080810] p-2 font-mono text-[10px] text-slate-400 space-y-0.5 max-h-32 overflow-auto", children: run.logs.map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `${log.includes("✓") ? "text-green-400" : log.includes("FAILED") || log.includes("failed") ? "text-red-400" : "text-slate-400"}`,
                children: log
              },
              `rl-${run.id}-${i}`
            )) })
          }
        ) })
      ]
    }
  );
}
function SecretsTab() {
  const { secrets, addSecret, removeSecret } = useCiCdStore();
  const [showValues, setShowValues] = reactExports.useState({});
  const [newKey, setNewKey] = reactExports.useState("");
  const [newVal, setNewVal] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-slate-500", children: [
      "Secrets are encrypted and available as",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-cyan-400", children: "${{ secrets.KEY }}" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: secrets.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-2 py-1.5 bg-[#111] border border-white/5 rounded",
        "data-ocid": "cicd.secret.item",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-3 h-3 text-yellow-500 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cyan-400 text-xs font-mono shrink-0", children: sec.key }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 font-mono text-xs text-slate-500 truncate", children: showValues[sec.key] ? sec.value : "●●●●●●●●" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowValues((s) => ({ ...s, [sec.key]: !s[sec.key] })),
              className: "text-slate-600 hover:text-slate-300 transition-colors",
              "aria-label": showValues[sec.key] ? "Hide" : "Show",
              children: showValues[sec.key] ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-3 h-3" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                removeSecret(sec.key);
                ue.success(`Secret ${sec.key} removed`);
              },
              className: "text-slate-600 hover:text-red-400 transition-colors",
              "aria-label": "Remove secret",
              "data-ocid": "cicd.remove_secret_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
            }
          )
        ]
      },
      sec.key
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
          placeholder: "SECRET_KEY",
          value: newKey,
          onChange: (e) => setNewKey(e.target.value.toUpperCase()),
          "data-ocid": "cicd.new_secret_key_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
          placeholder: "value",
          value: newVal,
          onChange: (e) => setNewVal(e.target.value),
          "data-ocid": "cicd.new_secret_value_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: () => {
            if (!newKey.trim()) return;
            addSecret(newKey.trim(), newVal.trim());
            setNewKey("");
            setNewVal("");
            ue.success("Secret added");
          },
          className: "bg-cyan-700/60 hover:bg-cyan-600/60 text-cyan-300 text-xs px-3 py-1.5 h-auto",
          "data-ocid": "cicd.add_secret_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
        }
      )
    ] })
  ] });
}
function CiCdPanel() {
  const { activeTab, setActiveTab, runHistory } = useCiCdStore();
  const tabs = [
    { id: "pipeline", label: "Pipeline" },
    { id: "history", label: `History (${runHistory.length})` },
    { id: "secrets", label: "Secrets" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full flex flex-col bg-[#0d0d14] text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pt-3 pb-0 border-b border-white/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3 h-3 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-slate-200", children: "CI/CD Pipeline" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3 text-slate-600" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setActiveTab(tab.id),
          className: `px-3 py-1.5 text-[11px] rounded-t transition-colors ${activeTab === tab.id ? "bg-[#111] text-cyan-400 border-t border-x border-white/10" : "text-slate-500 hover:text-slate-300"}`,
          "data-ocid": `cicd.tab_${tab.id}`,
          children: tab.label
        },
        tab.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
      activeTab === "pipeline" && /* @__PURE__ */ jsxRuntimeExports.jsx(PipelineTab, {}),
      activeTab === "history" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        runHistory.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-xs text-slate-600 italic text-center py-8",
            "data-ocid": "cicd.history.empty_state",
            children: "No runs yet — run your pipeline first"
          }
        ),
        runHistory.map((run) => /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryRunRow, { run }, run.id))
      ] }),
      activeTab === "secrets" && /* @__PURE__ */ jsxRuntimeExports.jsx(SecretsTab, {})
    ] }) })
  ] });
}
export {
  CiCdPanel as default
};
