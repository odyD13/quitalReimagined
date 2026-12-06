import type { FastifyPluginAsync } from "fastify";
import { requireAuth } from "../hooks/requireAuth.ts";
import { ObjectId } from "@fastify/mongodb";

export const ChatRoute: FastifyPluginAsync = async (app) => {
    app.get("/", { preHandler: requireAuth }, async (request, reply) => {
        const chats = await app.database.chats.find({
            "participants.userID": new ObjectId(request.user?.id)
        }).toArray();

        return reply.code(200).send(chats);
    });

    app.post("/", { preHandler: requireAuth }, async (request, reply) => {
        const { email } = request.body as any;
        const otherUser = await app.database.users.findOne({ "email": email });

        const newChat = {
            participants: [
                { userID: new ObjectId(request.user?.id), name: request.user?.name, photo: request.user?.image },
                { userID: otherUser?._id.toString(), name: otherUser?.name, photo: otherUser?.image }]
        };

        const success = await app.database.chats.insertOne(newChat);

        if (!success)
            return reply.send({ error: "Can't create new chat" });

        return reply.send({message: "Chat created successfully"});
    });


    app.delete("/:id", { preHandler: requireAuth }, async (request, reply) => {
        const { id }: any = request.params;
        const userID = request.user?.id;

        const deleted = await app.database.chats.findOneAndDelete({ "participants.userID": new ObjectId(id) })

        if (!deleted)
            return reply.send({error: "Can't delete chat."});

        return reply.send({message: "Chat deleted successfully"});
    });
};