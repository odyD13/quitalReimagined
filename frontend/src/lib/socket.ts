import { io, type Socket } from "socket.io-client";
import { SOCKET_URL } from "./config";

export interface ChatSocketAuth {
    email?: string;
    token?: string | null;
}

export function createChatSocket(auth?: ChatSocketAuth): Socket {
    return io(SOCKET_URL, {
        transports: ["websocket"],
        withCredentials: true,
        auth: {
            ...(auth?.email ? { email: auth.email } : {}),
            ...(auth?.token ? { token: auth.token } : {}),
        },
    });
}

export const socket: Socket = io(SOCKET_URL, {
    autoConnect: false,
    transports: ["websocket"],
    withCredentials: true,
});

export function joinChatRoom(chatId: string, auth?: ChatSocketAuth): Socket {
    if (auth) {
        socket.auth = {
            ...(auth.email ? { email: auth.email } : {}),
            ...(auth.token ? { token: auth.token } : {}),
        };
    }

    if (!socket.connected) {
        socket.connect();
    }

    socket.emit("chat:with", chatId);
    return socket;
}

export function leaveChatRoom(): void {
    if (socket.connected) {
        socket.disconnect();
    }
}

export function sendMessage<T = unknown>(message: T): void {
    socket.emit("message", message);
}

export function onMessage<T = unknown>(callback: (message: T) => void): () => void {
    socket.on("message", callback);

    return () => {
        socket.off("message", callback);
    };
}
