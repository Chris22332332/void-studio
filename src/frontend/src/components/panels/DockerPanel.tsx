import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type ContainerLog,
  type DockerContainer,
  type DockerTab,
  useDockerStore,
} from "@/store/useDockerStore";
import {
  Box,
  ChevronDown,
  Download,
  HardDrive,
  Layers,
  Network,
  Play,
  Plus,
  RefreshCw,
  Search,
  Square,
  Terminal,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Resource usage mini-chart ───────────────────────────────────────────────
function ResourceBar({
  label,
  value,
  color,
}: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-slate-500 w-8 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
      <span className="text-[10px] font-mono text-slate-400 w-8 text-right">
        {value.toFixed(1)}%
      </span>
    </div>
  );
}

function ResourceOverview() {
  const containers = useDockerStore((s) => s.containers);
  const running = containers.filter((c) => c.status === "running");
  const totalCpu = running.reduce((acc, c) => acc + c.cpu, 0);
  const totalMem = running.reduce((acc, c) => acc + c.memory, 0);
  const maxMem = 4096;

  return (
    <div className="bg-[#0f0f1a] border border-white/5 rounded-md p-3 mb-3 space-y-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
          Resource Usage
        </span>
        <span className="text-[10px] text-slate-600">
          {running.length} running
        </span>
      </div>
      <ResourceBar
        label="CPU"
        value={Math.min(totalCpu, 100)}
        color="bg-gradient-to-r from-cyan-500 to-blue-500"
      />
      <ResourceBar
        label="MEM"
        value={(totalMem / maxMem) * 100}
        color="bg-gradient-to-r from-purple-500 to-pink-500"
      />
    </div>
  );
}

// ─── Container status badge ───────────────────────────────────────────────────
function ContainerStatusDot({ status }: { status: DockerContainer["status"] }) {
  const map = {
    running: "bg-green-400 shadow-green-400/50 shadow-sm",
    stopped: "bg-slate-600",
    error: "bg-red-500 shadow-red-500/50 shadow-sm",
    paused: "bg-yellow-500",
  };
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full shrink-0 ${map[status]}`}
    />
  );
}

// ─── New Container modal ──────────────────────────────────────────────────────
function NewContainerModal() {
  const {
    isNewContainerOpen,
    closeNewContainer,
    newContainerImage,
    newContainerName,
    newContainerPort,
    setNewContainerField,
    createContainer,
  } = useDockerStore();

  if (!isNewContainerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#111] border border-white/10 rounded-xl shadow-2xl p-5 w-80"
        data-ocid="docker.new_container.dialog"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-200">
            New Container
          </h3>
          <button
            type="button"
            onClick={closeNewContainer}
            className="text-slate-500 hover:text-slate-300"
            aria-label="Close"
            data-ocid="docker.new_container.close_button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label
              htmlFor="docker-image"
              className="text-[10px] text-slate-500 block mb-1"
            >
              Image
            </label>
            <input
              id="docker-image"
              className="w-full bg-[#0d0d14] border border-white/10 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50"
              value={newContainerImage}
              onChange={(e) => setNewContainerField("image", e.target.value)}
              placeholder="nginx:alpine"
              data-ocid="docker.new_container.image_input"
            />
          </div>
          <div>
            <label
              htmlFor="docker-name"
              className="text-[10px] text-slate-500 block mb-1"
            >
              Name (optional)
            </label>
            <input
              id="docker-name"
              className="w-full bg-[#0d0d14] border border-white/10 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50"
              value={newContainerName}
              onChange={(e) => setNewContainerField("name", e.target.value)}
              placeholder="my-container"
              data-ocid="docker.new_container.name_input"
            />
          </div>
          <div>
            <label
              htmlFor="docker-port"
              className="text-[10px] text-slate-500 block mb-1"
            >
              Port mapping
            </label>
            <input
              id="docker-port"
              className="w-full bg-[#0d0d14] border border-white/10 rounded px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50"
              value={newContainerPort}
              onChange={(e) => setNewContainerField("port", e.target.value)}
              placeholder="80:80"
              data-ocid="docker.new_container.port_input"
            />
          </div>
          <Button
            onClick={() => {
              createContainer(
                newContainerImage,
                newContainerName,
                newContainerPort,
              );
              toast.success(`Container started from ${newContainerImage}`);
            }}
            className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 text-white text-xs py-2"
            data-ocid="docker.new_container.submit_button"
          >
            <Play className="w-3.5 h-3.5 mr-1.5" /> Create & Start
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Containers tab ───────────────────────────────────────────────────────────
function ContainersTab() {
  const {
    containers,
    startContainer,
    stopContainer,
    restartContainer,
    removeContainer,
    pruneContainers,
    openNewContainer,
    setActiveTab,
    setSelectedContainer,
  } = useDockerStore();
  const stoppedCount = containers.filter(
    (c) => c.status === "stopped" || c.status === "error",
  ).length;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Button
          onClick={openNewContainer}
          className="h-7 px-3 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/30 text-[11px]"
          data-ocid="docker.new_container_button"
        >
          <Plus className="w-3.5 h-3.5 mr-1" /> New Container
        </Button>
        <Button
          onClick={() => {
            pruneContainers();
            toast.success("Pruned stopped containers");
          }}
          disabled={stoppedCount === 0}
          className="h-7 px-3 bg-red-600/10 hover:bg-red-600/30 text-red-400 border border-red-500/20 text-[11px] disabled:opacity-40"
          data-ocid="docker.prune_button"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" /> Prune ({stoppedCount})
        </Button>
      </div>

      <div className="space-y-1.5">
        {containers.map((c, idx) => (
          <div
            key={c.id}
            className="bg-[#111] border border-white/5 rounded-md p-2.5 hover:border-white/10 transition-colors"
            data-ocid={`docker.container.item.${idx + 1}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <ContainerStatusDot status={c.status} />
              <span className="text-xs font-semibold text-slate-200 min-w-0 truncate flex-1">
                {c.name}
              </span>
              <span className="text-[10px] font-mono text-slate-500 shrink-0">
                {c.id}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge className="bg-blue-500/10 text-blue-400 border-0 text-[9px] px-1.5">
                {c.image}
              </Badge>
              {c.ports && (
                <Badge className="bg-white/5 text-slate-500 border-0 text-[9px] px-1.5 font-mono">
                  {c.ports}
                </Badge>
              )}
              {c.status === "running" && (
                <>
                  <span className="text-[10px] text-slate-500">
                    CPU:{" "}
                    <span className="text-cyan-400">{c.cpu.toFixed(1)}%</span>
                  </span>
                  <span className="text-[10px] text-slate-500">
                    MEM: <span className="text-purple-400">{c.memory}MB</span>
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1">
              {c.status !== "running" ? (
                <button
                  type="button"
                  onClick={() => {
                    startContainer(c.id);
                    toast.success(`${c.name} started`);
                  }}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-green-500/10 hover:bg-green-500/20 text-green-400 text-[10px] transition-colors"
                  data-ocid={`docker.container.start_button.${idx + 1}`}
                >
                  <Play className="w-2.5 h-2.5" /> Start
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    stopContainer(c.id);
                    toast.success(`${c.name} stopped`);
                  }}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 text-[10px] transition-colors"
                  data-ocid={`docker.container.stop_button.${idx + 1}`}
                >
                  <Square className="w-2.5 h-2.5" /> Stop
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  restartContainer(c.id);
                  toast.success(`${c.name} restarting...`);
                }}
                className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 text-[10px] transition-colors"
                data-ocid={`docker.container.restart_button.${idx + 1}`}
              >
                <RefreshCw className="w-2.5 h-2.5" /> Restart
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedContainer(c.id);
                  setActiveTab("logs");
                }}
                className="flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 text-[10px] transition-colors"
                data-ocid={`docker.container.logs_button.${idx + 1}`}
              >
                <Terminal className="w-2.5 h-2.5" /> Logs
              </button>
              <button
                type="button"
                onClick={() => {
                  removeContainer(c.id);
                  toast.success(`${c.name} removed`);
                }}
                className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded bg-red-500/5 hover:bg-red-500/20 text-red-500 text-[10px] transition-colors"
                data-ocid={`docker.container.delete_button.${idx + 1}`}
              >
                <Trash2 className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Images tab ───────────────────────────────────────────────────────────────
function ImagesTab() {
  const { images, removeImage, pullImage } = useDockerStore();
  const [pullRepo, setPullRepo] = useState("");
  const [pullTag, setPullTag] = useState("latest");

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          className="flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
          placeholder="repository (e.g. nginx)"
          value={pullRepo}
          onChange={(e) => setPullRepo(e.target.value)}
          data-ocid="docker.pull_repo_input"
        />
        <input
          className="w-20 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
          placeholder="tag"
          value={pullTag}
          onChange={(e) => setPullTag(e.target.value)}
          data-ocid="docker.pull_tag_input"
        />
        <Button
          onClick={() => {
            if (!pullRepo.trim()) return;
            pullImage(pullRepo.trim(), pullTag.trim() || "latest");
            toast.success(`Pulling ${pullRepo}:${pullTag}...`);
            setPullRepo("");
            setPullTag("latest");
          }}
          className="h-8 px-3 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/30 text-[11px]"
          data-ocid="docker.pull_image_button"
        >
          <Download className="w-3.5 h-3.5 mr-1" /> Pull
        </Button>
      </div>
      <div className="space-y-1.5">
        {images.map((img, idx) => (
          <div
            key={img.id}
            className="flex items-center gap-2 px-2.5 py-2 bg-[#111] border border-white/5 rounded-md hover:border-white/10 transition-colors"
            data-ocid={`docker.image.item.${idx + 1}`}
          >
            <Layers className="w-4 h-4 text-blue-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-200 font-medium">
                  {img.repository}
                </span>
                <Badge className="bg-slate-700/50 text-slate-400 border-0 text-[9px] px-1.5">
                  {img.tag}
                </Badge>
              </div>
              <div className="text-[10px] text-slate-600 font-mono">
                {img.imageId.slice(0, 19)}
              </div>
            </div>
            <span className="text-[10px] text-slate-500 shrink-0">
              {img.size}
            </span>
            <button
              type="button"
              onClick={() => {
                removeImage(img.id);
                toast.success("Image removed");
              }}
              className="text-slate-600 hover:text-red-400 transition-colors"
              aria-label="Remove image"
              data-ocid={`docker.image.delete_button.${idx + 1}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Logs tab ─────────────────────────────────────────────────────────────────
function LogLevelBadge({ level }: { level: ContainerLog["level"] }) {
  const map = {
    INFO: "text-cyan-400",
    WARN: "text-yellow-400",
    ERROR: "text-red-400",
    DEBUG: "text-slate-500",
  };
  return (
    <span className={`font-bold w-10 shrink-0 ${map[level]}`}>{level}</span>
  );
}

function LogsTab() {
  const {
    containers,
    selectedContainerId,
    containerLogs,
    setSelectedContainer,
  } = useDockerStore();
  const [search, setSearch] = useState("");
  const [follow, setFollow] = useState(true);
  const logsRef = useRef<HTMLDivElement>(null);

  const logs = selectedContainerId
    ? (containerLogs[selectedContainerId] ?? [])
    : [];
  const filtered = search
    ? logs.filter(
        (l) =>
          l.message.toLowerCase().includes(search.toLowerCase()) ||
          l.level.includes(search.toUpperCase()),
      )
    : logs;

  useEffect(() => {
    if (follow && logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  }, [follow]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <select
          className="flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50"
          value={selectedContainerId ?? ""}
          onChange={(e) => setSelectedContainer(e.target.value || null)}
          data-ocid="docker.logs_container_select"
        >
          <option value="">-- Select container --</option>
          {containers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.id})
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={follow}
            onChange={(e) => setFollow(e.target.checked)}
            className="accent-cyan-500"
          />
          Follow
        </label>
      </div>
      <div className="relative">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" />
        <input
          className="w-full bg-[#111] border border-white/10 rounded pl-7 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50"
          placeholder="Filter logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-ocid="docker.logs_search_input"
        />
      </div>
      <div
        ref={logsRef}
        className="bg-[#080810] border border-white/5 rounded-md p-2.5 h-72 overflow-auto font-mono text-[10px] space-y-0.5"
      >
        {!selectedContainerId && (
          <div
            className="text-slate-600 text-center py-8"
            data-ocid="docker.logs.empty_state"
          >
            Select a container to view logs
          </div>
        )}
        {filtered.map((log, i) => (
          <div
            key={`log-${log.timestamp}-${i}`}
            className="flex gap-2 items-start"
          >
            <span className="text-slate-700 shrink-0">{log.timestamp}</span>
            <LogLevelBadge level={log.level} />
            <span
              className={`${
                log.level === "ERROR"
                  ? "text-red-300"
                  : log.level === "WARN"
                    ? "text-yellow-300"
                    : log.level === "DEBUG"
                      ? "text-slate-500"
                      : "text-slate-300"
              }`}
            >
              {log.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Networks tab ─────────────────────────────────────────────────────────────
function NetworksTab() {
  const { networks, removeNetwork } = useDockerStore();
  return (
    <div className="space-y-1.5">
      {networks.map((net, idx) => (
        <div
          key={net.id}
          className="flex items-center gap-2 px-2.5 py-2 bg-[#111] border border-white/5 rounded-md hover:border-white/10 transition-colors"
          data-ocid={`docker.network.item.${idx + 1}`}
        >
          <Network className="w-4 h-4 text-purple-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-xs text-slate-200 font-medium">{net.name}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Badge className="bg-slate-700/50 text-slate-400 border-0 text-[9px] px-1.5">
                {net.driver}
              </Badge>
              <Badge className="bg-slate-700/30 text-slate-500 border-0 text-[9px] px-1.5">
                {net.scope}
              </Badge>
            </div>
          </div>
          <span className="text-[10px] text-slate-500 shrink-0">
            {net.containers} containers
          </span>
          <button
            type="button"
            onClick={() => {
              removeNetwork(net.id);
              toast.success(`Network ${net.name} removed`);
            }}
            className="text-slate-600 hover:text-red-400 transition-colors"
            aria-label="Remove network"
            data-ocid={`docker.network.delete_button.${idx + 1}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── Volumes tab ──────────────────────────────────────────────────────────────
function VolumesTab() {
  const { volumes, removeVolume } = useDockerStore();
  return (
    <div className="space-y-1.5">
      {volumes.map((vol, idx) => (
        <div
          key={vol.id}
          className="bg-[#111] border border-white/5 rounded-md p-2.5 hover:border-white/10 transition-colors"
          data-ocid={`docker.volume.item.${idx + 1}`}
        >
          <div className="flex items-center gap-2 mb-1">
            <HardDrive className="w-4 h-4 text-green-400 shrink-0" />
            <span className="text-xs text-slate-200 font-medium flex-1 min-w-0 truncate">
              {vol.name}
            </span>
            <span className="text-[10px] text-slate-400 font-semibold shrink-0">
              {vol.size}
            </span>
            <button
              type="button"
              onClick={() => {
                removeVolume(vol.id);
                toast.success(`Volume ${vol.name} removed`);
              }}
              className="text-slate-600 hover:text-red-400 transition-colors"
              aria-label="Remove volume"
              data-ocid={`docker.volume.delete_button.${idx + 1}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="text-[10px] text-slate-600 font-mono truncate">
            {vol.mountpoint}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Compose tab ──────────────────────────────────────────────────────────────
function ComposeTab() {
  const {
    composeYaml,
    setComposeYaml,
    runCompose,
    composeRunning,
    composeLogs,
  } = useDockerStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold flex-1">
          docker-compose.yml
        </span>
        <Button
          onClick={() => {
            runCompose("up");
            toast.success("Compose Up started");
          }}
          disabled={composeRunning}
          className="h-7 px-3 bg-green-600/20 hover:bg-green-600/40 text-green-300 border border-green-500/30 text-[11px]"
          data-ocid="docker.compose.up_button"
        >
          <Play className="w-3 h-3 mr-1" /> Up
        </Button>
        <Button
          onClick={() => {
            runCompose("down");
            toast.success("Compose Down started");
          }}
          disabled={composeRunning}
          className="h-7 px-3 bg-red-600/10 hover:bg-red-600/30 text-red-400 border border-red-500/20 text-[11px]"
          data-ocid="docker.compose.down_button"
        >
          <Square className="w-3 h-3 mr-1" /> Down
        </Button>
        <Button
          onClick={() => {
            runCompose("pull");
            toast.success("Pulling images...");
          }}
          disabled={composeRunning}
          className="h-7 px-3 bg-blue-600/10 hover:bg-blue-600/30 text-blue-400 border border-blue-500/20 text-[11px]"
          data-ocid="docker.compose.pull_button"
        >
          <Download className="w-3 h-3 mr-1" /> Pull
        </Button>
      </div>
      <textarea
        className="w-full h-64 bg-[#080810] border border-white/5 rounded-md p-3 font-mono text-[11px] text-cyan-100 focus:outline-none focus:border-cyan-500/30 resize-none leading-relaxed"
        value={composeYaml}
        onChange={(e) => setComposeYaml(e.target.value)}
        spellCheck={false}
        data-ocid="docker.compose.editor"
      />
      <AnimatePresence>
        {(composeRunning || composeLogs.length > 0) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="bg-[#080810] border border-green-500/10 rounded-md p-2.5 font-mono text-[10px] text-slate-300 space-y-0.5 max-h-36 overflow-auto">
              {composeLogs.map((line, i) => (
                <div
                  key={`cl-${line.slice(0, 16)}-${i}`}
                  className={
                    line.startsWith("✓") ? "text-green-400" : "text-slate-400"
                  }
                >
                  {line}
                </div>
              ))}
              {composeRunning && (
                <div className="text-cyan-400 animate-pulse">▋</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main panel ───────────────────────────────────────────────────────────────
const TABS: { id: DockerTab; label: string; icon: React.ElementType }[] = [
  { id: "containers", label: "Containers", icon: Box },
  { id: "images", label: "Images", icon: Layers },
  { id: "logs", label: "Logs", icon: Terminal },
  { id: "networks", label: "Networks", icon: Network },
  { id: "volumes", label: "Volumes", icon: HardDrive },
  { id: "compose", label: "Compose", icon: ChevronDown },
];

export default function DockerPanel() {
  const { activeTab, setActiveTab, containers } = useDockerStore();
  const runningCount = containers.filter((c) => c.status === "running").length;

  return (
    <div className="h-full flex flex-col bg-[#0d0d14] text-sm">
      {/* Header */}
      <div className="px-3 pt-3 pb-0 border-b border-white/5 shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
            <Box className="w-3 h-3 text-white" />
          </div>
          <h2 className="text-xs font-semibold text-slate-200">Docker</h2>
          <Badge className="bg-green-500/20 text-green-400 border-0 text-[9px] px-1.5">
            {runningCount} running
          </Badge>
        </div>
        <div className="flex overflow-x-auto gap-0.5 no-scrollbar">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-[10px] rounded-t whitespace-nowrap transition-colors ${
                activeTab === id
                  ? "bg-[#111] text-cyan-400 border-t border-x border-white/10"
                  : "text-slate-500 hover:text-slate-300"
              }`}
              data-ocid={`docker.tab_${id}`}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-3">
          {activeTab === "containers" && (
            <>
              <ResourceOverview />
              <ContainersTab />
            </>
          )}
          {activeTab === "images" && <ImagesTab />}
          {activeTab === "logs" && <LogsTab />}
          {activeTab === "networks" && <NetworksTab />}
          {activeTab === "volumes" && <VolumesTab />}
          {activeTab === "compose" && <ComposeTab />}
        </div>
      </ScrollArea>

      <NewContainerModal />
    </div>
  );
}
