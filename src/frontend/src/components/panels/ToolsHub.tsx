import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeftRight,
  BoxSelect,
  Braces,
  Check,
  Copy,
  FileText,
  Fingerprint,
  GitCompare,
  GraduationCap,
  Hash,
  Image,
  KeyRound,
  Lock,
  Palette,
  RefreshCw,
  Search,
  Tags,
  Wrench,
} from "lucide-react";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

type ToolId =
  | "color-picker"
  | "gradient"
  | "regex"
  | "json"
  | "base64"
  | "jwt"
  | "hash"
  | "password"
  | "uuid"
  | "box-shadow"
  | "favicon"
  | "meta-tags"
  | "markdown"
  | "diff";

interface ToolDef {
  id: ToolId;
  name: string;
  description: string;
  icon: React.ReactNode;
}

/* ------------------------------------------------------------------ */
/*  Tool definitions                                                   */
/* ------------------------------------------------------------------ */

const TOOLS: ToolDef[] = [
  {
    id: "color-picker",
    name: "Color Picker",
    description: "Convert and preview colors",
    icon: <Palette className="w-4 h-4" />,
  },
  {
    id: "gradient",
    name: "Gradient Generator",
    description: "Build CSS gradients",
    icon: <GraduationCap className="w-4 h-4" />,
  },
  {
    id: "regex",
    name: "Regex Tester",
    description: "Test regular expressions",
    icon: <Search className="w-4 h-4" />,
  },
  {
    id: "json",
    name: "JSON Viewer",
    description: "Format and explore JSON",
    icon: <Braces className="w-4 h-4" />,
  },
  {
    id: "base64",
    name: "Base64",
    description: "Encode and decode text",
    icon: <ArrowLeftRight className="w-4 h-4" />,
  },
  {
    id: "jwt",
    name: "JWT Decoder",
    description: "Inspect JWT tokens",
    icon: <KeyRound className="w-4 h-4" />,
  },
  {
    id: "hash",
    name: "Hash Generator",
    description: "Generate text hashes",
    icon: <Hash className="w-4 h-4" />,
  },
  {
    id: "password",
    name: "Password Generator",
    description: "Secure random passwords",
    icon: <Lock className="w-4 h-4" />,
  },
  {
    id: "uuid",
    name: "UUID Generator",
    description: "Generate UUID v4 values",
    icon: <Fingerprint className="w-4 h-4" />,
  },
  {
    id: "box-shadow",
    name: "Box Shadow",
    description: "Design CSS shadows",
    icon: <BoxSelect className="w-4 h-4" />,
  },
  {
    id: "favicon",
    name: "Favicon Generator",
    description: "Create icon images",
    icon: <Image className="w-4 h-4" />,
  },
  {
    id: "meta-tags",
    name: "Meta Tag Generator",
    description: "Generate HTML meta tags",
    icon: <Tags className="w-4 h-4" />,
  },
  {
    id: "markdown",
    name: "Markdown Preview",
    description: "Live markdown rendering",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    id: "diff",
    name: "Diff Viewer",
    description: "Compare two texts",
    icon: <GitCompare className="w-4 h-4" />,
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }, []);
  return { copied, copy };
}

function hexToRgb(hex: string) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? {
        r: Number.parseInt(m[1], 16),
        g: Number.parseInt(m[2], 16),
        b: Number.parseInt(m[3], 16),
      }
    : null;
}

function rgbToHsl(r: number, g: number, b: number) {
  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  let h = 0;
  let s = 0;
  let l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rr:
        h = (gg - bb) / d + (gg < bb ? 6 : 0);
        break;
      case gg:
        h = (bb - rr) / d + 2;
        break;
      case bb:
        h = (rr - gg) / d + 4;
        break;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function md5cycle(x: number[], k: number[]) {
  let a = x[0];
  let b = x[1];
  let c = x[2];
  let d = x[3];
  a = ff(a, b, c, d, k[0], 7, -680876936);
  d = ff(d, a, b, c, k[1], 12, -389564586);
  c = ff(c, d, a, b, k[2], 17, 606105819);
  b = ff(b, c, d, a, k[3], 22, -1044525330);
  a = ff(a, b, c, d, k[4], 7, -176418897);
  d = ff(d, a, b, c, k[5], 12, 1200080426);
  c = ff(c, d, a, b, k[6], 17, -1473231341);
  b = ff(b, c, d, a, k[7], 22, -45705983);
  a = ff(a, b, c, d, k[8], 7, 1770035416);
  d = ff(d, a, b, c, k[9], 12, -1958414417);
  c = ff(c, d, a, b, k[10], 17, -42063);
  b = ff(b, c, d, a, k[11], 22, -1990404162);
  a = ff(a, b, c, d, k[12], 7, 1804603682);
  d = ff(d, a, b, c, k[13], 12, -40341101);
  c = ff(c, d, a, b, k[14], 17, -1502002290);
  b = ff(b, c, d, a, k[15], 22, 1236535329);
  a = gg(a, b, c, d, k[1], 5, -165796510);
  d = gg(d, a, b, c, k[6], 9, -1069501632);
  c = gg(c, d, a, b, k[11], 14, 643717713);
  b = gg(b, c, d, a, k[0], 20, -373897302);
  a = gg(a, b, c, d, k[5], 5, -701558691);
  d = gg(d, a, b, c, k[10], 9, 38016083);
  c = gg(c, d, a, b, k[15], 14, -660478335);
  b = gg(b, c, d, a, k[4], 20, -405537848);
  a = gg(a, b, c, d, k[9], 5, 568446438);
  d = gg(d, a, b, c, k[14], 9, -1019803690);
  c = gg(c, d, a, b, k[3], 14, -187363961);
  b = gg(b, c, d, a, k[8], 20, 1163531501);
  a = gg(a, b, c, d, k[13], 5, -1444681467);
  d = gg(d, a, b, c, k[2], 9, -51403784);
  c = gg(c, d, a, b, k[7], 14, 1735328473);
  b = gg(b, c, d, a, k[12], 20, -1926607734);
  a = hh(a, b, c, d, k[5], 4, -378558);
  d = hh(d, a, b, c, k[8], 11, -2022574463);
  c = hh(c, d, a, b, k[11], 16, 1839030562);
  b = hh(b, c, d, a, k[14], 23, -35309556);
  a = hh(a, b, c, d, k[1], 4, -1530992060);
  d = hh(d, a, b, c, k[4], 11, 1272893353);
  c = hh(c, d, a, b, k[7], 16, -155497632);
  b = hh(b, c, d, a, k[10], 23, -1094730640);
  a = hh(a, b, c, d, k[13], 4, 681279174);
  d = hh(d, a, b, c, k[0], 11, -358537222);
  c = hh(c, d, a, b, k[3], 16, -722521979);
  b = hh(b, c, d, a, k[6], 23, 76029189);
  a = hh(a, b, c, d, k[9], 4, -640364487);
  d = hh(d, a, b, c, k[12], 11, -421815835);
  c = hh(c, d, a, b, k[15], 16, 530742520);
  b = hh(b, c, d, a, k[2], 23, -995338651);
  a = ii(a, b, c, d, k[0], 6, -198630844);
  d = ii(d, a, b, c, k[7], 10, 1126891415);
  c = ii(c, d, a, b, k[14], 15, -1416354905);
  b = ii(b, c, d, a, k[5], 21, -57434055);
  a = ii(a, b, c, d, k[12], 6, 1700485571);
  d = ii(d, a, b, c, k[3], 10, -1894986606);
  c = ii(c, d, a, b, k[10], 15, -1051523);
  b = ii(b, c, d, a, k[1], 21, -2054922799);
  a = ii(a, b, c, d, k[8], 6, 1873313359);
  d = ii(d, a, b, c, k[15], 10, -30611744);
  c = ii(c, d, a, b, k[6], 15, -1560198380);
  b = ii(b, c, d, a, k[13], 21, 1309151649);
  a = ii(a, b, c, d, k[4], 6, -145523070);
  d = ii(d, a, b, c, k[11], 10, -1120210379);
  c = ii(c, d, a, b, k[2], 15, 718787259);
  b = ii(b, c, d, a, k[9], 21, -343485551);
  x[0] = add32(a, x[0]);
  x[1] = add32(b, x[1]);
  x[2] = add32(c, x[2]);
  x[3] = add32(d, x[3]);
}

function cmn(q: number, a: number, b: number, x: number, s: number, t: number) {
  const aa = add32(add32(a, q), add32(x, t));
  return add32((aa << s) | (aa >>> (32 - s)), b);
}

function ff(
  a: number,
  b: number,
  c: number,
  d: number,
  x: number,
  s: number,
  t: number,
) {
  return cmn((b & c) | (~b & d), a, b, x, s, t);
}

function gg(
  a: number,
  b: number,
  c: number,
  d: number,
  x: number,
  s: number,
  t: number,
) {
  return cmn((b & d) | (c & ~d), a, b, x, s, t);
}

function hh(
  a: number,
  b: number,
  c: number,
  d: number,
  x: number,
  s: number,
  t: number,
) {
  return cmn(b ^ c ^ d, a, b, x, s, t);
}

function ii(
  a: number,
  b: number,
  c: number,
  d: number,
  x: number,
  s: number,
  t: number,
) {
  return cmn(c ^ (b | ~d), a, b, x, s, t);
}

function add32(a: number, b: number) {
  return (a + b) & 0xffffffff;
}

function md5(s: string) {
  const n = s.length;
  const state = [1732584193, -271733879, -1732584194, 271733878];
  let i: number;
  for (i = 64; i <= n; i += 64) {
    md5cycle(state, md5blk(s.substring(i - 64, i)));
  }
  const tail = s.substring(i - 64);
  const blk: number[] = [];
  for (i = 0; i < tail.length; i++) {
    blk[i >> 2] |= tail.charCodeAt(i) << ((i % 4) << 3);
  }
  blk[i >> 2] |= 0x80 << ((i % 4) << 3);
  if (i > 55) {
    md5cycle(state, blk);
    for (i = 0; i < 16; i++) blk[i] = 0;
  }
  blk[14] = n * 8;
  md5cycle(state, blk);
  let digest = "";
  for (i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      digest += String.fromCharCode((state[i] >> (j * 8)) & 255);
    }
  }
  return digest;
}

function md5blk(s: string) {
  const blk: number[] = [];
  for (let i = 0; i < 64; i += 4) {
    blk[i >> 2] =
      s.charCodeAt(i) +
      (s.charCodeAt(i + 1) << 8) +
      (s.charCodeAt(i + 2) << 16) +
      (s.charCodeAt(i + 3) << 24);
  }
  return blk;
}

function md5hex(s: string) {
  const h = md5(s);
  let hex = "";
  for (let i = 0; i < h.length; i++) {
    hex += `0${h.charCodeAt(i).toString(16)}`.slice(-2);
  }
  return hex;
}

async function sha1(text: string) {
  const buf = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-1", buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256(text: string) {
  const buf = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha512(text: string) {
  const buf = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-512", buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function parseJwt(
  token: string,
): { header: JsonValue; payload: JsonValue; signature: string } | null {
  try {
    const [header, payload, signature] = token.split(".");
    const h = JSON.parse(
      atob(header.replace(/-/g, "+").replace(/_/g, "/")),
    ) as JsonValue;
    const p = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    ) as JsonValue;
    return { header: h, payload: p, signature };
  } catch {
    return null;
  }
}

function simpleMarkdown(text: string) {
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  // code blocks
  html = html.replace(
    /```([\s\S]*?)```/g,
    '<pre class="bg-muted p-3 rounded-md overflow-auto my-2 text-sm font-mono"><code>$1</code></pre>',
  );
  // inline code
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="bg-muted px-1 py-0.5 rounded text-sm font-mono text-accent">$1</code>',
  );
  // headers
  html = html.replace(
    /^###### (.*$)/gim,
    '<h6 class="text-sm font-semibold mt-3 mb-1">$1</h6>',
  );
  html = html.replace(
    /^##### (.*$)/gim,
    '<h5 class="text-base font-semibold mt-3 mb-1">$1</h5>',
  );
  html = html.replace(
    /^#### (.*$)/gim,
    '<h4 class="text-lg font-semibold mt-4 mb-2">$1</h4>',
  );
  html = html.replace(
    /^### (.*$)/gim,
    '<h3 class="text-xl font-semibold mt-4 mb-2">$1</h3>',
  );
  html = html.replace(
    /^## (.*$)/gim,
    '<h2 class="text-2xl font-semibold mt-5 mb-2">$1</h2>',
  );
  html = html.replace(
    /^# (.*$)/gim,
    '<h1 class="text-3xl font-bold mt-6 mb-3">$1</h1>',
  );
  // bold / italic
  html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  // links
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" class="text-primary underline" target="_blank" rel="noopener">$1</a>',
  );
  // lists
  html = html.replace(/^\s*-\s+(.*$)/gim, '<li class="ml-4 list-disc">$1</li>');
  // blockquotes
  html = html.replace(
    /^>\s+(.*$)/gim,
    '<blockquote class="border-l-2 border-primary pl-3 italic text-muted-foreground my-2">$1</blockquote>',
  );
  // horizontal rule
  html = html.replace(/^---$/gim, '<hr class="my-4 border-border" />');
  // paragraphs
  html = html.replace(/\n\n/g, '</p><p class="my-2">');
  html = `<p class="my-2">${html}</p>`;
  // clean up empty paragraphs
  html = html.replace(/<p class="my-2"><\/p>/g, "");
  return html;
}

function computeDiff(original: string, modified: string) {
  const a = original.split("\n");
  const b = modified.split("\n");
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0),
  );
  for (let i = 1; i <= m; i++) dp[i][0] = i;
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
      else
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  const result: { type: "same" | "removed" | "added"; line: string }[] = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      result.unshift({ type: "same", line: a[i - 1] });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j - 1] + 1)) {
      result.unshift({ type: "added", line: b[j - 1] });
      j--;
    } else {
      result.unshift({ type: "removed", line: a[i - 1] });
      i--;
    }
  }
  return result;
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function CopyButton({ text }: { text: string }) {
  const { copied, copy } = useCopy();
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => copy(text)}
      className="h-7 px-2"
      data-ocid="tools.copy_button"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </Button>
  );
}

function ToolHeader({
  name,
  description,
}: { name: string; description: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-foreground">{name}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 1: Color Picker                                               */
/* ------------------------------------------------------------------ */

function ColorPickerTool() {
  const [hex, setHex] = useState("#0ea5e9");
  const rgb = useMemo(() => hexToRgb(hex), [hex]);
  const hsl = useMemo(
    () => (rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null),
    [rgb],
  );

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Color Picker"
        description="Pick a color and get HEX, RGB, and HSL values"
      />
      <div className="flex items-center gap-4">
        <input
          type="color"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          className="w-16 h-16 rounded-lg cursor-pointer border-0 bg-transparent"
          data-ocid="tools.color_picker.input"
        />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <Label className="w-10 text-xs">HEX</Label>
            <Input
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="font-mono text-sm h-8"
              data-ocid="tools.color_picker.hex_input"
            />
            <CopyButton text={hex} />
          </div>
          {rgb && (
            <div className="flex items-center gap-2">
              <Label className="w-10 text-xs">RGB</Label>
              <div className="flex-1 font-mono text-sm bg-muted px-3 py-1.5 rounded-md">{`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`}</div>
              <CopyButton text={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
            </div>
          )}
          {hsl && (
            <div className="flex items-center gap-2">
              <Label className="w-10 text-xs">HSL</Label>
              <div className="flex-1 font-mono text-sm bg-muted px-3 py-1.5 rounded-md">{`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`}</div>
              <CopyButton text={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
            </div>
          )}
        </div>
      </div>
      <div
        className="w-full h-24 rounded-lg border border-border"
        style={{ backgroundColor: hex }}
        data-ocid="tools.color_picker.swatch"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 2: Gradient Generator                                           */
/* ------------------------------------------------------------------ */

function GradientTool() {
  const [direction, setDirection] = useState("to right");
  const [stops, setStops] = useState([
    { color: "#0ea5e9", position: 0 },
    { color: "#8b5cf6", position: 100 },
  ]);

  const css = useMemo(() => {
    const stopsStr = stops.map((s) => `${s.color} ${s.position}%`).join(", ");
    if (direction === "radial")
      return `background: radial-gradient(circle, ${stopsStr});`;
    return `background: linear-gradient(${direction}, ${stopsStr});`;
  }, [direction, stops]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Gradient Generator"
        description="Build beautiful CSS gradients"
      />
      <div className="flex items-center gap-3">
        <Select value={direction} onValueChange={setDirection}>
          <SelectTrigger
            className="w-40 h-8 text-xs"
            data-ocid="tools.gradient.direction_select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="to right">To Right</SelectItem>
            <SelectItem value="to bottom">To Bottom</SelectItem>
            <SelectItem value="to bottom right">Diagonal</SelectItem>
            <SelectItem value="radial">Radial</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="sm"
          className="h-8 text-xs"
          onClick={() =>
            setStops([...stops, { color: "#ffffff", position: 50 }])
          }
          data-ocid="tools.gradient.add_stop"
        >
          + Add Stop
        </Button>
      </div>
      <div className="space-y-2">
        {stops.map((stop, i) => (
          <div
            key={`stop-${stop.color}-${i}`}
            className="flex items-center gap-2"
          >
            <input
              type="color"
              value={stop.color}
              onChange={(e) => {
                const next = [...stops];
                next[i].color = e.target.value;
                setStops(next);
              }}
              className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
            />
            <Slider
              value={[stop.position]}
              min={0}
              max={100}
              step={1}
              onValueChange={([v]) => {
                const next = [...stops];
                next[i].position = v;
                setStops(next);
              }}
              className="flex-1"
            />
            <span className="text-xs w-8 text-right">{stop.position}%</span>
            {stops.length > 2 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-destructive"
                onClick={() => setStops(stops.filter((_, idx) => idx !== i))}
              >
                ×
              </Button>
            )}
          </div>
        ))}
      </div>
      <div
        className="w-full h-32 rounded-lg border border-border"
        style={{ background: css.replace("background: ", "").replace(";", "") }}
        data-ocid="tools.gradient.preview"
      />
      <div className="flex items-center gap-2 bg-muted p-3 rounded-md">
        <code className="flex-1 text-xs font-mono break-all">{css}</code>
        <CopyButton text={css} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 3: Regex Tester                                               */
/* ------------------------------------------------------------------ */

function RegexTool() {
  const [pattern, setPattern] = useState("[a-z]+");
  const [flags, setFlags] = useState({ g: true, i: false, m: false, s: false });
  const [testStr, setTestStr] = useState(
    "Hello world, this is a test string with words.",
  );

  const result = useMemo(() => {
    const f = Object.entries(flags)
      .filter(([, v]) => v)
      .map(([k]) => k)
      .join("");
    try {
      const re = new RegExp(pattern, f);
      const matches: { text: string; index: number; groups: string[] }[] = [];
      let m: RegExpExecArray | null;
      if (flags.g) {
        // biome-ignore lint/suspicious/noAssignInExpressions: standard regex exec pattern
        while ((m = re.exec(testStr)) !== null) {
          if (m.index === re.lastIndex) re.lastIndex++;
          matches.push({ text: m[0], index: m.index, groups: m.slice(1) });
        }
      } else {
        m = re.exec(testStr);
        if (m) matches.push({ text: m[0], index: m.index, groups: m.slice(1) });
      }
      return { valid: true, matches };
    } catch {
      return { valid: false, matches: [] };
    }
  }, [pattern, flags, testStr]);

  const highlighted = useMemo(() => {
    if (!result.valid || result.matches.length === 0) return testStr;
    const parts: React.ReactNode[] = [];
    let last = 0;
    for (const [i, match] of result.matches.entries()) {
      if (match.index > last)
        parts.push(
          <span key={`t${i}`}>{testStr.slice(last, match.index)}</span>,
        );
      parts.push(
        <mark
          key={`m${i}`}
          className="bg-yellow-400/30 text-yellow-200 rounded px-0.5"
        >
          {match.text}
        </mark>,
      );
      last = match.index + match.text.length;
    }
    if (last < testStr.length)
      parts.push(<span key="end">{testStr.slice(last)}</span>);
    return parts;
  }, [result, testStr]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Regex Tester"
        description="Test patterns and inspect matches"
      />
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">/</span>
        <Input
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          className="font-mono text-sm h-8"
          placeholder="pattern"
          data-ocid="tools.regex.pattern_input"
        />
        <span className="text-muted-foreground">/</span>
        <div className="flex items-center gap-3 ml-2">
          {(["g", "i", "m", "s"] as const).map((f) => (
            <label
              key={f}
              className="flex items-center gap-1 text-xs cursor-pointer"
            >
              <input
                type="checkbox"
                checked={flags[f]}
                onChange={(e) => setFlags({ ...flags, [f]: e.target.checked })}
                className="rounded border-border"
              />
              {f}
            </label>
          ))}
        </div>
      </div>
      <Textarea
        value={testStr}
        onChange={(e) => setTestStr(e.target.value)}
        rows={4}
        placeholder="Enter test string..."
        className="font-mono text-sm"
        data-ocid="tools.regex.test_input"
      />
      <div className="flex items-center gap-2">
        <Badge
          variant={result.valid ? "default" : "destructive"}
          data-ocid="tools.regex.valid_badge"
        >
          {result.valid ? "Valid" : "Invalid"}
        </Badge>
        <Badge variant="secondary" data-ocid="tools.regex.match_count">
          {result.matches.length} match{result.matches.length !== 1 ? "es" : ""}
        </Badge>
      </div>
      <div
        className="bg-muted p-3 rounded-md font-mono text-sm whitespace-pre-wrap break-words"
        data-ocid="tools.regex.highlighted"
      >
        {highlighted}
      </div>
      {result.matches.length > 0 &&
        result.matches.some((m) => m.groups.length > 0) && (
          <div className="border border-border rounded-md overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left px-3 py-1.5">Match</th>
                  <th className="text-left px-3 py-1.5">Groups</th>
                </tr>
              </thead>
              <tbody>
                {result.matches.map((m, i) => (
                  <tr
                    key={`match-${m.text}-${i}`}
                    className="border-t border-border"
                  >
                    <td className="px-3 py-1.5 font-mono">{m.text}</td>
                    <td className="px-3 py-1.5 font-mono text-muted-foreground">
                      {m.groups.join(", ") || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 4: JSON Viewer                                                */
/* ------------------------------------------------------------------ */

function JsonTree({ data, depth = 0 }: { data: JsonValue; depth?: number }) {
  const [expanded, setExpanded] = useState(true);
  const indent = "  ".repeat(depth);

  if (data === null) return <span className="text-red-400">null</span>;
  if (typeof data === "boolean")
    return <span className="text-purple-400">{String(data)}</span>;
  if (typeof data === "number")
    return <span className="text-orange-400">{data}</span>;
  if (typeof data === "string")
    return <span className="text-green-400">"{data}"</span>;

  if (Array.isArray(data)) {
    if (data.length === 0) return <span>[]</span>;
    let arrIdx = 0;
    const arrayItems = data.map((item) => {
      arrIdx += 1;
      const idx = arrIdx;
      const itemKey =
        typeof item === "object" && item !== null
          ? `arr-${depth}-obj-${idx}`
          : `arr-${depth}-${String(item)}-${idx}`;
      const isLast = idx === data.length;
      return (
        <div key={itemKey}>
          {indent} <JsonTree data={item} depth={depth + 1} />
          {isLast ? "" : ","}
        </div>
      );
    });
    return (
      <span>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="hover:text-primary transition-colors"
        >
          {expanded ? "▼" : "▶"}
        </button>
        {" ["}
        {expanded && <div className="ml-4">{arrayItems}</div>}
        <div>
          {indent}
          {"]"}
        </div>
      </span>
    );
  }

  const entries = Object.entries(data as Record<string, unknown>);
  if (entries.length === 0) return <span>{"{}"}</span>;
  return (
    <span>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="hover:text-primary transition-colors"
      >
        {expanded ? "▼" : "▶"}
      </button>
      {" {"}
      {expanded && (
        <div className="ml-4">
          {entries.map(([key, value], i) => (
            <div key={key}>
              {indent} <span className="text-cyan-400">"{key}"</span>:{" "}
              <JsonTree data={value as JsonValue} depth={depth + 1} />
              {i < entries.length - 1 ? "," : ""}
            </div>
          ))}
        </div>
      )}
      <div>
        {indent}
        {"}"}
      </div>
    </span>
  );
}

function JsonTool() {
  const [input, setInput] = useState(
    '{"name": "VOID Studio", "version": 1.0, "features": ["editor", "terminal", "deploy"], "config": {"theme": "dark", "tabs": true}}',
  );
  const [parsed, setParsed] = useState<JsonValue | null>(null);
  const [error, setError] = useState("");

  const handleParse = () => {
    try {
      const data = JSON.parse(input);
      setParsed(data);
      setError("");
    } catch (e) {
      setParsed(null);
      setError(String(e));
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    handleParse();
  }, []);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="JSON Viewer"
        description="Parse, format, and explore JSON data"
      />
      <Textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        className="font-mono text-sm"
        placeholder="Paste JSON here..."
        data-ocid="tools.json.input"
      />
      <div className="flex items-center gap-2">
        <Button
          onClick={handleParse}
          size="sm"
          data-ocid="tools.json.parse_button"
        >
          Parse
        </Button>
        {parsed && <CopyButton text={JSON.stringify(parsed, null, 2)} />}
      </div>
      {error && (
        <div
          className="bg-destructive/10 text-destructive p-3 rounded-md text-sm"
          data-ocid="tools.json.error"
        >
          {error}
        </div>
      )}
      {parsed && (
        <div
          className="bg-muted p-4 rounded-md font-mono text-sm overflow-auto max-h-96"
          data-ocid="tools.json.tree"
        >
          <JsonTree data={parsed} />
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 5: Base64                                                     */
/* ------------------------------------------------------------------ */

function Base64Tool() {
  const [plain, setPlain] = useState("Hello VOID Studio!");
  const [encoded, setEncoded] = useState("");
  const [error, setError] = useState("");

  const doEncode = useCallback(() => {
    try {
      setEncoded(btoa(plain));
      setError("");
    } catch {
      setError("Cannot encode: contains non-ASCII characters");
    }
  }, [plain]);

  const doDecode = useCallback(() => {
    try {
      setPlain(atob(encoded));
      setError("");
    } catch {
      setError("Invalid Base64 string");
    }
  }, [encoded]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    doEncode();
  }, []);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Base64 Encoder/Decoder"
        description="Convert between text and Base64"
      />
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs">Plain Text</Label>
          <Textarea
            value={plain}
            onChange={(e) => setPlain(e.target.value)}
            rows={6}
            className="font-mono text-sm"
            data-ocid="tools.base64.plain_input"
          />
          <Button
            size="sm"
            onClick={doEncode}
            data-ocid="tools.base64.encode_button"
          >
            Encode →
          </Button>
        </div>
        <div className="space-y-2">
          <Label className="text-xs">Base64</Label>
          <Textarea
            value={encoded}
            onChange={(e) => setEncoded(e.target.value)}
            rows={6}
            className="font-mono text-sm"
            data-ocid="tools.base64.encoded_input"
          />
          <Button
            size="sm"
            onClick={doDecode}
            data-ocid="tools.base64.decode_button"
          >
            ← Decode
          </Button>
        </div>
      </div>
      {error && (
        <div
          className="text-destructive text-sm"
          data-ocid="tools.base64.error"
        >
          {error}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 6: JWT Decoder                                                */
/* ------------------------------------------------------------------ */

function JwtTool() {
  const [token, setToken] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE4OTM0NTYwMDB9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ",
  );
  const [decoded, setDecoded] = useState<{
    header: JsonValue;
    payload: JsonValue;
    signature: string;
  } | null>(null);

  const handleDecode = useCallback(() => {
    setDecoded(parseJwt(token));
  }, [token]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    handleDecode();
  }, []);

  const isExpired = useMemo(() => {
    if (
      !decoded?.payload ||
      typeof decoded.payload !== "object" ||
      decoded.payload === null
    )
      return null;
    const payload = decoded.payload as Record<string, JsonValue>;
    if (typeof payload.exp !== "number") return null;
    return Date.now() > payload.exp * 1000;
  }, [decoded]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="JWT Decoder"
        description="Inspect JWT token structure and claims"
      />
      <Textarea
        value={token}
        onChange={(e) => setToken(e.target.value)}
        rows={3}
        className="font-mono text-sm"
        placeholder="Paste JWT token..."
        data-ocid="tools.jwt.input"
      />
      <Button
        size="sm"
        onClick={handleDecode}
        data-ocid="tools.jwt.decode_button"
      >
        Decode
      </Button>
      {!decoded && (
        <div className="text-destructive text-sm">Invalid JWT token</div>
      )}
      {decoded && (
        <Tabs defaultValue="payload" data-ocid="tools.jwt.tabs">
          <TabsList>
            <TabsTrigger value="header">Header</TabsTrigger>
            <TabsTrigger value="payload">Payload</TabsTrigger>
            <TabsTrigger value="signature">Signature</TabsTrigger>
          </TabsList>
          <TabsContent value="header">
            <div className="bg-muted p-3 rounded-md font-mono text-sm">
              <JsonTree data={decoded.header} />
            </div>
          </TabsContent>
          <TabsContent value="payload">
            <div className="bg-muted p-3 rounded-md font-mono text-sm">
              <JsonTree data={decoded.payload} />
            </div>
            {decoded.payload &&
              typeof decoded.payload === "object" &&
              decoded.payload !== null &&
              typeof (decoded.payload as Record<string, JsonValue>).exp ===
                "number" && (
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant={isExpired ? "destructive" : "default"}>
                    {isExpired ? "Expired" : "Valid"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Expires:{" "}
                    {new Date(
                      ((decoded.payload as Record<string, JsonValue>)
                        .exp as number) * 1000,
                    ).toLocaleString()}
                  </span>
                </div>
              )}
          </TabsContent>
          <TabsContent value="signature">
            <div className="bg-muted p-3 rounded-md font-mono text-sm break-all">
              {decoded.signature}
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 7: Hash Generator                                             */
/* ------------------------------------------------------------------ */

function HashTool() {
  const [text, setText] = useState("VOID Studio");
  const [hashes, setHashes] = useState({
    md5: "",
    sha1: "",
    sha256: "",
    sha512: "",
  });

  const generate = useCallback(async () => {
    const [s1, s256, s512] = await Promise.all([
      sha1(text),
      sha256(text),
      sha512(text),
    ]);
    setHashes({
      md5: md5hex(text),
      sha1: s1,
      sha256: s256,
      sha512: s512,
    });
  }, [text]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    generate();
  }, []);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Hash Generator"
        description="Generate MD5, SHA-1, SHA-256, and SHA-512 hashes"
      />
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="font-mono text-sm"
        placeholder="Enter text to hash..."
        data-ocid="tools.hash.input"
      />
      <Button
        size="sm"
        onClick={generate}
        data-ocid="tools.hash.generate_button"
      >
        Generate
      </Button>
      <div className="space-y-3">
        {Object.entries(hashes).map(([algo, hash]) => (
          <div key={algo} className="bg-muted p-3 rounded-md">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                {algo}
              </span>
              <CopyButton text={hash} />
            </div>
            <div className="font-mono text-xs break-all">{hash}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 8: Password Generator                                         */
/* ------------------------------------------------------------------ */

function PasswordTool() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);

  const generate = useCallback(() => {
    const chars = {
      upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lower: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?",
    };
    let pool = "";
    if (opts.upper) pool += chars.upper;
    if (opts.lower) pool += chars.lower;
    if (opts.numbers) pool += chars.numbers;
    if (opts.symbols) pool += chars.symbols;
    if (!pool) pool = chars.lower;

    let pass = "";
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) {
      pass += pool[arr[i] % pool.length];
    }
    setPassword(pass);

    let score = 0;
    if (length >= 8) score++;
    if (length >= 12) score++;
    if (opts.upper && opts.lower) score++;
    if (opts.numbers) score++;
    if (opts.symbols) score++;
    setStrength(Math.min(score, 4));
  }, [length, opts]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    generate();
  }, []);

  const strengthLabels = ["Weak", "Fair", "Strong", "Very Strong"];
  const strengthColors = [
    "bg-red-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-emerald-400",
  ];

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Password Generator"
        description="Generate secure random passwords"
      />
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <Label className="text-xs">Length: {length}</Label>
          <Slider
            value={[length]}
            min={8}
            max={64}
            step={1}
            onValueChange={([v]) => setLength(v)}
            className="mt-1"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        {(["upper", "lower", "numbers", "symbols"] as const).map((k) => (
          <label
            key={k}
            className="flex items-center gap-2 text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              checked={opts[k]}
              onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })}
              className="rounded border-border"
            />
            {k[0].toUpperCase() + k.slice(1)}
          </label>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          onClick={generate}
          data-ocid="tools.password.generate_button"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Generate
        </Button>
        <CopyButton text={password} />
      </div>
      <div className="bg-muted p-4 rounded-md">
        <div
          className="font-mono text-xl tracking-wider text-center break-all"
          data-ocid="tools.password.output"
        >
          {password}
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full ${strengthColors[strength]} transition-all`}
              style={{ width: `${((strength + 1) / 4) * 100}%` }}
            />
          </div>
          <span className="text-xs w-20 text-right">
            {strengthLabels[strength]}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 9: UUID Generator                                             */
/* ------------------------------------------------------------------ */

function UuidTool() {
  const [uuid, setUuid] = useState(generateUUID());
  const [bulkCount, setBulkCount] = useState(5);
  const [bulk, setBulk] = useState<string[]>([]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="UUID Generator"
        description="Generate random UUID v4 values"
      />
      <div className="flex items-center gap-2">
        <div
          className="flex-1 bg-muted p-3 rounded-md font-mono text-sm"
          data-ocid="tools.uuid.single"
        >
          {uuid}
        </div>
        <Button
          size="sm"
          onClick={() => setUuid(generateUUID())}
          data-ocid="tools.uuid.generate_button"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Generate
        </Button>
        <CopyButton text={uuid} />
      </div>
      <Separator />
      <div className="flex items-center gap-2">
        <Input
          type="number"
          min={1}
          max={100}
          value={bulkCount}
          onChange={(e) => setBulkCount(Number(e.target.value))}
          className="w-20 h-8 text-sm"
          data-ocid="tools.uuid.bulk_count"
        />
        <Button
          size="sm"
          onClick={() =>
            setBulk(Array.from({ length: bulkCount }, generateUUID))
          }
          data-ocid="tools.uuid.bulk_button"
        >
          Generate {bulkCount}
        </Button>
        {bulk.length > 0 && <CopyButton text={bulk.join("\n")} />}
      </div>
      {bulk.length > 0 && (
        <div
          className="bg-muted p-3 rounded-md space-y-1 max-h-64 overflow-auto"
          data-ocid="tools.uuid.bulk_list"
        >
          {bulk.map((u) => (
            <div key={u} className="font-mono text-xs">
              {u}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 10: Box Shadow Generator                                      */
/* ------------------------------------------------------------------ */

function BoxShadowTool() {
  const [x, setX] = useState(4);
  const [y, setY] = useState(4);
  const [blur, setBlur] = useState(10);
  const [spread, setSpread] = useState(0);
  const [color, setColor] = useState("#000000");
  const [inset, setInset] = useState(false);
  const [shadows, setShadows] = useState<
    {
      x: number;
      y: number;
      blur: number;
      spread: number;
      color: string;
      inset: boolean;
    }[]
  >([]);

  const currentShadow = `${x}px ${y}px ${blur}px ${spread}px ${color}${inset ? " inset" : ""}`;
  const allShadows = [
    currentShadow,
    ...shadows.map(
      (s) =>
        `${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${s.color}${s.inset ? " inset" : ""}`,
    ),
  ].join(", ");

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Box Shadow Generator"
        description="Design CSS box shadows with live preview"
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs">X Offset: {x}px</Label>
          <Slider
            value={[x]}
            min={-50}
            max={50}
            step={1}
            onValueChange={([v]) => setX(v)}
          />
        </div>
        <div>
          <Label className="text-xs">Y Offset: {y}px</Label>
          <Slider
            value={[y]}
            min={-50}
            max={50}
            step={1}
            onValueChange={([v]) => setY(v)}
          />
        </div>
        <div>
          <Label className="text-xs">Blur: {blur}px</Label>
          <Slider
            value={[blur]}
            min={0}
            max={100}
            step={1}
            onValueChange={([v]) => setBlur(v)}
          />
        </div>
        <div>
          <Label className="text-xs">Spread: {spread}px</Label>
          <Slider
            value={[spread]}
            min={-50}
            max={50}
            step={1}
            onValueChange={([v]) => setSpread(v)}
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
        />
        <div className="flex items-center gap-2 text-sm cursor-pointer">
          <Switch checked={inset} onCheckedChange={setInset} />
          <span>Inset</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="h-8 text-xs"
          onClick={() =>
            setShadows([...shadows, { x, y, blur, spread, color, inset }])
          }
          data-ocid="tools.boxshadow.add_shadow"
        >
          + Add Shadow
        </Button>
      </div>
      <div className="flex items-center justify-center bg-[#0a0a12] p-8 rounded-lg border border-border">
        <div
          className="w-32 h-32 bg-card rounded-md"
          style={{ boxShadow: allShadows }}
          data-ocid="tools.boxshadow.preview"
        />
      </div>
      <div className="flex items-center gap-2 bg-muted p-3 rounded-md">
        <code className="flex-1 text-xs font-mono break-all">
          box-shadow: {allShadows}
        </code>
        <CopyButton text={`box-shadow: ${allShadows};`} />
      </div>
      {shadows.length > 0 && (
        <div className="space-y-1">
          {shadows.map((s, i) => (
            <div
              key={`shadow-${i}-${s.x}-${s.y}`}
              className="flex items-center gap-2 text-xs"
            >
              <span className="text-muted-foreground">Shadow {i + 1}:</span>
              <code className="font-mono">{`${s.x}px ${s.y}px ${s.blur}px ${s.spread}px ${s.color}${s.inset ? " inset" : ""}`}</code>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-destructive"
                onClick={() =>
                  setShadows(shadows.filter((_, idx) => idx !== i))
                }
              >
                ×
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 11: Favicon Generator                                         */
/* ------------------------------------------------------------------ */

function FaviconTool() {
  const [text, setText] = useState("V");
  const [bg, setBg] = useState("#0ea5e9");
  const [fg, setFg] = useState("#ffffff");
  const [size, setSize] = useState(64);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    ctx.font = `bold ${size * 0.55}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.slice(0, 2), size / 2, size / 2);
  }, [text, bg, fg, size]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "favicon.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Favicon Generator"
        description="Create simple favicon images from text"
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs">Text</Label>
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={2}
            className="h-8 text-sm"
            data-ocid="tools.favicon.text_input"
          />
        </div>
        <div>
          <Label className="text-xs">Size</Label>
          <Select
            value={String(size)}
            onValueChange={(v) => setSize(Number(v))}
          >
            <SelectTrigger
              className="h-8 text-xs"
              data-ocid="tools.favicon.size_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="16">16px</SelectItem>
              <SelectItem value="32">32px</SelectItem>
              <SelectItem value="64">64px</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label className="text-xs">Background</Label>
          <input
            type="color"
            value={bg}
            onChange={(e) => setBg(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
          />
        </div>
        <div className="flex items-center gap-2">
          <Label className="text-xs">Foreground</Label>
          <input
            type="color"
            value={fg}
            onChange={(e) => setFg(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
          />
        </div>
      </div>
      <div className="flex items-center justify-center bg-[#0a0a12] p-6 rounded-lg border border-border">
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className="border border-border rounded"
          style={{
            imageRendering: "pixelated",
            width: size * 4,
            height: size * 4,
          }}
          data-ocid="tools.favicon.canvas"
        />
      </div>
      <Button
        size="sm"
        onClick={download}
        data-ocid="tools.favicon.download_button"
      >
        Download PNG
      </Button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 12: Meta Tag Generator                                        */
/* ------------------------------------------------------------------ */

function MetaTagsTool() {
  const [fields, setFields] = useState({
    title: "VOID Studio",
    description: "The ultimate free IDE alternative",
    keywords: "IDE, code editor, developer tools",
    author: "VOID Studio Team",
    ogTitle: "VOID Studio",
    ogDescription: "Build anything. Free forever.",
    ogImage: "https://void.studio/og.png",
    twitterCard: "summary_large_image",
  });

  const output = useMemo(() => {
    const lines = [
      `<meta charset="UTF-8">`,
      `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
      `<title>${fields.title}</title>`,
      `<meta name="description" content="${fields.description}">`,
      fields.keywords && `<meta name="keywords" content="${fields.keywords}">`,
      fields.author && `<meta name="author" content="${fields.author}">`,
      `<meta property="og:title" content="${fields.ogTitle}">`,
      `<meta property="og:description" content="${fields.ogDescription}">`,
      fields.ogImage &&
        `<meta property="og:image" content="${fields.ogImage}">`,
      `<meta name="twitter:card" content="${fields.twitterCard}">`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [fields]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Meta Tag Generator"
        description="Generate HTML meta tags for SEO and social sharing"
      />
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(fields).map(([key, value]) => (
          <div key={key}>
            <Label className="text-xs capitalize">
              {key.replace(/([A-Z])/g, " $1").trim()}
            </Label>
            {key === "twitterCard" ? (
              <Select
                value={value}
                onValueChange={(v) => setFields({ ...fields, [key]: v })}
              >
                <SelectTrigger
                  className="h-8 text-xs"
                  data-ocid={`tools.metatags.${key}_select`}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary</SelectItem>
                  <SelectItem value="summary_large_image">
                    Summary Large Image
                  </SelectItem>
                  <SelectItem value="app">App</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <Input
                value={value}
                onChange={(e) =>
                  setFields({ ...fields, [key]: e.target.value })
                }
                className="h-8 text-sm"
                data-ocid={`tools.metatags.${key}_input`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 bg-muted p-3 rounded-md">
        <pre className="flex-1 text-xs font-mono whitespace-pre-wrap break-words">
          {output}
        </pre>
        <CopyButton text={output} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 13: Markdown Preview                                          */
/* ------------------------------------------------------------------ */

function MarkdownTool() {
  const [text, setText] = useState(
    "# Welcome to VOID Studio\n\n## Features\n\n- **Monaco Editor** with 30+ languages\n- *Live Preview* for HTML/CSS/JS\n- `Terminal` simulation\n\n## Code Example\n\n```typescript\nconst studio = new VOIDStudio();\nstudio.launch();\n```\n\n> Build anything. Free forever.\n\n[Visit our website](https://void.studio)\n",
  );

  const html = useMemo(() => simpleMarkdown(text), [text]);
  const markdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (markdownRef.current) {
      markdownRef.current.innerHTML = html;
    }
  }, [html]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Markdown Preview"
        description="Write markdown and see live rendered output"
      />
      <div className="grid grid-cols-2 gap-4 h-96">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="font-mono text-sm resize-none h-full"
          placeholder="Write markdown here..."
          data-ocid="tools.markdown.input"
        />
        <ScrollArea className="h-full border border-border rounded-md p-4 bg-card">
          <div
            ref={markdownRef}
            className="prose prose-invert prose-sm max-w-none"
            data-ocid="tools.markdown.preview"
          />
        </ScrollArea>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tool 14: Diff Viewer                                               */
/* ------------------------------------------------------------------ */

function DiffTool() {
  const [original, setOriginal] = useState(
    "line one\nline two\nline three\nline four",
  );
  const [modified, setModified] = useState(
    "line one\nline two modified\nline three\nline five",
  );
  const [diff, setDiff] = useState<ReturnType<typeof computeDiff>>([]);

  const compare = useCallback(() => {
    setDiff(computeDiff(original, modified));
  }, [original, modified]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    compare();
  }, []);

  const stats = useMemo(() => {
    const added = diff.filter((d) => d.type === "added").length;
    const removed = diff.filter((d) => d.type === "removed").length;
    return { added, removed };
  }, [diff]);

  return (
    <div className="space-y-4">
      <ToolHeader
        name="Diff Viewer"
        description="Compare two texts line by line"
      />
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label className="text-xs">Original</Label>
          <Textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            rows={6}
            className="font-mono text-sm"
            data-ocid="tools.diff.original_input"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Modified</Label>
          <Textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            rows={6}
            className="font-mono text-sm"
            data-ocid="tools.diff.modified_input"
          />
        </div>
      </div>
      <Button size="sm" onClick={compare} data-ocid="tools.diff.compare_button">
        Compare
      </Button>
      <div className="flex items-center gap-3 text-xs">
        <Badge variant="default" className="bg-green-500/20 text-green-400">
          +{stats.added}
        </Badge>
        <Badge variant="default" className="bg-red-500/20 text-red-400">
          -{stats.removed}
        </Badge>
      </div>
      <div
        className="border border-border rounded-md overflow-hidden font-mono text-xs max-h-96 overflow-auto"
        data-ocid="tools.diff.output"
      >
        {diff.map((d, i) => (
          <div
            key={`diff-${d.type}-${i}`}
            className={`px-3 py-0.5 ${
              d.type === "added"
                ? "bg-green-500/10 text-green-400"
                : d.type === "removed"
                  ? "bg-red-500/10 text-red-400"
                  : "text-foreground"
            }`}
          >
            <span className="inline-block w-4 text-muted-foreground select-none">
              {d.type === "added" ? "+" : d.type === "removed" ? "-" : " "}
            </span>
            {d.line}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main ToolsHub                                                      */
/* ------------------------------------------------------------------ */

export default function ToolsHub() {
  const [selected, setSelected] = useState<ToolId>("color-picker");

  const activeTool = TOOLS.find((t) => t.id === selected)!;

  const renderTool = () => {
    switch (selected) {
      case "color-picker":
        return <ColorPickerTool />;
      case "gradient":
        return <GradientTool />;
      case "regex":
        return <RegexTool />;
      case "json":
        return <JsonTool />;
      case "base64":
        return <Base64Tool />;
      case "jwt":
        return <JwtTool />;
      case "hash":
        return <HashTool />;
      case "password":
        return <PasswordTool />;
      case "uuid":
        return <UuidTool />;
      case "box-shadow":
        return <BoxShadowTool />;
      case "favicon":
        return <FaviconTool />;
      case "meta-tags":
        return <MetaTagsTool />;
      case "markdown":
        return <MarkdownTool />;
      case "diff":
        return <DiffTool />;
      default:
        return null;
    }
  };

  return (
    <div
      className="flex h-full bg-background text-foreground"
      data-ocid="tools.page"
    >
      {/* Sidebar */}
      <div className="w-52 flex-shrink-0 border-r border-border bg-card flex flex-col">
        <div className="px-3 py-2 border-b border-border flex items-center gap-2">
          <Wrench className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold">Tools Hub</span>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-1.5 space-y-0.5">
            {TOOLS.map((tool) => (
              <button
                type="button"
                key={tool.id}
                onClick={() => setSelected(tool.id)}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-left text-xs transition-colors ${
                  selected === tool.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                data-ocid={`tools.sidebar.${tool.id}`}
              >
                {tool.icon}
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{tool.name}</div>
                  <div className="text-[10px] opacity-70 truncate">
                    {tool.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-4 py-2 border-b border-border bg-card flex items-center gap-2">
          <span className="text-primary">{activeTool.icon}</span>
          <span className="text-sm font-medium">{activeTool.name}</span>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 max-w-3xl">{renderTool()}</div>
        </ScrollArea>
      </div>
    </div>
  );
}
