import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type StageStatus =
  | "pending"
  | "running"
  | "success"
  | "failed"
  | "skipped";
export type TriggerType = "push" | "pull_request" | "manual" | "schedule";
export type RunStatus = "success" | "failed" | "running" | "cancelled";

export interface PipelineStep {
  id: string;
  name: string;
  command: string;
  enabled: boolean;
}

export interface PipelineStage {
  id: string;
  name: string;
  icon: string;
  status: StageStatus;
  lastRunTime: number | null;
  duration: number | null;
  steps: PipelineStep[];
  envVars: { key: string; value: string }[];
  timeout: number;
  continueOnError: boolean;
}

export interface PipelineConfig {
  name: string;
  trigger: TriggerType;
  branch: string;
  cron: string;
  concurrentJobs: boolean;
}

export interface RunHistoryEntry {
  id: string;
  runNumber: number;
  trigger: TriggerType;
  branch: string;
  status: RunStatus;
  duration: number;
  timestamp: number;
  logs: string[];
}

export interface CiCdSecret {
  key: string;
  value: string;
}

interface CiCdState {
  stages: PipelineStage[];
  config: PipelineConfig;
  runHistory: RunHistoryEntry[];
  secrets: CiCdSecret[];
  isRunning: boolean;
  activeRunLogs: string[];
  runDuration: number;
  expandedStage: string | null;
  activeTab: "pipeline" | "history" | "secrets";
}

interface CiCdActions {
  setExpandedStage: (id: string | null) => void;
  setActiveTab: (tab: CiCdState["activeTab"]) => void;
  updateStageName: (id: string, name: string) => void;
  updateStageStatus: (id: string, status: StageStatus) => void;
  addStep: (stageId: string) => void;
  updateStep: (
    stageId: string,
    stepId: string,
    partial: Partial<PipelineStep>,
  ) => void;
  removeStep: (stageId: string, stepId: string) => void;
  toggleStep: (stageId: string, stepId: string) => void;
  addStageEnvVar: (stageId: string, key: string, value: string) => void;
  removeStageEnvVar: (stageId: string, key: string) => void;
  updateStageTimeout: (stageId: string, timeout: number) => void;
  updateStageContinueOnError: (stageId: string, val: boolean) => void;
  updateConfig: (partial: Partial<PipelineConfig>) => void;
  runPipeline: () => void;
  addLog: (line: string) => void;
  clearLogs: () => void;
  setRunning: (v: boolean) => void;
  addSecret: (key: string, value: string) => void;
  removeSecret: (key: string) => void;
  applyTemplate: (template: string) => void;
}

const defaultStages: PipelineStage[] = [
  {
    id: "source",
    name: "Source",
    icon: "📦",
    status: "success",
    lastRunTime: Date.now() - 3600000,
    duration: 2,
    steps: [
      {
        id: "s1",
        name: "Checkout code",
        command: "git checkout $BRANCH",
        enabled: true,
      },
      {
        id: "s2",
        name: "Fetch submodules",
        command: "git submodule update --init",
        enabled: false,
      },
    ],
    envVars: [{ key: "BRANCH", value: "main" }],
    timeout: 5,
    continueOnError: false,
  },
  {
    id: "build",
    name: "Build",
    icon: "🔨",
    status: "success",
    lastRunTime: Date.now() - 3580000,
    duration: 45,
    steps: [
      {
        id: "b1",
        name: "Install dependencies",
        command: "npm ci",
        enabled: true,
      },
      {
        id: "b2",
        name: "Compile TypeScript",
        command: "npm run build:ts",
        enabled: true,
      },
      {
        id: "b3",
        name: "Bundle assets",
        command: "npm run build",
        enabled: true,
      },
    ],
    envVars: [{ key: "NODE_ENV", value: "production" }],
    timeout: 15,
    continueOnError: false,
  },
  {
    id: "test",
    name: "Test",
    icon: "🧪",
    status: "success",
    lastRunTime: Date.now() - 3530000,
    duration: 62,
    steps: [
      {
        id: "t1",
        name: "Unit tests",
        command: "npm run test:unit",
        enabled: true,
      },
      {
        id: "t2",
        name: "Integration tests",
        command: "npm run test:integration",
        enabled: true,
      },
      {
        id: "t3",
        name: "E2E tests",
        command: "npx playwright test",
        enabled: false,
      },
    ],
    envVars: [{ key: "TEST_ENV", value: "ci" }],
    timeout: 20,
    continueOnError: false,
  },
  {
    id: "security",
    name: "Security Scan",
    icon: "🔒",
    status: "success",
    lastRunTime: Date.now() - 3460000,
    duration: 18,
    steps: [
      {
        id: "sec1",
        name: "Dependency audit",
        command: "npm audit --audit-level=high",
        enabled: true,
      },
      {
        id: "sec2",
        name: "SAST scan",
        command: "snyk code test",
        enabled: true,
      },
      {
        id: "sec3",
        name: "Container scan",
        command: "trivy image $IMAGE",
        enabled: false,
      },
    ],
    envVars: [{ key: "SNYK_TOKEN", value: "${{ secrets.SNYK_TOKEN }}" }],
    timeout: 10,
    continueOnError: true,
  },
  {
    id: "deploy",
    name: "Deploy",
    icon: "🚀",
    status: "success",
    lastRunTime: Date.now() - 3440000,
    duration: 23,
    steps: [
      {
        id: "d1",
        name: "Build Docker image",
        command: "docker build -t $IMAGE .",
        enabled: true,
      },
      {
        id: "d2",
        name: "Push to registry",
        command: "docker push $IMAGE",
        enabled: true,
      },
      {
        id: "d3",
        name: "Deploy to production",
        command: "kubectl apply -f k8s/",
        enabled: true,
      },
    ],
    envVars: [
      { key: "IMAGE", value: "ghcr.io/void-studio/app" },
      { key: "KUBECONFIG", value: "${{ secrets.KUBECONFIG }}" },
    ],
    timeout: 30,
    continueOnError: false,
  },
  {
    id: "notify",
    name: "Notify",
    icon: "🔔",
    status: "success",
    lastRunTime: Date.now() - 3414000,
    duration: 3,
    steps: [
      {
        id: "n1",
        name: "Slack notification",
        command: "curl -X POST $SLACK_WEBHOOK -d '{...}'",
        enabled: true,
      },
      {
        id: "n2",
        name: "Update status badge",
        command: "./scripts/update-badge.sh",
        enabled: false,
      },
    ],
    envVars: [{ key: "SLACK_WEBHOOK", value: "${{ secrets.SLACK_WEBHOOK }}" }],
    timeout: 5,
    continueOnError: true,
  },
];

const defaultHistory: RunHistoryEntry[] = [
  {
    id: "run-8",
    runNumber: 8,
    trigger: "push",
    branch: "main",
    status: "success",
    duration: 153,
    timestamp: Date.now() - 7200000,
    logs: [
      "[00:00] Pipeline started",
      "[00:02] Source: OK",
      "[00:47] Build: OK",
      "[02:09] Test: OK",
      "[02:27] Security: OK",
      "[02:50] Deploy: OK",
      "[02:53] Notify: OK",
      "[02:33] Pipeline completed successfully",
    ],
  },
  {
    id: "run-7",
    runNumber: 7,
    trigger: "manual",
    branch: "feature/auth",
    status: "failed",
    duration: 98,
    timestamp: Date.now() - 86400000,
    logs: [
      "[00:00] Pipeline started",
      "[00:02] Source: OK",
      "[00:44] Build: OK",
      "[01:38] Test: FAILED",
      "[01:38] 3 tests failed",
      "[01:38] Pipeline failed",
    ],
  },
  {
    id: "run-6",
    runNumber: 6,
    trigger: "push",
    branch: "develop",
    status: "success",
    duration: 162,
    timestamp: Date.now() - 172800000,
    logs: [
      "[00:00] Pipeline started",
      "[00:01] Source: OK",
      "[00:49] Build: OK",
      "[02:11] Test: OK",
      "[02:29] Security: OK",
      "[02:52] Deploy: OK",
      "[02:42] Pipeline completed",
    ],
  },
  {
    id: "run-5",
    runNumber: 5,
    trigger: "pull_request",
    branch: "feature/dashboard",
    status: "success",
    duration: 144,
    timestamp: Date.now() - 259200000,
    logs: [
      "[00:00] Pipeline started (PR)",
      "[00:02] Source: OK",
      "[00:46] Build: OK",
      "[02:04] Test: OK",
      "[02:22] Security: OK",
      "[02:44] Pipeline completed",
    ],
  },
  {
    id: "run-4",
    runNumber: 4,
    trigger: "schedule",
    branch: "main",
    status: "success",
    duration: 158,
    timestamp: Date.now() - 345600000,
    logs: [
      "[00:00] Scheduled pipeline started",
      "[00:02] Source: OK",
      "[00:47] Build: OK",
      "[02:05] Test: OK",
      "[02:24] Security: OK",
      "[02:47] Deploy: OK",
      "[02:38] Pipeline completed",
    ],
  },
];

export const useCiCdStore = create<CiCdState & CiCdActions>()(
  immer(
    persist(
      (set, get) => ({
        stages: defaultStages,
        config: {
          name: "void-studio-ci",
          trigger: "push",
          branch: "main",
          cron: "0 2 * * *",
          concurrentJobs: false,
        },
        runHistory: defaultHistory,
        secrets: [
          { key: "SNYK_TOKEN", value: "snyk-secret-xxxx" },
          { key: "KUBECONFIG", value: "base64-encoded-kubeconfig" },
          {
            key: "SLACK_WEBHOOK",
            value: "https://hooks.slack.com/services/xxx",
          },
          { key: "NPM_TOKEN", value: "npm-token-xxxx" },
        ],
        isRunning: false,
        activeRunLogs: [],
        runDuration: 0,
        expandedStage: null,
        activeTab: "pipeline",

        setExpandedStage: (id) =>
          set((s) => {
            s.expandedStage = s.expandedStage === id ? null : id;
          }),
        setActiveTab: (tab) =>
          set((s) => {
            s.activeTab = tab;
          }),

        updateStageName: (id, name) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === id);
            if (stage) stage.name = name;
          }),

        updateStageStatus: (id, status) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === id);
            if (stage) stage.status = status;
          }),

        addStep: (stageId) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (stage)
              stage.steps.push({
                id: `step-${Date.now()}`,
                name: "New Step",
                command: "echo 'hello'",
                enabled: true,
              });
          }),

        updateStep: (stageId, stepId, partial) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (!stage) return;
            const step = stage.steps.find((st) => st.id === stepId);
            if (step) Object.assign(step, partial);
          }),

        removeStep: (stageId, stepId) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (stage)
              stage.steps = stage.steps.filter((st) => st.id !== stepId);
          }),

        toggleStep: (stageId, stepId) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (!stage) return;
            const step = stage.steps.find((st) => st.id === stepId);
            if (step) step.enabled = !step.enabled;
          }),

        addStageEnvVar: (stageId, key, value) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (stage) stage.envVars.push({ key, value });
          }),

        removeStageEnvVar: (stageId, key) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (stage)
              stage.envVars = stage.envVars.filter((v) => v.key !== key);
          }),

        updateStageTimeout: (stageId, timeout) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (stage) stage.timeout = timeout;
          }),

        updateStageContinueOnError: (stageId, val) =>
          set((s) => {
            const stage = s.stages.find((st) => st.id === stageId);
            if (stage) stage.continueOnError = val;
          }),

        updateConfig: (partial) =>
          set((s) => {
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
            "[CI] Trigger: manual",
          ];

          let delay = 0;
          const addLog = (line: string, d: number) => {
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
            const stageStart = delay + 600 + stageIdx * 3000;
            setTimeout(() => {
              set((s) => {
                const st = s.stages.find((x) => x.id === stage.id);
                if (st) st.status = "running";
                s.activeRunLogs.push(
                  `[${stage.icon}] ${stage.name}: starting...`,
                );
              });

              const stepLogs = [
                "  → Installing packages... OK",
                "  → Running commands... OK",
                `  → ${stage.name} step 1 completed in ${Math.floor(Math.random() * 20) + 5}s`,
                `  → ${stage.name} step 2 completed in ${Math.floor(Math.random() * 15) + 3}s`,
              ];

              for (const [li, line] of stepLogs.entries()) {
                setTimeout(
                  () => {
                    set((s) => {
                      s.activeRunLogs.push(line);
                    });
                  },
                  stageStart + (li + 1) * 500,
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
                    `[${stage.icon}] ${stage.name}: ✓ completed`,
                  );
                });

                if (stageIdx === stages.length - 1) {
                  setTimeout(() => {
                    set((s) => {
                      s.isRunning = false;
                      s.activeRunLogs.push(
                        "[CI] ✓ Pipeline completed successfully",
                      );
                      const run: RunHistoryEntry = {
                        id: `run-${Date.now()}`,
                        runNumber: s.runHistory.length + 1,
                        trigger: "manual",
                        branch: s.config.branch,
                        status: "success",
                        duration: s.runDuration,
                        timestamp: Date.now(),
                        logs: [...s.activeRunLogs],
                      };
                      s.runHistory.unshift(run);
                    });
                  }, 500);
                }
              }, stageStart + 2500);
            }, stageStart);
          }
        },

        addLog: (line) =>
          set((s) => {
            s.activeRunLogs.push(line);
          }),
        clearLogs: () =>
          set((s) => {
            s.activeRunLogs = [];
          }),
        setRunning: (v) =>
          set((s) => {
            s.isRunning = v;
          }),

        addSecret: (key, value) =>
          set((s) => {
            s.secrets.push({ key, value });
          }),

        removeSecret: (key) =>
          set((s) => {
            s.secrets = s.secrets.filter((sec) => sec.key !== key);
          }),

        applyTemplate: (template) =>
          set((s) => {
            const templates: Record<string, Partial<PipelineConfig>> = {
              "nodejs-ci": {
                name: "nodejs-ci",
                trigger: "push",
                branch: "main",
              },
              "react-deploy": {
                name: "react-deploy",
                trigger: "push",
                branch: "main",
              },
              "docker-build": {
                name: "docker-build",
                trigger: "push",
                branch: "main",
              },
              "fullstack-deploy": {
                name: "fullstack-deploy",
                trigger: "push",
                branch: "main",
              },
              "mobile-build": {
                name: "mobile-build",
                trigger: "pull_request",
                branch: "develop",
              },
            };
            const t = templates[template];
            if (t) Object.assign(s.config, t);
          }),
      }),
      { name: "void-studio-cicd", version: 1 },
    ),
  ),
);
