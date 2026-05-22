import { useSettingsStore } from "@/store/useSettingsStore";
export const PROVIDER_MODEL_MAP: Record<string, string[]> = {
  openai: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"],
  anthropic: [
    "claude-3-5-sonnet-20241022",
    "claude-3-opus-20240229",
    "claude-3-5-haiku-20241022",
  ],
  gemini: ["gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash"],
  mistral: ["mistral-large-latest", "mistral-small-latest", "open-mistral-7b"],
  groq: ["llama-3.3-70b-versatile", "llama3-8b-8192", "mixtral-8x7b-32768"],
  together: [
    "meta-llama/Llama-3-70b-chat-hf",
    "mistralai/Mixtral-8x7B-Instruct-v0.1",
    "togethercomputer/llama-2-70b-chat",
  ],
  perplexity: [
    "llama-3.1-sonar-large-128k-online",
    "llama-3.1-sonar-small-128k-online",
    "llama-3.1-70b-instruct",
  ],
  deepseek: ["deepseek-chat", "deepseek-coder", "deepseek-reasoner"],
  xai: ["grok-2-latest", "grok-beta", "grok-vision-beta"],
  ollama: ["llama3.2", "llama3.1", "codellama", "mistral", "phi3"],
  fireworks: [
    "accounts/fireworks/models/llama-v3p1-70b-instruct",
    "accounts/fireworks/models/mixtral-8x7b-instruct",
    "accounts/fireworks/models/llama-v3p1-8b-instruct",
  ],
  openrouter: [
    "openai/gpt-4o",
    "anthropic/claude-3.5-sonnet",
    "google/gemini-flash-1.5",
    "meta-llama/llama-3.1-70b-instruct",
    "mistralai/mixtral-8x7b-instruct",
  ],
};

export const PROVIDER_LABELS: Record<string, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  gemini: "Google Gemini",
  mistral: "Mistral",
  groq: "Groq",
  together: "Together AI",
  perplexity: "Perplexity",
  deepseek: "Deepseek",
  xai: "xAI / Grok",
  ollama: "Ollama (local)",
  fireworks: "Fireworks AI",
  openrouter: "OpenRouter",
};

export const PROVIDER_KEY_MAP: Record<string, string | null> = {
  openai: "openaiApiKey",
  anthropic: "anthropicApiKey",
  gemini: "geminiApiKey",
  mistral: "mistralApiKey",
  groq: "groqApiKey",
  together: "togetherApiKey",
  perplexity: "perplexityApiKey",
  deepseek: "deepseekApiKey",
  xai: "xaiApiKey",
  ollama: null,
  fireworks: "fireworksApiKey",
  openrouter: "openrouterApiKey",
};

export function isVisionCapable(provider: string): boolean {
  return [
    "openai",
    "anthropic",
    "gemini",
    "mistral",
    "groq",
    "openrouter",
  ].includes(provider);
}

type ImageAttachment = { dataUrl: string; mimeType: string; name: string };

type MessageParam = {
  role: string;
  content: string;
  images?: ImageAttachment[];
};

export async function callAIProvider(
  messages: MessageParam[],
  options?: { provider?: string; model?: string },
): Promise<string> {
  let provider = "openai";
  try {
    const settings = useSettingsStore.getState();
    provider = options?.provider || settings.aiProvider || "openai";
    const model =
      options?.model || PROVIDER_MODEL_MAP[provider]?.[0] || "gpt-4o";

    const keyField = PROVIDER_KEY_MAP[provider];
    const apiKey = keyField
      ? (settings[keyField as keyof typeof settings] as string) || ""
      : "";

    if (provider !== "ollama" && !apiKey) {
      return `No API key set for ${PROVIDER_LABELS[provider] || provider}. Go to Settings > API Keys to add one.`;
    }

    const visionCapable = isVisionCapable(provider);

    // Pre-process messages for non-vision providers
    const processedMessages = messages.map((m) => {
      if (!visionCapable && (m.images || []).length > 0) {
        return {
          ...m,
          content: `${m.content}\n\n[Note: The user attached ${m.images!.length} image(s), but ${PROVIDER_LABELS[provider] || provider} does not support image analysis. Switch to GPT-4o, Claude 3.5, or Gemini for vision capabilities.]`,
          images: undefined,
        };
      }
      return m;
    });

    function buildOpenAIContent(
      msg: MessageParam,
    ): Array<{ type: string; text?: string; image_url?: { url: string } }> {
      const parts: Array<{
        type: string;
        text?: string;
        image_url?: { url: string };
      }> = [];
      if (msg.content) {
        parts.push({ type: "text", text: msg.content });
      }
      for (const img of msg.images || []) {
        parts.push({ type: "image_url", image_url: { url: img.dataUrl } });
      }
      return parts;
    }

    // OpenAI-compatible base URL map
    const OPENAI_COMPAT: Record<string, string> = {
      openai: "https://api.openai.com",
      mistral: "https://api.mistral.ai",
      groq: "https://api.groq.com/openai",
      together: "https://api.together.xyz",
      perplexity: "https://api.perplexity.ai",
      xai: "https://api.x.ai",
      fireworks: "https://api.fireworks.ai/inference",
    };

    if (OPENAI_COMPAT[provider]) {
      const base = OPENAI_COMPAT[provider];
      const bodyMessages = processedMessages.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          return { role: m.role, content: buildOpenAIContent(m) };
        }
        return { role: m.role, content: m.content };
      });
      const res = await fetch(`${base}/v1/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: bodyMessages,
          max_tokens: 2000,
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        return (
          err.error?.message || `HTTP ${res.status} error from ${provider}`
        );
      }
      const data = (await res.json()) as {
        choices: Array<{ message: { content: string } }>;
      };
      return data.choices[0].message.content;
    }

    if (provider === "deepseek") {
      const bodyMessages = processedMessages.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          return { role: m.role, content: buildOpenAIContent(m) };
        }
        return { role: m.role, content: m.content };
      });
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: bodyMessages,
          max_tokens: 2000,
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        return err.error?.message || `HTTP ${res.status} error from deepseek`;
      }
      const data = (await res.json()) as {
        choices: Array<{ message: { content: string } }>;
      };
      return data.choices[0].message.content;
    }

    if (provider === "anthropic") {
      const systemMsg = processedMessages.find((m) => m.role === "system");
      const nonSystem = processedMessages.filter((m) => m.role !== "system");
      const anthropicMessages = nonSystem.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          const content: Array<{
            type: string;
            text?: string;
            source?: { type: string; media_type: string; data: string };
          }> = [];
          if (m.content) {
            content.push({ type: "text", text: m.content });
          }
          for (const img of m.images || []) {
            const base64 = img.dataUrl.split(",")[1] || "";
            content.push({
              type: "image",
              source: {
                type: "base64",
                media_type: img.mimeType,
                data: base64,
              },
            });
          }
          return { role: m.role, content };
        }
        return { role: m.role, content: m.content };
      });
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model,
          max_tokens: 2000,
          system: systemMsg?.content ?? "",
          messages: anthropicMessages,
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        return err.error?.message || `HTTP ${res.status} error from anthropic`;
      }
      const data = (await res.json()) as { content: Array<{ text: string }> };
      return data.content[0].text;
    }

    if (provider === "gemini") {
      const contents = processedMessages
        .filter((m) => m.role !== "system")
        .map((m) => {
          const hasImages = (m.images || []).length > 0;
          if (hasImages && visionCapable) {
            const parts: Array<{
              text?: string;
              inlineData?: { mimeType: string; data: string };
            }> = [];
            if (m.content) {
              parts.push({ text: m.content });
            }
            for (const img of m.images || []) {
              const base64 = img.dataUrl.split(",")[1] || "";
              parts.push({
                inlineData: {
                  mimeType: img.mimeType,
                  data: base64,
                },
              });
            }
            return {
              role: m.role === "assistant" ? "model" : "user",
              parts,
            };
          }
          return {
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          };
        });
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents }),
        },
      );
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        return err.error?.message || `HTTP ${res.status} error from gemini`;
      }
      const data = (await res.json()) as {
        candidates: Array<{ content: { parts: Array<{ text: string }> } }>;
      };
      return data.candidates[0].content.parts[0].text;
    }

    if (provider === "ollama") {
      const ollamaMessages = processedMessages.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          const content = m.content;
          const images = (m.images || []).map(
            (img) => img.dataUrl.split(",")[1] || "",
          );
          return { role: m.role, content, images };
        }
        return { role: m.role, content: m.content };
      });
      const res = await fetch("http://localhost:11434/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: ollamaMessages,
          stream: false,
        }),
      });
      if (!res.ok) {
        return `HTTP ${res.status} error from ollama — is it running?`;
      }
      const data = (await res.json()) as { message: { content: string } };
      return data.message.content;
    }

    if (provider === "openrouter") {
      const bodyMessages = processedMessages.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          return { role: m.role, content: buildOpenAIContent(m) };
        }
        return { role: m.role, content: m.content };
      });
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": "https://void-studio.app",
        },
        body: JSON.stringify({
          model,
          messages: bodyMessages,
          max_tokens: 2000,
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        return err.error?.message || `HTTP ${res.status} error from openrouter`;
      }
      const data = (await res.json()) as {
        choices: Array<{ message: { content: string } }>;
      };
      return data.choices[0].message.content;
    }

    return `Unknown provider: ${provider}`;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return `Error calling ${PROVIDER_LABELS[provider] || provider}: ${msg}. Please check your connection and API key.`;
  }
}
