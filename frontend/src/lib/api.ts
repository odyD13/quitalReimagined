import { Platform } from "react-native";
import type { IChat, IMessage } from "../types";
import { API_URL, APP_ORIGIN } from "./config";
import { getAuthToken, setAuthToken } from "./auth-storage";

interface ApiFetchOptions extends RequestInit {
    token?: string | null;
    skipAuth?: boolean;
}

async function parseJsonSafe(response: Response): Promise<any> {
    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}

async function apiFetch(path: string, options: ApiFetchOptions = {}): Promise<Response> {
    const { token: explicitToken, skipAuth = false, headers: rawHeaders, ...rest } = options;
    const headers = new Headers(rawHeaders);

    if (rest.body !== undefined && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    if (Platform.OS !== "web" && !headers.has("expo-origin")) {
        headers.set("expo-origin", APP_ORIGIN);
    }

    if (!skipAuth && !headers.has("Authorization")) {
        const token = explicitToken !== undefined ? explicitToken : await getAuthToken();
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
    }

    return fetch(`${API_URL}${path}`, {
        ...rest,
        headers,
        credentials: "include",
    });
}

function extractAuthToken(response: Response, data: any): string | null {
    const headerToken = response.headers.get("set-auth-token")?.trim();
    if (headerToken) return headerToken;

    if (typeof data?.token === "string" && data.token.trim()) {
        return data.token.trim();
    }

    return null;
}

export async function fetchSession(token?: string | null) {
    const response = await apiFetch("/api/auth/session", { token });

    if (!response.ok) {
        return null;
    }

    return parseJsonSafe(response);
}

export async function fetchLoginEmail(email: string, password: string) {
    const response = await apiFetch("/api/auth/sign-in/email", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        skipAuth: true,
    });

    const data = await parseJsonSafe(response);
    const authToken = extractAuthToken(response, data);

    if (response.ok && authToken) {
        await setAuthToken(authToken);
    }

    return data;
}

export async function fetchSignUpEmail(name: string, email: string, password: string) {
    const response = await apiFetch("/api/auth/sign-up/email", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
        skipAuth: true,
    });

    const data = await parseJsonSafe(response);
    const authToken = extractAuthToken(response, data);

    if (response.ok && authToken) {
        await setAuthToken(authToken);
    }

    return data;
}

export async function fetchSignOut(token?: string | null) {
    await apiFetch("/api/auth/sign-out", {
        method: "POST",
        token,
    });
}

export async function fetchChats(): Promise<IChat[]> {
    const response = await apiFetch("/api/chats");

    if (!response.ok) {
        return [];
    }

    const chats = await parseJsonSafe(response);

    return Array.isArray(chats) ? (chats as IChat[]) : [];
}

export async function createChat(email: string) {
    const response = await apiFetch("/api/chats", {
        method: "POST",
        body: JSON.stringify({ email }),
    });

    const data = await parseJsonSafe(response);

    if (!response.ok) {
        console.log("createChat error:", response.status, data);
        return null;
    }

    return data;
}

export async function fetchMessages(chatID: string): Promise<IMessage[]> {
    const response = await apiFetch(`/api/messages/${chatID}`);

    if (!response.ok) {
        return [];
    }

    const messages = await parseJsonSafe(response);

    return Array.isArray(messages) ? (messages as IMessage[]) : [];
}

export async function createMessage(chatID: string, content: string): Promise<IMessage | null> {
    const response = await apiFetch(`/api/messages/${chatID}`, {
        method: "POST",
        body: JSON.stringify({ content }),
    });

    const data = await parseJsonSafe(response);

    if (!response.ok) {
        console.log("createMessage error:", response.status, data);
        return null;
    }

    return data as IMessage;
}
