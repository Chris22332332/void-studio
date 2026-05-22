import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  type NetworkRequest,
  usePerformanceStore,
} from "@/store/usePerformanceStore";
import type {
  LighthouseScore,
  Recommendation,
  WebVital,
} from "@/store/usePerformanceStore";
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Zap,
} from "lucide-react";
import React, { useEffect, useRef } from "react";

const SCORE_COLOR = (s: number) =>
  s >= 90 ? "text-green-400" : s >= 50 ? "text-yellow-400" : "text-red-400";
const SCORE_BG = (s: number) =>
  s >= 90 ? "#22c55e" : s >= 50 ? "#eab308" : "#ef4444";
const VITAL_BADGE = (score: WebVital["score"]) =>
  score === "good"
    ? "border-green-500/40 text-green-400 bg-green-500/10"
    : score === "needs-improvement"
      ? "border-yellow-500/40 text-yellow-400 bg-yellow-500/10"
      : "border-red-500/40 text-red-400 bg-red-500/10";
const IMPACT_STYLES: Record<string, string> = {
  high: "border-red-500/40 text-red-400 bg-red-500/10",
  medium: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  low: "border-blue-500/40 text-blue-400 bg-blue-500/10",
};

function CircleGauge({ score, label }: { score: number; label: string }) {
  const radius = 28;
  const circ = 2 * Math.PI * radius;
  const dash = (score / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative h-16 w-16">
        <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90">
          <title>Performance score</title>
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            strokeWidth="6"
            stroke="#1a1a2e"
          />
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            strokeWidth="6"
            stroke={SCORE_BG(score)}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 0.8s ease" }}
          />
        </svg>
        <span
          className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${SCORE_COLOR(score)}`}
        >
          {Math.round(score)}
        </span>
      </div>
      <span className="text-center text-[10px] text-muted-foreground leading-tight">
        {label}
      </span>
    </div>
  );
}

function VitalsGrid({ vitals }: { vitals: WebVital[] }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {vitals.map((v) => (
        <div
          key={v.label}
          className="rounded-lg border border-border bg-[#0a0a12] px-3 py-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-muted-foreground">
              {v.label}
            </span>
            <span
              className={`rounded border px-1 text-[9px] ${VITAL_BADGE(v.score)}`}
            >
              {v.score.replace("-", " ")}
            </span>
          </div>
          <div className="mt-1 text-lg font-bold tabular-nums text-foreground">
            {v.value}
            {v.unit}
          </div>
        </div>
      ))}
    </div>
  );
}

function BundleBar({
  chunks,
}: { chunks: { name: string; size: number; gzip: number; color: string }[] }) {
  const total = chunks.reduce((s, c) => s + c.size, 0);
  return (
    <div className="space-y-3">
      <div className="flex h-6 w-full overflow-hidden rounded-full border border-border">
        {chunks.map((c) => (
          <div
            key={c.name}
            title={`${c.name}: ${c.size} KB`}
            style={{ width: `${(c.size / total) * 100}%`, background: c.color }}
            className="transition-all duration-700"
          />
        ))}
      </div>
      <div className="space-y-1.5">
        {chunks.map((c) => (
          <div key={c.name} className="flex items-center gap-3">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ background: c.color }}
            />
            <span className="w-16 text-xs font-mono text-foreground">
              {c.name}
            </span>
            <div className="flex-1 overflow-hidden rounded-full bg-[#0a0a12] h-1.5">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(c.size / total) * 100}%`,
                  background: c.color,
                }}
              />
            </div>
            <span className="w-16 text-right text-xs font-mono text-muted-foreground">
              {c.size} KB
            </span>
            <span className="w-20 text-right text-[10px] text-muted-foreground/60">
              gz: {c.gzip} KB
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-md border border-border bg-[#0a0a12] px-3 py-2 text-xs">
        <span className="text-muted-foreground">Total bundle</span>
        <span className="font-mono font-bold">{total.toFixed(0)} KB</span>
        <span className="text-muted-foreground">
          gzip: {chunks.reduce((s, c) => s + c.gzip, 0).toFixed(0)} KB
        </span>
      </div>
    </div>
  );
}

function NetworkWaterfall({ requests }: { requests: NetworkRequest[] }) {
  const maxEnd = Math.max(...requests.map((r) => r.startTime + r.duration));
  const TYPE_COLORS_NET: Record<string, string> = {
    document: "#06b6d4",
    script: "#a855f7",
    stylesheet: "#22c55e",
    fetch: "#f59e0b",
    image: "#ec4899",
  };
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-3 border-b border-border pb-2 text-[10px] text-muted-foreground">
        <span className="w-48">URL</span>
        <span className="w-16">Type</span>
        <span className="w-12">Size</span>
        <span className="flex-1">Timeline</span>
        <span className="w-16 text-right">Duration</span>
      </div>
      {requests.map((r, i) => (
        <div
          key={`req-${r.url}-${i}`}
          className="flex items-center gap-3 rounded py-1 hover:bg-white/[0.02]"
        >
          <span className="w-48 truncate font-mono text-[10px]">{r.url}</span>
          <span className="w-16">
            <Badge
              variant="outline"
              style={{
                borderColor: `${TYPE_COLORS_NET[r.type]}60`,
                color: TYPE_COLORS_NET[r.type],
              }}
              className="text-[9px] px-1"
            >
              {r.type}
            </Badge>
          </span>
          <span className="w-12 font-mono text-[10px] text-muted-foreground">
            {r.size < 10 ? r.size.toFixed(1) : Math.round(r.size)}KB
          </span>
          <div className="flex-1 relative h-3 rounded overflow-hidden bg-[#0a0a12]">
            <div
              className="absolute h-full rounded"
              style={{
                left: `${(r.startTime / maxEnd) * 100}%`,
                width: `${Math.max((r.duration / maxEnd) * 100, 2)}%`,
                background: TYPE_COLORS_NET[r.type] ?? "#06b6d4",
                opacity: 0.8,
              }}
            />
          </div>
          <span className="w-16 text-right font-mono text-[10px] text-muted-foreground">
            {r.duration}ms
          </span>
        </div>
      ))}
    </div>
  );
}

function RecommendationsList({ recs }: { recs: Recommendation[] }) {
  return (
    <div className="space-y-2">
      {recs.map((r) => (
        <div
          key={r.id}
          className="flex items-start gap-3 rounded-lg border border-border bg-[#0a0a12] p-3"
        >
          {r.impact === "high" ? (
            <AlertTriangle size={14} className="mt-0.5 shrink-0 text-red-400" />
          ) : r.impact === "medium" ? (
            <Zap size={14} className="mt-0.5 shrink-0 text-yellow-400" />
          ) : (
            <CheckCircle size={14} className="mt-0.5 shrink-0 text-blue-400" />
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold">{r.title}</span>
              <span
                className={`rounded border px-1.5 py-0.5 text-[9px] ${IMPACT_STYLES[r.impact]}`}
              >
                {r.impact}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {r.description}
            </p>
          </div>
          <span className="shrink-0 rounded bg-green-500/10 px-2 py-0.5 text-[10px] font-mono text-green-400">
            {r.savings}
          </span>
        </div>
      ))}
    </div>
  );
}

function MemoryChart() {
  const points = Array.from({ length: 20 }, (_, i) => ({
    x: i,
    heapUsed: 120 + Math.sin(i * 0.5) * 30 + Math.random() * 20,
    heapTotal: 180 + Math.cos(i * 0.3) * 15,
  }));
  const w = 400;
  const h = 80;
  const maxVal = 220;
  const toPath = (arr: number[]) =>
    arr
      .map(
        (v, i) =>
          `${i === 0 ? "M" : "L"} ${(i / (arr.length - 1)) * w} ${h - (v / maxVal) * h}`,
      )
      .join(" ");
  return (
    <div className="rounded-lg border border-border bg-[#0a0a12] p-4">
      <div className="mb-3 flex items-center gap-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Heap Used
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-purple-400" />
          Heap Total
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        preserveAspectRatio="none"
        style={{ height: 80 }}
      >
        <title>Memory usage chart</title>
        <path
          d={toPath(points.map((p) => p.heapTotal))}
          fill="none"
          stroke="#a855f7"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <path
          d={toPath(points.map((p) => p.heapUsed))}
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
        />
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
        <span>0s</span>
        <span>10s</span>
        <span>20s</span>
      </div>
    </div>
  );
}

const PERF_TABS = [
  "overview",
  "bundle",
  "network",
  "memory",
  "recommendations",
] as const;

export function PerformancePanel() {
  const {
    vitals,
    lighthouse,
    bundles,
    network,
    recommendations,
    analyzing,
    activeTab,
    reAnalyze,
    setActiveTab,
  } = usePerformanceStore();
  return (
    <div className="flex h-full flex-col bg-[#0d0d14]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Activity size={14} className="text-cyan-400" />
        <span className="text-sm font-semibold">Performance</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="performance.reanalyze_button"
          onClick={reAnalyze}
          disabled={analyzing}
          className="ml-auto h-6 gap-1 text-xs"
        >
          <RefreshCw size={11} className={analyzing ? "animate-spin" : ""} />
          {analyzing ? "Analyzing..." : "Re-analyze"}
        </Button>
      </div>
      <div className="flex border-b border-border overflow-x-auto">
        {PERF_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            data-ocid={`performance.${tab}_tab`}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-3 py-2 text-xs capitalize transition-colors border-b-2 ${
              activeTab === tab
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {activeTab === "overview" && (
            <>
              <div>
                <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Web Vitals
                </h3>
                <VitalsGrid vitals={vitals} />
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Lighthouse Scores
                </h3>
                <div className="flex justify-around rounded-lg border border-border bg-[#0a0a12] py-6">
                  {lighthouse.map((l: LighthouseScore) => (
                    <CircleGauge
                      key={l.category}
                      score={l.score}
                      label={l.category}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
          {activeTab === "bundle" && (
            <div>
              <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Bundle Analysis
              </h3>
              <BundleBar chunks={bundles} />
            </div>
          )}
          {activeTab === "network" && (
            <div>
              <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Network Waterfall
              </h3>
              <NetworkWaterfall requests={network} />
            </div>
          )}
          {activeTab === "memory" && (
            <div>
              <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Memory Usage
              </h3>
              <MemoryChart />
            </div>
          )}
          {activeTab === "recommendations" && (
            <div>
              <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Recommendations
              </h3>
              <RecommendationsList recs={recommendations} />
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

export default PerformancePanel;
