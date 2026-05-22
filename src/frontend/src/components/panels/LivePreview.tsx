import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useFileStore } from "@/store/useFileStore";
import { RefreshCw, Zap } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

export default function LivePreview() {
  const { files } = useFileStore();
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [_refreshKey, setRefreshKey] = useState(0);

  const srcDoc = useMemo(() => {
    const fileList = Object.values(files);
    const htmlFile = fileList.find((f) => f.name === "index.html");
    if (!htmlFile) return null;

    const cssFile = fileList.find((f) => f.name === "style.css");
    const jsFile = fileList.find((f) => f.name === "script.js");

    const css = cssFile?.content || "";
    const js = jsFile?.content || "";

    let fullHtml = htmlFile.content;
    fullHtml = fullHtml.replace(
      /<link[^>]*href=["']style\.css["'][^>]*>/i,
      `<style>${css}</style>`,
    );
    fullHtml = fullHtml.replace(
      /<script[^>]*src=["']script\.js["'][^>]*><\/script>/i,
      `<script>${js}</script>`,
    );

    return fullHtml;
  }, [files]);

  const handleRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      setRefreshKey((k) => k + 1);
    }
  }, [autoRefresh]);

  const hasHtml = Object.values(files).some((f) => f.name === "index.html");

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f]">
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 bg-[#0d0d14]">
        <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400">
          LIVE PREVIEW
        </span>
        <div className="flex items-center gap-2">
          <Badge
            variant={autoRefresh ? "default" : "secondary"}
            className="cursor-pointer text-[10px] uppercase tracking-wider"
            onClick={() => setAutoRefresh(!autoRefresh)}
            data-ocid="preview.auto_refresh_toggle"
          >
            <Zap className="w-3 h-3 mr-1" />
            {autoRefresh ? "Auto" : "Manual"}
          </Badge>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-slate-400 hover:text-cyan-400"
            onClick={handleRefresh}
            data-ocid="preview.refresh_button"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
      <div className="flex-1 relative">
        {hasHtml && srcDoc ? (
          <iframe
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            className="w-full h-full border-0 bg-white"
            title="Live Preview"
            data-ocid="preview.iframe"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3">
            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">
              <RefreshCw className="w-6 h-6 opacity-50" />
            </div>
            <p className="text-sm font-mono">No HTML file in project</p>
            <p className="text-xs text-slate-600">
              Create an index.html to see live preview
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
