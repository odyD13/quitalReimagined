import type { FastifyPluginAsync } from "fastify";
import { requireAuth } from "../hooks/requireAuth.ts";
import { ObjectId } from "@fastify/mongodb";

export const ChatRoute: FastifyPluginAsync = async (app) => {
    app.get("/", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const chats = await app.database.chats.find({
            "participants.userID": request.user.id
        }).toArray();

        return reply.code(200).send(chats);
    });

    app.get("/:chatID", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const { chatID } = request.params as any;
        if (!ObjectId.isValid(chatID)) {
            return reply.code(400).send({ error: "Invalid chat ID" });
        }

        const found = await app.database.chats.findOne({
            _id: new ObjectId(chatID),
            "participants.userID": request.user.id
        });

        if (!found) {
            return reply.code(404).send({ error: "Chat not found" });
        }

        return reply.code(200).send(found);
    });

    app.post("/", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const { email: rawEmail } = request.body as any;
        const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
        if (!email) {
            return reply.code(400).send({ error: "Email is required" });
        }

        const otherUser = await app.database.users.findOne({ email });
        if (!otherUser) {
            return reply.code(404).send({ error: "User not found" });
        }

        const otherUserID = otherUser._id.toString();
        if (otherUserID === request.user.id) {
            return reply.code(400).send({ error: "Cannot create a chat with yourself" });
        }

        const newChat = {
            participants: [
                { userID: request.user.id, email: request.user.email, name: request.user.name, photo: request.user.image },
                { userID: otherUserID, email: otherUser.email, name: otherUser.name, photo: otherUser.image }
            ],
            lastMessage: {
                content: "",
                sender: "",
                createdAt: ""
            }
        };

        const success = await app.database.chats.insertOne(newChat);

        if (!success.acknowledged) {
            return reply.code(500).send({ error: "Can't create new chat" });
        }

        return reply.code(201).send({ message: "Chat created successfully", id: success.insertedId });
    });

    app.delete("/:id", { preHandler: requireAuth }, async (request, reply) => {
        if (!request.user) {
            return reply.code(401).send({ error: "Unauthorized" });
        }

        const { id } = request.params as any;
        if (!ObjectId.isValid(id)) {
            return reply.code(400).send({ error: "Invalid chat ID" });
        }

        const deleted = await app.database.chats.findOneAndDelete({
            _id: new ObjectId(id),
            "participants.userID": request.user.id
        });

        if (!deleted) {
            return reply.code(404).send({ error: "Chat not found" });
        }

        return reply.code(200).send({ message: "Chat deleted successfully" });
    });
};