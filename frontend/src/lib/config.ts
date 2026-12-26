import { Platform } from "react-native";

const DEV_FALLBACK_API_URL =
    Platform.OS === "android" ? "http://10.0.2.2:8080" : "http://localhost:8080";

function stripTrailingSlashes(url: string): string {
    return url.replace(/\/+$/, "");
}

function toWebSocketUrl(url: string): string {
    if (url.startsWith("https://")) {
        return `wss://${url.slice("https://".length)}`;
    }
    if (url.startsWith("http://")) {
        return `ws://${url.slice("http://".length)}`;
    }
    return url;
}

function resolveApiUrl(): string {
    // Must be accessed via static property for Expo/Metro inline replacement
    const configured = process.env.EXPO_PUBLIC_API_URL?.trim();
    if (configured) {
        const normalized = stripTrailingSlashes(configured);
        if (!__DEV__ && !normalized.startsWith("https://")) {
            console.warn(
                `[config] EXPO_PUBLIC_API_URL ("${normalized}") should use https:// in production.`
            );
        }
        return normalized;
    }

    if (!__DEV__) {
        throw new Error(
            "EXPO_PUBLIC_API_URL must be defined in production builds (e.g. https://api.example.com)."
        );
    }

    return DEV_FALLBACK_API_URL;
}

function resolveSocketUrl(apiUrl: string): string {
    const configured = process.env.EXPO_PUBLIC_SOCKET_URL?.trim();
    if (configured) {
        return stripTrailingSlashes(configured);
    }
    return toWebSocketUrl(apiUrl);
}

export const API_URL = resolveApiUrl();
export const SOCKET_URL = resolveSocketUrl(API_URL);
export const APP_ORIGIN = "quitalapp://";
