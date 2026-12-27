import type { Socket } from "socket.io";
import type { FastifyInstance } from "fastify";
import { ObjectId } from "@fastify/mongodb";

interface JoinRoomAck {
    ok: boolean;
    error?: string;
}

const MAX_MESSAGE_LENGTH = 4000;

export const chatHandler = (server: FastifyInstance, socket: Socket) => {
    const userId = typeof socket.data.userId === "string" ? socket.data.userId : "";
    const senderName = typeof socket.data.name === "string" ? socket.data.name : "";

    if (!userId) {
        socket.disconnect();
        return;
    }

    let roomID: string | null = null;

    socket.on("chat:with", async (payload: unknown, callback?: (ack: JoinRoomAck) => void) => {
        try {
            if (typeof payload !== "string" || !ObjectId.isValid(payload)) {
                callback?.({ ok: false, error: "Invalid chat ID" });
                socket.disconnect();
                return;
            }

            const conversation = await server.database.chats.findOne({
                _id: new ObjectId(payload),
                "participants.userID": userId,
            });

            if (!conversation) {
                callback?.({ ok: false, error: "Chat not found" });
                socket.disconnect();
                return;
            }

            if (roomID && roomID !== payload) {
                await socket.leave(roomID);
            }

            roomID = payload;
            await socket.join(roomID);
            callback?.({ ok: true });
        } catch (error) {
            server.log.error(error, "Error joining chat room:");
            callback?.({ ok: false, error: "Internal server error" });
            socket.disconnect();
        }
    });

    socket.on("message", (rawMessage: unknown) => {
        if (!roomID || !rawMessage || typeof rawMessage !== "object") return;

        const payload = rawMessage as { _id?: unknown; content?: unknown };
        const content = typeof payload.content === "string" ? payload.content.trim() : "";
        if (!content || content.length > MAX_MESSAGE_LENGTH) return;

        const sanitizedMessage = {
            _id: typeof payload._id === "string" && payload._id.length <= 64 ? payload._id : Date.now().toString(),
            content,
            sender: senderName,
            createdAt: new Date().toISOString(),
        };

        socket.to(roomID).emit("message", sanitizedMessage);
    });
};
