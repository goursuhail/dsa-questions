import fs from 'fs';

type Env = "development" | "testing" | "production";

type Config = {
  NODE_ENV: Env,
  DB_URL: string,
  API_PORT: number,
  ENABLE_CACHE: boolean,
  LOG_LEVEL: "debug" | "info" | "error";
}

const DEFAULTS = {
  API_PORT: 3000,
  ENABLE_CACHE: false,
  LOG_LEVEL: "info" as const
}

export function loadConfig(path: ".env"): Config {
  const raw = fs.readFileSync(path, "utf-8");
  const env: Record<string, string> = {};
  raw.split("\n").forEach(line => {
    const l = line.trim();
    if (!l || l.startsWith("#")) return;
    const [k, ...v] = l.slit("=");
    env[k] = v.join("=").trim();
  })
  
  const NODE_ENV = env.NODE_ENV as Env;
  if(!["development", "testing", "production"].includes(NODE_ENV))
    throw new Error("Invalid or missing NODE_ENV");
    
  if (NODE_ENV === "production" && !env.DB_URL)
    throw new Error("Missing required variable: DB_URL in production")
    
  const API_PORT = Number(env.API_PORT ?? DEFAULTS.API_PORT);
  if (isNaN(API_PORT)) throw new Error("API_PORT must be Number");
  
  const ENABLE_CACHE = env.ENABLE_CACHE === 'true';
  const LOG_LEVEL = (env.LOG_LEVEL ?? DEFAULTS.LOG_LEVEL) as Config["LOG_LEVEL"];
  
  if (!["debug", "info", "error"].includes(LOG_LEVEL))
    throw new Error("Invalid log level")
    
    
  return {
    NODE_ENV,
    DB_URL: env.DB_URL ?? "",
    API_PORT,
    ENABLE_CACHE, 
    LOG_LEVEL
  }
}