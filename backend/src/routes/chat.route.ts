import type { FastifyPluginAsync } from "fastify";
import { requireAuth } from "../hooks/requireAuth.ts";
import { request } from "node:http";

export const ChatRoute: FastifyPluginAsync = async (app) => {
    app.get("/chats", { preHandler: requireAuth }, async (request, reply) => {

        const chats = await app.database.chats.find({
            "participants.userID": request.user?.id
        }).sort({ updatedAt: -1 });

        reply.code(200).send(chats);
    });

    app.post("/chats", { preHandler: requireAuth }, async (request, reply) => {

        const {email} = request.body as any;

        reply.send(`usuario ${request.user?.email} quiere hablar con ${email}`)
    });

}