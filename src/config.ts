import "./dotenv.js";
import packageConfig from "../package.json" with { type: "json" };

// Retrieve some meta from package.json
const packageConfigName = packageConfig.name;
const author = packageConfig.author;

// Old check: process.env.NODE_ENV !== "development" || process.env.GIT_PUSH === "true"
export const IS_GITHUB_ACTIONS = process.env.GITHUB_ACTIONS === 'true';

export const CONFIG = {
  BOT_NAME: packageConfigName,
  REMOVE_OLDER_THAN: parseInt(process.env.OLDER_THAN_DAYS || "30", 10), // days
  FLAGS: {
    TELEGRAM: IS_GITHUB_ACTIONS || process.env.IS_TELEGRAM_ENABLED === "true",
    LOG: true,
    GIT: IS_GITHUB_ACTIONS || process.env.IS_GIT_ENABLED === "true",
    GIT_PUSH: IS_GITHUB_ACTIONS || process.env.IS_GIT_PUSH_ENABLED === "true"
  },
  GIT_USER: {
    name: process.env.GIT_USER_NAME || author.name,
    email: process.env.GIT_USER_EMAIL || author.email,
  },
  TELEGRAM: {
    BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
    CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  },
  UPLOADCARE: {
    PUBLIC_KEY: process.env.UPLOADCARE_PUBLIC_KEY || "",
    SECRET_KEY: process.env.UPLOADCARE_SECRET_KEY || "",
  },
} as const;

export const SAFE_CONFIG = {
  githubActions: IS_GITHUB_ACTIONS,
  removeOlderThanDays: CONFIG.REMOVE_OLDER_THAN,
  flags: CONFIG.FLAGS,
  credentialsConfigured: {
    uploadcarePublicKey: Boolean(CONFIG.UPLOADCARE.PUBLIC_KEY),
    uploadcareSecretKey: Boolean(CONFIG.UPLOADCARE.SECRET_KEY),
    telegramBotToken: Boolean(CONFIG.TELEGRAM.BOT_TOKEN),
    telegramChatId: Boolean(CONFIG.TELEGRAM.CHAT_ID),
  },
} as const;
