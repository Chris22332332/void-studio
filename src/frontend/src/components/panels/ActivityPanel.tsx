import { ScrollArea } from "@/components/ui/scroll-area";
import { useActivityStore } from "@/store/useActivityStore";
import {
  FileText,
  Flame,
  GitCommit,
  Kanban,
  Palette,
  Pencil,
  Rocket,
  Settings,
  StickyNote,
  Terminal,
} from "lucide-react";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

const EVENT_ICONS: Record<string, React.ReactNode> = {
  file_created: <FileText className="w-3 h-3" />,
  file_edited: <Pencil className="w-3 h-3" />,
  file_deleted: <FileText className="w-3 h-3" />,
  commit: <GitCommit className="w-3 h-3" />,
  deploy: <Rocket className="w-3 h-3" />,
  terminal_command: <Terminal className="w-3 h-3" />,
  theme_change: <Palette className="w-3 h-3" />,
  setting_change: <Settings className="w-3 h-3" />,
  kanban_move: <Kanban className="w-3 h-3" />,
  note_created: <StickyNote className="w-3 h-3" />,
  note_edited: <StickyNote className="w-3 h-3" />,
};

const EVENT_COLORS: Record<string, string> = {
  file_created: "text-blue-400",
  file_edited: "text-amber-400",
  file_deleted: "text-red-400",
  commit: "text-emerald-400",
  deploy: "text-purple-400",
  terminal_command: "text-slate-400",
  theme_change: "text-pink-400",
  setting_change: "text-slate-400",
  kanban_move: "text-cyan-400",
  note_created: "text-yellow-400",
  note_edited: "text-yellow-400",
};

function relativeTime(ts: number) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

export default function ActivityPanel() {
  const { events, streak, filesEdited, commitsToday, totalCodingTime } =
    useActivityStore();

  const weekDays = useMemo(() => {
    const days: { label: string; isToday: boolean; isActive: boolean }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({
        label: d.toLocaleDateString("en-US", { weekday: "narrow" }),
        isToday: i === 0,
        isActive: i < streak,
      });
    }
    return days;
  }, [streak]);

  const productivityData = [
    { day: "Mon", mins: 45 },
    { day: "Tue", mins: 120 },
    { day: "Wed", mins: 89 },
    { day: "Thu", mins: 200 },
    { day: "Fri", mins: 156 },
    { day: "Sat", mins: 78 },
    { day: "Sun", mins: 234 },
  ];

  return (
    <div
      className="h-full overflow-auto bg-[#0d0d14] p-3"
      data-ocid="activity.page"
    >
      {/* Streak Section */}
      <div className="mb-4">
        <div className="flex items-center gap-3 mb-2">
          <Flame className="w-5 h-5 text-orange-400" />
          <div>
            <span className="text-2xl font-bold text-slate-100">{streak}</span>
            <span className="text-xs text-slate-500 ml-1">day streak</span>
          </div>
        </div>
        <div className="flex gap-1.5">
          {weekDays.map((d, i) => (
            <div
              key={`day-${d.label}-${i}`}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-medium ${
                d.isToday
                  ? "bg-cyan-400/20 text-cyan-400 ring-1 ring-cyan-400/50"
                  : d.isActive
                    ? "bg-orange-400/20 text-orange-400"
                    : "bg-white/5 text-slate-600"
              }`}
              title={d.label}
            >
              {d.label}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-[#111118] rounded-lg p-3 border border-white/5">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">
            Files Edited
          </p>
          <p className="text-xl font-bold text-slate-100 mt-1">{filesEdited}</p>
        </div>
        <div className="bg-[#111118] rounded-lg p-3 border border-white/5">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">
            Commits Today
          </p>
          <p className="text-xl font-bold text-slate-100 mt-1">
            {commitsToday}
          </p>
        </div>
        <div className="bg-[#111118] rounded-lg p-3 border border-white/5">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">
            Coding Time
          </p>
          <p className="text-xl font-bold text-slate-100 mt-1">
            {formatDuration(totalCodingTime)}
          </p>
        </div>
      </div>

      {/* Productivity Graph */}
      <div className="bg-[#111118] rounded-lg p-3 border border-white/5 mb-4">
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
          Productivity (7 days)
        </p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={productivityData}>
            <XAxis
              dataKey="day"
              tick={{ fill: "#64748b", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Bar dataKey="mins" radius={[2, 2, 0, 0]}>
              {productivityData.map((entry, i) => (
                <Cell
                  key={`cell-${entry.day}-${i}`}
                  fill="#00D4FF"
                  fillOpacity={0.7}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Activity Timeline */}
      <div>
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
          Activity Timeline
        </p>
        {events.length === 0 ? (
          <div
            className="text-xs text-slate-600 py-4 text-center"
            data-ocid="activity.empty_state"
          >
            No activity yet
          </div>
        ) : (
          <ScrollArea className="h-64">
            <div className="space-y-0">
              {events.map((evt, idx) => (
                <div
                  key={evt.id}
                  className="flex items-start gap-3 py-2 relative"
                  data-ocid={`activity.event.${idx + 1}`}
                >
                  {/* Timeline line */}
                  {idx < events.length - 1 && (
                    <div className="absolute left-[5px] top-6 bottom-0 w-px bg-white/5" />
                  )}
                  {/* Dot */}
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/30 border border-cyan-400/50 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={EVENT_COLORS[evt.type] || "text-slate-400"}
                      >
                        {EVENT_ICONS[evt.type] || (
                          <FileText className="w-3 h-3" />
                        )}
                      </span>
                      <span className="text-xs text-slate-300 truncate">
                        {evt.description}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-600">
                      {relativeTime(evt.timestamp)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
}
