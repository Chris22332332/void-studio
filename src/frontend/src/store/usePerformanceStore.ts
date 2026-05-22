import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export interface WebVital {
  label: string;
  value: number;
  unit: string;
  score: "good" | "needs-improvement" | "poor";
}
export interface LighthouseScore {
  category: string;
  score: number;
}
export interface BundleChunk {
  name: string;
  size: number;
  gzip: number;
  color: string;
}
export interface NetworkRequest {
  url: string;
  type: string;
  size: number;
  duration: number;
  status: number;
  startTime: number;
}
export interface Recommendation {
  id: string;
  title: string;
  description: string;
  savings: string;
  impact: "high" | "medium" | "low";
}

const randomize = (base: number, variance: number) =>
  Math.round((base + (Math.random() - 0.5) * variance) * 10) / 10;

const genVitals = (): WebVital[] => [
  { label: "FCP", value: randomize(1.2, 0.6), unit: "s", score: "good" },
  { label: "LCP", value: randomize(2.1, 1.0), unit: "s", score: "good" },
  {
    label: "TTI",
    value: randomize(2.8, 1.2),
    unit: "s",
    score: "needs-improvement",
  },
  {
    label: "TBT",
    value: randomize(180, 100),
    unit: "ms",
    score: "needs-improvement",
  },
  { label: "CLS", value: randomize(0.04, 0.03), unit: "", score: "good" },
  {
    label: "Speed Index",
    value: randomize(1.8, 0.8),
    unit: "s",
    score: "good",
  },
];

const genLighthouse = (): LighthouseScore[] => [
  { category: "Performance", score: randomize(78, 12) },
  { category: "Accessibility", score: randomize(91, 8) },
  { category: "Best Practices", score: randomize(85, 10) },
  { category: "SEO", score: randomize(95, 6) },
];

const genBundles = (): BundleChunk[] => [
  {
    name: "vendor",
    size: randomize(412, 30),
    gzip: randomize(128, 10),
    color: "#06b6d4",
  },
  {
    name: "app",
    size: randomize(186, 20),
    gzip: randomize(58, 6),
    color: "#a855f7",
  },
  {
    name: "styles",
    size: randomize(42, 8),
    gzip: randomize(12, 2),
    color: "#22c55e",
  },
  {
    name: "assets",
    size: randomize(95, 15),
    gzip: randomize(91, 10),
    color: "#f59e0b",
  },
];

const genNetwork = (): NetworkRequest[] => [
  {
    url: "/index.html",
    type: "document",
    size: 3.2,
    duration: 12,
    status: 200,
    startTime: 0,
  },
  {
    url: "/assets/vendor.js",
    type: "script",
    size: 412,
    duration: 340,
    status: 200,
    startTime: 14,
  },
  {
    url: "/assets/app.js",
    type: "script",
    size: 186,
    duration: 180,
    status: 200,
    startTime: 16,
  },
  {
    url: "/assets/styles.css",
    type: "stylesheet",
    size: 42,
    duration: 45,
    status: 200,
    startTime: 16,
  },
  {
    url: "/api/user",
    type: "fetch",
    size: 1.8,
    duration: 95,
    status: 200,
    startTime: 400,
  },
  {
    url: "/api/data",
    type: "fetch",
    size: 12.4,
    duration: 210,
    status: 200,
    startTime: 420,
  },
  {
    url: "/assets/hero.webp",
    type: "image",
    size: 85,
    duration: 120,
    status: 200,
    startTime: 200,
  },
];

const recommendations: Recommendation[] = [
  {
    id: "r1",
    title: "Enable gzip/brotli compression",
    description: "Compress text assets to reduce transfer size by 60–80%.",
    savings: "~280 KB",
    impact: "high",
  },
  {
    id: "r2",
    title: "Lazy load below-fold images",
    description: "Add loading=lazy to images not in the initial viewport.",
    savings: "~85 KB initial",
    impact: "high",
  },
  {
    id: "r3",
    title: "Remove unused CSS",
    description: "PurgeCSS detected 68% of your stylesheet is unused.",
    savings: "~28 KB",
    impact: "medium",
  },
  {
    id: "r4",
    title: "Split vendor bundle",
    description: "Code-split heavy libraries to improve cache efficiency.",
    savings: "Faster re-loads",
    impact: "medium",
  },
  {
    id: "r5",
    title: "Add resource hints (preconnect)",
    description: "Add preconnect for 3rd-party origins to cut DNS lookup time.",
    savings: "~120 ms",
    impact: "low",
  },
  {
    id: "r6",
    title: "Use WebP/AVIF images",
    description: "Convert PNG/JPEG assets to modern formats.",
    savings: "~40% image size",
    impact: "medium",
  },
];

interface PerformanceState {
  vitals: WebVital[];
  lighthouse: LighthouseScore[];
  bundles: BundleChunk[];
  network: NetworkRequest[];
  recommendations: Recommendation[];
  analyzing: boolean;
  activeTab: "overview" | "bundle" | "network" | "memory" | "recommendations";
  reAnalyze: () => void;
  setActiveTab: (
    tab: "overview" | "bundle" | "network" | "memory" | "recommendations",
  ) => void;
}

export const usePerformanceStore = create<PerformanceState>()(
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
      setActiveTab: (tab) =>
        set((s) => {
          s.activeTab = tab;
        }),
    })),
    { name: "void-performance" },
  ),
);
