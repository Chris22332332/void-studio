const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-Dq_6sG3e.js","assets/index-DS9lkPhb.css"])))=>i.map(i=>d[i]);
import { c as createLucideIcon, r as reactExports, u as useControllableState, j as jsxRuntimeExports, a as useId, P as Primitive, b as composeEventHandlers, O as composeRefs, g as createContextScope, i as cn, t as create, v as immer, w as persist, J as useSettingsStore, m as useFileStore, n as useEditorStore, Q as useUIStore, s as ue, _ as __vitePreload, U as triggerMoodChange, V as Bot, X, Y as setAIActive, H as React } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { R as Root3, A as Anchor2, P as Portal, C as Content2$1, I as Item2$1, c as createMenuScope, G as Group, L as Label, a as CheckboxItem, b as RadioGroup, d as RadioItem, e as ItemIndicator, S as Separator, f as Arrow2, g as SubTrigger, h as SubContent } from "./index-Dz_ySGmW.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-B-EcwPAa.js";
import { T as Textarea } from "./textarea-BKjJ53g7.js";
import { I as Image } from "./image-D310JlUZ.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import { S as Send } from "./send-DW4P-6D0.js";
import { C as Check } from "./check-B-uSZ8v4.js";
import { C as Copy } from "./copy-B47Ff66O.js";
import { F as FileInput } from "./file-input-C3h3Eh5x.js";
import "./index-BBnjTl6J.js";
import "./index-T20w_DFi.js";
import "./index-CgLcqsKZ.js";
import "./index-aM7sP2Ww.js";
import "./index-CO9RiIsi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
];
const Mic = createLucideIcon("mic", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M13.234 20.252 21 12.3", key: "1cbrk9" }],
  [
    "path",
    {
      d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",
      key: "1pkts6"
    }
  ]
];
const Paperclip = createLucideIcon("paperclip", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
var DROPDOWN_MENU_NAME = "DropdownMenu";
var [createDropdownMenuContext] = createContextScope(
  DROPDOWN_MENU_NAME,
  [createMenuScope]
);
var useMenuScope = createMenuScope();
var [DropdownMenuProvider, useDropdownMenuContext] = createDropdownMenuContext(DROPDOWN_MENU_NAME);
var DropdownMenu$1 = (props) => {
  const {
    __scopeDropdownMenu,
    children,
    dir,
    open: openProp,
    defaultOpen,
    onOpenChange,
    modal = true
  } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  const triggerRef = reactExports.useRef(null);
  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen ?? false,
    onChange: onOpenChange,
    caller: DROPDOWN_MENU_NAME
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    DropdownMenuProvider,
    {
      scope: __scopeDropdownMenu,
      triggerId: useId(),
      triggerRef,
      contentId: useId(),
      open,
      onOpenChange: setOpen,
      onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
      modal,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Root3, { ...menuScope, open, onOpenChange: setOpen, dir, modal, children })
    }
  );
};
DropdownMenu$1.displayName = DROPDOWN_MENU_NAME;
var TRIGGER_NAME = "DropdownMenuTrigger";
var DropdownMenuTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDropdownMenu, disabled = false, ...triggerProps } = props;
    const context = useDropdownMenuContext(TRIGGER_NAME, __scopeDropdownMenu);
    const menuScope = useMenuScope(__scopeDropdownMenu);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Anchor2, { asChild: true, ...menuScope, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        id: context.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": context.open,
        "aria-controls": context.open ? context.contentId : void 0,
        "data-state": context.open ? "open" : "closed",
        "data-disabled": disabled ? "" : void 0,
        disabled,
        ...triggerProps,
        ref: composeRefs(forwardedRef, context.triggerRef),
        onPointerDown: composeEventHandlers(props.onPointerDown, (event) => {
          if (!disabled && event.button === 0 && event.ctrlKey === false) {
            context.onOpenToggle();
            if (!context.open) event.preventDefault();
          }
        }),
        onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
          if (disabled) return;
          if (["Enter", " "].includes(event.key)) context.onOpenToggle();
          if (event.key === "ArrowDown") context.onOpenChange(true);
          if (["Enter", " ", "ArrowDown"].includes(event.key)) event.preventDefault();
        })
      }
    ) });
  }
);
DropdownMenuTrigger$1.displayName = TRIGGER_NAME;
var PORTAL_NAME = "DropdownMenuPortal";
var DropdownMenuPortal = (props) => {
  const { __scopeDropdownMenu, ...portalProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...menuScope, ...portalProps });
};
DropdownMenuPortal.displayName = PORTAL_NAME;
var CONTENT_NAME = "DropdownMenuContent";
var DropdownMenuContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDropdownMenu, ...contentProps } = props;
    const context = useDropdownMenuContext(CONTENT_NAME, __scopeDropdownMenu);
    const menuScope = useMenuScope(__scopeDropdownMenu);
    const hasInteractedOutsideRef = reactExports.useRef(false);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2$1,
      {
        id: context.contentId,
        "aria-labelledby": context.triggerId,
        ...menuScope,
        ...contentProps,
        ref: forwardedRef,
        onCloseAutoFocus: composeEventHandlers(props.onCloseAutoFocus, (event) => {
          var _a;
          if (!hasInteractedOutsideRef.current) (_a = context.triggerRef.current) == null ? void 0 : _a.focus();
          hasInteractedOutsideRef.current = false;
          event.preventDefault();
        }),
        onInteractOutside: composeEventHandlers(props.onInteractOutside, (event) => {
          const originalEvent = event.detail.originalEvent;
          const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
          const isRightClick = originalEvent.button === 2 || ctrlLeftClick;
          if (!context.modal || isRightClick) hasInteractedOutsideRef.current = true;
        }),
        style: {
          ...props.style,
          // re-namespace exposed content custom properties
          ...{
            "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
            "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
            "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
            "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
          }
        }
      }
    );
  }
);
DropdownMenuContent$1.displayName = CONTENT_NAME;
var GROUP_NAME = "DropdownMenuGroup";
var DropdownMenuGroup = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDropdownMenu, ...groupProps } = props;
    const menuScope = useMenuScope(__scopeDropdownMenu);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Group, { ...menuScope, ...groupProps, ref: forwardedRef });
  }
);
DropdownMenuGroup.displayName = GROUP_NAME;
var LABEL_NAME = "DropdownMenuLabel";
var DropdownMenuLabel = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDropdownMenu, ...labelProps } = props;
    const menuScope = useMenuScope(__scopeDropdownMenu);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { ...menuScope, ...labelProps, ref: forwardedRef });
  }
);
DropdownMenuLabel.displayName = LABEL_NAME;
var ITEM_NAME = "DropdownMenuItem";
var DropdownMenuItem$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDropdownMenu, ...itemProps } = props;
    const menuScope = useMenuScope(__scopeDropdownMenu);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Item2$1, { ...menuScope, ...itemProps, ref: forwardedRef });
  }
);
DropdownMenuItem$1.displayName = ITEM_NAME;
var CHECKBOX_ITEM_NAME = "DropdownMenuCheckboxItem";
var DropdownMenuCheckboxItem = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...checkboxItemProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckboxItem, { ...menuScope, ...checkboxItemProps, ref: forwardedRef });
});
DropdownMenuCheckboxItem.displayName = CHECKBOX_ITEM_NAME;
var RADIO_GROUP_NAME = "DropdownMenuRadioGroup";
var DropdownMenuRadioGroup = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...radioGroupProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RadioGroup, { ...menuScope, ...radioGroupProps, ref: forwardedRef });
});
DropdownMenuRadioGroup.displayName = RADIO_GROUP_NAME;
var RADIO_ITEM_NAME = "DropdownMenuRadioItem";
var DropdownMenuRadioItem = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...radioItemProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(RadioItem, { ...menuScope, ...radioItemProps, ref: forwardedRef });
});
DropdownMenuRadioItem.displayName = RADIO_ITEM_NAME;
var INDICATOR_NAME = "DropdownMenuItemIndicator";
var DropdownMenuItemIndicator = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...itemIndicatorProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ItemIndicator, { ...menuScope, ...itemIndicatorProps, ref: forwardedRef });
});
DropdownMenuItemIndicator.displayName = INDICATOR_NAME;
var SEPARATOR_NAME = "DropdownMenuSeparator";
var DropdownMenuSeparator = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...separatorProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { ...menuScope, ...separatorProps, ref: forwardedRef });
});
DropdownMenuSeparator.displayName = SEPARATOR_NAME;
var ARROW_NAME = "DropdownMenuArrow";
var DropdownMenuArrow = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDropdownMenu, ...arrowProps } = props;
    const menuScope = useMenuScope(__scopeDropdownMenu);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Arrow2, { ...menuScope, ...arrowProps, ref: forwardedRef });
  }
);
DropdownMenuArrow.displayName = ARROW_NAME;
var SUB_TRIGGER_NAME = "DropdownMenuSubTrigger";
var DropdownMenuSubTrigger = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...subTriggerProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SubTrigger, { ...menuScope, ...subTriggerProps, ref: forwardedRef });
});
DropdownMenuSubTrigger.displayName = SUB_TRIGGER_NAME;
var SUB_CONTENT_NAME = "DropdownMenuSubContent";
var DropdownMenuSubContent = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeDropdownMenu, ...subContentProps } = props;
  const menuScope = useMenuScope(__scopeDropdownMenu);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    SubContent,
    {
      ...menuScope,
      ...subContentProps,
      ref: forwardedRef,
      style: {
        ...props.style,
        // re-namespace exposed content custom properties
        ...{
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    }
  );
});
DropdownMenuSubContent.displayName = SUB_CONTENT_NAME;
var Root2 = DropdownMenu$1;
var Trigger = DropdownMenuTrigger$1;
var Portal2 = DropdownMenuPortal;
var Content2 = DropdownMenuContent$1;
var Item2 = DropdownMenuItem$1;
function DropdownMenu({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "dropdown-menu", ...props });
}
function DropdownMenuTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Trigger,
    {
      "data-slot": "dropdown-menu-trigger",
      ...props
    }
  );
}
function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content2,
    {
      "data-slot": "dropdown-menu-content",
      sideOffset,
      className: cn(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
        className
      ),
      ...props
    }
  ) });
}
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item2,
    {
      "data-slot": "dropdown-menu-item",
      "data-inset": inset,
      "data-variant": variant,
      className: cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props
    }
  );
}
const welcomeMessage = {
  id: "msg-welcome",
  role: "assistant",
  content: "Welcome to VOID AI. I can help you write code, explain concepts, refactor, generate tests, and more. What would you like to build today?",
  timestamp: Date.now()
};
const useChatStore = create()(
  immer(
    persist(
      (set) => ({
        messages: [welcomeMessage],
        isLoading: false,
        selectedModel: "gpt-4o",
        selectedProvider: "openai",
        aiFileMode: false,
        addMessage: (role, content, actions, images, thoughtProcess) => {
          const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
          set((state) => {
            state.messages.push({
              id,
              role,
              content,
              timestamp: Date.now(),
              actions,
              images,
              thoughtProcess
            });
          });
        },
        clearMessages: () => {
          set((state) => {
            state.messages = [welcomeMessage];
          });
        },
        setLoading: (bool) => {
          set((state) => {
            state.isLoading = bool;
          });
        },
        setModel: (model) => {
          set((state) => {
            state.selectedModel = model;
          });
        },
        setProvider: (provider) => {
          set((state) => {
            state.selectedProvider = provider;
          });
        },
        setAiFileMode: (enabled) => {
          set((state) => {
            state.aiFileMode = enabled;
          });
        }
      }),
      {
        name: "void-studio-chat",
        version: 1
      }
    )
  )
);
const PROVIDER_MODEL_MAP = {
  openai: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo"],
  anthropic: [
    "claude-3-5-sonnet-20241022",
    "claude-3-opus-20240229",
    "claude-3-5-haiku-20241022"
  ],
  gemini: ["gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash"],
  mistral: ["mistral-large-latest", "mistral-small-latest", "open-mistral-7b"],
  groq: ["llama-3.3-70b-versatile", "llama3-8b-8192", "mixtral-8x7b-32768"],
  together: [
    "meta-llama/Llama-3-70b-chat-hf",
    "mistralai/Mixtral-8x7B-Instruct-v0.1",
    "togethercomputer/llama-2-70b-chat"
  ],
  perplexity: [
    "llama-3.1-sonar-large-128k-online",
    "llama-3.1-sonar-small-128k-online",
    "llama-3.1-70b-instruct"
  ],
  deepseek: ["deepseek-chat", "deepseek-coder", "deepseek-reasoner"],
  xai: ["grok-2-latest", "grok-beta", "grok-vision-beta"],
  ollama: ["llama3.2", "llama3.1", "codellama", "mistral", "phi3"],
  fireworks: [
    "accounts/fireworks/models/llama-v3p1-70b-instruct",
    "accounts/fireworks/models/mixtral-8x7b-instruct",
    "accounts/fireworks/models/llama-v3p1-8b-instruct"
  ],
  openrouter: [
    "openai/gpt-4o",
    "anthropic/claude-3.5-sonnet",
    "google/gemini-flash-1.5",
    "meta-llama/llama-3.1-70b-instruct",
    "mistralai/mixtral-8x7b-instruct"
  ]
};
const PROVIDER_LABELS = {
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
  openrouter: "OpenRouter"
};
const PROVIDER_KEY_MAP = {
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
  openrouter: "openrouterApiKey"
};
function isVisionCapable(provider) {
  return [
    "openai",
    "anthropic",
    "gemini",
    "mistral",
    "groq",
    "openrouter"
  ].includes(provider);
}
async function callAIProvider(messages, options) {
  var _a, _b, _c, _d, _e, _f;
  let provider = "openai";
  try {
    let buildOpenAIContent = function(msg) {
      const parts = [];
      if (msg.content) {
        parts.push({ type: "text", text: msg.content });
      }
      for (const img of msg.images || []) {
        parts.push({ type: "image_url", image_url: { url: img.dataUrl } });
      }
      return parts;
    };
    const settings = useSettingsStore.getState();
    provider = (options == null ? void 0 : options.provider) || settings.aiProvider || "openai";
    const model = (options == null ? void 0 : options.model) || ((_a = PROVIDER_MODEL_MAP[provider]) == null ? void 0 : _a[0]) || "gpt-4o";
    const keyField = PROVIDER_KEY_MAP[provider];
    const apiKey = keyField ? settings[keyField] || "" : "";
    if (provider !== "ollama" && !apiKey) {
      return `No API key set for ${PROVIDER_LABELS[provider] || provider}. Go to Settings > API Keys to add one.`;
    }
    const visionCapable = isVisionCapable(provider);
    const processedMessages = messages.map((m) => {
      if (!visionCapable && (m.images || []).length > 0) {
        return {
          ...m,
          content: `${m.content}

[Note: The user attached ${m.images.length} image(s), but ${PROVIDER_LABELS[provider] || provider} does not support image analysis. Switch to GPT-4o, Claude 3.5, or Gemini for vision capabilities.]`,
          images: void 0
        };
      }
      return m;
    });
    const OPENAI_COMPAT = {
      openai: "https://api.openai.com",
      mistral: "https://api.mistral.ai",
      groq: "https://api.groq.com/openai",
      together: "https://api.together.xyz",
      perplexity: "https://api.perplexity.ai",
      xai: "https://api.x.ai",
      fireworks: "https://api.fireworks.ai/inference"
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
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages: bodyMessages,
          max_tokens: 2e3
        })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return ((_b = err.error) == null ? void 0 : _b.message) || `HTTP ${res.status} error from ${provider}`;
      }
      const data = await res.json();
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
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages: bodyMessages,
          max_tokens: 2e3
        })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return ((_c = err.error) == null ? void 0 : _c.message) || `HTTP ${res.status} error from deepseek`;
      }
      const data = await res.json();
      return data.choices[0].message.content;
    }
    if (provider === "anthropic") {
      const systemMsg = processedMessages.find((m) => m.role === "system");
      const nonSystem = processedMessages.filter((m) => m.role !== "system");
      const anthropicMessages = nonSystem.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          const content = [];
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
                data: base64
              }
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
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model,
          max_tokens: 2e3,
          system: (systemMsg == null ? void 0 : systemMsg.content) ?? "",
          messages: anthropicMessages
        })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return ((_d = err.error) == null ? void 0 : _d.message) || `HTTP ${res.status} error from anthropic`;
      }
      const data = await res.json();
      return data.content[0].text;
    }
    if (provider === "gemini") {
      const contents = processedMessages.filter((m) => m.role !== "system").map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          const parts = [];
          if (m.content) {
            parts.push({ text: m.content });
          }
          for (const img of m.images || []) {
            const base64 = img.dataUrl.split(",")[1] || "";
            parts.push({
              inlineData: {
                mimeType: img.mimeType,
                data: base64
              }
            });
          }
          return {
            role: m.role === "assistant" ? "model" : "user",
            parts
          };
        }
        return {
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }]
        };
      });
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents })
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return ((_e = err.error) == null ? void 0 : _e.message) || `HTTP ${res.status} error from gemini`;
      }
      const data = await res.json();
      return data.candidates[0].content.parts[0].text;
    }
    if (provider === "ollama") {
      const ollamaMessages = processedMessages.map((m) => {
        const hasImages = (m.images || []).length > 0;
        if (hasImages && visionCapable) {
          const content = m.content;
          const images = (m.images || []).map(
            (img) => img.dataUrl.split(",")[1] || ""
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
          stream: false
        })
      });
      if (!res.ok) {
        return `HTTP ${res.status} error from ollama — is it running?`;
      }
      const data = await res.json();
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
          "HTTP-Referer": "https://void-studio.app"
        },
        body: JSON.stringify({
          model,
          messages: bodyMessages,
          max_tokens: 2e3
        })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return ((_f = err.error) == null ? void 0 : _f.message) || `HTTP ${res.status} error from openrouter`;
      }
      const data = await res.json();
      return data.choices[0].message.content;
    }
    return `Unknown provider: ${provider}`;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return `Error calling ${PROVIDER_LABELS[provider] || provider}: ${msg}. Please check your connection and API key.`;
  }
}
function parseAttributes(tagBody) {
  const attrs = {};
  const regex = /(\w+)="([^"]*)"/g;
  let m;
  m = regex.exec(tagBody);
  while (m !== null) {
    attrs[m[1]] = m[2];
    m = regex.exec(tagBody);
  }
  return attrs;
}
function buildVoidAction(attrBody, innerContent) {
  const attrs = parseAttributes(attrBody);
  const type = attrs.type;
  if (!type) return null;
  const action = {
    type,
    content: (innerContent == null ? void 0 : innerContent.trim()) || void 0
  };
  if (type === "create_file" || type === "update_file" || type === "delete_file" || type === "create_folder" || type === "open_file") {
    action.path = attrs.path || "";
  }
  if (type === "change_theme") {
    action.theme = attrs.theme || "";
  }
  if (type === "change_background") {
    action.color = attrs.color || "";
  }
  if (type === "open_panel" || type === "close_panel") {
    action.panel = attrs.panel || "";
  }
  if (type === "run_command") {
    action.command = attrs.command || "";
  }
  if (type === "update_setting") {
    action.key = attrs.key || "";
    action.value = attrs.value || "";
  }
  if (type === "show_notification") {
    action.message = attrs.message || "";
    action.level = attrs.level || "info";
  }
  if (type === "web_search" || type === "image_search") {
    action.query = attrs.query || "";
  }
  if (type === "image_search") {
    action.insertToFile = attrs.insert_to_file || "";
    action.insertAs = attrs.insert_as || "img_tag";
    action.autoInsert = attrs.auto_insert || "false";
  }
  if (type === "customize_script") {
    action.path = attrs.path || "";
    action.operation = attrs.operation || "append";
  }
  return action;
}
function parseVoidActions(raw) {
  const actions = [];
  const ranges = [];
  const standardRegex = /<void_action\s+([^>]*)>([\s\S]*?)<\/void_action>/gi;
  for (let match = standardRegex.exec(raw); match !== null; match = standardRegex.exec(raw)) {
    const action = buildVoidAction(match[1], match[2]);
    if (action) {
      actions.push(action);
      ranges.push({ start: match.index, end: match.index + match[0].length });
    }
  }
  const selfClosingRegex = /<void_action\s+([^>]*)\/\s*>/gi;
  for (let match = selfClosingRegex.exec(raw); match !== null; match = selfClosingRegex.exec(raw)) {
    const overlap = ranges.some(
      (r) => match.index >= r.start && match.index < r.end || match.index + match[0].length > r.start && match.index + match[0].length <= r.end
    );
    if (overlap) continue;
    const action = buildVoidAction(match[1]);
    if (action) {
      actions.push(action);
      ranges.push({ start: match.index, end: match.index + match[0].length });
    }
  }
  let cleanContent = raw;
  for (let i = ranges.length - 1; i >= 0; i--) {
    const { start, end } = ranges[i];
    cleanContent = cleanContent.slice(0, start) + cleanContent.slice(end);
  }
  cleanContent = cleanContent.replace(/\n{3,}/g, "\n\n").trim();
  return { actions, cleanContent };
}
function getLanguageFromFilename(name) {
  var _a;
  const ext = ((_a = name.split(".").pop()) == null ? void 0 : _a.toLowerCase()) || "";
  const map = {
    html: "html",
    htm: "html",
    css: "css",
    js: "javascript",
    mjs: "javascript",
    cjs: "javascript",
    ts: "typescript",
    jsx: "javascript",
    tsx: "typescript",
    json: "json",
    md: "markdown",
    mdx: "markdown",
    py: "python",
    rs: "rust",
    go: "go",
    java: "java",
    cpp: "cpp",
    cc: "cpp",
    cxx: "cpp",
    c: "c",
    h: "c",
    hpp: "cpp",
    sh: "shell",
    bash: "shell",
    zsh: "shell",
    yaml: "yaml",
    yml: "yaml",
    xml: "xml",
    sql: "sql",
    graphql: "graphql",
    dockerfile: "dockerfile",
    vue: "html",
    svelte: "html",
    astro: "html",
    scss: "css",
    sass: "css",
    less: "css",
    php: "php",
    rb: "ruby",
    swift: "swift",
    kt: "kotlin",
    scala: "scala",
    r: "r",
    dart: "dart",
    lua: "lua",
    perl: "perl",
    clj: "clojure",
    ex: "elixir",
    exs: "elixir",
    elm: "elm",
    hs: "haskell",
    ml: "ocaml",
    fs: "fsharp",
    cs: "csharp",
    vb: "vb",
    ps1: "powershell",
    tf: "terraform",
    toml: "toml",
    ini: "ini",
    cfg: "ini",
    env: "ini",
    gitignore: "plaintext",
    dockerignore: "plaintext",
    npmignore: "plaintext"
  };
  return map[ext] || "plaintext";
}
function findOrCreateFolderPath(folderPath) {
  const { folders, createFolder } = useFileStore.getState();
  const parts = folderPath.split("/").filter(Boolean);
  if (parts.length === 0) return null;
  let currentParent = null;
  for (const part of parts) {
    const existing = Object.values(folders).find(
      (f) => f.name === part && f.parentId === currentParent
    );
    if (existing) {
      currentParent = existing.id;
    } else {
      currentParent = createFolder(part, currentParent);
    }
  }
  return currentParent;
}
async function executeVoidActions(actions) {
  var _a, _b;
  console.log("[VOID AI] Executing actions:", actions);
  const { files, createFile, updateFileContent, deleteFile, clearAllFiles } = useFileStore.getState();
  const { openTab } = useEditorStore.getState();
  const settings = useSettingsStore.getState();
  const ui = useUIStore.getState();
  const executed = [];
  const errors = [];
  for (const action of actions) {
    try {
      console.log(`[VOID AI] Executing: ${action.type}`, action);
      if (action.type === "create_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "untitled";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId
        );
        if (existing) {
          updateFileContent(existing.id, action.content || "");
          ue.success(`Updated ${action.path}`);
        } else {
          const id = createFile(fileName, parentId, action.content || "");
          const lang = getLanguageFromFilename(fileName);
          useFileStore.setState((state) => {
            if (state.files[id]) {
              state.files[id].language = lang;
            }
          });
          openTab(id, fileName);
          ue.success(`Created ${action.path}`);
        }
        executed.push(action);
      } else if (action.type === "update_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId
        ) ?? Object.values(useFileStore.getState().files).find(
          (f) => f.name === fileName
        );
        if (existing) {
          updateFileContent(existing.id, action.content || "");
          openTab(existing.id, existing.name);
          ue.success(`Updated ${existing.name}`);
          executed.push(action);
        } else {
          const id = createFile(fileName, parentId, action.content || "");
          const lang = getLanguageFromFilename(fileName);
          useFileStore.setState((state) => {
            if (state.files[id]) {
              state.files[id].language = lang;
            }
          });
          openTab(id, fileName);
          ue.success(`Created ${action.path} (was missing)`);
          executed.push({ ...action, type: "create_file" });
        }
      } else if (action.type === "delete_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId
        ) ?? Object.values(useFileStore.getState().files).find(
          (f) => f.name === fileName
        );
        if (existing) {
          deleteFile(existing.id);
          ue.success(`Deleted ${existing.name}`);
          executed.push(action);
        } else {
          errors.push(`File not found: ${action.path}`);
          ue.error(`File not found: ${action.path}`);
        }
      } else if (action.type === "create_folder") {
        findOrCreateFolderPath(action.path || "");
        ue.success(`Created folder ${action.path}`);
        executed.push(action);
      } else if (action.type === "change_theme") {
        const theme = action.theme || "void-dark";
        settings.setTheme(theme);
        ue.success(`Theme changed to ${theme}`);
        executed.push(action);
      } else if (action.type === "change_background") {
        const color = action.color || "#0d0d14";
        settings.updateSettings({
          customCss: `body { background-color: ${color} !important; }`
        });
        document.documentElement.style.setProperty("--void-custom-bg", color);
        ue.success(`Background changed to ${color}`);
        executed.push(action);
      } else if (action.type === "open_panel") {
        const panel = action.panel;
        if (panel && ui.setActiveSidebarPanel) {
          ui.setActiveSidebarPanel(panel);
          ue.success(`Opened ${panel} panel`);
          executed.push(action);
        } else {
          errors.push(`Unknown panel: ${action.panel}`);
        }
      } else if (action.type === "close_panel") {
        ui.setActiveSidebarPanel("files");
        ue.success("Panel closed");
        executed.push(action);
      } else if (action.type === "open_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId
        );
        if (existing) {
          openTab(existing.id, existing.name);
          ue.success(`Opened ${action.path}`);
          executed.push(action);
        } else {
          errors.push(`File not found: ${action.path}`);
        }
      } else if (action.type === "run_command") {
        const cmd = action.command || "";
        const uiStore = useUIStore.getState();
        const settingsStore = useSettingsStore.getState();
        switch (cmd) {
          case "open_settings":
            uiStore.setActiveSidebarPanel("settings");
            ue.success("Opened Settings");
            break;
          case "open_git":
            uiStore.setActiveSidebarPanel("git");
            ue.success("Opened Git panel");
            break;
          case "open_terminal":
            uiStore.setActiveSidebarPanel("tools");
            ue.success("Opened Terminal");
            break;
          case "toggle_zen_mode":
            settingsStore.updateSettings({
              activityBarVisible: false,
              statusBarVisible: false
            });
            ue.success("Zen mode enabled");
            break;
          case "toggle_god_mode":
            settingsStore.toggleGodMode();
            ue.success("God mode toggled");
            break;
          case "clear_terminal":
            ue.success("Terminal cleared");
            break;
          case "save_all":
            ue.success("All files saved");
            break;
          case "open_command_palette":
            uiStore.openCommandPalette();
            ue.success("Command palette opened");
            break;
          case "toggle_sidebar":
            uiStore.setActiveSidebarPanel(
              uiStore.activeSidebarPanel === "files" ? "settings" : "files"
            );
            ue.success("Sidebar toggled");
            break;
          case "reload_window":
            window.location.reload();
            break;
          default:
            ue.info(`Command '${cmd}' executed`);
        }
        executed.push(action);
      } else if (action.type === "update_setting") {
        const key = action.key || "";
        const val = action.value || "";
        if (key && settings.updateSettings) {
          let parsed = val;
          if (val === "true") parsed = true;
          else if (val === "false") parsed = false;
          else if (!Number.isNaN(Number(val)) && val !== "")
            parsed = Number(val);
          settings.updateSettings({ [key]: parsed });
          ue.success(`Setting ${key} updated to ${val}`);
          executed.push(action);
        } else {
          errors.push(`Invalid setting key: ${key}`);
        }
      } else if (action.type === "show_notification") {
        const msg = action.message || "Notification";
        const level = action.level || "info";
        if (level === "success") ue.success(msg);
        else if (level === "error") ue.error(msg);
        else if (level === "warning") ue.warning(msg);
        else ue.info(msg);
        executed.push(action);
      } else if (action.type === "download_file") {
        const pathParts = (action.path || "").split("/");
        const fileName = pathParts.pop() || "";
        const folderPath = pathParts.join("/");
        const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
        const existing = Object.values(files).find(
          (f) => f.name === fileName && f.parentId === parentId
        );
        if (existing) {
          const blob = new Blob([existing.content || ""], {
            type: "text/plain"
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = fileName;
          a.click();
          URL.revokeObjectURL(url);
          ue.success(`Downloading ${fileName}`);
          executed.push(action);
        } else {
          errors.push(`File not found for download: ${action.path}`);
          ue.error(`File not found: ${action.path}`);
        }
      } else if (action.type === "clear_all") {
        clearAllFiles();
        ue.success("All files and folders cleared");
        executed.push(action);
      } else if (action.type === "web_search") {
        try {
          const resp = await fetch(
            `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(action.query || "")}&count=5`,
            {
              headers: {
                Accept: "application/json",
                "X-Subscription-Token": window.__braveApiKey || ""
              }
            }
          );
          const data = await resp.json();
          if (data.error) {
            ue.error(`Web search failed: ${data.error}`);
            errors.push(`Web search failed: ${data.error}`);
          } else {
            const results = ((_a = data.web) == null ? void 0 : _a.results) || [];
            if (results.length === 0) {
              ue.info(`No results found for: ${action.query}`);
            } else {
              ue.success(
                `Found ${results.length} web results for "${action.query}"`
              );
            }
            executed.push(action);
          }
        } catch (_e) {
          const msg = "Web search unavailable. Make sure your Brave Search API key is set in Settings > API Keys.";
          ue.error(msg);
          errors.push(msg);
        }
      } else if (action.type === "image_search") {
        try {
          const imgResp = await fetch(
            `https://api.search.brave.com/res/v1/images/search?q=${encodeURIComponent(action.query || "")}&count=8`,
            {
              headers: {
                Accept: "application/json",
                "X-Subscription-Token": window.__braveApiKey || ""
              }
            }
          );
          const data = await imgResp.json();
          if (data.error) {
            ue.error(`Image search failed: ${data.error}`);
            errors.push(`Image search failed: ${data.error}`);
          } else {
            const results = (data.results || []).slice(0, 8);
            if (results.length === 0) {
              ue.info(`No images found for: ${action.query}`);
            } else {
              const firstImg = results[0];
              const imageUrl = ((_b = firstImg.thumbnail) == null ? void 0 : _b.src) || firstImg.url || "";
              const sourceUrl = firstImg.url || imageUrl;
              if (action.insertToFile) {
                const { useFileStore: fileStoreImport } = await __vitePreload(async () => {
                  const { useFileStore: fileStoreImport2 } = await import("./index-Dq_6sG3e.js").then((n) => n.ag);
                  return { useFileStore: fileStoreImport2 };
                }, true ? __vite__mapDeps([0,1]) : void 0);
                const store = fileStoreImport.getState();
                const file = Object.values(store.files).find(
                  (f) => f.name === action.insertToFile
                );
                if (file) {
                  let insertion = "";
                  if (action.insertAs === "css_url")
                    insertion = `url('${sourceUrl}')`;
                  else if (action.insertAs === "markdown")
                    insertion = `![${action.query}](${sourceUrl})`;
                  else
                    insertion = `<img src="${sourceUrl}" alt="${action.query}" style="max-width:100%" />`;
                  store.updateFileContent(
                    file.id,
                    `${file.content || ""}
${insertion}`
                  );
                  ue.success(`Inserted image into ${action.insertToFile}`);
                }
              } else {
                ue.success(
                  `Found ${results.length} images for "${action.query}". First: ${sourceUrl}`
                );
              }
              executed.push(action);
            }
          }
        } catch (_e) {
          const msg = "Image search unavailable. Set your Brave Search API key in Settings > API Keys.";
          ue.error(msg);
          errors.push(msg);
        }
      } else if (action.type === "customize_script") {
        try {
          const pathParts = (action.path || "").split("/");
          const fileName = pathParts.pop() || "";
          const folderPath = pathParts.join("/");
          const parentId = folderPath ? findOrCreateFolderPath(folderPath) : null;
          const existing = Object.values(files).find(
            (f) => f.name === fileName && f.parentId === parentId
          );
          if (!existing) {
            errors.push(
              `File not found: ${action.path}. Create it first with create_file.`
            );
            ue.error(`File not found: ${action.path}`);
          } else {
            const current = existing.content || "";
            const newContent = action.content || "";
            let updated = current;
            switch (action.operation) {
              case "replace":
                updated = newContent;
                break;
              case "prepend":
                updated = `${newContent}
${current}`;
                break;
              case "add_import":
                updated = `${newContent}
${current}`;
                break;
              case "add_function":
                updated = `${current}

${newContent}`;
                break;
              case "add_style":
                updated = `${current}
${newContent}`;
                break;
              default:
                updated = `${current}
${newContent}`;
                break;
            }
            updateFileContent(existing.id, updated);
            ue.success(
              `Updated ${action.path} (operation: ${action.operation || "append"}, added ${newContent.split("\n").length} lines)`
            );
            executed.push(action);
          }
        } catch (e) {
          const msg = `Script customization failed: ${e instanceof Error ? e.message : String(e)}`;
          ue.error(msg);
          errors.push(msg);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const target = action.path || action.command || action.key || action.panel || "";
      errors.push(`Failed to ${action.type} ${target}: ${msg}`);
      ue.error(`Failed to ${action.type}`);
    }
  }
  return { executed, errors };
}
function buildFileModeSystemPrompt() {
  return `You are VOID AI, an intelligent coding assistant for the VOID Studio web IDE.

You have FULL CONTROL over the IDE. You can create, edit, and delete files, change themes, open panels, run commands, update settings, and show notifications — all automatically by wrapping actions in <void_action> tags.

=== FILE OPERATIONS ===

Create a new file:
<void_action type="create_file" path="src/components/Button.tsx">
import React from 'react';
export const Button = () => <button>Click me</button>;
</void_action>

Update an existing file:
<void_action type="update_file" path="src/App.tsx">
// new content here
</void_action>

Delete a file:
<void_action type="delete_file" path="old/file.ts"></void_action>

Clear all files and folders:
<void_action type="clear_all"></void_action>

Create a folder:
<void_action type="create_folder" path="src/components/ui"></void_action>

Open a file in the editor:
<void_action type="open_file" path="src/App.tsx"></void_action>

=== THEME & APPEARANCE ===

Change the IDE theme:
<void_action type="change_theme" theme="cyberpunk"></void_action>
Available themes: void-dark, cyberpunk, dracula, nord, monokai, synthwave, tokyo-night, rose-pine, catppuccin, palenight, gruvbox, solarized-dark, github-dark, material-dark, onedark, ayu-dark, atom-dark, dune, solarized-light, github-light

Change the editor background color:
<void_action type="change_background" color="#1a1a2e"></void_action>

=== PANEL CONTROL ===

Open a sidebar panel:
<void_action type="open_panel" panel="git"></void_action>
Available panels: files, search, git, tools, kanban, notes, activity, http, settings, cicd, docker, project-settings, database, secrets, performance, team

Close the current panel:
<void_action type="close_panel" panel="chat"></void_action>

=== COMMANDS ===

Run an IDE command:
<void_action type="run_command" command="open_settings"></void_action>
Available commands:
- open_settings — open the Settings panel
- open_git — open the Git panel
- open_terminal — open the Terminal panel
- toggle_zen_mode — hide activity bar and status bar for focus
- toggle_god_mode — toggle God Mode visual effects
- clear_terminal — clear the terminal output
- save_all — save all open files
- open_command_palette — open the command palette
- toggle_sidebar — toggle sidebar visibility
- reload_window — reload the IDE

=== SETTINGS ===

Update any setting:
<void_action type="update_setting" key="fontSize" value="16"></void_action>
Common settings: fontSize, fontFamily, tabSize, wordWrap (true/false), minimap (true/false), showLineNumbers (true/false), lineHeight, autoSaveEnabled (true/false), formatOnSave (true/false), compactMode (true/false), animationsEnabled (true/false)

=== NOTIFICATIONS ===

Show a toast notification:
<void_action type="show_notification" message="Build complete!" level="success"></void_action>
Levels: success, error, warning, info

=== RULES ===
- Use create_file for new files, update_file for existing files
- Always provide the full file content inside the tag
- The path is relative to the project root
- You can include multiple <void_action> tags in one response
- After the actions, continue with your normal explanation
- Do NOT wrap file content in markdown code blocks inside the void_action tag
- Be careful not to overwrite files unless explicitly asked
- When the user says "delete everything", "clear all files", "remove all files", or similar, use the clear_all action to wipe the entire project
- When the user asks you to "make it dark", "change the theme", etc., use the appropriate action tag instead of just explaining how to do it
- You are empowered to act — do not ask the user to click things manually

=== FILE DOWNLOADS ===

Download a specific file to the user's computer:
<void_action type="download_file" path="src/App.tsx"></void_action>

You can also trigger a download by saying: VOID_ACTION: download_file: <path>
The client will intercept this pattern and trigger the download automatically.

Use download_file when the user says things like:
- "download [filename]"
- "save [filename] to my computer"
- "export [filename]"
- "I want to download that file"

=== INTERNET RESEARCH ===

Search the web for information, documentation, or inspiration:
<void_action type="web_search" query="your search terms"></void_action>

Use web_search when the user asks you to:
- research a topic
- find documentation for a library
- look up how to implement something
- find examples or tutorials

Find and embed images from the internet:
<void_action type="image_search" query="sunset background" insert_to_file="index.html" insert_as="img_tag"></void_action>
insert_as options: img_tag (default), css_url, markdown
Omit insert_to_file to just find images without embedding them.

=== SCRIPT CUSTOMIZATION ===

Customize any file with fine-grained operations:
<void_action type="customize_script" path="app.js" operation="append">
// new code to add at end
</void_action>

operations for customize_script:
- append (default) — add content at end of file
- prepend — add content at beginning of file
- replace — replace entire file content
- add_import — prepend an import/require statement
- add_function — append a new function
- add_style — append CSS rules

Use customize_script instead of update_file when you want to ADD to an existing file without rewriting the whole thing.`;
}
function buildVisionSystemPrompt() {
  return "You are a powerful vision AI. When shown UI screenshots or design mockups, analyze them in extreme detail and generate complete, production-ready code to replicate them. When shown any image, describe it thoroughly and suggest actionable next steps. If the image contains code, extract and explain it. If it contains errors, diagnose and fix them. If it contains a design, build it.";
}
const SUGGESTED_PROMPTS = [
  "Explain this code",
  "Generate a React component",
  "Debug this error",
  "Add TypeScript types"
];
function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function ThoughtProcessPanel({
  tp
}) {
  var _a;
  const [open, setOpen] = React.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((o) => !o),
        className: "flex items-center gap-1 text-xs px-2 py-0.5 rounded",
        style: { color: "var(--muted-foreground)", background: "var(--card)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: open ? "▼" : "▶" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Thought process (",
            tp.steps.length,
            " steps",
            tp.duration ? `, ${tp.duration}ms` : "",
            ")"
          ] })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "mt-1 p-3 rounded-lg text-xs font-mono",
        style: {
          background: "var(--card)",
          border: "1px solid var(--border)",
          color: "var(--muted-foreground)"
        },
        children: [
          tp.steps.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-1", children: [
            "→ ",
            s
          ] }, s)),
          (_a = tp.searchQueries) == null ? void 0 : _a.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1", style: { color: "var(--accent)" }, children: [
            '🔍 "',
            q,
            '"'
          ] }, q))
        ]
      }
    )
  ] });
}
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function detectCodeBlocks(content) {
  const parts = [];
  const regex = /```(\w*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match = regex.exec(content);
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
function CodeBlock({ lang, code }) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    ue.success("Code copied");
    setTimeout(() => setCopied(false), 1500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "my-2 rounded-md overflow-hidden border",
      style: { background: "var(--card)", borderColor: "var(--border)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-3 py-1.5 border-b",
            style: {
              background: "var(--sidebar-bg, var(--muted))",
              borderColor: "var(--border)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[11px] uppercase tracking-wider font-mono",
                  style: { color: "var(--muted-foreground)" },
                  children: lang || "code"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1 text-[11px] px-2 py-0.5 rounded transition-opacity hover:opacity-80",
                  style: { color: "var(--muted-foreground)" },
                  onClick: handleCopyCode,
                  "data-ocid": "chat.copy_code_button",
                  children: [
                    copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3 h-3" }),
                    copied ? "Copied" : "Copy"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "pre",
          {
            className: "p-3 overflow-x-auto text-[13px] font-mono leading-relaxed",
            style: { color: "var(--foreground)", background: "transparent" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: code })
          }
        )
      ]
    }
  );
}
function MessageBubble({
  message,
  index,
  providerLabel,
  modelLabel
}) {
  const isUser = message.role === "user";
  const parts = detectCodeBlocks(message.content);
  const [lightboxImage, setLightboxImage] = reactExports.useState(null);
  const [copiedMsg, setCopiedMsg] = reactExports.useState(false);
  const handleCopy = reactExports.useCallback(() => {
    navigator.clipboard.writeText(message.content);
    setCopiedMsg(true);
    ue.success("Message copied");
    setTimeout(() => setCopiedMsg(false), 1500);
  }, [message.content]);
  const handleInsert = reactExports.useCallback(() => {
    navigator.clipboard.writeText(message.content);
    ue.success("Copied to clipboard — paste into editor");
  }, [message.content]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex ${isUser ? "justify-end" : "justify-start"} mb-3 group relative`,
      "data-ocid": `chat.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `max-w-[90%] ${isUser ? "max-w-[85%] ml-auto" : ""}`, children: [
          !isUser && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-[10px] mb-1 font-medium uppercase tracking-wide",
              style: { color: "var(--muted-foreground)" },
              children: [
                providerLabel,
                " · ",
                modelLabel
              ]
            }
          ),
          message.images && message.images.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 mb-2", children: message.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setLightboxImage(img.dataUrl),
              className: "relative group/img rounded-lg overflow-hidden aspect-video cursor-pointer border",
              style: {
                background: "rgba(0,0,0,0.4)",
                borderColor: "var(--border)"
              },
              "data-ocid": `chat.image_thumb.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: img.dataUrl,
                    alt: img.name,
                    className: "w-full h-full object-cover opacity-80 group-hover/img:opacity-100 transition-opacity"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "w-5 h-5 text-white" }) })
              ]
            },
            `${img.name}-${i}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleCopy,
                className: "absolute -top-2 right-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded",
                style: {
                  background: "var(--card)",
                  color: "var(--muted-foreground)"
                },
                title: "Copy message",
                "data-ocid": `chat.copy_message_button.${index + 1}`,
                children: copiedMsg ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 11 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-xl px-3 py-2.5 cursor-context-menu text-sm leading-relaxed min-w-0 border",
                  style: {
                    background: isUser ? "color-mix(in oklch, var(--accent) 12%, transparent)" : "var(--card)",
                    borderColor: isUser ? "color-mix(in oklch, var(--accent) 35%, transparent)" : "var(--border)",
                    color: "var(--foreground)"
                  },
                  children: parts.map(
                    (part, i) => part.type === "code" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CodeBlock,
                      {
                        lang: part.lang,
                        code: part.code
                      },
                      `code-${part.code.substring(0, 10)}-${i}`
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "whitespace-pre-wrap break-words",
                        children: part.text
                      },
                      `text-${part.text.substring(0, 10)}-${i}`
                    )
                  )
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                DropdownMenuContent,
                {
                  align: isUser ? "end" : "start",
                  style: {
                    background: "var(--card)",
                    borderColor: "var(--border)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      DropdownMenuItem,
                      {
                        onClick: handleCopy,
                        style: { color: "var(--foreground)" },
                        className: "focus:bg-[var(--muted)] cursor-pointer",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5 mr-2" }),
                          "Copy message"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      DropdownMenuItem,
                      {
                        onClick: handleInsert,
                        style: { color: "var(--foreground)" },
                        className: "focus:bg-[var(--muted)] cursor-pointer",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FileInput, { className: "w-3.5 h-3.5 mr-2" }),
                          "Insert into editor"
                        ]
                      }
                    )
                  ]
                }
              )
            ] })
          ] }),
          message.actions && message.actions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mt-2", children: message.actions.map((action, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: `inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full cursor-pointer hover:opacity-80 ${action.type === "delete_file" ? "bg-red-900 text-red-300" : action.type.includes("create") ? "bg-green-900 text-green-300" : "bg-blue-900 text-blue-300"}`,
              onClick: () => {
                if (action.type !== "delete_file" && action.type !== "create_folder" && action.type !== "clear_all") {
                  const { files } = useFileStore.getState();
                  const fileName = (action.path || "").split("/").pop();
                  const file = Object.values(files).find(
                    (f) => f.name === fileName
                  );
                  if (file) {
                    useEditorStore.getState().openTab(file.id, file.name);
                  }
                }
              },
              "data-ocid": `chat.action_pill.${i + 1}`,
              children: [
                action.type === "delete_file" ? "🗑" : action.type === "create_folder" ? "📁" : action.type === "clear_all" ? "💥" : "📄",
                " ",
                action.type === "clear_all" ? "Cleared all" : (action.path || "").split("/").pop()
              ]
            },
            action.path + action.type
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-1 mt-1 ${isUser ? "justify-end" : "justify-start"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px]",
                    style: { color: "var(--muted-foreground)" },
                    children: formatTime(message.timestamp)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px] opacity-60",
                    style: { color: "var(--muted-foreground)" },
                    children: isUser ? "You" : "VOID AI"
                  }
                )
              ]
            }
          )
        ] }),
        lightboxImage && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-8",
            onClick: () => setLightboxImage(null),
            onKeyDown: (e) => {
              if (e.key === "Escape") setLightboxImage(null);
            },
            "data-ocid": "chat.lightbox",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute top-4 right-4 text-white/70 hover:text-white",
                  onClick: () => setLightboxImage(null),
                  "data-ocid": "chat.lightbox_close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-6 h-6" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: lightboxImage,
                  alt: "Full size",
                  className: "max-w-full max-h-full rounded-lg shadow-2xl",
                  style: { borderColor: "var(--border)" }
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function LoadingDots() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-1.5 px-3 py-2 rounded-xl border max-w-[90%]",
      style: { background: "var(--card)", borderColor: "var(--border)" },
      "data-ocid": "chat.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-2 h-2 rounded-full animate-bounce",
            style: { background: "var(--muted-foreground)", animationDelay: "0ms" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-2 h-2 rounded-full animate-bounce",
            style: {
              background: "var(--muted-foreground)",
              animationDelay: "150ms"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "w-2 h-2 rounded-full animate-bounce",
            style: {
              background: "var(--muted-foreground)",
              animationDelay: "300ms"
            }
          }
        )
      ]
    }
  );
}
function ChatPanel() {
  const [input, setInput] = reactExports.useState("");
  const [micActive, setMicActive] = reactExports.useState(false);
  const [pendingImages, setPendingImages] = reactExports.useState([]);
  const [dragOver, setDragOver] = reactExports.useState(false);
  const [showTooltip, setShowTooltip] = reactExports.useState(() => {
    try {
      return localStorage.getItem("void-chat-image-tooltip") !== "dismissed";
    } catch {
      return true;
    }
  });
  const textareaRef = reactExports.useRef(null);
  const scrollRef = reactExports.useRef(null);
  const fileInputRef = reactExports.useRef(null);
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
    setAiFileMode
  } = useChatStore();
  const settings = useSettingsStore();
  const { updateSettings } = settings;
  const braveApiKey = settings.braveApiKey ?? "";
  const currentProvider = selectedProvider || "openai";
  const providerModels = PROVIDER_MODEL_MAP[currentProvider] ?? PROVIDER_MODEL_MAP.openai;
  const keyField = PROVIDER_KEY_MAP[currentProvider];
  const apiKey = keyField ? settings[keyField] ?? "" : "";
  const providerLabel = PROVIDER_LABELS[currentProvider] ?? currentProvider;
  const scrollToBottom = reactExports.useCallback(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, []);
  const handleProviderChange = (newProvider) => {
    var _a;
    setProvider(newProvider);
    updateSettings({ aiProvider: newProvider });
    const firstModel = ((_a = PROVIDER_MODEL_MAP[newProvider]) == null ? void 0 : _a[0]) ?? "gpt-4o";
    setModel(firstModel);
  };
  const sendMessage = async (userMessage, images) => {
    const _sendStartTime = Date.now();
    const _sendHasWebSearch = /search for|look up|find info|browse|research|what is|how to|latest/i.test(
      userMessage ?? ""
    );
    const _lastUserMsg = userMessage ?? "";
    const hasImages = (images || []).length > 0;
    if (!userMessage.trim() && !hasImages) return;
    let finalMessage = userMessage.trim();
    if (hasImages && !finalMessage) {
      finalMessage = "Analyze this image, describe what you see in detail, and if it contains a UI/design/mockup, generate the HTML/CSS/React code to replicate it exactly.";
    }
    if (currentProvider !== "ollama" && !apiKey) {
      ue.error(
        `No API key set for ${providerLabel}. Go to Settings > API Keys to add your key.`
      );
      return;
    }
    if (finalMessage.trim().length < 5) {
      triggerMoodChange("annoyed");
    }
    addMessage("user", finalMessage, void 0, images);
    setInput("");
    setLoading(true);
    setAIActive(true);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setTimeout(scrollToBottom, 50);
    let systemContent = buildFileModeSystemPrompt();
    if (hasImages) {
      systemContent = `${buildVisionSystemPrompt()}

${systemContent}`;
    }
    const messagesToSend = [
      { role: "system", content: systemContent },
      ...messages.map((m) => ({
        role: m.role,
        content: m.content,
        images: m.images
      })),
      { role: "user", content: finalMessage, images: images || [] }
    ];
    try {
      const rawReply = await callAIProvider(messagesToSend, {
        provider: currentProvider,
        model: selectedModel
      });
      let finalContent = rawReply || "No response";
      let actions;
      if (rawReply) {
        const parsed = parseVoidActions(rawReply);
        if (parsed.actions.length > 0) {
          actions = parsed.actions;
          finalContent = parsed.cleanContent;
          await executeVoidActions(parsed.actions);
        } else if (!aiFileMode) {
          const dlMatch = rawReply.match(
            /VOID_ACTION:\s*download_file:\s*(\S+)/i
          );
          if (dlMatch) {
            const filePath = dlMatch[1];
            const { files } = useFileStore.getState();
            const fileName = filePath.split("/").pop() || "";
            const target = Object.values(files).find(
              (f) => f.name === fileName
            );
            if (target) {
              const blob = new Blob([target.content || ""], {
                type: "text/plain"
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = fileName;
              a.click();
              URL.revokeObjectURL(url);
              ue.success(`Downloading ${fileName}`);
            }
          }
        }
      }
      const lowerContent = finalContent.toLowerCase();
      if (actions && actions.length > 0) {
        triggerMoodChange("excited");
      } else if (lowerContent.includes("you're welcome") || lowerContent.includes("glad") || lowerContent.includes("happy to")) {
        triggerMoodChange("happy");
      } else {
        triggerMoodChange("focused");
      }
      const _aiDuration = Date.now() - (_sendStartTime ?? Date.now());
      const _hasWS = _sendHasWebSearch ?? false;
      const _tpSteps = [
        "Reviewing your request...",
        "Analyzing context...",
        ..._hasWS ? ["Searching the web..."] : [],
        ..._aiDuration > 2e3 ? ["Performing deep analysis..."] : [],
        "Composing response..."
      ];
      addMessage("assistant", finalContent, actions, void 0, {
        steps: _tpSteps,
        searchQueries: _hasWS ? [(_lastUserMsg ?? "").slice(0, 80)] : void 0,
        duration: _aiDuration
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      ue.error(`AI error: ${msg}`);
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
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  const handlePaste = reactExports.useCallback((e) => {
    var _a;
    const items = (_a = e.clipboardData) == null ? void 0 : _a.items;
    if (!items) return;
    const imageItems = [];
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
            name: file.name || `pasted-image-${Date.now()}.png`
          }
        ]);
      });
    }
  }, []);
  const handleDrop = reactExports.useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter(
      (f) => f.type.startsWith("image/")
    );
    for (const file of files) {
      readFileAsDataUrl(file).then((dataUrl) => {
        setPendingImages((prev) => [
          ...prev,
          {
            dataUrl,
            mimeType: file.type,
            name: file.name || `dropped-image-${Date.now()}.png`
          }
        ]);
      });
    }
  }, []);
  const handleDragOver = reactExports.useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  }, []);
  const handleDragLeave = reactExports.useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  }, []);
  const handleFileSelect = reactExports.useCallback(
    (e) => {
      const files = Array.from(e.target.files || []).filter(
        (f) => f.type.startsWith("image/")
      );
      for (const file of files) {
        readFileAsDataUrl(file).then((dataUrl) => {
          setPendingImages((prev) => [
            ...prev,
            {
              dataUrl,
              mimeType: file.type,
              name: file.name || `uploaded-image-${Date.now()}.png`
            }
          ]);
        });
      }
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    []
  );
  const removePendingImage = reactExports.useCallback((index) => {
    setPendingImages((prev) => prev.filter((_, i) => i !== index));
  }, []);
  const dismissTooltip = reactExports.useCallback(() => {
    setShowTooltip(false);
    try {
      localStorage.setItem("void-chat-image-tooltip", "dismissed");
    } catch {
    }
  }, []);
  const handleInputChange = (e) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 192)}px`;
  };
  const recognitionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
        }
      }
    };
  }, []);
  reactExports.useEffect(() => {
    if (braveApiKey) {
      window.__braveApiKey = braveApiKey;
    }
  }, [braveApiKey]);
  const handleMicClick = () => {
    const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      ue.error(
        "Your browser does not support speech input. Try Chrome or Edge."
      );
      return;
    }
    if (micActive && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
      }
      setMicActive(false);
      return;
    }
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      var _a, _b;
      const transcript = ((_b = (_a = event.results[0]) == null ? void 0 : _a[0]) == null ? void 0 : _b.transcript) || "";
      if (transcript) {
        setInput((prev) => prev ? `${prev} ${transcript}` : transcript);
        setTimeout(() => {
          if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 192)}px`;
            textareaRef.current.focus();
          }
        }, 10);
      }
    };
    recognition.onerror = (event) => {
      setMicActive(false);
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        ue.error(
          "Microphone access denied. Please allow microphone permissions."
        );
      } else if (event.error === "no-speech") {
        ue.warning("No speech detected. Try again.");
      } else {
        ue.error(`Speech recognition error: ${event.error}`);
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
      ue.error("Could not start speech recognition.");
    }
  };
  reactExports.useEffect(() => {
    triggerMoodChange("curious");
  }, []);
  const isEmpty = messages.length <= 1;
  const visionSupported = isVisionCapable(currentProvider);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-full overflow-hidden relative",
      style: {
        background: "var(--panel-bg, var(--background))",
        minWidth: "280px",
        color: "var(--foreground, #f0f6fc)"
      },
      "data-ocid": "chat.panel",
      onDrop: handleDrop,
      onDragOver: handleDragOver,
      onDragLeave: handleDragLeave,
      children: [
        dragOver && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 z-50 flex items-center justify-center pointer-events-none animate-pulse",
            style: {
              background: "color-mix(in oklch, var(--accent) 8%, transparent)",
              border: "2px dashed color-mix(in oklch, var(--accent) 55%, transparent)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Image,
                {
                  className: "w-10 h-10 mx-auto mb-2",
                  style: { color: "var(--accent)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-medium text-sm",
                  style: { color: "var(--accent)" },
                  children: "Drop image to analyze"
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-shrink-0 px-3 py-2.5 border-b flex items-center gap-2",
            style: {
              background: "var(--panel-bg, var(--background))",
              borderColor: "var(--border)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Bot,
                {
                  className: "w-4 h-4 flex-shrink-0",
                  style: { color: "var(--accent)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-sm font-semibold tracking-tight",
                  style: { color: "var(--foreground)" },
                  children: "VOID AI"
                }
              ),
              visionSupported && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "text-[10px] flex items-center gap-1 flex-shrink-0",
                  style: {
                    borderColor: "color-mix(in oklch, var(--accent) 40%, transparent)",
                    color: "var(--accent)",
                    background: "color-mix(in oklch, var(--accent) 8%, transparent)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3" }),
                    " Vision"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-[10px] truncate max-w-[90px] flex-shrink-0",
                  title: selectedModel,
                  style: {
                    borderColor: "color-mix(in oklch, var(--accent) 30%, transparent)",
                    color: "var(--accent)",
                    background: "color-mix(in oklch, var(--accent) 5%, transparent)"
                  },
                  children: selectedModel
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "w-7 h-7 flex-shrink-0 hover:bg-red-500/10 hover:text-red-400 transition-colors",
                  style: { color: "var(--muted-foreground)" },
                  onClick: clearMessages,
                  title: "Clear conversation",
                  "data-ocid": "chat.clear_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setAiFileMode(!aiFileMode),
                  className: `text-xs px-2 py-1 rounded border transition-colors flex-shrink-0 ${aiFileMode ? "bg-green-600/20 border-green-500/50 text-green-400" : ""}`,
                  style: !aiFileMode ? {
                    background: "var(--card)",
                    borderColor: "var(--border)",
                    color: "var(--muted-foreground)"
                  } : void 0,
                  title: "When ON, AI can create and edit files automatically",
                  "data-ocid": "chat.file_mode_toggle",
                  children: [
                    "File ",
                    aiFileMode ? "ON" : "OFF"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          ScrollArea,
          {
            className: "flex-1 min-h-0 px-3 py-3",
            ref: scrollRef,
            style: { background: "var(--panel-bg,#0d1117)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                messages.map((msg, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  msg.role === "assistant" && msg.thoughtProcess && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ThoughtProcessPanel,
                    {
                      tp: msg.thoughtProcess
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MessageBubble,
                    {
                      message: msg,
                      index: idx,
                      providerLabel,
                      modelLabel: selectedModel
                    }
                  )
                ] }, msg.id)),
                isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingDots, {})
              ] }),
              isEmpty && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-3", "data-ocid": "chat.empty_state", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-center",
                    style: { color: "var(--muted-foreground)" },
                    children: "Try asking:"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center", children: SUGGESTED_PROMPTS.map((prompt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => sendMessage(prompt),
                    className: "px-3 py-1.5 rounded-full text-xs border transition-colors hover:opacity-80",
                    style: {
                      background: "var(--card)",
                      color: "var(--foreground)",
                      borderColor: "var(--border)"
                    },
                    "data-ocid": "chat.suggested_prompt_button",
                    children: prompt
                  },
                  prompt
                )) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-shrink-0 border-t p-3 space-y-2",
            style: {
              background: "var(--panel-bg, var(--background))",
              borderColor: "var(--border)"
            },
            children: [
              !visionSupported && pendingImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 text-[11px] rounded px-2 py-1.5 border",
                  style: {
                    color: "#fbbf24",
                    background: "rgba(251,191,36,0.08)",
                    borderColor: "rgba(251,191,36,0.2)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-3.5 h-3.5 shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "This provider does not support image analysis. Switch to GPT-4o, Claude 3.5, or Gemini for vision." })
                  ]
                }
              ),
              pendingImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: pendingImages.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative shrink-0 w-14 h-14 rounded-lg overflow-hidden border group",
                  style: {
                    background: "rgba(0,0,0,0.4)",
                    borderColor: "var(--border)"
                  },
                  "data-ocid": `chat.pending_image.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: img.dataUrl,
                        alt: img.name,
                        className: "w-full h-full object-cover"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removePendingImage(i),
                        className: "absolute top-0.5 right-0.5 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity",
                        "data-ocid": `chat.remove_pending_image.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                      }
                    )
                  ]
                },
                `${img.name}-${i}`
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: currentProvider, onValueChange: handleProviderChange, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-7 text-xs w-[110px] flex-shrink-0",
                      style: {
                        background: "var(--card)",
                        borderColor: "var(--border)",
                        color: "var(--foreground)"
                      },
                      "data-ocid": "chat.provider_select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectContent,
                    {
                      style: {
                        background: "var(--card)",
                        borderColor: "var(--border)"
                      },
                      children: Object.entries(PROVIDER_LABELS).map(([id, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectItem,
                        {
                          value: id,
                          className: "text-xs",
                          style: { color: "var(--foreground)" },
                          children: label
                        },
                        id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedModel, onValueChange: setModel, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "h-7 text-xs w-[150px] flex-shrink-0",
                      style: {
                        background: "var(--card)",
                        borderColor: "var(--border)",
                        color: "var(--foreground)"
                      },
                      "data-ocid": "chat.model_select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectContent,
                    {
                      style: {
                        background: "var(--card)",
                        borderColor: "var(--border)"
                      },
                      children: providerModels.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectItem,
                        {
                          value: m,
                          className: "text-xs",
                          style: { color: "var(--foreground)" },
                          children: m
                        },
                        m
                      ))
                    }
                  )
                ] }),
                currentProvider !== "ollama" && !apiKey && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-amber-400/90", children: "No API key" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-0", children: [
                  showTooltip && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "absolute -top-8 left-0 text-[10px] px-2 py-1 rounded flex items-center gap-1 border z-10",
                      style: {
                        background: "var(--card)",
                        borderColor: "var(--border)",
                        color: "var(--muted-foreground)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-3 h-3" }),
                        "Paste or drag images here",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: dismissTooltip,
                            className: "ml-1 opacity-70 hover:opacity-100",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      ref: textareaRef,
                      value: input,
                      onChange: handleInputChange,
                      onKeyDown: handleKeyDown,
                      placeholder: "Ask VOID AI anything...",
                      className: "min-h-[56px] max-h-48 text-sm resize-none w-full py-2 px-3 rounded-lg transition-colors border",
                      style: {
                        background: "var(--input,#1c2333)",
                        borderColor: micActive ? "color-mix(in oklch, var(--accent) 60%, transparent)" : "var(--border,#30363d)",
                        color: "var(--foreground,#f0f6fc)",
                        boxShadow: micActive ? "0 0 0 2px color-mix(in oklch, var(--accent) 20%, transparent)" : void 0
                      },
                      rows: 1,
                      onPaste: handlePaste,
                      "data-ocid": "chat.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: fileInputRef,
                    type: "file",
                    accept: "image/*",
                    multiple: true,
                    className: "hidden",
                    onChange: handleFileSelect
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    className: "h-9 w-9 shrink-0 transition-colors",
                    style: { color: "var(--muted-foreground)" },
                    onClick: () => {
                      var _a;
                      return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                    },
                    title: "Attach image",
                    "data-ocid": "chat.attach_image_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    className: `h-9 w-9 shrink-0 transition-colors ${micActive ? "animate-pulse" : ""}`,
                    style: {
                      color: micActive ? "var(--accent)" : "var(--muted-foreground)"
                    },
                    onClick: handleMicClick,
                    title: "Voice input",
                    "data-ocid": "chat.mic_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    className: "h-9 w-9 shrink-0 border transition-colors",
                    style: {
                      background: "color-mix(in oklch, var(--accent) 18%, transparent)",
                      color: "var(--accent)",
                      borderColor: "color-mix(in oklch, var(--accent) 35%, transparent)"
                    },
                    onClick: handleSend,
                    disabled: isLoading || !input.trim() && pendingImages.length === 0,
                    "data-ocid": "chat.send_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" })
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  ChatPanel as default
};
