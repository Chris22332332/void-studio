import { useSettingsStore } from "@/store/useSettingsStore";
import { useEffect } from "react";

export default function useTheme() {
  const currentTheme = useSettingsStore((s) => s.currentTheme);
  const accentColor = useSettingsStore((s) => s.accentColor);
  const fontSize = useSettingsStore((s) => s.fontSize);
  const fontFamily = useSettingsStore((s) => s.fontFamily);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", currentTheme);
    // Force CSS repaint by toggling a class
    const hasTick = root.classList.contains("theme-v1");
    root.classList.remove(hasTick ? "theme-v1" : "theme-v2");
    root.classList.add(hasTick ? "theme-v2" : "theme-v1");
    root.style.setProperty("--theme-tick", String(Date.now()));
    // Apply persisted accent color override
    if (accentColor) {
      root.style.setProperty("--primary", accentColor);
      root.style.setProperty("--accent", accentColor);
      root.style.setProperty("--ring", accentColor);
    } else {
      root.style.removeProperty("--primary");
      root.style.removeProperty("--accent");
      root.style.removeProperty("--ring");
    }
    // Apply font family
    if (fontFamily) {
      root.style.setProperty("--font-mono", `"${fontFamily}", monospace`);
    }
    // Apply font size as base
    if (fontSize) {
      root.style.setProperty("--editor-font-size", `${fontSize}px`);
    }
  }, [currentTheme, accentColor, fontSize, fontFamily]);

  return currentTheme;
}
