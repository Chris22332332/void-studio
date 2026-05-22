export interface VoidFile {
  id: string;
  name: string;
  content: string;
  language: string;
  parentId: string | null;
  updatedAt: number;
}

export interface VoidFolder {
  id: string;
  name: string;
  parentId: string | null;
}

export interface EditorTab {
  fileId: string;
  title: string;
  unsaved: boolean;
}

export type SplitMode = "none" | "horizontal" | "vertical" | "quad";

export type Theme =
  | "void-dark"
  | "cyberpunk"
  | "dracula"
  | "nord"
  | "monokai"
  | "synthwave"
  | "tokyo-night"
  | "rose-pine"
  | "catppuccin"
  | "palenight"
  | "gruvbox"
  | "solarized-dark"
  | "github-dark"
  | "material-dark"
  | "onedark"
  | "ayu-dark"
  | "atom-dark"
  | "dune"
  | "solarized-light"
  | "github-light";

export interface KanbanCard {
  id: string;
  title: string;
  description: string;
  columnId: string;
  order: number;
}

export interface KanbanColumn {
  id: string;
  title: string;
  order: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  parentId: string | null;
  updatedAt: number;
}

export interface NoteFolder {
  id: string;
  name: string;
  parentId: string | null;
}

export interface DeployEvent {
  id: string;
  status: "building" | "success" | "failed" | "cancelled";
  timestamp: number;
  branch: string;
  logs: string[];
}

export interface GitChange {
  fileId: string;
  type: "added" | "modified" | "deleted";
}

export interface TerminalTab {
  id: string;
  name: string;
  output: string[];
}

export interface ActivityEvent {
  id: string;
  type:
    | "file_created"
    | "file_edited"
    | "file_deleted"
    | "commit"
    | "deploy"
    | "terminal_command"
    | "theme_change"
    | "setting_change"
    | "kanban_move"
    | "note_created"
    | "note_edited";
  description: string;
  timestamp: number;
}

export interface UserSettings {
  currentTheme: Theme;
  fontSize: number;
  fontFamily: string;
  tabSize: number;
  wordWrap: boolean;
  minimap: boolean;
  keybindingMode: "default" | "vim" | "emacs";
  lineHeight: number;
  // AI & LLM
  openaiApiKey: string;
  openaiModel: string;
  anthropicApiKey: string;
  geminiApiKey: string;
  mistralApiKey: string;
  cohereApiKey: string;
  groqApiKey: string;
  togetherApiKey: string;
  perplexityApiKey: string;
  huggingFaceApiKey: string;
  replicateApiKey: string;
  fireworksApiKey: string;
  deepseekApiKey: string;
  xaiApiKey: string;
  ollamaBaseUrl: string;
  openrouterApiKey?: string;
  aiProvider?: string;
  // Image & Video AI
  stabilityApiKey: string;
  ideogramApiKey: string;
  falApiKey: string;
  runwayApiKey: string;
  // Audio & Speech AI
  elevenLabsApiKey: string;
  assemblyAiApiKey: string;
  deepgramApiKey: string;
  // Cloud & Hosting
  githubToken: string;
  gitlabToken: string;
  bitbucketToken: string;
  netlifyToken: string;
  vercelToken: string;
  cloudflareToken: string;
  railwayToken: string;
  renderApiKey: string;
  flyioToken: string;
  awsAccessKeyId: string;
  awsSecretAccessKey: string;
  gcpApiKey: string;
  azureApiKey: string;
  digitalOceanToken: string;
  // Database & Backend
  supabaseUrl: string;
  supabaseAnonKey: string;
  firebaseApiKey: string;
  planetScaleToken: string;
  neonApiKey: string;
  tursoAuthToken: string;
  upstashRedisUrl: string;
  upstashRedisToken: string;
  mongodbUri: string;
  convexUrl: string;
  xataApiKey: string;
  // Payments
  stripePublishableKey: string;
  stripeSecretKey: string;
  lemonSqueezyApiKey: string;
  paddleApiKey: string;
  paypalClientId: string;
  paypalSecret: string;
  // Email & SMS
  resendApiKey: string;
  sendGridApiKey: string;
  mailgunApiKey: string;
  postmarkToken: string;
  loopsApiKey: string;
  twilioAccountSid: string;
  twilioAuthToken: string;
  vonageApiKey: string;
  vonageApiSecret: string;
  // Storage & Media
  cloudinaryCloudName: string;
  cloudinaryApiKey: string;
  cloudinaryApiSecret: string;
  awsS3Bucket: string;
  uploadthingSecret: string;
  imgixDomain: string;
  unsplashAccessKey: string;
  pexelsApiKey: string;
  // Maps & Location
  mapboxToken: string;
  googleMapsApiKey: string;
  hereMapsApiKey: string;
  // Vector DBs & Search
  pineconeApiKey: string;
  weaviateApiKey: string;
  qdrantApiKey: string;
  algoliaAppId: string;
  algoliaApiKey: string;
  elasticApiKey: string;
  // Analytics & Monitoring
  posthogApiKey: string;
  mixpanelToken: string;
  amplitudeApiKey: string;
  datadogApiKey: string;
  sentryDsn: string;
  logRocketAppId: string;
  // Communication & Realtime
  pusherAppId: string;
  pusherKey: string;
  pusherSecret: string;
  ablyApiKey: string;
  liveblocksSecret: string;
  streamApiKey: string;
  streamApiSecret: string;
  // Auth & Identity
  clerkPublishableKey: string;
  clerkSecretKey: string;
  auth0Domain: string;
  auth0ClientId: string;
  auth0ClientSecret: string;
  oktaDomain: string;
  // Translation & NLP
  deepLApiKey: string;
  googleTranslateApiKey: string;
  // Dev Tools & Misc
  linearApiKey: string;
  notionApiKey: string;
  airtableApiKey: string;
  zapierApiKey: string;
  makeApiKey: string;
  n8nApiKey: string;
  slackBotToken: string;
  discordBotToken: string;
  telegramBotToken: string;
  openWeatherApiKey: string;
  newsApiKey: string;
  braveApiKey: string;
  hunterApiKey: string;
  githubCopilotToken: string;
  // Search & Research
  braveSearchApiKey: string;
  serpApiKey: string;
  bingSearchApiKey: string;
  googleCustomSearchKey: string;
  tavilyApiKey: string;
  exaApiKey: string;
  youComApiKey: string;
  serperApiKey: string;
  kagiApiKey: string;
  // Web Scraping & Browser
  firecrawlApiKey: string;
  apifyApiKey: string;
  scrapingBeeApiKey: string;
  browserlessApiKey: string;
  brightDataApiKey: string;
  zenRowsApiKey: string;
  spiderCloudApiKey: string;
  crawlbaseApiKey: string;
  // Misc
  debugMode: boolean;
  godMode: boolean;
  autoSaveEnabled: boolean;
  showLineNumbers: boolean;
  bracketColorization: boolean;
  // Editor Advanced
  fontLigatures?: boolean;
  cursorStyle?: "line" | "block" | "underline";
  cursorBlinking?: "blink" | "smooth" | "phase" | "expand" | "solid";
  wordWrapColumn?: number;
  bracketPairColorization?: boolean;
  indentGuides?: boolean;
  minimapPosition?: "left" | "right";
  stickyScroll?: boolean;
  renderWhitespace?: "none" | "boundary" | "selection" | "trailing" | "all";
  smoothScrolling?: boolean;
  mouseWheelZoom?: boolean;
  formatOnSave?: boolean;
  formatOnPaste?: boolean;
  autoSave?: "off" | "afterDelay" | "onWindowChange" | "onFocusChange";
  autoSaveDelay?: number;
  detectIndentation?: boolean;
  trimTrailingWhitespace?: boolean;
  insertFinalNewline?: boolean;
  rulerColumns?: string;
  // UI & Layout
  sidebarPosition?: "left" | "right";
  panelPosition?: "bottom" | "right";
  activityBarVisible?: boolean;
  statusBarVisible?: boolean;
  editorFontFamily?: string;
  uiZoom?: number;
  compactMode?: boolean;
  customCss?: string;
  animationsEnabled?: boolean;
  // Workspace
  excludePatterns?: string;
  fileAssociations?: Array<{ extension: string; language: string }>;
  trustedDomains?: string[];
  hotExit?: "off" | "onExit" | "onExitAndWindowClose";
  // Terminal
  terminalShell?: string;
  terminalFontFamily?: string;
  terminalFontSize?: number;
  terminalCursorStyle?: "block" | "line" | "underline";
  terminalCursorBlinking?: boolean;
  terminalScrollback?: number;
  terminalCopyOnSelection?: boolean;
  terminalBell?: "none" | "sound" | "visual";
  // Git
  gitAutoFetch?: boolean;
  gitAutoFetchInterval?: number;
  gitConfirmSync?: boolean;
  gitSmartCommit?: boolean;
  gitMergeStrategy?: "merge" | "rebase";
  gitInlineBlame?: boolean;
  // Extensions
  extensionsAutoUpdate?: boolean;
  // Notifications
  notificationLevel?: "all" | "error" | "off";
  doNotDisturb?: boolean;
  // Account
  displayName?: string;
  avatarUrl?: string;
  bio?: string;
  accountEmail?: string;
  githubUsername?: string;
  twitterHandle?: string;
  websiteUrl?: string;
  profileColor?: string;
  accentColor?: string;
  // Sync
  settingsSyncEnabled?: boolean;
  lastSynced?: string;
  // Privacy
  telemetryLevel?: "off" | "crash" | "error" | "all";
  proxyAddress?: string;
  proxyPort?: string;
  // Snippets & Language
  snippets?: Array<{
    id: string;
    language: string;
    name: string;
    prefix: string;
    body: string;
  }>;
  languageOverrides?: Record<
    string,
    {
      tabSize?: number;
      insertSpaces?: boolean;
      wordWrap?: string;
      formatOnSave?: boolean;
    }
  >;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  actions?: import("@/utils/voidActions").VoidAction[];
  images?: Array<{ dataUrl: string; mimeType: string; name: string }>;
  thoughtProcess?: {
    steps: string[];
    searchQueries?: string[];
    sources?: { url: string; title: string }[];
    duration?: number;
  };
}
