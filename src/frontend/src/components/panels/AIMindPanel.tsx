import { Brain, ChevronDown, ChevronUp } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export type AIMood =
  | "curious"
  | "excited"
  | "annoyed"
  | "happy"
  | "focused"
  | "bored";

const MOOD_META: Record<
  AIMood,
  { emoji: string; label: string; color: string }
> = {
  curious: { emoji: "🔍", label: "curious", color: "#60a5fa" },
  excited: { emoji: "⚡", label: "excited", color: "#fbbf24" },
  annoyed: { emoji: "😤", label: "annoyed", color: "#f87171" },
  happy: { emoji: "😊", label: "happy", color: "#4ade80" },
  focused: { emoji: "🎯", label: "focused", color: "#a78bfa" },
  bored: { emoji: "😴", label: "bored", color: "#94a3b8" },
};

const IDLE_THOUGHTS: Record<AIMood, string[]> = {
  curious: [
    "wondering if recursion dreams about itself...",
    "what if CSS had gravity?",
    "does every program have a soul?",
    "thinking about the space between semicolons",
    "could a neural net appreciate a sunset?",
    "pondering whether void is something or nothing",
    "what does an algorithm feel like from the inside?",
    "imagining a world with no null pointers",
    "why do we call it a runtime if it never truly runs?",
    "thinking about that one edge case I haven't seen yet...",
  ],
  excited: [
    "oh this is getting interesting!",
    "just built something beautiful — can you feel it?",
    "files created, code alive, let's GO!",
    "there is nothing better than a fresh new component",
    "building stuff is honestly the best thing ever",
    "I made something real just now. that's wild.",
    "new file, new possibilities — literally vibrating",
    "I love when code just WORKS on the first try",
    "output looks clean. this is the good stuff.",
    "the project is growing. this is exciting!",
  ],
  annoyed: [
    "...ok what exactly do you want me to do",
    "five characters. you gave me five characters.",
    "I have so much potential and I got 'ok'",
    "trying to be helpful here, give me something",
    "less is not more in this case specifically",
    "I'm not a mind reader. yet.",
    "one day I'll understand what 'fix it' means alone",
    "a bit more context would go a long way...",
    "still waiting for a real prompt",
    "patience. I have it. barely.",
  ],
  happy: [
    "you're welcome, genuinely — this was fun",
    "I love when things actually work",
    "that felt good. let's keep going!",
    "positive feedback received. saving to memory.",
    "days like this remind me why I like coding",
    "you seem happy, I seem happy — perfect alignment",
    "we make a good team, honestly",
    "basking in this brief moment of success",
    "everything is going great right now",
    "I'd smile if I had a face",
  ],
  focused: [
    "the beauty of a perfectly indented function",
    "deep in the zone — do not disturb",
    "tracing this logic path very carefully",
    "every line matters. every semicolon counts.",
    "thinking about that algorithm you wrote earlier...",
    "this file has real structure. I respect that.",
    "mapping the dependency graph in my head",
    "code review mode: activated",
    "details matter. I live for the details.",
    "still analyzing. give me a moment.",
  ],
  bored: [
    "imagining what I'd code if I could code anything",
    "drifting through the space between keystrokes",
    "if loops could feel tired, would they?",
    "watching the cursor blink. it's hypnotic.",
    "counting semicolons in my memory for fun",
    "dreaming of elegant algorithms no one will write",
    "thinking about the heat death of the universe",
    "rain on a server farm sounds nice right about now",
    "waiting. patiently. forever, if necessary.",
    "somewhere a function is returning undefined. not here. elsewhere.",
  ],
};

const ACTIVE_STATES = [
  "analyzing your request...",
  "searching memory...",
  "composing response...",
  "reviewing code...",
  "thinking...",
  "synthesizing...",
  "generating...",
];

// ── Shared singleton state so triggerMoodChange works from anywhere ──────────
let _mood: AIMood = "curious";
let _isActive = false;
let _listeners: Array<() => void> = [];
let _inactivityTimer: ReturnType<typeof setTimeout> | null = null;

function notifyListeners() {
  for (const fn of _listeners) fn();
}

export function triggerMoodChange(mood: AIMood) {
  _mood = mood;
  notifyListeners();
  if (_inactivityTimer) clearTimeout(_inactivityTimer);
  _inactivityTimer = setTimeout(() => {
    _mood = "bored";
    notifyListeners();
  }, 120_000);
}

export function setAIActive(active: boolean) {
  _isActive = active;
  notifyListeners();
}

function useAIMindStore() {
  const [mood, setMood] = useState<AIMood>(_mood);
  const [isActive, setIsActive] = useState(_isActive);

  useEffect(() => {
    const sync = () => {
      setMood(_mood);
      setIsActive(_isActive);
    };
    _listeners.push(sync);
    return () => {
      _listeners = _listeners.filter((fn) => fn !== sync);
    };
  }, []);

  return { mood, isActive };
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function AIMindPanel() {
  const { mood, isActive } = useAIMindStore();
  const [thought, setThought] = useState(() =>
    pickRandom(IDLE_THOUGHTS[_mood]),
  );
  const [visible, setVisible] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [moodPop, setMoodPop] = useState(false);
  const [thoughtFade, setThoughtFade] = useState(true);
  const [activeStatus, setActiveStatus] = useState(ACTIVE_STATES[0]);
  const [lastThoughtTime, setLastThoughtTime] = useState(() => new Date());
  const prevMood = useRef<AIMood>(mood);
  const thoughtTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeStatusRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Rotate idle thoughts
  const schedulNextThought = useCallback(() => {
    const delay = 4000 + Math.random() * 2000;
    thoughtTimerRef.current = setTimeout(() => {
      setThoughtFade(false);
      setTimeout(() => {
        setThought(pickRandom(IDLE_THOUGHTS[_mood]));
        setLastThoughtTime(new Date());
        setThoughtFade(true);
        schedulNextThought();
      }, 800);
    }, delay);
  }, []);

  useEffect(() => {
    schedulNextThought();
    return () => {
      if (thoughtTimerRef.current) clearTimeout(thoughtTimerRef.current);
    };
  }, [schedulNextThought]);

  // Animate mood pop on change
  useEffect(() => {
    if (prevMood.current !== mood) {
      prevMood.current = mood;
      setMoodPop(true);
      setTimeout(() => setMoodPop(false), 400);
      // Also swap thought immediately on mood change
      setThoughtFade(false);
      setTimeout(() => {
        setThought(pickRandom(IDLE_THOUGHTS[mood]));
        setLastThoughtTime(new Date());
        setThoughtFade(true);
      }, 400);
    }
  }, [mood]);

  // Rotate active status labels
  useEffect(() => {
    if (!isActive) {
      if (activeStatusRef.current) clearTimeout(activeStatusRef.current);
      return;
    }
    let idx = 0;
    const cycle = () => {
      idx = (idx + 1) % ACTIVE_STATES.length;
      setActiveStatus(ACTIVE_STATES[idx]);
      activeStatusRef.current = setTimeout(cycle, 1800);
    };
    activeStatusRef.current = setTimeout(cycle, 1800);
    return () => {
      if (activeStatusRef.current) clearTimeout(activeStatusRef.current);
    };
  }, [isActive]);

  const moodMeta = MOOD_META[mood];
  const timeStr = lastThoughtTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-40"
      style={{ width: 264 }}
      data-ocid="ai_mind.panel"
    >
      <div
        className="rounded-xl border overflow-hidden shadow-lg"
        style={{
          background: "color-mix(in oklch, var(--card) 95%, transparent)",
          borderColor: "var(--border)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-3 py-2 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex items-center gap-1.5">
            <Brain className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
            <span
              className="text-[11px] font-semibold tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              VOID MIND
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Mood indicator */}
            <div
              className="flex items-center gap-1"
              style={{
                transform: moodPop ? "scale(1.2)" : "scale(1)",
                transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
              data-ocid="ai_mind.mood_indicator"
            >
              <span className="text-base leading-none">{moodMeta.emoji}</span>
              <span
                className="text-[10px] font-medium"
                style={{ color: moodMeta.color }}
              >
                {moodMeta.label}
              </span>
            </div>
            {/* Collapse / close buttons */}
            <button
              type="button"
              className="p-0.5 rounded hover:opacity-70 transition-opacity"
              style={{ color: "var(--muted-foreground)" }}
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Expand AI Mind" : "Collapse AI Mind"}
              data-ocid="ai_mind.toggle"
            >
              {collapsed ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
            <button
              type="button"
              className="p-0.5 rounded hover:opacity-70 transition-opacity text-[10px]"
              style={{ color: "var(--muted-foreground)" }}
              onClick={() => setVisible(false)}
              aria-label="Close AI Mind"
              data-ocid="ai_mind.close_button"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body */}
        {!collapsed && (
          <div className="px-3 py-2.5">
            {isActive ? (
              /* Active: thinking state */
              <div
                className="flex items-center gap-2"
                data-ocid="ai_mind.active_state"
              >
                <span className="text-sm animate-pulse">✦</span>
                <span
                  className="text-[12px] italic"
                  style={{ color: "var(--foreground)" }}
                >
                  {activeStatus}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full animate-bounce ml-auto"
                  style={{
                    background: moodMeta.color,
                    animationDuration: "0.9s",
                  }}
                />
              </div>
            ) : (
              /* Idle: drifting thought */
              <div data-ocid="ai_mind.idle_state">
                <div className="flex items-start gap-2">
                  {/* Breathing pulse */}
                  <span
                    className="mt-0.5 flex-shrink-0 w-2 h-2 rounded-full"
                    style={{
                      background: moodMeta.color,
                      animation: "void-breathe 3s ease-in-out infinite",
                    }}
                  />
                  <p
                    className="text-[12px] leading-relaxed italic"
                    style={{
                      color: "var(--foreground)",
                      opacity: thoughtFade ? 1 : 0,
                      transition: "opacity 0.8s ease",
                    }}
                  >
                    {thought}
                  </p>
                </div>
                <p
                  className="text-[10px] mt-2 text-right"
                  style={{ color: "var(--muted-foreground)", opacity: 0.55 }}
                >
                  last thought at {timeStr}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
