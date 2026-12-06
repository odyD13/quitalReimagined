import type { FastifyPluginAsync } from "fastify";
import { requireAuth } from "../hooks/requireAuth.ts";

export const ChatRoute: FastifyPluginAsync = async (app) => {
    app.get("/chats", { preHandler: requireAuth }, async (request, reply) => {
        const chats = await app.database.chats.find({
            "participants.userID": request.user?.id
        }).toArray();

        return reply.code(200).send(chats);
    });

    app.post("/chats", { preHandler: requireAuth }, async (request, reply) => {
        const { email } = request.body as any;
        const otherUser = await app.database.users.findOne({ "email": email });

        const newChat = {
            participants: [
                { userID: request.user?.id, name: request.user?.name, photo: request.user?.image },
                { userID: otherUser?._id.toString(), name: otherUser?.name, photo: otherUser?.image }]
        };

        const success = await app.database.chats.insertOne(newChat);

        if (!success)
            return reply.send("Some shit happened");

        return reply.send("Chat created successfully");
    });

};