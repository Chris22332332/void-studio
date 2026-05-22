import { c as createLucideIcon, t as create, w as persist, v as immer, j as jsxRuntimeExports, ab as Activity } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { R as RefreshCw } from "./refresh-cw-Do_3KYVt.js";
import { Z as Zap } from "./zap-IOXj0DOo.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const randomize = (base, variance) => Math.round((base + (Math.random() - 0.5) * variance) * 10) / 10;
const genVitals = () => [
  { label: "FCP", value: randomize(1.2, 0.6), unit: "s", score: "good" },
  { label: "LCP", value: randomize(2.1, 1), unit: "s", score: "good" },
  {
    label: "TTI",
    value: randomize(2.8, 1.2),
    unit: "s",
    score: "needs-improvement"
  },
  {
    label: "TBT",
    value: randomize(180, 100),
    unit: "ms",
    score: "needs-improvement"
  },
  { label: "CLS", value: randomize(0.04, 0.03), unit: "", score: "good" },
  {
    label: "Speed Index",
    value: randomize(1.8, 0.8),
    unit: "s",
    score: "good"
  }
];
const genLighthouse = () => [
  { category: "Performance", score: randomize(78, 12) },
  { category: "Accessibility", score: randomize(91, 8) },
  { category: "Best Practices", score: randomize(85, 10) },
  { category: "SEO", score: randomize(95, 6) }
];
const genBundles = () => [
  {
    name: "vendor",
    size: randomize(412, 30),
    gzip: randomize(128, 10),
    color: "#06b6d4"
  },
  {
    name: "app",
    size: randomize(186, 20),
    gzip: randomize(58, 6),
    color: "#a855f7"
  },
  {
    name: "styles",
    size: randomize(42, 8),
    gzip: randomize(12, 2),
    color: "#22c55e"
  },
  {
    name: "assets",
    size: randomize(95, 15),
    gzip: randomize(91, 10),
    color: "#f59e0b"
  }
];
const genNetwork = () => [
  {
    url: "/index.html",
    type: "document",
    size: 3.2,
    duration: 12,
    status: 200,
    startTime: 0
  },
  {
    url: "/assets/vendor.js",
    type: "script",
    size: 412,
    duration: 340,
    status: 200,
    startTime: 14
  },
  {
    url: "/assets/app.js",
    type: "script",
    size: 186,
    duration: 180,
    status: 200,
    startTime: 16
  },
  {
    url: "/assets/styles.css",
    type: "stylesheet",
    size: 42,
    duration: 45,
    status: 200,
    startTime: 16
  },
  {
    url: "/api/user",
    type: "fetch",
    size: 1.8,
    duration: 95,
    status: 200,
    startTime: 400
  },
  {
    url: "/api/data",
    type: "fetch",
    size: 12.4,
    duration: 210,
    status: 200,
    startTime: 420
  },
  {
    url: "/assets/hero.webp",
    type: "image",
    size: 85,
    duration: 120,
    status: 200,
    startTime: 200
  }
];
const recommendations = [
  {
    id: "r1",
    title: "Enable gzip/brotli compression",
    description: "Compress text assets to reduce transfer size by 60–80%.",
    savings: "~280 KB",
    impact: "high"
  },
  {
    id: "r2",
    title: "Lazy load below-fold images",
    description: "Add loading=lazy to images not in the initial viewport.",
    savings: "~85 KB initial",
    impact: "high"
  },
  {
    id: "r3",
    title: "Remove unused CSS",
    description: "PurgeCSS detected 68% of your stylesheet is unused.",
    savings: "~28 KB",
    impact: "medium"
  },
  {
    id: "r4",
    title: "Split vendor bundle",
    description: "Code-split heavy libraries to improve cache efficiency.",
    savings: "Faster re-loads",
    impact: "medium"
  },
  {
    id: "r5",
    title: "Add resource hints (preconnect)",
    description: "Add preconnect for 3rd-party origins to cut DNS lookup time.",
    savings: "~120 ms",
    impact: "low"
  },
  {
    id: "r6",
    title: "Use WebP/AVIF images",
    description: "Convert PNG/JPEG assets to modern formats.",
    savings: "~40% image size",
    impact: "medium"
  }
];
const usePerformanceStore = create()(
  persist(
    immer((set) => ({
      vitals: genVitals(),
      lighthouse: genLighthouse(),
      bundles: genBundles(),
      network: genNetwork(),
      recommendations,
      analyzing: false,
      activeTab: "overview",
      reAnalyze: () => {
        set((s) => {
          s.analyzing = true;
        });
        setTimeout(() => {
          set((s) => {
            s.vitals = genVitals();
            s.lighthouse = genLighthouse();
            s.bundles = genBundles();
            s.analyzing = false;
          });
        }, 1800);
      },
      setActiveTab: (tab) => set((s) => {
        s.activeTab = tab;
      })
    })),
    { name: "void-performance" }
  )
);
const SCORE_COLOR = (s) => s >= 90 ? "text-green-400" : s >= 50 ? "text-yellow-400" : "text-red-400";
const SCORE_BG = (s) => s >= 90 ? "#22c55e" : s >= 50 ? "#eab308" : "#ef4444";
const VITAL_BADGE = (score) => score === "good" ? "border-green-500/40 text-green-400 bg-green-500/10" : score === "needs-improvement" ? "border-yellow-500/40 text-yellow-400 bg-yellow-500/10" : "border-red-500/40 text-red-400 bg-red-500/10";
const IMPACT_STYLES = {
  high: "border-red-500/40 text-red-400 bg-red-500/10",
  medium: "border-yellow-500/40 text-yellow-400 bg-yellow-500/10",
  low: "border-blue-500/40 text-blue-400 bg-blue-500/10"
};
function CircleGauge({ score, label }) {
  const radius = 28;
  const circ = 2 * Math.PI * radius;
  const dash = score / 100 * circ;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-16 w-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 72 72", className: "h-full w-full -rotate-90", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Performance score" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "36",
            cy: "36",
            r: radius,
            fill: "none",
            strokeWidth: "6",
            stroke: "#1a1a2e"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "36",
            cy: "36",
            r: radius,
            fill: "none",
            strokeWidth: "6",
            stroke: SCORE_BG(score),
            strokeDasharray: `${dash} ${circ}`,
            strokeLinecap: "round",
            style: { transition: "stroke-dasharray 0.8s ease" }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `absolute inset-0 flex items-center justify-center text-sm font-bold ${SCORE_COLOR(score)}`,
          children: Math.round(score)
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center text-[10px] text-muted-foreground leading-tight", children: label })
  ] });
}
function VitalsGrid({ vitals }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: vitals.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg border border-border bg-[#0a0a12] px-3 py-2",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-muted-foreground", children: v.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `rounded border px-1 text-[9px] ${VITAL_BADGE(v.score)}`,
              children: v.score.replace("-", " ")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 text-lg font-bold tabular-nums text-foreground", children: [
          v.value,
          v.unit
        ] })
      ]
    },
    v.label
  )) });
}
function BundleBar({
  chunks
}) {
  const total = chunks.reduce((s, c) => s + c.size, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-6 w-full overflow-hidden rounded-full border border-border", children: chunks.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        title: `${c.name}: ${c.size} KB`,
        style: { width: `${c.size / total * 100}%`, background: c.color },
        className: "transition-all duration-700"
      },
      c.name
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: chunks.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "h-2 w-2 rounded-full shrink-0",
          style: { background: c.color }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-16 text-xs font-mono text-foreground", children: c.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden rounded-full bg-[#0a0a12] h-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full transition-all duration-700",
          style: {
            width: `${c.size / total * 100}%`,
            background: c.color
          }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-16 text-right text-xs font-mono text-muted-foreground", children: [
        c.size,
        " KB"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-20 text-right text-[10px] text-muted-foreground/60", children: [
        "gz: ",
        c.gzip,
        " KB"
      ] })
    ] }, c.name)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-md border border-border bg-[#0a0a12] px-3 py-2 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Total bundle" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold", children: [
        total.toFixed(0),
        " KB"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
        "gzip: ",
        chunks.reduce((s, c) => s + c.gzip, 0).toFixed(0),
        " KB"
      ] })
    ] })
  ] });
}
function NetworkWaterfall({ requests }) {
  const maxEnd = Math.max(...requests.map((r) => r.startTime + r.duration));
  const TYPE_COLORS_NET = {
    document: "#06b6d4",
    script: "#a855f7",
    stylesheet: "#22c55e",
    fetch: "#f59e0b",
    image: "#ec4899"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 border-b border-border pb-2 text-[10px] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-48", children: "URL" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-16", children: "Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-12", children: "Size" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1", children: "Timeline" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-16 text-right", children: "Duration" })
    ] }),
    requests.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 rounded py-1 hover:bg-white/[0.02]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-48 truncate font-mono text-[10px]", children: r.url }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              style: {
                borderColor: `${TYPE_COLORS_NET[r.type]}60`,
                color: TYPE_COLORS_NET[r.type]
              },
              className: "text-[9px] px-1",
              children: r.type
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-12 font-mono text-[10px] text-muted-foreground", children: [
            r.size < 10 ? r.size.toFixed(1) : Math.round(r.size),
            "KB"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 relative h-3 rounded overflow-hidden bg-[#0a0a12]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute h-full rounded",
              style: {
                left: `${r.startTime / maxEnd * 100}%`,
                width: `${Math.max(r.duration / maxEnd * 100, 2)}%`,
                background: TYPE_COLORS_NET[r.type] ?? "#06b6d4",
                opacity: 0.8
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-16 text-right font-mono text-[10px] text-muted-foreground", children: [
            r.duration,
            "ms"
          ] })
        ]
      },
      `req-${r.url}-${i}`
    ))
  ] });
}
function RecommendationsList({ recs }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recs.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 rounded-lg border border-border bg-[#0a0a12] p-3",
      children: [
        r.impact === "high" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 14, className: "mt-0.5 shrink-0 text-red-400" }) : r.impact === "medium" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 14, className: "mt-0.5 shrink-0 text-yellow-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 14, className: "mt-0.5 shrink-0 text-blue-400" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: r.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `rounded border px-1.5 py-0.5 text-[9px] ${IMPACT_STYLES[r.impact]}`,
                children: r.impact
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[11px] text-muted-foreground", children: r.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 rounded bg-green-500/10 px-2 py-0.5 text-[10px] font-mono text-green-400", children: r.savings })
      ]
    },
    r.id
  )) });
}
function MemoryChart() {
  const points = Array.from({ length: 20 }, (_, i) => ({
    x: i,
    heapUsed: 120 + Math.sin(i * 0.5) * 30 + Math.random() * 20,
    heapTotal: 180 + Math.cos(i * 0.3) * 15
  }));
  const w = 400;
  const h = 80;
  const maxVal = 220;
  const toPath = (arr) => arr.map(
    (v, i) => `${i === 0 ? "M" : "L"} ${i / (arr.length - 1) * w} ${h - v / maxVal * h}`
  ).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-[#0a0a12] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-4 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-cyan-400" }),
        "Heap Used"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-purple-400" }),
        "Heap Total"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        viewBox: `0 0 ${w} ${h}`,
        className: "w-full",
        preserveAspectRatio: "none",
        style: { height: 80 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Memory usage chart" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: toPath(points.map((p) => p.heapTotal)),
              fill: "none",
              stroke: "#a855f7",
              strokeWidth: "1.5",
              opacity: "0.6"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "path",
            {
              d: toPath(points.map((p) => p.heapUsed)),
              fill: "none",
              stroke: "#06b6d4",
              strokeWidth: "2"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex justify-between text-[10px] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "0s" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "10s" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "20s" })
    ] })
  ] });
}
const PERF_TABS = [
  "overview",
  "bundle",
  "network",
  "memory",
  "recommendations"
];
function PerformancePanel() {
  const {
    vitals,
    lighthouse,
    bundles,
    network,
    recommendations: recommendations2,
    analyzing,
    activeTab,
    reAnalyze,
    setActiveTab
  } = usePerformanceStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full flex-col bg-[#0d0d14]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 14, className: "text-cyan-400" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "Performance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          "data-ocid": "performance.reanalyze_button",
          onClick: reAnalyze,
          disabled: analyzing,
          className: "ml-auto h-6 gap-1 text-xs",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11, className: analyzing ? "animate-spin" : "" }),
            analyzing ? "Analyzing..." : "Re-analyze"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex border-b border-border overflow-x-auto", children: PERF_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `performance.${tab}_tab`,
        onClick: () => setActiveTab(tab),
        className: `whitespace-nowrap px-3 py-2 text-xs capitalize transition-colors border-b-2 ${activeTab === tab ? "border-cyan-400 text-cyan-400" : "border-transparent text-muted-foreground hover:text-foreground"}`,
        children: tab
      },
      tab
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-6", children: [
      activeTab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Web Vitals" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(VitalsGrid, { vitals })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Lighthouse Scores" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-around rounded-lg border border-border bg-[#0a0a12] py-6", children: lighthouse.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CircleGauge,
            {
              score: l.score,
              label: l.category
            },
            l.category
          )) })
        ] })
      ] }),
      activeTab === "bundle" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Bundle Analysis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(BundleBar, { chunks: bundles })
      ] }),
      activeTab === "network" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Network Waterfall" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NetworkWaterfall, { requests: network })
      ] }),
      activeTab === "memory" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Memory Usage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MemoryChart, {})
      ] }),
      activeTab === "recommendations" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Recommendations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RecommendationsList, { recs: recommendations2 })
      ] })
    ] }) })
  ] });
}
export {
  PerformancePanel,
  PerformancePanel as default
};
