import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDeployStore } from "@/store/useDeployStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  Activity,
  BarChart2,
  Eye,
  EyeOff,
  GitBranch,
  History,
  Plus,
  Rocket,
  RotateCcw,
  Settings2,
  Shield,
  Trash2,
  Webhook,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AnalyticsDashboard } from "./deploy/AnalyticsDashboard";
import { BranchDeploysSection } from "./deploy/BranchDeploysSection";
import { BuildPipeline } from "./deploy/BuildPipeline";
import { DeployBadges } from "./deploy/DeployBadges";
import { DeployConfigSection } from "./deploy/DeployConfigSection";
import { DeployQueueSection } from "./deploy/DeployQueueSection";
import { PreviewUrlCard } from "./deploy/PreviewUrlCard";
import { VersionHistorySection } from "./deploy/VersionHistorySection";
import { WebhooksSection } from "./deploy/WebhooksSection";

type DeployTab =
  | "deploy"
  | "analytics"
  | "branches"
  | "versions"
  | "webhooks"
  | "config"
  | "badges";

const _TABS: { id: DeployTab; label: string; icon: React.ReactNode }[] = [
  { id: "deploy", label: "Deploy", icon: <Rocket className="w-3 h-3" /> },
  {
    id: "analytics",
    label: "Analytics",
    icon: <BarChart2 className="w-3 h-3" />,
  },
  {
    id: "branches",
    label: "Branches",
    icon: <GitBranch className="w-3 h-3" />,
  },
  { id: "versions", label: "Versions", icon: <History className="w-3 h-3" /> },
  { id: "webhooks", label: "Webhooks", icon: <Webhook className="w-3 h-3" /> },
  { id: "config", label: "Config", icon: <Settings2 className="w-3 h-3" /> },
  { id: "badges", label: "Badges", icon: <Shield className="w-3 h-3" /> },
];

export default function DeployPanel() {
  return null;
}
