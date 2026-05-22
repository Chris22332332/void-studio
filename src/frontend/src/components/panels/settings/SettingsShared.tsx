import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import type { ReactNode } from "react";

export function SectionCard({ children }: { children: ReactNode }) {
  return (
    <Card className="bg-[var(--panel-bg,hsl(220,20%,6%))] border-[var(--border)] shadow-none">
      <CardContent className="pt-5 pb-5 space-y-5">{children}</CardContent>
    </Card>
  );
}

export function SectionTitle({ title }: { title: string }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--foreground)] opacity-80 mb-1 pl-0.5">
      {title}
    </h3>
  );
}

export function SettingRow({
  label,
  desc,
  children,
}: {
  label: string;
  desc?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 min-h-[2.5rem]">
      <div className="min-w-0">
        <Label className="text-xs font-medium text-[var(--foreground)] opacity-75 cursor-default">
          {label}
        </Label>
        {desc && (
          <p className="text-[10px] text-[var(--muted-foreground)] mt-0.5 leading-tight">
            {desc}
          </p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
