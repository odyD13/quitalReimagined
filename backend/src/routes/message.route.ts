import type { FastifyPluginAsync } from "fastify";
import { requireAuth } from "../hooks/requireAuth.ts";
import { ObjectId } from "@fastify/mongodb";

export const MessageRoute: FastifyPluginAsync = async (app) => {
    app.get("/:chatID", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const { chatID } = request.params as { chatID: string };
        if (!ObjectId.isValid(chatID)) {
            return reply.code(400).send({ error: "Invalid chat ID" });
        }

        const chat = await app.database.chats.findOne({
            _id: new ObjectId(chatID),
            "participants.userID": request.user.id,
        });

        if (!chat) {
            return reply.code(404).send({ error: "Chat not found" });
        }

        const docs = await app.database.messages
            .find({ chatID })
            .sort({ createdAt: 1 })
            .toArray();

        const messages = docs.map((doc) => ({
            _id: doc._id.toString(),
            content: doc.content,
            sender: doc.sender,
            createdAt: doc.createdAt,
        }));

        return reply.code(200).send(messages);
    });

    app.post("/:chatID", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const { chatID } = request.params as { chatID: string };
        if (!ObjectId.isValid(chatID)) {
            return reply.code(400).send({ error: "Invalid chat ID" });
        }

        const chat = await app.database.chats.findOne({
            _id: new ObjectId(chatID),
            "participants.userID": request.user.id,
        });

        if (!chat) {
            return reply.code(404).send({ error: "Chat not found" });
        }

        const { content: rawContent } = (request.body ?? {}) as { content?: unknown };
        const content = typeof rawContent === "string" ? rawContent.trim() : "";
        if (!content) {
            return reply.code(400).send({ error: "Message content is required" });
        }
        if (content.length > 4000) {
            return reply.code(400).send({ error: "Message content is too long" });
        }

        const newMessage = {
            chatID,
            content,
            sender: request.user.name,
            senderID: request.user.id,
            createdAt: new Date().toISOString(),
        };

        const result = await app.database.messages.insertOne(newMessage);
        if (!result.acknowledged) {
            return reply.code(500).send({ error: "Can't save message" });
        }

        await app.database.chats.updateOne(
            { _id: new ObjectId(chatID) },
            {
                $set: {
                    lastMessage: {
                        content: newMessage.content,
                        sender: newMessage.sender,
                        createdAt: newMessage.createdAt,
                    },
                },
            }
        );

        return reply.code(201).send({
            _id: result.insertedId.toString(),
            id: result.insertedId.toString(),
            content: newMessage.content,
            sender: newMessage.sender,
            createdAt: newMessage.createdAt,
        });
    });

    app.delete("/:id", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const { id } = request.params as { id: string };
        if (!ObjectId.isValid(id)) {
            return reply.code(400).send({ error: "Invalid message ID" });
        }

        const deleted = await app.database.messages.findOneAndDelete({
            _id: new ObjectId(id),
            senderID: request.user.id,
        });

        if (!deleted) {
            return reply.code(404).send({ error: "Message not found" });
        }

        return reply.code(200).send({ message: "Message deleted successfully" });
    });
};
