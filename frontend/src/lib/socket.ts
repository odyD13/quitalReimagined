import { io, type Socket } from "socket.io-client";

const SOCKET_URL = "http://10.0.2.2:8080";

export const socket: Socket = io(SOCKET_URL, {
    autoConnect: false,
});

export function joinChatRoom(chatId: string): Socket {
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
