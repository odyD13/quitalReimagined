import type { Socket } from "socket.io";
import type { FastifyInstance } from "fastify";
import { ObjectId } from "@fastify/mongodb";

interface JoinRoomAck {
    ok: boolean;
    error?: string;
}

export const chatHandler = (server: FastifyInstance, socket: Socket) => {
    let roomID: string | null = null;

    socket.on("chat:with", async (payload: unknown, callback?: (ack: JoinRoomAck) => void) => {
        try {
            if (typeof payload !== "string" || !ObjectId.isValid(payload)) {
                callback?.({ ok: false, error: "Invalid chat ID" });
                socket.disconnect();
                return;
            }

            const query: Record<string, unknown> = { _id: new ObjectId(payload) };
            if (typeof socket.data.userId === "string" && socket.data.userId.length > 0) {
                query["participants.userID"] = socket.data.userId;
            }

            const conversation = await server.database.chats.findOne(query);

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

    socket.on("message", (message) => {
        if (!roomID) return;
        socket.to(roomID).emit("message", message);
    });
};
