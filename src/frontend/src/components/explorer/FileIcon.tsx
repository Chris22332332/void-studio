import { cn } from "@/lib/utils";
import {
  Braces,
  File,
  FileText,
  FileType2,
  Folder,
  FolderOpen,
  Globe,
  ImageIcon,
  type LucideIcon,
  Palette,
  Shield,
  Terminal,
  Zap,
} from "lucide-react";

interface FileIconProps {
  name: string;
  className?: string;
  isFolder?: boolean;
  isOpen?: boolean;
}

const EXT_MAP: Record<string, { icon: LucideIcon; color: string }> = {
  ts: { icon: FileType2, color: "text-blue-400" },
  tsx: { icon: FileType2, color: "text-blue-400" },
  js: { icon: Zap, color: "text-yellow-400" },
  jsx: { icon: Zap, color: "text-yellow-400" },
  css: { icon: Palette, color: "text-cyan-400" },
  scss: { icon: Palette, color: "text-cyan-400" },
  html: { icon: Globe, color: "text-orange-400" },
  json: { icon: Braces, color: "text-green-400" },
  md: { icon: FileText, color: "text-purple-400" },
  mdx: { icon: FileText, color: "text-purple-400" },
  py: { icon: Terminal, color: "text-blue-300" },
  rs: { icon: Shield, color: "text-orange-300" },
  png: { icon: ImageIcon, color: "text-pink-400" },
  jpg: { icon: ImageIcon, color: "text-pink-400" },
  jpeg: { icon: ImageIcon, color: "text-pink-400" },
  svg: { icon: ImageIcon, color: "text-pink-400" },
  gif: { icon: ImageIcon, color: "text-pink-400" },
  webp: { icon: ImageIcon, color: "text-pink-400" },
};

export default function FileIcon({
  name,
  className,
  isFolder,
  isOpen,
}: FileIconProps) {
  if (isFolder) {
    const Icon = isOpen ? FolderOpen : Folder;
    return (
      <Icon className={cn("size-4 flex-shrink-0 text-yellow-300", className)} />
    );
  }

  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  const entry = EXT_MAP[ext] ?? { icon: File, color: "text-gray-400" };
  const Icon = entry.icon;

  return (
    <Icon className={cn("size-4 flex-shrink-0", entry.color, className)} />
  );
}
