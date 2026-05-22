import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

export type ContainerStatus = "running" | "stopped" | "error" | "paused";
export type DockerTab =
  | "containers"
  | "images"
  | "logs"
  | "networks"
  | "volumes"
  | "compose";

export interface DockerContainer {
  id: string;
  name: string;
  image: string;
  status: ContainerStatus;
  cpu: number;
  memory: number;
  ports: string;
  created: number;
}

export interface DockerImage {
  id: string;
  repository: string;
  tag: string;
  imageId: string;
  created: number;
  size: string;
}

export interface DockerNetwork {
  id: string;
  name: string;
  driver: "bridge" | "host" | "overlay" | "none";
  scope: "local" | "swarm" | "global";
  containers: number;
}

export interface DockerVolume {
  id: string;
  name: string;
  driver: string;
  mountpoint: string;
  size: string;
}

export interface ContainerLog {
  timestamp: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  message: string;
}

interface DockerState {
  activeTab: DockerTab;
  containers: DockerContainer[];
  images: DockerImage[];
  networks: DockerNetwork[];
  volumes: DockerVolume[];
  selectedContainerId: string | null;
  containerLogs: Record<string, ContainerLog[]>;
  composeYaml: string;
  composeRunning: boolean;
  composeLogs: string[];
  isNewContainerOpen: boolean;
  newContainerImage: string;
  newContainerName: string;
  newContainerPort: string;
}

interface DockerActions {
  setActiveTab: (tab: DockerTab) => void;
  startContainer: (id: string) => void;
  stopContainer: (id: string) => void;
  restartContainer: (id: string) => void;
  removeContainer: (id: string) => void;
  pruneContainers: () => void;
  createContainer: (image: string, name: string, port: string) => void;
  setSelectedContainer: (id: string | null) => void;
  pullImage: (repo: string, tag: string) => void;
  removeImage: (id: string) => void;
  removeNetwork: (id: string) => void;
  removeVolume: (id: string) => void;
  setComposeYaml: (yaml: string) => void;
  runCompose: (action: "up" | "down" | "pull") => void;
  openNewContainer: () => void;
  closeNewContainer: () => void;
  setNewContainerField: (
    field: "image" | "name" | "port",
    value: string,
  ) => void;
}

const generateLogs = (containerName: string): ContainerLog[] => {
  const levels: Array<"INFO" | "WARN" | "ERROR" | "DEBUG"> = [
    "INFO",
    "INFO",
    "INFO",
    "WARN",
    "DEBUG",
    "ERROR",
  ];
  const messages: Record<string, string[]> = {
    nginx: [
      "Accepting connections on port 80",
      "GET / HTTP/1.1 200 0.002s",
      "GET /api/health HTTP/1.1 200",
      "Worker process started",
      "Cache miss for /static/app.js",
      "Connection timeout from 192.168.1.5",
    ],
    postgres: [
      "database system is ready to accept connections",
      "checkpoint starting: time",
      "connection received: host=172.17.0.1",
      "LOG: autovacuum: found 3 removable",
      "WARN: slow query 342ms",
      "ERROR: duplicate key violates unique constraint",
    ],
    redis: [
      "Ready to accept connections",
      "DB loaded from disk: 0.012 seconds",
      "CLIENT SETNAME 'worker'",
      "WARN: Memory usage at 72%",
      "Accepted connection from 172.17.0.4",
      "ERR wrong number of arguments",
    ],
    node: [
      "Server listening on port 3000",
      "GET /api/users 200 12ms",
      "POST /api/auth/login 200 34ms",
      "MongoDB connected",
      "WARN: Rate limit reached for IP",
      "ERROR: Unhandled promise rejection",
    ],
    default: [
      "Container started",
      "Healthcheck passed",
      "Processing request",
      "WARN: High memory usage",
      "INFO: Cleanup complete",
      "ERROR: Connection refused",
    ],
  };
  const key =
    Object.keys(messages).find((k) => containerName.includes(k)) ?? "default";
  const msgs = messages[key];
  return Array.from({ length: 20 }, (_, i) => ({
    timestamp: new Date(Date.now() - (20 - i) * 15000)
      .toISOString()
      .replace("T", " ")
      .slice(0, 19),
    level: levels[i % levels.length],
    message: msgs[i % msgs.length],
  }));
};

const defaultContainers: DockerContainer[] = [
  {
    id: "a3f2c1d4e5",
    name: "void-api",
    image: "node:20",
    status: "running",
    cpu: 4.2,
    memory: 128,
    ports: "3000:3000",
    created: Date.now() - 86400000,
  },
  {
    id: "b7e8f9c0a1",
    name: "void-db",
    image: "postgres:15",
    status: "running",
    cpu: 1.1,
    memory: 256,
    ports: "5432:5432",
    created: Date.now() - 86400000 * 3,
  },
  {
    id: "c2d3e4f5a6",
    name: "void-cache",
    image: "redis:7",
    status: "running",
    cpu: 0.3,
    memory: 32,
    ports: "6379:6379",
    created: Date.now() - 86400000 * 5,
  },
  {
    id: "d4f5a6b7c8",
    name: "void-nginx",
    image: "nginx:alpine",
    status: "running",
    cpu: 0.8,
    memory: 16,
    ports: "80:80, 443:443",
    created: Date.now() - 86400000 * 2,
  },
  {
    id: "e5a6b7c8d9",
    name: "void-worker",
    image: "python:3.11",
    status: "stopped",
    cpu: 0,
    memory: 0,
    ports: "",
    created: Date.now() - 86400000 * 7,
  },
  {
    id: "f6b7c8d9e0",
    name: "void-monitor",
    image: "ubuntu:22.04",
    status: "error",
    cpu: 0,
    memory: 0,
    ports: "",
    created: Date.now() - 3600000,
  },
];

export const useDockerStore = create<DockerState & DockerActions>()(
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
            created: Date.now() - 86400000 * 10,
            size: "173 MB",
          },
          {
            id: "img2",
            repository: "nginx",
            tag: "alpine",
            imageId: "sha256:b2c3d4e5",
            created: Date.now() - 86400000 * 15,
            size: "22 MB",
          },
          {
            id: "img3",
            repository: "postgres",
            tag: "15",
            imageId: "sha256:c3d4e5f6",
            created: Date.now() - 86400000 * 20,
            size: "412 MB",
          },
          {
            id: "img4",
            repository: "redis",
            tag: "7",
            imageId: "sha256:d4e5f6a7",
            created: Date.now() - 86400000 * 8,
            size: "111 MB",
          },
          {
            id: "img5",
            repository: "python",
            tag: "3.11",
            imageId: "sha256:e5f6a7b8",
            created: Date.now() - 86400000 * 12,
            size: "921 MB",
          },
          {
            id: "img6",
            repository: "ubuntu",
            tag: "22.04",
            imageId: "sha256:f6a7b8c9",
            created: Date.now() - 86400000 * 30,
            size: "77 MB",
          },
        ],
        networks: [
          {
            id: "net1",
            name: "bridge",
            driver: "bridge",
            scope: "local",
            containers: 4,
          },
          {
            id: "net2",
            name: "host",
            driver: "host",
            scope: "local",
            containers: 0,
          },
          {
            id: "net3",
            name: "void-network",
            driver: "bridge",
            scope: "local",
            containers: 3,
          },
          {
            id: "net4",
            name: "monitoring",
            driver: "overlay",
            scope: "swarm",
            containers: 2,
          },
        ],
        volumes: [
          {
            id: "vol1",
            name: "postgres_data",
            driver: "local",
            mountpoint: "/var/lib/docker/volumes/postgres_data/_data",
            size: "2.1 GB",
          },
          {
            id: "vol2",
            name: "redis_data",
            driver: "local",
            mountpoint: "/var/lib/docker/volumes/redis_data/_data",
            size: "128 MB",
          },
          {
            id: "vol3",
            name: "uploads",
            driver: "local",
            mountpoint: "/var/lib/docker/volumes/uploads/_data",
            size: "542 MB",
          },
        ],
        selectedContainerId: "a3f2c1d4e5",
        containerLogs: {
          a3f2c1d4e5: generateLogs("node"),
          b7e8f9c0a1: generateLogs("postgres"),
          c2d3e4f5a6: generateLogs("redis"),
          d4f5a6b7c8: generateLogs("nginx"),
        },
        composeYaml: `version: '3.8'\n\nservices:\n  api:\n    image: node:20\n    ports:\n      - "3000:3000"\n    environment:\n      - NODE_ENV=production\n      - DATABASE_URL=postgres://user:pass@db:5432/void\n    depends_on:\n      - db\n      - cache\n\n  db:\n    image: postgres:15\n    ports:\n      - "5432:5432"\n    volumes:\n      - postgres_data:/var/lib/postgresql/data\n    environment:\n      - POSTGRES_DB=void\n      - POSTGRES_USER=user\n      - POSTGRES_PASSWORD=pass\n\n  cache:\n    image: redis:7\n    ports:\n      - "6379:6379"\n\n  nginx:\n    image: nginx:alpine\n    ports:\n      - "80:80"\n      - "443:443"\n    depends_on:\n      - api\n\nvolumes:\n  postgres_data:\n`,
        composeRunning: false,
        composeLogs: [],
        isNewContainerOpen: false,
        newContainerImage: "nginx:alpine",
        newContainerName: "",
        newContainerPort: "80:80",

        setActiveTab: (tab) =>
          set((s) => {
            s.activeTab = tab;
          }),

        startContainer: (id) =>
          set((s) => {
            const c = s.containers.find((x) => x.id === id);
            if (c) {
              c.status = "running";
              c.cpu = Math.random() * 5;
              c.memory = Math.floor(Math.random() * 256) + 32;
            }
          }),

        stopContainer: (id) =>
          set((s) => {
            const c = s.containers.find((x) => x.id === id);
            if (c) {
              c.status = "stopped";
              c.cpu = 0;
              c.memory = 0;
            }
          }),

        restartContainer: (id) =>
          set((s) => {
            const c = s.containers.find((x) => x.id === id);
            if (c) {
              c.status = "running";
              c.cpu = Math.random() * 5;
              c.memory = Math.floor(Math.random() * 256) + 32;
            }
          }),

        removeContainer: (id) =>
          set((s) => {
            s.containers = s.containers.filter((x) => x.id !== id);
          }),

        pruneContainers: () =>
          set((s) => {
            s.containers = s.containers.filter(
              (x) => x.status !== "stopped" && x.status !== "error",
            );
          }),

        createContainer: (image, name, port) =>
          set((s) => {
            const newId = Math.random().toString(36).slice(2, 12);
            s.containers.unshift({
              id: newId,
              name: name || `container-${newId.slice(0, 4)}`,
              image,
              status: "running",
              cpu: Math.random() * 3,
              memory: Math.floor(Math.random() * 128) + 16,
              ports: port,
              created: Date.now(),
            });
            s.containerLogs[newId] = generateLogs(image);
            s.isNewContainerOpen = false;
            s.newContainerName = "";
          }),

        setSelectedContainer: (id) =>
          set((s) => {
            s.selectedContainerId = id;
          }),

        pullImage: (repo, tag) =>
          set((s) => {
            s.images.unshift({
              id: `img-${Date.now()}`,
              repository: repo,
              tag,
              imageId: `sha256:${Math.random().toString(36).slice(2, 10)}`,
              created: Date.now(),
              size: `${Math.floor(Math.random() * 900) + 20} MB`,
            });
          }),

        removeImage: (id) =>
          set((s) => {
            s.images = s.images.filter((x) => x.id !== id);
          }),
        removeNetwork: (id) =>
          set((s) => {
            s.networks = s.networks.filter((x) => x.id !== id);
          }),
        removeVolume: (id) =>
          set((s) => {
            s.volumes = s.volumes.filter((x) => x.id !== id);
          }),

        setComposeYaml: (yaml) =>
          set((s) => {
            s.composeYaml = yaml;
          }),

        runCompose: (action) => {
          set((s) => {
            s.composeRunning = true;
            s.composeLogs = [];
          });
          const logs: Record<string, string[]> = {
            up: [
              "Creating network void_default",
              "Pulling api... done",
              "Pulling db... done",
              "Creating void_db_1... done",
              "Creating void_cache_1... done",
              "Creating void_api_1... done",
              "Creating void_nginx_1... done",
              "✓ All services started",
            ],
            down: [
              "Stopping void_nginx_1... done",
              "Stopping void_api_1... done",
              "Stopping void_cache_1... done",
              "Stopping void_db_1... done",
              "Removing containers...",
              "Removing network void_default",
              "✓ All services stopped",
            ],
            pull: [
              "Pulling api (node:20)...",
              "Digest: sha256:abc123",
              "Pulling db (postgres:15)...",
              "Digest: sha256:def456",
              "Pulling cache (redis:7)...",
              "✓ All images updated",
            ],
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
              (i + 1) * 500,
            );
          });
        },

        openNewContainer: () =>
          set((s) => {
            s.isNewContainerOpen = true;
          }),
        closeNewContainer: () =>
          set((s) => {
            s.isNewContainerOpen = false;
          }),
        setNewContainerField: (field, value) =>
          set((s) => {
            if (field === "image") s.newContainerImage = value;
            else if (field === "name") s.newContainerName = value;
            else s.newContainerPort = value;
          }),
      }),
      { name: "void-studio-docker", version: 1 },
    ),
  ),
);
