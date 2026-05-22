import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type PipelineStage,
  type RunHistoryEntry,
  type StageStatus,
  useCiCdStore,
} from "@/store/useCiCdStore";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Eye,
  EyeOff,
  GitBranch,
  KeyRound,
  Loader2,
  Play,
  Plus,
  Settings2,
  Trash2,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const TEMPLATES = [
  { id: "nodejs-ci", label: "Node.js CI" },
  { id: "react-deploy", label: "React Deploy" },
  { id: "docker-build", label: "Docker Build" },
  { id: "fullstack-deploy", label: "Full Stack Deploy" },
  { id: "mobile-build", label: "Mobile Build" },
];

function StatusIcon({ status }: { status: StageStatus }) {
  if (status === "running")
    return <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />;
  if (status === "success")
    return <CheckCircle2 className="w-4 h-4 text-green-400" />;
  if (status === "failed") return <XCircle className="w-4 h-4 text-red-400" />;
  if (status === "skipped")
    return <Circle className="w-4 h-4 text-slate-600" />;
  return <Circle className="w-4 h-4 text-slate-500" />;
}

function StatusBadge({ status }: { status: StageStatus }) {
  const map: Record<StageStatus, string> = {
    pending: "bg-slate-700/50 text-slate-400",
    running: "bg-cyan-400/20 text-cyan-300",
    success: "bg-green-500/20 text-green-400",
    failed: "bg-red-500/20 text-red-400",
    skipped: "bg-slate-700/30 text-slate-600",
  };
  return (
    <Badge
      className={`border-0 text-[9px] px-1.5 py-0 font-mono ${map[status]}`}
    >
      {status.toUpperCase()}
    </Badge>
  );
}

function StageDrawer({ stage }: { stage: PipelineStage }) {
  const {
    addStep,
    updateStep,
    removeStep,
    toggleStep,
    addStageEnvVar,
    removeStageEnvVar,
    updateStageTimeout,
    updateStageContinueOnError,
  } = useCiCdStore();
  const [newEnvKey, setNewEnvKey] = useState("");
  const [newEnvVal, setNewEnvVal] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="bg-[#0a0a12] border border-white/5 rounded-b-md p-3 space-y-4">
        {/* Steps */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              Steps
            </span>
            <button
              type="button"
              onClick={() => addStep(stage.id)}
              className="flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors"
              data-ocid={`cicd.stage_${stage.id}.add_step_button`}
            >
              <Plus className="w-3 h-3" /> Add Step
            </button>
          </div>
          <div className="space-y-1.5">
            {stage.steps.map((step) => (
              <div
                key={step.id}
                className="flex items-start gap-2 p-2 bg-[#111] border border-white/5 rounded"
              >
                <input
                  type="checkbox"
                  checked={step.enabled}
                  onChange={() => toggleStep(stage.id, step.id)}
                  className="mt-0.5 accent-cyan-500 shrink-0"
                  aria-label={`Enable ${step.name}`}
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <input
                    className="w-full bg-transparent text-xs text-slate-200 font-medium border-b border-transparent focus:border-white/20 focus:outline-none placeholder:text-slate-600"
                    value={step.name}
                    onChange={(e) =>
                      updateStep(stage.id, step.id, { name: e.target.value })
                    }
                    placeholder="Step name"
                  />
                  <input
                    className="w-full bg-transparent text-[11px] font-mono text-slate-400 border-b border-transparent focus:border-white/20 focus:outline-none placeholder:text-slate-600"
                    value={step.command}
                    onChange={(e) =>
                      updateStep(stage.id, step.id, { command: e.target.value })
                    }
                    placeholder="$ command"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeStep(stage.id, step.id)}
                  className="p-0.5 rounded hover:bg-white/10 text-slate-600 hover:text-red-400 transition-colors shrink-0"
                  aria-label="Remove step"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Env Vars */}
        <div>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block mb-2">
            Environment Variables
          </span>
          <div className="space-y-1 mb-2">
            {stage.envVars.map((ev) => (
              <div
                key={ev.key}
                className="flex items-center gap-2 px-2 py-1 bg-[#111] border border-white/5 rounded"
              >
                <span className="text-cyan-400 text-[11px] font-mono shrink-0">
                  {ev.key}
                </span>
                <span className="text-slate-400 text-[11px] font-mono flex-1 truncate">
                  {ev.value}
                </span>
                <button
                  type="button"
                  onClick={() => removeStageEnvVar(stage.id, ev.key)}
                  className="text-slate-600 hover:text-red-400 transition-colors"
                  aria-label={`Remove ${ev.key}`}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-1">
            <input
              className="flex-1 bg-[#111] border border-white/10 rounded px-2 py-1 text-[11px] text-slate-200 font-mono placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
              placeholder="KEY"
              value={newEnvKey}
              onChange={(e) => setNewEnvKey(e.target.value)}
            />
            <input
              className="flex-1 bg-[#111] border border-white/10 rounded px-2 py-1 text-[11px] text-slate-200 font-mono placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
              placeholder="value"
              value={newEnvVal}
              onChange={(e) => setNewEnvVal(e.target.value)}
            />
            <button
              type="button"
              onClick={() => {
                if (newEnvKey.trim()) {
                  addStageEnvVar(stage.id, newEnvKey.trim(), newEnvVal.trim());
                  setNewEnvKey("");
                  setNewEnvVal("");
                }
              }}
              className="px-2 py-1 bg-cyan-700/50 hover:bg-cyan-600/50 text-cyan-300 rounded text-[11px] transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        {/* Settings row */}
        <div className="flex items-center gap-4 flex-wrap">
          <label className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Clock className="w-3 h-3" />
            Timeout:
            <input
              type="number"
              min={1}
              max={120}
              value={stage.timeout}
              onChange={(e) =>
                updateStageTimeout(stage.id, Number(e.target.value))
              }
              className="w-10 bg-[#111] border border-white/10 rounded px-1 py-0.5 text-[11px] text-slate-200 focus:outline-none focus:border-cyan-500/50"
            />
            <span className="text-slate-600">min</span>
          </label>
          <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={stage.continueOnError}
              onChange={(e) =>
                updateStageContinueOnError(stage.id, e.target.checked)
              }
              className="accent-cyan-500"
            />
            Continue on error
          </label>
        </div>
      </div>
    </motion.div>
  );
}

function PipelineStageBlock({ stage }: { stage: PipelineStage }) {
  const { expandedStage, setExpandedStage, updateStageName } = useCiCdStore();
  const isExpanded = expandedStage === stage.id;

  return (
    <div className="min-w-[140px] max-w-[160px] shrink-0">
      <button
        type="button"
        onClick={() => setExpandedStage(stage.id)}
        className={`w-full p-3 rounded-t-md border transition-all duration-200 text-left ${
          isExpanded
            ? "bg-[#0f0f1e] border-cyan-400/30 border-b-transparent"
            : "bg-[#111] border-white/10 rounded-md hover:border-white/20"
        }`}
        data-ocid={`cicd.stage_${stage.id}.toggle_button`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg">{stage.icon}</span>
          <StatusIcon status={stage.status} />
        </div>
        <input
          className="w-full bg-transparent text-xs font-semibold text-slate-200 focus:outline-none focus:border-b focus:border-cyan-500/50 mb-1"
          value={stage.name}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => updateStageName(stage.id, e.target.value)}
        />
        <StatusBadge status={stage.status} />
        {stage.lastRunTime && (
          <div className="text-[9px] text-slate-600 mt-1 font-mono">
            {stage.duration}s ago
          </div>
        )}
      </button>
      <AnimatePresence>
        {isExpanded && <StageDrawer stage={stage} />}
      </AnimatePresence>
    </div>
  );
}

function PipelineTab() {
  const {
    stages,
    config,
    updateConfig,
    runPipeline,
    applyTemplate,
    isRunning,
    activeRunLogs,
  } = useCiCdStore();
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [showTemplate, setShowTemplate] = useState(false);

  const handleRun = () => {
    runPipeline();
    toast.success("Pipeline started!");
  };

  return (
    <div className="space-y-4">
      {/* Config */}
      <div className="bg-[#111] border border-white/5 rounded-md p-3 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
            Pipeline Config
          </h3>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowTemplate((s) => !s)}
              className="flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 transition-colors"
              data-ocid="cicd.template_button"
            >
              <Settings2 className="w-3 h-3" /> Templates
            </button>
            <AnimatePresence>
              {showTemplate && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute right-0 top-5 z-10 bg-[#1a1a2e] border border-white/10 rounded-md shadow-xl min-w-[150px]"
                >
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        applyTemplate(t.id);
                        setShowTemplate(false);
                        toast.success(`Template "${t.label}" applied`);
                      }}
                      className="block w-full text-left px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                    >
                      {t.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="cicd-name"
              className="text-[10px] text-slate-500 block mb-0.5"
            >
              Name
            </label>
            <input
              id="cicd-name"
              className="w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50"
              value={config.name}
              onChange={(e) => updateConfig({ name: e.target.value })}
              data-ocid="cicd.config_name_input"
            />
          </div>
          <div>
            <label
              htmlFor="cicd-branch"
              className="text-[10px] text-slate-500 block mb-0.5"
            >
              Branch
            </label>
            <input
              id="cicd-branch"
              className="w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50"
              value={config.branch}
              onChange={(e) => updateConfig({ branch: e.target.value })}
              data-ocid="cicd.config_branch_input"
            />
          </div>
          <div>
            <label
              htmlFor="cicd-trigger"
              className="text-[10px] text-slate-500 block mb-0.5"
            >
              Trigger
            </label>
            <select
              id="cicd-trigger"
              className="w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50"
              value={config.trigger}
              onChange={(e) =>
                updateConfig({
                  trigger: e.target.value as typeof config.trigger,
                })
              }
              data-ocid="cicd.config_trigger_select"
            >
              <option value="push">Push</option>
              <option value="pull_request">Pull Request</option>
              <option value="manual">Manual</option>
              <option value="schedule">Schedule</option>
            </select>
          </div>
          {config.trigger === "schedule" && (
            <div>
              <label
                htmlFor="cicd-cron"
                className="text-[10px] text-slate-500 block mb-0.5"
              >
                Cron
              </label>
              <input
                id="cicd-cron"
                className="w-full bg-[#0d0d14] border border-white/10 rounded px-2 py-1 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
                value={config.cron}
                onChange={(e) => updateConfig({ cron: e.target.value })}
                placeholder="0 2 * * *"
                data-ocid="cicd.config_cron_input"
              />
            </div>
          )}
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
          <input
            type="checkbox"
            checked={config.concurrentJobs}
            onChange={(e) => updateConfig({ concurrentJobs: e.target.checked })}
            className="accent-cyan-500"
            data-ocid="cicd.concurrent_jobs_checkbox"
          />
          Allow concurrent jobs
        </label>
      </div>

      {/* Stage blocks */}
      <div className="overflow-x-auto pb-2">
        <div className="flex items-start gap-0.5 min-w-max">
          {stages.map((stage, idx) => (
            <div key={stage.id} className="flex items-start gap-0.5">
              <PipelineStageBlock stage={stage} />
              {idx < stages.length - 1 && (
                <div className="flex items-center mt-5 mx-1">
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Run button */}
      <Button
        onClick={handleRun}
        disabled={isRunning}
        className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white py-2 text-xs font-semibold flex items-center gap-2 justify-center disabled:opacity-50"
        data-ocid="cicd.run_pipeline_button"
      >
        {isRunning ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <Play className="w-3.5 h-3.5" />
        )}
        {isRunning ? "Running Pipeline..." : "Run Pipeline"}
      </Button>

      {/* Live log output */}
      <AnimatePresence>
        {(isRunning || activeRunLogs.length > 0) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="bg-[#080810] border border-cyan-400/10 rounded-md p-2 max-h-48 overflow-auto font-mono text-[10px] text-slate-300">
              {activeRunLogs.map((line, i) => (
                <div
                  key={`log-${i}-${line.slice(0, 8)}`}
                  className={`py-0.5 ${
                    line.includes("✓")
                      ? "text-green-400"
                      : line.includes("FAILED") || line.includes("failed")
                        ? "text-red-400"
                        : line.startsWith("  →")
                          ? "text-slate-500"
                          : "text-slate-300"
                  }`}
                >
                  {line}
                </div>
              ))}
              {isRunning && (
                <div className="text-cyan-400 animate-pulse">▋</div>
              )}
              <div ref={logsEndRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HistoryRunRow({ run }: { run: RunHistoryEntry }) {
  const [expanded, setExpanded] = useState(false);
  const triggerColors: Record<string, string> = {
    push: "bg-blue-500/20 text-blue-400",
    pull_request: "bg-purple-500/20 text-purple-400",
    manual: "bg-orange-500/20 text-orange-400",
    schedule: "bg-green-500/20 text-green-400",
  };
  return (
    <div
      className="border border-white/5 rounded-md overflow-hidden"
      data-ocid={`cicd.history.item.${run.runNumber}`}
    >
      <button
        type="button"
        onClick={() => setExpanded((s) => !s)}
        className="w-full flex items-center gap-2 px-3 py-2 bg-[#111] hover:bg-white/5 transition-colors text-left"
      >
        <span className="text-[10px] text-slate-500 font-mono w-6">
          #{run.runNumber}
        </span>
        <Badge
          className={`border-0 text-[9px] px-1.5 py-0 ${triggerColors[run.trigger] ?? "bg-slate-700 text-slate-400"}`}
        >
          {run.trigger.replace("_", " ")}
        </Badge>
        <span className="text-xs text-slate-300 flex items-center gap-1 flex-1 min-w-0 truncate">
          <GitBranch className="w-3 h-3 shrink-0" />
          {run.branch}
        </span>
        <span className="text-[10px] text-slate-500 font-mono shrink-0">
          {run.duration}s
        </span>
        <Badge
          className={`border-0 text-[9px] px-1.5 py-0 shrink-0 ${
            run.status === "success"
              ? "bg-green-500/20 text-green-400"
              : run.status === "failed"
                ? "bg-red-500/20 text-red-400"
                : run.status === "cancelled"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-cyan-500/20 text-cyan-400"
          }`}
        >
          {run.status}
        </Badge>
        {expanded ? (
          <ChevronDown className="w-3 h-3 text-slate-500 shrink-0" />
        ) : (
          <ChevronRight className="w-3 h-3 text-slate-500 shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-[#080810] p-2 font-mono text-[10px] text-slate-400 space-y-0.5 max-h-32 overflow-auto">
              {run.logs.map((log, i) => (
                <div
                  key={`rl-${run.id}-${i}`}
                  className={`${
                    log.includes("✓")
                      ? "text-green-400"
                      : log.includes("FAILED") || log.includes("failed")
                        ? "text-red-400"
                        : "text-slate-400"
                  }`}
                >
                  {log}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SecretsTab() {
  const { secrets, addSecret, removeSecret } = useCiCdStore();
  const [showValues, setShowValues] = useState<Record<string, boolean>>({});
  const [newKey, setNewKey] = useState("");
  const [newVal, setNewVal] = useState("");

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-slate-500">
          Secrets are encrypted and available as{" "}
          <code className="text-cyan-400">
            $&#123;&#123; secrets.KEY &#125;&#125;
          </code>
        </p>
      </div>
      <div className="space-y-1.5">
        {secrets.map((sec) => (
          <div
            key={sec.key}
            className="flex items-center gap-2 px-2 py-1.5 bg-[#111] border border-white/5 rounded"
            data-ocid="cicd.secret.item"
          >
            <KeyRound className="w-3 h-3 text-yellow-500 shrink-0" />
            <span className="text-cyan-400 text-xs font-mono shrink-0">
              {sec.key}
            </span>
            <span className="flex-1 font-mono text-xs text-slate-500 truncate">
              {showValues[sec.key] ? sec.value : "●●●●●●●●"}
            </span>
            <button
              type="button"
              onClick={() =>
                setShowValues((s) => ({ ...s, [sec.key]: !s[sec.key] }))
              }
              className="text-slate-600 hover:text-slate-300 transition-colors"
              aria-label={showValues[sec.key] ? "Hide" : "Show"}
            >
              {showValues[sec.key] ? (
                <EyeOff className="w-3 h-3" />
              ) : (
                <Eye className="w-3 h-3" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                removeSecret(sec.key);
                toast.success(`Secret ${sec.key} removed`);
              }}
              className="text-slate-600 hover:text-red-400 transition-colors"
              aria-label="Remove secret"
              data-ocid="cicd.remove_secret_button"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-1">
        <input
          className="flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
          placeholder="SECRET_KEY"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value.toUpperCase())}
          data-ocid="cicd.new_secret_key_input"
        />
        <input
          className="flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
          placeholder="value"
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
          data-ocid="cicd.new_secret_value_input"
        />
        <Button
          onClick={() => {
            if (!newKey.trim()) return;
            addSecret(newKey.trim(), newVal.trim());
            setNewKey("");
            setNewVal("");
            toast.success("Secret added");
          }}
          className="bg-cyan-700/60 hover:bg-cyan-600/60 text-cyan-300 text-xs px-3 py-1.5 h-auto"
          data-ocid="cicd.add_secret_button"
        >
          <Plus className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
}

export default function CiCdPanel() {
  const { activeTab, setActiveTab, runHistory } = useCiCdStore();

  const tabs = [
    { id: "pipeline" as const, label: "Pipeline" },
    { id: "history" as const, label: `History (${runHistory.length})` },
    { id: "secrets" as const, label: "Secrets" },
  ];

  return (
    <div className="h-full flex flex-col bg-[#0d0d14] text-sm">
      {/* Header */}
      <div className="px-3 pt-3 pb-0 border-b border-white/5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <Play className="w-3 h-3 text-white" />
          </div>
          <h2 className="text-xs font-semibold text-slate-200">
            CI/CD Pipeline
          </h2>
          <AlertCircle className="w-3 h-3 text-slate-600" />
        </div>
        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-[11px] rounded-t transition-colors ${
                activeTab === tab.id
                  ? "bg-[#111] text-cyan-400 border-t border-x border-white/10"
                  : "text-slate-500 hover:text-slate-300"
              }`}
              data-ocid={`cicd.tab_${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-3">
          {activeTab === "pipeline" && <PipelineTab />}
          {activeTab === "history" && (
            <div className="space-y-2">
              {runHistory.length === 0 && (
                <div
                  className="text-xs text-slate-600 italic text-center py-8"
                  data-ocid="cicd.history.empty_state"
                >
                  No runs yet — run your pipeline first
                </div>
              )}
              {runHistory.map((run) => (
                <HistoryRunRow key={run.id} run={run} />
              ))}
            </div>
          )}
          {activeTab === "secrets" && <SecretsTab />}
        </div>
      </ScrollArea>
    </div>
  );
}
