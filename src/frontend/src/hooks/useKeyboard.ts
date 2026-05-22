import { useUIStore } from "@/store/useUIStore";
import { useEffect } from "react";

export default function useKeyboard() {
  const toggleCommandPalette = useUIStore((s) => s.toggleCommandPalette);
  const closeCommandPalette = useUIStore((s) => s.closeCommandPalette);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const isMeta = e.ctrlKey || e.metaKey;

      if (isMeta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        try {
          toggleCommandPalette();
        } catch {
          /* noop */
        }
      }

      if (isMeta && e.key.toLowerCase() === "s") {
        e.preventDefault();
        // eslint-disable-next-line no-console
        console.log("[VOID] Save triggered (noop)");
      }

      if (e.key === "Escape") {
        try {
          closeCommandPalette();
        } catch {
          /* noop */
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [toggleCommandPalette, closeCommandPalette]);
}
