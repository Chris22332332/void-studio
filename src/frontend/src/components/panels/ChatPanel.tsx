import {
  setAIActive,
  triggerMoodChange,
} from "@/components/panels/AIMindPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useChatStore } from "@/store/useChatStore";
import { useEditorStore } from "@/store/useEditorStore";
import { useFileStore } from "@/store/useFileStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import type { ChatMessage, UserSettings } from "@/types";
import {
  PROVIDER_KEY_MAP,
  PROVIDER_LABELS,
  PROVIDER_MODEL_MAP,
  callAIProvider,
  isVisionCapable,
} from "@/utils/aiProviders";
import {
  type VoidAction,
  buildFileModeSystemPrompt,
  buildVisionSystemPrompt,
  executeVoidActions,
  parseVoidActions,
} from "@/utils/voidActions";
import {
  Bot,
  Camera,
  Check,
  Copy,
  FileInput,
  Image as ImageIcon,
  Mic,
  Paperclip,
  Send,
  Trash2,
  X,
  ZoomIn,
} from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognition;
    webkitSpeechRecognition?: new () => SpeechRecognition;
  }
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: { transcript: string };
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

const SUGGESTED_PROMPTS = [
  "Explain this code",
  "Generate a React component",
  "Debug this error",
  "Add TypeScript types",
];

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

interface PendingImage {
  dataUrl: string;
  mimeType: string;
  name: string;
}

function ThoughtProcessPanel({
  tp,
}: {
  tp: {
    steps: string[];
    searchQueries?: string[];
    sources?: { url: string; title: string }[];
    duration?: number;
  };
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="mb-1">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 text-xs px-2 py-0.5 rounded"
        style={{ color: "var(--muted-foreground)", background: "var(--card)" }}
      >
        <span>{open ? "▼" : "▶"}</span>
        <span>
          Thought process ({tp.steps.length} steps
          {tp.duration ? `, ${tp.duration}ms` : ""})
        </span>
      </button>
      {open && (
        <div
          className="mt-1 p-3 rounded-lg text-xs font-mono"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            color: "var(--muted-foreground)",
          }}
        >
          {tp.steps.map((s) => (
            <div key={s} className="mb-1">
              &rarr; {s}
            </div>
          ))}
          {tp.searchQueries?.map((q) => (
            <div key={q} className="mt-1" style={{ color: "var(--accent)" }}>
              🔍 &quot;{q}&quot;
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function detectCodeBlocks(
  content: string,
): Array<
  { type: "text"; text: string } | { type: "code"; lang: string; code: string }
> {
  const parts: ReturnType<typeof detectCodeBlocks> = [];
  const regex = /```(\w*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(content);
  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: "text", text: content.slice(lastIndex, match.index) });
    }
    parts.push({ type: "code", lang: match[1] || "text", code: match[2] });
    lastIndex = match.index + match[0].length;
    match = regex.exec(content);
  }
  if (lastIndex < content.length) {
    parts.push({ type: "text", text: content.slice(lastIndex) });
  }
  if (parts.length === 0) {
    parts.push({ type: "text", text: content });
  }
  return parts;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copied");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="my-2 rounded-md overflow-hidden border"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div
        className="flex items-center justify-between px-3 py-1.5 border-b"
        style={{
          background: "var(--sidebar-bg, var(--muted))",
          borderColor: "var(--border)",
        }}
      >
        <span
          className="text-[11px] uppercase tracking-wider font-mono"
          style={{ color: "var(--muted-foreground)" }}
        >
          {lang || "code"}
        </span>
        <button
          type="button"
          className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded transition-opacity hover:opacity-80"
          style={{ color: "var(--muted-foreground)" }}
          onClick={handleCopyCode}
          data-ocid="chat.copy_code_button"
        >
          {copied ? (
            <Check className="w-3 h-3" />
          ) : (
            <Copy className="w-3 h-3" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        className="p-3 overflow-x-auto text-[13px] font-mono leading-relaxed"
        style={{ color: "var(--foreground)", background: "transparent" }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

function MessageBubble({
  message,
  index,
  providerLabel,
  modelLabel,
}: {
  message: ChatMessage;
  index: number;
  providerLabel: string;
  modelLabel: string;
}) {
  const isUser = message.role === "user";
  const parts = detectCodeBlocks(message.content);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(message.content);
    setCopiedMsg(true);
    toast.success("Message copied");
    setTimeout(() => setCopiedMsg(false), 1500);
  }, [message.content]);

  const handleInsert = useCallback(() => {
    navigator.clipboard.writeText(message.content);
    toast.success("Copied to clipboard — paste into editor");
  }, [message.content]);

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3 group relative`}
      data-ocid={`chat.item.${index + 1}`}
    >
      <div className={`max-w-[90%] ${isUser ? "max-w-[85%] ml-auto" : ""}`}>
        {/* Provider label for assistant messages */}
        {!isUser && (
          <div
            className="text-[10px] mb-1 font-medium uppercase tracking-wide"
            style={{ color: "var(--muted-foreground)" }}
          >
            {providerLabel} · {modelLabel}
          </div>
        )}

        {/* Attached images */}
        {message.images && message.images.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-2">
            {message.images.map((img, i) => (
              <button
                type="button"
                key={`${img.name}-${i}`}
                onClick={() => setLightboxImage(img.dataUrl)}
                className="relative group/img rounded-lg overflow-hidden aspect-video cursor-pointer border"
                style={{
                  background: "rgba(0,0,0,0.4)",
                  borderColor: "var(--border)",
                }}
                data-ocid={`chat.image_thumb.${i + 1}`}
              >
                <img
                  src={img.dataUrl}
                  alt={img.name}
                  className="w-full h-full object-cover opacity-80 group-hover/img:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/40">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Bubble with floating copy button */}
        <div className="relative">
          <button
            type="button"
            onClick={handleCopy}
            className="absolute -top-2 right-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded"
            style={{
              background: "var(--card)",
              color: "var(--muted-foreground)",
            }}
            title="Copy message"
            data-ocid={`chat.copy_message_button.${index + 1}`}
          >
            {copiedMsg ? <Check size={11} /> : <Copy size={11} />}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div
                className="rounded-xl px-3 py-2.5 cursor-context-menu text-sm leading-relaxed min-w-0 border"
                style={{
                  background: isUser
                    ? "color-mix(in oklch, var(--accent) 12%, transparent)"
                    : "var(--card)",
                  borderColor: isUser
                    ? "color-mix(in oklch, var(--accent) 35%, transparent)"
                    : "var(--border)",
                  color: "var(--foreground)",
                }}
              >
                {parts.map((part, i) =>
                  part.type === "code" ? (
                    <CodeBlock
                      key={`code-${part.code.substring(0, 10)}-${i}`}
                      lang={part.lang}
                      code={part.code}
                    />
                  ) : (
                    <p
                      key={`text-${part.text.substring(0, 10)}-${i}`}
                      className="whitespace-pre-wrap break-words"
                    >
                      {part.text}
                    </p>
                  ),
                )}
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align={isUser ? "end" : "start"}
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              <DropdownMenuItem
                onClick={handleCopy}
                style={{ color: "var(--foreground)" }}
                className="focus:bg-[var(--muted)] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 mr-2" />
                Copy message
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleInsert}
                style={{ color: "var(--foreground)" }}
                className="focus:bg-[var(--muted)] cursor-pointer"
              >
                <FileInput className="w-3.5 h-3.5 mr-2" />
                Insert into editor
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Action pills */}
        {message.actions && message.actions.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {message.actions.map((action, i) => (
              <button
                type="button"
                key={action.path + action.type}
                className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full cursor-pointer hover:opacity-80 ${
                  action.type === "delete_file"
                    ? "bg-red-900 text-red-300"
                    : action.type.includes("create")
                      ? "bg-green-900 text-green-300"
                      : "bg-blue-900 text-blue-300"
                }`}
                onClick={() => {
                  if (
                    action.type !== "delete_file" &&
                    action.type !== "create_folder" &&
                    action.type !== "clear_all"
                  ) {
                    const { files } = useFileStore.getState();
                    const fileName = (action.path || "").split("/").pop();
                    const file = Object.values(files).find(
                      (f) => f.name === fileName,
                    );
                    if (file) {
                      useEditorStore.getState().openTab(file.id, file.name);
                    }
                  }
                }}
                data-ocid={`chat.action_pill.${i + 1}`}
              >
                {action.type === "delete_file"
                  ? "🗑"
                  : action.type === "create_folder"
                    ? "📁"
                    : action.type === "clear_all"
                      ? "💥"
                      : "📄"}{" "}
                {action.type === "clear_all"
                  ? "Cleared all"
                  : (action.path || "").split("/").pop()}
              </button>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div
          className={`flex items-center gap-1 mt-1 ${
            isUser ? "justify-end" : "justify-start"
          }`}
        >
          <span
            className="text-[10px]"
            style={{ color: "var(--muted-foreground)" }}
          >
            {formatTime(message.timestamp)}
          </span>
          <span
            className="text-[10px] opacity-60"
            style={{ color: "var(--muted-foreground)" }}
          >
            {isUser ? "You" : "VOID AI"}
          </span>
        </div>
      </div>

      {/* Lightbox overlay */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-8"
          onClick={() => setLightboxImage(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightboxImage(null);
          }}
          data-ocid="chat.lightbox"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            onClick={() => setLightboxImage(null)}
            data-ocid="chat.lightbox_close_button"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Full size"
            className="max-w-full max-h-full rounded-lg shadow-2xl"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
      )}
    </div>
  );
}

function LoadingDots() {
  return (
    <div
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl border max-w-[90%]"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
      data-ocid="chat.loading_state"
    >
      <span
        className="w-2 h-2 rounded-full animate-bounce"
        style={{ background: "var(--muted-foreground)", animationDelay: "0ms" }}
      />
      <span
        className="w-2 h-2 rounded-full animate-bounce"
        style={{
          background: "var(--muted-foreground)",
          animationDelay: "150ms",
        }}
      />
      <span
        className="w-2 h-2 rounded-full animate-bounce"
        style={{
          background: "var(--muted-foreground)",
          animationDelay: "300ms",
        }}
      />
    </div>
  );
}

export default function ChatPanel() {
  const [input, setInput] = useState("");
  const [micActive, setMicActive] = useState(false);
  const [pendingImages, setPendingImages] = useState<PendingImage[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [showTooltip, setShowTooltip] = useState(() => {
    try {
      return localStorage.getItem("void-chat-image-tooltip") !== "dismissed";
    } catch {
      return true;
    }
  });

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    messages,
    isLoading,
    selectedModel,
    selectedProvider,
    aiFileMode,
    addMessage,
    clearMessages,
    setLoading,
    setModel,
    setProvider,
    setAiFileMode,
  } = useChatStore();

  const settings = useSettingsStore();
  const { updateSettings } = settings;
  const braveApiKey = settings.braveApiKey ?? "";

  const currentProvider = selectedProvider || "openai";
  const providerModels =
    PROVIDER_MODEL_MAP[currentProvider] ?? PROVIDER_MODEL_MAP.openai;
  const keyField = PROVIDER_KEY_MAP[currentProvider];
  const apiKey = keyField
    ? ((settings[keyField as keyof typeof settings] as string) ?? "")
    : "";
  const providerLabel = PROVIDER_LABELS[currentProvider] ?? currentProvider;

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
      );
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, []);

  const handleProviderChange = (newProvider: string) => {
    setProvider(newProvider);
    updateSettings({ aiProvider: newProvider });
    const firstModel = PROVIDER_MODEL_MAP[newProvider]?.[0] ?? "gpt-4o";
    setModel(firstModel);
  };

  const sendMessage = async (userMessage: string, images?: PendingImage[]) => {
    const _sendStartTime = Date.now();
    const _sendHasWebSearch =
      /search for|look up|find info|browse|research|what is|how to|latest/i.test(
        userMessage ?? "",
      );
    const _lastUserMsg = userMessage ?? "";
    const hasImages = (images || []).length > 0;
    if (!userMessage.trim() && !hasImages) return;
    let finalMessage = userMessage.trim();
    if (hasImages && !finalMessage) {
      finalMessage =
        "Analyze this image, describe what you see in detail, and if it contains a UI/design/mockup, generate the HTML/CSS/React code to replicate it exactly.";
    }

    if (currentProvider !== "ollama" && !apiKey) {
      toast.error(
        `No API key set for ${providerLabel}. Go to Settings > API Keys to add your key.`,
      );
      return;
    }

    // Mood: annoyed if message is very short
    if (finalMessage.trim().length < 5) {
      triggerMoodChange("annoyed");
    }
    addMessage("user", finalMessage, undefined, images);
    setInput("");
    setLoading(true);
    setAIActive(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    setTimeout(scrollToBottom, 50);

    let systemContent = buildFileModeSystemPrompt();
    if (hasImages) {
      systemContent = `${buildVisionSystemPrompt()}\n\n${systemContent}`;
    }

    const messagesToSend = [
      { role: "system", content: systemContent },
      ...messages.map((m) => ({
        role: m.role,
        content: m.content,
        images: m.images,
      })),
      { role: "user", content: finalMessage, images: images || [] },
    ];

    try {
      const rawReply = await callAIProvider(messagesToSend, {
        provider: currentProvider,
        model: selectedModel,
      });
      let finalContent = rawReply || "No response";
      let actions: VoidAction[] | undefined;

      if (rawReply) {
        const parsed = parseVoidActions(rawReply);
        if (parsed.actions.length > 0) {
          actions = parsed.actions;
          finalContent = parsed.cleanContent;
          await executeVoidActions(parsed.actions);
        } else if (!aiFileMode) {
          const dlMatch = rawReply.match(
            /VOID_ACTION:\s*download_file:\s*(\S+)/i,
          );
          if (dlMatch) {
            const filePath = dlMatch[1];
            const { files } = useFileStore.getState();
            const fileName = filePath.split("/").pop() || "";
            const target = Object.values(files).find(
              (f) => f.name === fileName,
            );
            if (target) {
              const blob = new Blob([target.content || ""], {
                type: "text/plain",
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = fileName;
              a.click();
              URL.revokeObjectURL(url);
              toast.success(`Downloading ${fileName}`);
            }
          }
        }
      }

      // Mood: detect from response content
      const lowerContent = finalContent.toLowerCase();
      if (actions && actions.length > 0) {
        triggerMoodChange("excited");
      } else if (
        lowerContent.includes("you're welcome") ||
        lowerContent.includes("glad") ||
        lowerContent.includes("happy to")
      ) {
        triggerMoodChange("happy");
      } else {
        triggerMoodChange("focused");
      }
      const _aiDuration = Date.now() - (_sendStartTime ?? Date.now());
      const _hasWS = _sendHasWebSearch ?? false;
      const _tpSteps = [
        "Reviewing your request...",
        "Analyzing context...",
        ...(_hasWS ? ["Searching the web..."] : []),
        ...(_aiDuration > 2000 ? ["Performing deep analysis..."] : []),
        "Composing response...",
      ];
      addMessage("assistant", finalContent, actions, undefined, {
        steps: _tpSteps,
        searchQueries: _hasWS ? [(_lastUserMsg ?? "").slice(0, 80)] : undefined,
        duration: _aiDuration,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      toast.error(`AI error: ${msg}`);
      addMessage("assistant", `Sorry, I encountered an error: ${msg}`);
    } finally {
      setAIActive(false);
      setLoading(false);
      setTimeout(scrollToBottom, 50);
    }
  };

  const handleSend = () => {
    sendMessage(input, pendingImages);
    setPendingImages([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePaste = useCallback((e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    const imageItems: DataTransferItem[] = [];
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith("image/")) {
        imageItems.push(items[i]);
      }
    }
    if (imageItems.length === 0) return;
    e.preventDefault();
    for (const item of imageItems) {
      const file = item.getAsFile();
      if (!file) continue;
      readFileAsDataUrl(file).then((dataUrl) => {
        setPendingImages((prev) => [
          ...prev,
          {
            dataUrl,
            mimeType: file.type,
            name: file.name || `pasted-image-${Date.now()}.png`,
          },
        ]);
      });
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f: File) =>
      f.type.startsWith("image/"),
    );
    for (const file of files) {
      readFileAsDataUrl(file as File).then((dataUrl) => {
        setPendingImages((prev) => [
          ...prev,
          {
            dataUrl,
            mimeType: file.type,
            name: file.name || `dropped-image-${Date.now()}.png`,
          },
        ]);
      });
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []).filter((f: File) =>
        f.type.startsWith("image/"),
      );
      for (const file of files) {
        readFileAsDataUrl(file as File).then((dataUrl) => {
          setPendingImages((prev) => [
            ...prev,
            {
              dataUrl,
              mimeType: file.type,
              name: file.name || `uploaded-image-${Date.now()}.png`,
            },
          ]);
        });
      }
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [],
  );

  const removePendingImage = useCallback((index: number) => {
    setPendingImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const dismissTooltip = useCallback(() => {
    setShowTooltip(false);
    try {
      localStorage.setItem("void-chat-image-tooltip", "dismissed");
    } catch {
      // ignore
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 192)}px`;
  };

  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  useEffect(() => {
    if (braveApiKey) {
      (window as unknown as Record<string, string>).__braveApiKey = braveApiKey;
    }
  }, [braveApiKey]);

  const handleMicClick = () => {
    const SpeechRecognitionCtor =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      toast.error(
        "Your browser does not support speech input. Try Chrome or Edge.",
      );
      return;
    }

    if (micActive && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setMicActive(false);
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setTimeout(() => {
          if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 192)}px`;
            textareaRef.current.focus();
          }
        }, 10);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setMicActive(false);
      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        toast.error(
          "Microphone access denied. Please allow microphone permissions.",
        );
      } else if (event.error === "no-speech") {
        toast.warning("No speech detected. Try again.");
      } else {
        toast.error(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setMicActive(false);
    };

    recognitionRef.current = recognition;
    setMicActive(true);
    try {
      recognition.start();
    } catch (_e) {
      setMicActive(false);
      toast.error("Could not start speech recognition.");
    }
  };

  // Mood: curious when chat panel first mounts
  useEffect(() => {
    triggerMoodChange("curious");
  }, []);

  const isEmpty = messages.length <= 1;
  const visionSupported = isVisionCapable(currentProvider);

  return (
    <div
      className="flex flex-col h-full overflow-hidden relative"
      style={{
        background: "var(--panel-bg, var(--background))",
        minWidth: "280px",
        color: "var(--foreground, #f0f6fc)",
      }}
      data-ocid="chat.panel"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {/* Drag overlay */}
      {dragOver && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none animate-pulse"
          style={{
            background: "color-mix(in oklch, var(--accent) 8%, transparent)",
            border:
              "2px dashed color-mix(in oklch, var(--accent) 55%, transparent)",
          }}
        >
          <div className="text-center">
            <ImageIcon
              className="w-10 h-10 mx-auto mb-2"
              style={{ color: "var(--accent)" }}
            />
            <p
              className="font-medium text-sm"
              style={{ color: "var(--accent)" }}
            >
              Drop image to analyze
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div
        className="flex-shrink-0 px-3 py-2.5 border-b flex items-center gap-2"
        style={{
          background: "var(--panel-bg, var(--background))",
          borderColor: "var(--border)",
        }}
      >
        <Bot
          className="w-4 h-4 flex-shrink-0"
          style={{ color: "var(--accent)" }}
        />
        <span
          className="text-sm font-semibold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          VOID AI
        </span>
        {visionSupported && (
          <Badge
            variant="outline"
            className="text-[10px] flex items-center gap-1 flex-shrink-0"
            style={{
              borderColor:
                "color-mix(in oklch, var(--accent) 40%, transparent)",
              color: "var(--accent)",
              background: "color-mix(in oklch, var(--accent) 8%, transparent)",
            }}
          >
            <Camera className="w-3 h-3" /> Vision
          </Badge>
        )}
        <div className="flex-1 min-w-0" />
        <Badge
          variant="outline"
          className="text-[10px] truncate max-w-[90px] flex-shrink-0"
          title={selectedModel}
          style={{
            borderColor: "color-mix(in oklch, var(--accent) 30%, transparent)",
            color: "var(--accent)",
            background: "color-mix(in oklch, var(--accent) 5%, transparent)",
          }}
        >
          {selectedModel}
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          className="w-7 h-7 flex-shrink-0 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          style={{ color: "var(--muted-foreground)" }}
          onClick={clearMessages}
          title="Clear conversation"
          data-ocid="chat.clear_button"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
        <button
          type="button"
          onClick={() => setAiFileMode(!aiFileMode)}
          className={`text-xs px-2 py-1 rounded border transition-colors flex-shrink-0 ${
            aiFileMode
              ? "bg-green-600/20 border-green-500/50 text-green-400"
              : ""
          }`}
          style={
            !aiFileMode
              ? {
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  color: "var(--muted-foreground)",
                }
              : undefined
          }
          title="When ON, AI can create and edit files automatically"
          data-ocid="chat.file_mode_toggle"
        >
          File {aiFileMode ? "ON" : "OFF"}
        </button>
      </div>

      {/* Message list */}
      <ScrollArea
        className="flex-1 min-h-0 px-3 py-3"
        ref={scrollRef}
        style={{ background: "var(--panel-bg,#0d1117)" }}
      >
        <div className="space-y-2">
          {messages.map((msg, idx) => (
            <div key={msg.id}>
              {msg.role === "assistant" &&
                (
                  msg as ChatMessage & {
                    thoughtProcess?: {
                      steps: string[];
                      searchQueries?: string[];
                      sources?: { url: string; title: string }[];
                      duration?: number;
                    };
                  }
                ).thoughtProcess && (
                  <ThoughtProcessPanel
                    tp={
                      (
                        msg as ChatMessage & {
                          thoughtProcess: {
                            steps: string[];
                            searchQueries?: string[];
                            sources?: { url: string; title: string }[];
                            duration?: number;
                          };
                        }
                      ).thoughtProcess
                    }
                  />
                )}
              <MessageBubble
                message={msg}
                index={idx}
                providerLabel={providerLabel}
                modelLabel={selectedModel}
              />
            </div>
          ))}
          {isLoading && <LoadingDots />}
        </div>

        {isEmpty && !isLoading && (
          <div className="mt-6 space-y-3" data-ocid="chat.empty_state">
            <p
              className="text-xs text-center"
              style={{ color: "var(--muted-foreground)" }}
            >
              Try asking:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  type="button"
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="px-3 py-1.5 rounded-full text-xs border transition-colors hover:opacity-80"
                  style={{
                    background: "var(--card)",
                    color: "var(--foreground)",
                    borderColor: "var(--border)",
                  }}
                  data-ocid="chat.suggested_prompt_button"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}
      </ScrollArea>

      {/* Bottom input bar */}
      <div
        className="flex-shrink-0 border-t p-3 space-y-2"
        style={{
          background: "var(--panel-bg, var(--background))",
          borderColor: "var(--border)",
        }}
      >
        {/* Vision warning */}
        {!visionSupported && pendingImages.length > 0 && (
          <div
            className="flex items-center gap-2 text-[11px] rounded px-2 py-1.5 border"
            style={{
              color: "#fbbf24",
              background: "rgba(251,191,36,0.08)",
              borderColor: "rgba(251,191,36,0.2)",
            }}
          >
            <ImageIcon className="w-3.5 h-3.5 shrink-0" />
            <span>
              This provider does not support image analysis. Switch to GPT-4o,
              Claude 3.5, or Gemini for vision.
            </span>
          </div>
        )}

        {/* Pending images preview */}
        {pendingImages.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {pendingImages.map((img, i) => (
              <div
                key={`${img.name}-${i}`}
                className="relative shrink-0 w-14 h-14 rounded-lg overflow-hidden border group"
                style={{
                  background: "rgba(0,0,0,0.4)",
                  borderColor: "var(--border)",
                }}
                data-ocid={`chat.pending_image.${i + 1}`}
              >
                <img
                  src={img.dataUrl}
                  alt={img.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePendingImage(i)}
                  className="absolute top-0.5 right-0.5 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  data-ocid={`chat.remove_pending_image.${i + 1}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Provider + model selects */}
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={currentProvider} onValueChange={handleProviderChange}>
            <SelectTrigger
              className="h-7 text-xs w-[110px] flex-shrink-0"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
              data-ocid="chat.provider_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              {Object.entries(PROVIDER_LABELS).map(([id, label]) => (
                <SelectItem
                  key={id}
                  value={id}
                  className="text-xs"
                  style={{ color: "var(--foreground)" }}
                >
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedModel} onValueChange={setModel}>
            <SelectTrigger
              className="h-7 text-xs w-[150px] flex-shrink-0"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
              data-ocid="chat.model_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              {providerModels.map((m) => (
                <SelectItem
                  key={m}
                  value={m}
                  className="text-xs"
                  style={{ color: "var(--foreground)" }}
                >
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {currentProvider !== "ollama" && !apiKey && (
            <span className="text-[10px] text-amber-400/90">No API key</span>
          )}
        </div>

        {/* Textarea + action buttons */}
        <div className="flex items-end gap-2">
          <div className="relative flex-1 min-w-0">
            {showTooltip && (
              <div
                className="absolute -top-8 left-0 text-[10px] px-2 py-1 rounded flex items-center gap-1 border z-10"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  color: "var(--muted-foreground)",
                }}
              >
                <ImageIcon className="w-3 h-3" />
                Paste or drag images here
                <button
                  type="button"
                  onClick={dismissTooltip}
                  className="ml-1 opacity-70 hover:opacity-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask VOID AI anything..."
              className="min-h-[56px] max-h-48 text-sm resize-none w-full py-2 px-3 rounded-lg transition-colors border"
              style={{
                background: "var(--input,#1c2333)",
                borderColor: micActive
                  ? "color-mix(in oklch, var(--accent) 60%, transparent)"
                  : "var(--border,#30363d)",
                color: "var(--foreground,#f0f6fc)",
                boxShadow: micActive
                  ? "0 0 0 2px color-mix(in oklch, var(--accent) 20%, transparent)"
                  : undefined,
              }}
              rows={1}
              onPaste={
                handlePaste as unknown as React.ClipboardEventHandler<HTMLTextAreaElement>
              }
              data-ocid="chat.input"
            />
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
          <Button
            size="icon"
            variant="ghost"
            className="h-9 w-9 shrink-0 transition-colors"
            style={{ color: "var(--muted-foreground)" }}
            onClick={() => fileInputRef.current?.click()}
            title="Attach image"
            data-ocid="chat.attach_image_button"
          >
            <Paperclip className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className={`h-9 w-9 shrink-0 transition-colors ${micActive ? "animate-pulse" : ""}`}
            style={{
              color: micActive ? "var(--accent)" : "var(--muted-foreground)",
            }}
            onClick={handleMicClick}
            title="Voice input"
            data-ocid="chat.mic_button"
          >
            <Mic className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            className="h-9 w-9 shrink-0 border transition-colors"
            style={{
              background: "color-mix(in oklch, var(--accent) 18%, transparent)",
              color: "var(--accent)",
              borderColor:
                "color-mix(in oklch, var(--accent) 35%, transparent)",
            }}
            onClick={handleSend}
            disabled={
              isLoading || (!input.trim() && pendingImages.length === 0)
            }
            data-ocid="chat.send_button"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
