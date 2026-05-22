import { c as createLucideIcon, j as jsxRuntimeExports, F as FolderOpen, i as cn, T as Terminal, G as Globe } from "./index-Dq_6sG3e.js";
import { F as Folder } from "./folder-Pkfa93Sp.js";
import { I as Image } from "./image-D310JlUZ.js";
import { S as Shield } from "./shield-gByyzLt1.js";
import { F as FileText } from "./file-text-CXcAuIXe.js";
import { B as Braces } from "./braces-jHX6w2EK.js";
import { P as Palette } from "./palette-C1E4LyC9.js";
import { Z as Zap } from "./zap-IOXj0DOo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M2 13v-1h6v1", key: "1dh9dg" }],
  ["path", { d: "M5 12v6", key: "150t9c" }],
  ["path", { d: "M4 18h2", key: "1xrofg" }]
];
const FileType2 = createLucideIcon("file-type-2", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }]
];
const File = createLucideIcon("file", __iconNode);
const EXT_MAP = {
  ts: { icon: FileType2, color: "text-blue-400" },
  tsx: { icon: FileType2, color: "text-blue-400" },
  js: { icon: Zap, color: "text-yellow-400" },
  jsx: { icon: Zap, color: "text-yellow-400" },
  css: { icon: Palette, color: "text-cyan-400" },
  scss: { icon: Palette, color: "text-cyan-400" },
  html: { icon: Globe, color: "text-orange-400" },
  json: { icon: Braces, color: "text-green-400" },
  md: { icon: FileText, color: "text-purple-400" },
  mdx: { icon: FileText, color: "text-purple-400" },
  py: { icon: Terminal, color: "text-blue-300" },
  rs: { icon: Shield, color: "text-orange-300" },
  png: { icon: Image, color: "text-pink-400" },
  jpg: { icon: Image, color: "text-pink-400" },
  jpeg: { icon: Image, color: "text-pink-400" },
  svg: { icon: Image, color: "text-pink-400" },
  gif: { icon: Image, color: "text-pink-400" },
  webp: { icon: Image, color: "text-pink-400" }
};
function FileIcon({
  name,
  className,
  isFolder,
  isOpen
}) {
  var _a;
  if (isFolder) {
    const Icon2 = isOpen ? FolderOpen : Folder;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon2, { className: cn("size-4 flex-shrink-0 text-yellow-300", className) });
  }
  const ext = ((_a = name.split(".").pop()) == null ? void 0 : _a.toLowerCase()) ?? "";
  const entry = EXT_MAP[ext] ?? { icon: File, color: "text-gray-400" };
  const Icon = entry.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("size-4 flex-shrink-0", entry.color, className) });
}
export {
  FileIcon as F
};
