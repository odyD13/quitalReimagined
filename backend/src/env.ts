import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const envFile = fileURLToPath(new URL("../.env", import.meta.url));

if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
}

const nodeEnv = process.env.NODE_ENV?.trim() || "development";
const isProduction = nodeEnv === "production";

const rawPort = process.env.PORT?.trim();
const port = rawPort ? Number(rawPort) : 8080;
if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`Invalid PORT value: "${rawPort}". Expected an integer between 1 and 65535.`);
}

const clientOrigin = process.env.CLIENT_ORIGIN?.trim() || undefined;
const clientOrigins = (clientOrigin ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

const mongoURL = process.env.MONGODB_URI?.trim();
const databaseName = process.env.MONGODB_DBNAME?.trim();

if (!mongoURL || !databaseName) {
    throw new Error(
        "MONGODB_URI and MONGODB_DBNAME must be set in backend/.env or the process environment"
    );
}

const betterAuthSecret = process.env.BETTER_AUTH_SECRET?.trim() || undefined;
const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim() ||
    undefined;
const betterAuthUrl =
    process.env.BETTER_AUTH_URL?.trim().replace(/\/+$/, "") ||
    (vercelUrl ? `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}` : undefined);

if (isProduction) {
    if (!betterAuthSecret) {
        throw new Error("BETTER_AUTH_SECRET must be set in production");
    }
    if (!betterAuthUrl) {
        throw new Error("BETTER_AUTH_URL (or VERCEL_URL) must be set in production");
    }
}

let betterAuthOrigin: string | undefined;
if (betterAuthUrl) {
    try {
        const parsed = new URL(betterAuthUrl);
        betterAuthOrigin = parsed.origin;
        if (isProduction && parsed.protocol !== "https:") {
            console.warn(
                `[env] Warning: BETTER_AUTH_URL ("${betterAuthUrl}") does not use https:// in production.`
            );
        }
    } catch {
        throw new Error(`Invalid BETTER_AUTH_URL value: "${betterAuthUrl}". Expected a valid URL.`);
    }
}

export const envars = {
    NODE_ENV: nodeEnv,
    IS_PRODUCTION: isProduction,
    PORT: port,
    CLIENT_ORIGIN: clientOrigin,
    CLIENT_ORIGINS: clientOrigins,
    MONGO_DBNAME: databaseName,
    MONGO_URL: mongoURL,
    BETTER_AUTH_SECRET: betterAuthSecret,
    BETTER_AUTH_URL: betterAuthUrl,
    BETTER_AUTH_ORIGIN: betterAuthOrigin,
} as const;
