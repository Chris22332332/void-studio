import { c as createLucideIcon, t as create, v as immer, w as persist, j as jsxRuntimeExports, ad as Box, T as Terminal, ae as Network, C as ChevronDown, s as ue, r as reactExports, S as Search, X } from "./index-Dq_6sG3e.js";
import { B as Badge } from "./badge-BE4RhHSq.js";
import { B as Button } from "./button-BAU79zGX.js";
import { S as ScrollArea } from "./scroll-area-Dw79EyFR.js";
import { L as Layers, S as Square } from "./square-Dc-N3fwb.js";
import { P as Plus } from "./plus-BvS8qyAj.js";
import { T as Trash2 } from "./trash-2-BoKHh10W.js";
import { P as Play } from "./play-CbK-pKDR.js";
import { R as RefreshCw } from "./refresh-cw-Do_3KYVt.js";
import { D as Download } from "./download-BkCFCyey.js";
import { A as AnimatePresence, m as motion } from "./proxy-1EGMh8qs.js";
import "./index-CgLcqsKZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ],
  ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
  ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
];
const HardDrive = createLucideIcon("hard-drive", __iconNode);
const generateLogs = (containerName) => {
  const levels = [
    "INFO",
    "INFO",
    "INFO",
    "WARN",
    "DEBUG",
    "ERROR"
  ];
  const messages = {
    nginx: [
      "Accepting connections on port 80",
      "GET / HTTP/1.1 200 0.002s",
      "GET /api/health HTTP/1.1 200",
      "Worker process started",
      "Cache miss for /static/app.js",
      "Connection timeout from 192.168.1.5"
    ],
    postgres: [
      "database system is ready to accept connections",
      "checkpoint starting: time",
      "connection received: host=172.17.0.1",
      "LOG: autovacuum: found 3 removable",
      "WARN: slow query 342ms",
      "ERROR: duplicate key violates unique constraint"
    ],
    redis: [
      "Ready to accept connections",
      "DB loaded from disk: 0.012 seconds",
      "CLIENT SETNAME 'worker'",
      "WARN: Memory usage at 72%",
      "Accepted connection from 172.17.0.4",
      "ERR wrong number of arguments"
    ],
    node: [
      "Server listening on port 3000",
      "GET /api/users 200 12ms",
      "POST /api/auth/login 200 34ms",
      "MongoDB connected",
      "WARN: Rate limit reached for IP",
      "ERROR: Unhandled promise rejection"
    ],
    default: [
      "Container started",
      "Healthcheck passed",
      "Processing request",
      "WARN: High memory usage",
      "INFO: Cleanup complete",
      "ERROR: Connection refused"
    ]
  };
  const key = Object.keys(messages).find((k) => containerName.includes(k)) ?? "default";
  const msgs = messages[key];
  return Array.from({ length: 20 }, (_, i) => ({
    timestamp: new Date(Date.now() - (20 - i) * 15e3).toISOString().replace("T", " ").slice(0, 19),
    level: levels[i % levels.length],
    message: msgs[i % msgs.length]
  }));
};
const defaultContainers = [
  {
    id: "a3f2c1d4e5",
    name: "void-api",
    image: "node:20",
    status: "running",
    cpu: 4.2,
    memory: 128,
    ports: "3000:3000",
    created: Date.now() - 864e5
  },
  {
    id: "b7e8f9c0a1",
    name: "void-db",
    image: "postgres:15",
    status: "running",
    cpu: 1.1,
    memory: 256,
    ports: "5432:5432",
    created: Date.now() - 864e5 * 3
  },
  {
    id: "c2d3e4f5a6",
    name: "void-cache",
    image: "redis:7",
    status: "running",
    cpu: 0.3,
    memory: 32,
    ports: "6379:6379",
    created: Date.now() - 864e5 * 5
  },
  {
    id: "d4f5a6b7c8",
    name: "void-nginx",
    image: "nginx:alpine",
    status: "running",
    cpu: 0.8,
    memory: 16,
    ports: "80:80, 443:443",
    created: Date.now() - 864e5 * 2
  },
  {
    id: "e5a6b7c8d9",
    name: "void-worker",
    image: "python:3.11",
    status: "stopped",
    cpu: 0,
    memory: 0,
    ports: "",
    created: Date.now() - 864e5 * 7
  },
  {
    id: "f6b7c8d9e0",
    name: "void-monitor",
    image: "ubuntu:22.04",
    status: "error",
    cpu: 0,
    memory: 0,
    ports: "",
    created: Date.now() - 36e5
  }
];
const useDockerStore = create()(
  immer(
    persist(
      (set, _get) => ({
        activeTab: "containers",
        containers: defaultContainers,
        images: [
          {
            id: "img1",
            repository: "node",
            tag: "20",
            imageId: "sha256:a1b2c3d4",
            created: Date.now() - 864e5 * 10,
            size: "173 MB"
          },
          {
            id: "img2",
            repository: "nginx",
            tag: "alpine",
            imageId: "sha256:b2c3d4e5",
            created: Date.now() - 864e5 * 15,
            size: "22 MB"
          },
          {
            id: "img3",
            repository: "postgres",
            tag: "15",
            imageId: "sha256:c3d4e5f6",
            created: Date.now() - 864e5 * 20,
            size: "412 MB"
          },
          {
            id: "img4",
            repository: "redis",
            tag: "7",
            imageId: "sha256:d4e5f6a7",
            created: Date.now() - 864e5 * 8,
            size: "111 MB"
          },
          {
            id: "img5",
            repository: "python",
            tag: "3.11",
            imageId: "sha256:e5f6a7b8",
            created: Date.now() - 864e5 * 12,
            size: "921 MB"
          },
          {
            id: "img6",
            repository: "ubuntu",
            tag: "22.04",
            imageId: "sha256:f6a7b8c9",
            created: Date.now() - 864e5 * 30,
            size: "77 MB"
          }
        ],
        networks: [
          {
            id: "net1",
            name: "bridge",
            driver: "bridge",
            scope: "local",
            containers: 4
          },
          {
            id: "net2",
            name: "host",
            driver: "host",
            scope: "local",
            containers: 0
          },
          {
            id: "net3",
            name: "void-network",
            driver: "bridge",
            scope: "local",
            containers: 3
          },
          {
            id: "net4",
            name: "monitoring",
            driver: "overlay",
            scope: "swarm",
            containers: 2
          }
        ],
        volumes: [
          {
            id: "vol1",
            name: "postgres_data",
            driver: "local",
            mountpoint: "/var/lib/docker/volumes/postgres_data/_data",
            size: "2.1 GB"
          },
          {
            id: "vol2",
            name: "redis_data",
            driver: "local",
            mountpoint: "/var/lib/docker/volumes/redis_data/_data",
            size: "128 MB"
          },
          {
            id: "vol3",
            name: "uploads",
            driver: "local",
            mountpoint: "/var/lib/docker/volumes/uploads/_data",
            size: "542 MB"
          }
        ],
        selectedContainerId: "a3f2c1d4e5",
        containerLogs: {
          a3f2c1d4e5: generateLogs("node"),
          b7e8f9c0a1: generateLogs("postgres"),
          c2d3e4f5a6: generateLogs("redis"),
          d4f5a6b7c8: generateLogs("nginx")
        },
        composeYaml: `version: '3.8'

services:
  api:
    image: node:20
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgres://user:pass@db:5432/void
    depends_on:
      - db
      - cache

  db:
    image: postgres:15
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_DB=void
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass

  cache:
    image: redis:7
    ports:
      - "6379:6379"

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - api

volumes:
  postgres_data:
`,
        composeRunning: false,
        composeLogs: [],
        isNewContainerOpen: false,
        newContainerImage: "nginx:alpine",
        newContainerName: "",
        newContainerPort: "80:80",
        setActiveTab: (tab) => set((s) => {
          s.activeTab = tab;
        }),
        startContainer: (id) => set((s) => {
          const c = s.containers.find((x) => x.id === id);
          if (c) {
            c.status = "running";
            c.cpu = Math.random() * 5;
            c.memory = Math.floor(Math.random() * 256) + 32;
          }
        }),
        stopContainer: (id) => set((s) => {
          const c = s.containers.find((x) => x.id === id);
          if (c) {
            c.status = "stopped";
            c.cpu = 0;
            c.memory = 0;
          }
        }),
        restartContainer: (id) => set((s) => {
          const c = s.containers.find((x) => x.id === id);
          if (c) {
            c.status = "running";
            c.cpu = Math.random() * 5;
            c.memory = Math.floor(Math.random() * 256) + 32;
          }
        }),
        removeContainer: (id) => set((s) => {
          s.containers = s.containers.filter((x) => x.id !== id);
        }),
        pruneContainers: () => set((s) => {
          s.containers = s.containers.filter(
            (x) => x.status !== "stopped" && x.status !== "error"
          );
        }),
        createContainer: (image, name, port) => set((s) => {
          const newId = Math.random().toString(36).slice(2, 12);
          s.containers.unshift({
            id: newId,
            name: name || `container-${newId.slice(0, 4)}`,
            image,
            status: "running",
            cpu: Math.random() * 3,
            memory: Math.floor(Math.random() * 128) + 16,
            ports: port,
            created: Date.now()
          });
          s.containerLogs[newId] = generateLogs(image);
          s.isNewContainerOpen = false;
          s.newContainerName = "";
        }),
        setSelectedContainer: (id) => set((s) => {
          s.selectedContainerId = id;
        }),
        pullImage: (repo, tag) => set((s) => {
          s.images.unshift({
            id: `img-${Date.now()}`,
            repository: repo,
            tag,
            imageId: `sha256:${Math.random().toString(36).slice(2, 10)}`,
            created: Date.now(),
            size: `${Math.floor(Math.random() * 900) + 20} MB`
          });
        }),
        removeImage: (id) => set((s) => {
          s.images = s.images.filter((x) => x.id !== id);
        }),
        removeNetwork: (id) => set((s) => {
          s.networks = s.networks.filter((x) => x.id !== id);
        }),
        removeVolume: (id) => set((s) => {
          s.volumes = s.volumes.filter((x) => x.id !== id);
        }),
        setComposeYaml: (yaml) => set((s) => {
          s.composeYaml = yaml;
        }),
        runCompose: (action) => {
          set((s) => {
            s.composeRunning = true;
            s.composeLogs = [];
          });
          const logs = {
            up: [
              "Creating network void_default",
              "Pulling api... done",
              "Pulling db... done",
              "Creating void_db_1... done",
              "Creating void_cache_1... done",
              "Creating void_api_1... done",
              "Creating void_nginx_1... done",
              "✓ All services started"
            ],
            down: [
              "Stopping void_nginx_1... done",
              "Stopping void_api_1... done",
              "Stopping void_cache_1... done",
              "Stopping void_db_1... done",
              "Removing containers...",
              "Removing network void_default",
              "✓ All services stopped"
            ],
            pull: [
              "Pulling api (node:20)...",
              "Digest: sha256:abc123",
              "Pulling db (postgres:15)...",
              "Digest: sha256:def456",
              "Pulling cache (redis:7)...",
              "✓ All images updated"
            ]
          };
          const lines = logs[action];
          lines.forEach((line, i) => {
            setTimeout(
              () => {
                set((s) => {
                  s.composeLogs.push(line);
                });
                if (i === lines.length - 1) {
                  set((s) => {
                    s.composeRunning = false;
                  });
                }
              },
              (i + 1) * 500
            );
          });
        },
        openNewContainer: () => set((s) => {
          s.isNewContainerOpen = true;
        }),
        closeNewContainer: () => set((s) => {
          s.isNewContainerOpen = false;
        }),
        setNewContainerField: (field, value) => set((s) => {
          if (field === "image") s.newContainerImage = value;
          else if (field === "name") s.newContainerName = value;
          else s.newContainerPort = value;
        })
      }),
      { name: "void-studio-docker", version: 1 }
    )
  )
);
function ResourceBar({
  label,
  value,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-slate-500 w-8 shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        className: `h-full rounded-full ${color}`,
        initial: { width: 0 },
        animate: { width: `${Math.min(value, 100)}%` },
        transition: { duration: 0.8 }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-mono text-slate-400 w-8 text-right", children: [
      value.toFixed(1),
      "%"
    ] })
  ] });
}
function ResourceOverview() {
  const containers = useDockerStore((s) => s.containers);
  const running = containers.filter((c) => c.status === "running");
  const totalCpu = running.reduce((acc, c) => acc + c.cpu, 0);
  const totalMem = running.reduce((acc, c) => acc + c.memory, 0);
  const maxMem = 4096;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#0f0f1a] border border-white/5 rounded-md p-3 mb-3 space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-wider text-slate-500 font-semibold", children: "Resource Usage" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-slate-600", children: [
        running.length,
        " running"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ResourceBar,
      {
        label: "CPU",
        value: Math.min(totalCpu, 100),
        color: "bg-gradient-to-r from-cyan-500 to-blue-500"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ResourceBar,
      {
        label: "MEM",
        value: totalMem / maxMem * 100,
        color: "bg-gradient-to-r from-purple-500 to-pink-500"
      }
    )
  ] });
}
function ContainerStatusDot({ status }) {
  const map = {
    running: "bg-green-400 shadow-green-400/50 shadow-sm",
    stopped: "bg-slate-600",
    error: "bg-red-500 shadow-red-500/50 shadow-sm",
    paused: "bg-yellow-500"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-block w-2 h-2 rounded-full shrink-0 ${map[status]}`
    }
  );
}
function NewContainerModal() {
  const {
    isNewContainerOpen,
    closeNewContainer,
    newContainerImage,
    newContainerName,
    newContainerPort,
    setNewContainerField,
    createContainer
  } = useDockerStore();
  if (!isNewContainerOpen) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      className: "bg-[#111] border border-white/10 rounded-xl shadow-2xl p-5 w-80",
      "data-ocid": "docker.new_container.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-slate-200", children: "New Container" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: closeNewContainer,
              className: "text-slate-500 hover:text-slate-300",
              "aria-label": "Close",
              "data-ocid": "docker.new_container.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "docker-image",
                className: "text-[10px] text-slate-500 block mb-1",
                children: "Image"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "docker-image",
                className: "w-full bg-[#0d0d14] border border-white/10 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50",
                value: newContainerImage,
                onChange: (e) => setNewContainerField("image", e.target.value),
                placeholder: "nginx:alpine",
                "data-ocid": "docker.new_container.image_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "docker-name",
                className: "text-[10px] text-slate-500 block mb-1",
                children: "Name (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "docker-name",
                className: "w-full bg-[#0d0d14] border border-white/10 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50",
                value: newContainerName,
                onChange: (e) => setNewContainerField("name", e.target.value),
                placeholder: "my-container",
                "data-ocid": "docker.new_container.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "docker-port",
                className: "text-[10px] text-slate-500 block mb-1",
                children: "Port mapping"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "docker-port",
                className: "w-full bg-[#0d0d14] border border-white/10 rounded px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50",
                value: newContainerPort,
                onChange: (e) => setNewContainerField("port", e.target.value),
                placeholder: "80:80",
                "data-ocid": "docker.new_container.port_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => {
                createContainer(
                  newContainerImage,
                  newContainerName,
                  newContainerPort
                );
                ue.success(`Container started from ${newContainerImage}`);
              },
              className: "w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 text-white text-xs py-2",
              "data-ocid": "docker.new_container.submit_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3.5 h-3.5 mr-1.5" }),
                " Create & Start"
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
function ContainersTab() {
  const {
    containers,
    startContainer,
    stopContainer,
    restartContainer,
    removeContainer,
    pruneContainers,
    openNewContainer,
    setActiveTab,
    setSelectedContainer
  } = useDockerStore();
  const stoppedCount = containers.filter(
    (c) => c.status === "stopped" || c.status === "error"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openNewContainer,
          className: "h-7 px-3 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/30 text-[11px]",
          "data-ocid": "docker.new_container_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 mr-1" }),
            " New Container"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            pruneContainers();
            ue.success("Pruned stopped containers");
          },
          disabled: stoppedCount === 0,
          className: "h-7 px-3 bg-red-600/10 hover:bg-red-600/30 text-red-400 border border-red-500/20 text-[11px] disabled:opacity-40",
          "data-ocid": "docker.prune_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5 mr-1" }),
            " Prune (",
            stoppedCount,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: containers.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-[#111] border border-white/5 rounded-md p-2.5 hover:border-white/10 transition-colors",
        "data-ocid": `docker.container.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ContainerStatusDot, { status: c.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-slate-200 min-w-0 truncate flex-1", children: c.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-slate-500 shrink-0", children: c.id })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-blue-500/10 text-blue-400 border-0 text-[9px] px-1.5", children: c.image }),
            c.ports && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-white/5 text-slate-500 border-0 text-[9px] px-1.5 font-mono", children: c.ports }),
            c.status === "running" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-slate-500", children: [
                "CPU:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-cyan-400", children: [
                  c.cpu.toFixed(1),
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-slate-500", children: [
                "MEM: ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-purple-400", children: [
                  c.memory,
                  "MB"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            c.status !== "running" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  startContainer(c.id);
                  ue.success(`${c.name} started`);
                },
                className: "flex items-center gap-1 px-2 py-0.5 rounded bg-green-500/10 hover:bg-green-500/20 text-green-400 text-[10px] transition-colors",
                "data-ocid": `docker.container.start_button.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-2.5 h-2.5" }),
                  " Start"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  stopContainer(c.id);
                  ue.success(`${c.name} stopped`);
                },
                className: "flex items-center gap-1 px-2 py-0.5 rounded bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 text-[10px] transition-colors",
                "data-ocid": `docker.container.stop_button.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-2.5 h-2.5" }),
                  " Stop"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  restartContainer(c.id);
                  ue.success(`${c.name} restarting...`);
                },
                className: "flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 text-[10px] transition-colors",
                "data-ocid": `docker.container.restart_button.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-2.5 h-2.5" }),
                  " Restart"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  setSelectedContainer(c.id);
                  setActiveTab("logs");
                },
                className: "flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-slate-400 text-[10px] transition-colors",
                "data-ocid": `docker.container.logs_button.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Terminal, { className: "w-2.5 h-2.5" }),
                  " Logs"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  removeContainer(c.id);
                  ue.success(`${c.name} removed`);
                },
                className: "ml-auto flex items-center gap-1 px-2 py-0.5 rounded bg-red-500/5 hover:bg-red-500/20 text-red-500 text-[10px] transition-colors",
                "data-ocid": `docker.container.delete_button.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-2.5 h-2.5" })
              }
            )
          ] })
        ]
      },
      c.id
    )) })
  ] });
}
function ImagesTab() {
  const { images, removeImage, pullImage } = useDockerStore();
  const [pullRepo, setPullRepo] = reactExports.useState("");
  const [pullTag, setPullTag] = reactExports.useState("latest");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
          placeholder: "repository (e.g. nginx)",
          value: pullRepo,
          onChange: (e) => setPullRepo(e.target.value),
          "data-ocid": "docker.pull_repo_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "w-20 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
          placeholder: "tag",
          value: pullTag,
          onChange: (e) => setPullTag(e.target.value),
          "data-ocid": "docker.pull_tag_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            if (!pullRepo.trim()) return;
            pullImage(pullRepo.trim(), pullTag.trim() || "latest");
            ue.success(`Pulling ${pullRepo}:${pullTag}...`);
            setPullRepo("");
            setPullTag("latest");
          },
          className: "h-8 px-3 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/30 text-[11px]",
          "data-ocid": "docker.pull_image_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5 mr-1" }),
            " Pull"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: images.map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 px-2.5 py-2 bg-[#111] border border-white/5 rounded-md hover:border-white/10 transition-colors",
        "data-ocid": `docker.image.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-4 h-4 text-blue-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-slate-200 font-medium", children: img.repository }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-slate-700/50 text-slate-400 border-0 text-[9px] px-1.5", children: img.tag })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-slate-600 font-mono", children: img.imageId.slice(0, 19) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-slate-500 shrink-0", children: img.size }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                removeImage(img.id);
                ue.success("Image removed");
              },
              className: "text-slate-600 hover:text-red-400 transition-colors",
              "aria-label": "Remove image",
              "data-ocid": `docker.image.delete_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ]
      },
      img.id
    )) })
  ] });
}
function LogLevelBadge({ level }) {
  const map = {
    INFO: "text-cyan-400",
    WARN: "text-yellow-400",
    ERROR: "text-red-400",
    DEBUG: "text-slate-500"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-bold w-10 shrink-0 ${map[level]}`, children: level });
}
function LogsTab() {
  const {
    containers,
    selectedContainerId,
    containerLogs,
    setSelectedContainer
  } = useDockerStore();
  const [search, setSearch] = reactExports.useState("");
  const [follow, setFollow] = reactExports.useState(true);
  const logsRef = reactExports.useRef(null);
  const logs = selectedContainerId ? containerLogs[selectedContainerId] ?? [] : [];
  const filtered = search ? logs.filter(
    (l) => l.message.toLowerCase().includes(search.toLowerCase()) || l.level.includes(search.toUpperCase())
  ) : logs;
  reactExports.useEffect(() => {
    if (follow && logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  }, [follow]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          className: "flex-1 bg-[#111] border border-white/10 rounded px-2 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50",
          value: selectedContainerId ?? "",
          onChange: (e) => setSelectedContainer(e.target.value || null),
          "data-ocid": "docker.logs_container_select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Select container --" }),
            containers.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: c.id, children: [
              c.name,
              " (",
              c.id,
              ")"
            ] }, c.id))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: follow,
            onChange: (e) => setFollow(e.target.checked),
            className: "accent-cyan-500"
          }
        ),
        "Follow"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          className: "w-full bg-[#111] border border-white/10 rounded pl-7 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50",
          placeholder: "Filter logs...",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          "data-ocid": "docker.logs_search_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: logsRef,
        className: "bg-[#080810] border border-white/5 rounded-md p-2.5 h-72 overflow-auto font-mono text-[10px] space-y-0.5",
        children: [
          !selectedContainerId && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-slate-600 text-center py-8",
              "data-ocid": "docker.logs.empty_state",
              children: "Select a container to view logs"
            }
          ),
          filtered.map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex gap-2 items-start",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-700 shrink-0", children: log.timestamp }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogLevelBadge, { level: log.level }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `${log.level === "ERROR" ? "text-red-300" : log.level === "WARN" ? "text-yellow-300" : log.level === "DEBUG" ? "text-slate-500" : "text-slate-300"}`,
                    children: log.message
                  }
                )
              ]
            },
            `log-${log.timestamp}-${i}`
          ))
        ]
      }
    )
  ] });
}
function NetworksTab() {
  const { networks, removeNetwork } = useDockerStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: networks.map((net, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2 px-2.5 py-2 bg-[#111] border border-white/5 rounded-md hover:border-white/10 transition-colors",
      "data-ocid": `docker.network.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Network, { className: "w-4 h-4 text-purple-400 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-slate-200 font-medium", children: net.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-slate-700/50 text-slate-400 border-0 text-[9px] px-1.5", children: net.driver }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-slate-700/30 text-slate-500 border-0 text-[9px] px-1.5", children: net.scope })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-slate-500 shrink-0", children: [
          net.containers,
          " containers"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              removeNetwork(net.id);
              ue.success(`Network ${net.name} removed`);
            },
            className: "text-slate-600 hover:text-red-400 transition-colors",
            "aria-label": "Remove network",
            "data-ocid": `docker.network.delete_button.${idx + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
          }
        )
      ]
    },
    net.id
  )) });
}
function VolumesTab() {
  const { volumes, removeVolume } = useDockerStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: volumes.map((vol, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-[#111] border border-white/5 rounded-md p-2.5 hover:border-white/10 transition-colors",
      "data-ocid": `docker.volume.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HardDrive, { className: "w-4 h-4 text-green-400 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-slate-200 font-medium flex-1 min-w-0 truncate", children: vol.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-slate-400 font-semibold shrink-0", children: vol.size }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                removeVolume(vol.id);
                ue.success(`Volume ${vol.name} removed`);
              },
              className: "text-slate-600 hover:text-red-400 transition-colors",
              "aria-label": "Remove volume",
              "data-ocid": `docker.volume.delete_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-slate-600 font-mono truncate", children: vol.mountpoint })
      ]
    },
    vol.id
  )) });
}
function ComposeTab() {
  const {
    composeYaml,
    setComposeYaml,
    runCompose,
    composeRunning,
    composeLogs
  } = useDockerStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-wider text-slate-500 font-semibold flex-1", children: "docker-compose.yml" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            runCompose("up");
            ue.success("Compose Up started");
          },
          disabled: composeRunning,
          className: "h-7 px-3 bg-green-600/20 hover:bg-green-600/40 text-green-300 border border-green-500/30 text-[11px]",
          "data-ocid": "docker.compose.up_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-3 h-3 mr-1" }),
            " Up"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            runCompose("down");
            ue.success("Compose Down started");
          },
          disabled: composeRunning,
          className: "h-7 px-3 bg-red-600/10 hover:bg-red-600/30 text-red-400 border border-red-500/20 text-[11px]",
          "data-ocid": "docker.compose.down_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-3 h-3 mr-1" }),
            " Down"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => {
            runCompose("pull");
            ue.success("Pulling images...");
          },
          disabled: composeRunning,
          className: "h-7 px-3 bg-blue-600/10 hover:bg-blue-600/30 text-blue-400 border border-blue-500/20 text-[11px]",
          "data-ocid": "docker.compose.pull_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3 mr-1" }),
            " Pull"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        className: "w-full h-64 bg-[#080810] border border-white/5 rounded-md p-3 font-mono text-[11px] text-cyan-100 focus:outline-none focus:border-cyan-500/30 resize-none leading-relaxed",
        value: composeYaml,
        onChange: (e) => setComposeYaml(e.target.value),
        spellCheck: false,
        "data-ocid": "docker.compose.editor"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: (composeRunning || composeLogs.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, height: 0 },
        animate: { opacity: 1, height: "auto" },
        exit: { opacity: 0, height: 0 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#080810] border border-green-500/10 rounded-md p-2.5 font-mono text-[10px] text-slate-300 space-y-0.5 max-h-36 overflow-auto", children: [
          composeLogs.map((line, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: line.startsWith("✓") ? "text-green-400" : "text-slate-400",
              children: line
            },
            `cl-${line.slice(0, 16)}-${i}`
          )),
          composeRunning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-cyan-400 animate-pulse", children: "▋" })
        ] })
      }
    ) })
  ] });
}
const TABS = [
  { id: "containers", label: "Containers", icon: Box },
  { id: "images", label: "Images", icon: Layers },
  { id: "logs", label: "Logs", icon: Terminal },
  { id: "networks", label: "Networks", icon: Network },
  { id: "volumes", label: "Volumes", icon: HardDrive },
  { id: "compose", label: "Compose", icon: ChevronDown }
];
function DockerPanel() {
  const { activeTab, setActiveTab, containers } = useDockerStore();
  const runningCount = containers.filter((c) => c.status === "running").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-full flex flex-col bg-[#0d0d14] text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pt-3 pb-0 border-b border-white/5 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Box, { className: "w-3 h-3 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs font-semibold text-slate-200", children: "Docker" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-green-500/20 text-green-400 border-0 text-[9px] px-1.5", children: [
          runningCount,
          " running"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex overflow-x-auto gap-0.5 no-scrollbar", children: TABS.map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setActiveTab(id),
          className: `flex items-center gap-1 px-2.5 py-1.5 text-[10px] rounded-t whitespace-nowrap transition-colors ${activeTab === id ? "bg-[#111] text-cyan-400 border-t border-x border-white/10" : "text-slate-500 hover:text-slate-300"}`,
          "data-ocid": `docker.tab_${id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }),
            label
          ]
        },
        id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
      activeTab === "containers" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResourceOverview, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ContainersTab, {})
      ] }),
      activeTab === "images" && /* @__PURE__ */ jsxRuntimeExports.jsx(ImagesTab, {}),
      activeTab === "logs" && /* @__PURE__ */ jsxRuntimeExports.jsx(LogsTab, {}),
      activeTab === "networks" && /* @__PURE__ */ jsxRuntimeExports.jsx(NetworksTab, {}),
      activeTab === "volumes" && /* @__PURE__ */ jsxRuntimeExports.jsx(VolumesTab, {}),
      activeTab === "compose" && /* @__PURE__ */ jsxRuntimeExports.jsx(ComposeTab, {})
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NewContainerModal, {})
  ] });
}
export {
  DockerPanel as default
};
