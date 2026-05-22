import type { Theme, UserSettings } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

const defaultSettings: UserSettings = {
  currentTheme: "void-dark",
  fontSize: 14,
  fontFamily: "Geist Mono",
  tabSize: 2,
  wordWrap: false,
  minimap: true,
  keybindingMode: "default",
  lineHeight: 1.5,
  // AI & LLM
  openaiApiKey: "",
  openaiModel: "gpt-4o",
  anthropicApiKey: "",
  geminiApiKey: "",
  mistralApiKey: "",
  cohereApiKey: "",
  groqApiKey: "",
  togetherApiKey: "",
  perplexityApiKey: "",
  huggingFaceApiKey: "",
  replicateApiKey: "",
  fireworksApiKey: "",
  deepseekApiKey: "",
  xaiApiKey: "",
  ollamaBaseUrl: "http://localhost:11434",
  openrouterApiKey: "",
  aiProvider: "openai",
  // Image & Video AI
  stabilityApiKey: "",
  ideogramApiKey: "",
  falApiKey: "",
  runwayApiKey: "",
  // Audio & Speech AI
  elevenLabsApiKey: "",
  assemblyAiApiKey: "",
  deepgramApiKey: "",
  // Cloud & Hosting
  githubToken: "",
  gitlabToken: "",
  bitbucketToken: "",
  netlifyToken: "",
  vercelToken: "",
  cloudflareToken: "",
  railwayToken: "",
  renderApiKey: "",
  flyioToken: "",
  awsAccessKeyId: "",
  awsSecretAccessKey: "",
  gcpApiKey: "",
  azureApiKey: "",
  digitalOceanToken: "",
  // Database & Backend
  supabaseUrl: "",
  supabaseAnonKey: "",
  firebaseApiKey: "",
  planetScaleToken: "",
  neonApiKey: "",
  tursoAuthToken: "",
  upstashRedisUrl: "",
  upstashRedisToken: "",
  mongodbUri: "",
  convexUrl: "",
  xataApiKey: "",
  // Payments
  stripePublishableKey: "",
  stripeSecretKey: "",
  lemonSqueezyApiKey: "",
  paddleApiKey: "",
  paypalClientId: "",
  paypalSecret: "",
  // Email & SMS
  resendApiKey: "",
  sendGridApiKey: "",
  mailgunApiKey: "",
  postmarkToken: "",
  loopsApiKey: "",
  twilioAccountSid: "",
  twilioAuthToken: "",
  vonageApiKey: "",
  vonageApiSecret: "",
  // Storage & Media
  cloudinaryCloudName: "",
  cloudinaryApiKey: "",
  cloudinaryApiSecret: "",
  awsS3Bucket: "",
  uploadthingSecret: "",
  imgixDomain: "",
  unsplashAccessKey: "",
  pexelsApiKey: "",
  // Maps & Location
  mapboxToken: "",
  googleMapsApiKey: "",
  hereMapsApiKey: "",
  // Vector DBs & Search
  pineconeApiKey: "",
  weaviateApiKey: "",
  qdrantApiKey: "",
  algoliaAppId: "",
  algoliaApiKey: "",
  elasticApiKey: "",
  // Analytics & Monitoring
  posthogApiKey: "",
  mixpanelToken: "",
  amplitudeApiKey: "",
  datadogApiKey: "",
  sentryDsn: "",
  logRocketAppId: "",
  // Communication & Realtime
  pusherAppId: "",
  pusherKey: "",
  pusherSecret: "",
  ablyApiKey: "",
  liveblocksSecret: "",
  streamApiKey: "",
  streamApiSecret: "",
  // Auth & Identity
  clerkPublishableKey: "",
  clerkSecretKey: "",
  auth0Domain: "",
  auth0ClientId: "",
  auth0ClientSecret: "",
  oktaDomain: "",
  // Translation & NLP
  deepLApiKey: "",
  googleTranslateApiKey: "",
  // Dev Tools & Misc
  linearApiKey: "",
  notionApiKey: "",
  airtableApiKey: "",
  zapierApiKey: "",
  makeApiKey: "",
  n8nApiKey: "",
  slackBotToken: "",
  discordBotToken: "",
  telegramBotToken: "",
  openWeatherApiKey: "",
  newsApiKey: "",
  braveApiKey: "",
  hunterApiKey: "",
  githubCopilotToken: "",
  // Search & Research
  braveSearchApiKey: "",
  serpApiKey: "",
  bingSearchApiKey: "",
  googleCustomSearchKey: "",
  tavilyApiKey: "",
  exaApiKey: "",
  youComApiKey: "",
  serperApiKey: "",
  kagiApiKey: "",
  // Web Scraping & Browser
  firecrawlApiKey: "",
  apifyApiKey: "",
  scrapingBeeApiKey: "",
  browserlessApiKey: "",
  brightDataApiKey: "",
  zenRowsApiKey: "",
  spiderCloudApiKey: "",
  crawlbaseApiKey: "",
  // Misc
  debugMode: false,
  godMode: false,
  autoSaveEnabled: true,
  showLineNumbers: true,
  bracketColorization: true,
  // Editor Advanced
  fontLigatures: true,
  cursorStyle: "line",
  cursorBlinking: "blink",
  wordWrapColumn: 80,
  bracketPairColorization: true,
  indentGuides: true,
  minimapPosition: "right",
  stickyScroll: true,
  renderWhitespace: "none",
  smoothScrolling: true,
  mouseWheelZoom: false,
  formatOnSave: false,
  formatOnPaste: false,
  autoSave: "off",
  autoSaveDelay: 1000,
  detectIndentation: true,
  trimTrailingWhitespace: true,
  insertFinalNewline: true,
  rulerColumns: "80,120",
  // UI & Layout
  sidebarPosition: "left",
  panelPosition: "bottom",
  activityBarVisible: true,
  statusBarVisible: true,
  editorFontFamily: "JetBrains Mono",
  uiZoom: 100,
  compactMode: false,
  customCss: "",
  animationsEnabled: true,
  // Workspace
  excludePatterns: "node_modules\n.git\ndist\n.next",
  fileAssociations: [],
  trustedDomains: [],
  hotExit: "onExit",
  // Terminal
  terminalShell: "bash",
  terminalFontFamily: "JetBrains Mono",
  terminalFontSize: 13,
  terminalCursorStyle: "block",
  terminalCursorBlinking: true,
  terminalScrollback: 1000,
  terminalCopyOnSelection: true,
  terminalBell: "none",
  // Git
  gitAutoFetch: true,
  gitAutoFetchInterval: 3,
  gitConfirmSync: false,
  gitSmartCommit: true,
  gitMergeStrategy: "merge",
  gitInlineBlame: false,
  // Extensions
  extensionsAutoUpdate: true,
  // Notifications
  notificationLevel: "all",
  doNotDisturb: false,
  // Account
  displayName: "VOID User",
  avatarUrl: "",
  bio: "",
  accountEmail: "",
  githubUsername: "",
  twitterHandle: "",
  websiteUrl: "",
  profileColor: "#6366f1",
  accentColor: "",
  // Sync
  settingsSyncEnabled: false,
  lastSynced: "",
  // Privacy
  telemetryLevel: "off",
  proxyAddress: "",
  proxyPort: "",
  // Snippets & Language
  snippets: [],
  languageOverrides: {},
};

interface SettingsStoreState extends UserSettings {
  updateSettings: (partial: Partial<UserSettings>) => void;
  setTheme: (theme: Theme) => void;
  toggleGodMode: () => void;
  toggleDebugMode: () => void;
}

export const useSettingsStore = create<SettingsStoreState>()(
  immer(
    persist(
      (set) => ({
        ...defaultSettings,

        updateSettings: (partial) => {
          set((state) => {
            Object.assign(state, partial);
          });
        },

        setTheme: (theme) => {
          set((state) => {
            state.currentTheme = theme;
          });
        },

        toggleGodMode: () => {
          set((state) => {
            state.godMode = !state.godMode;
          });
        },

        toggleDebugMode: () => {
          set((state) => {
            state.debugMode = !state.debugMode;
          });
        },
      }),
      {
        name: "void-studio-settings",
        version: 1,
      },
    ),
  ),
);
