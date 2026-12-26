import { Platform } from "react-native";
import { deleteItemAsync, getItemAsync, setItemAsync } from "expo-secure-store";

const TOKEN_STORAGE_KEY = "token";

export async function getAuthToken(): Promise<string | null> {
    if (Platform.OS === "web") {
        return null;
    }

    try {
        return await getItemAsync(TOKEN_STORAGE_KEY);
    } catch {
        return null;
    }
}

export async function setAuthToken(token: string): Promise<void> {
    if (Platform.OS === "web" || !token) {
        return;
    }

    await setItemAsync(TOKEN_STORAGE_KEY, token);
}

export async function clearAuthToken(): Promise<void> {
    if (Platform.OS === "web") {
        return;
    }

    try {
        await deleteItemAsync(TOKEN_STORAGE_KEY);
    } catch {
        // Ignore deletion errors if key does not exist
    }
}
