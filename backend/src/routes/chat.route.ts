import type { FastifyPluginAsync } from "fastify";
import { requireAuth } from "../hooks/requireAuth.ts";

export const ChatRoute: FastifyPluginAsync = async (fastify) => {
    fastify.get("/chats", { preHandler: requireAuth }, (request, reply) => {
           reply.send({message: "this shi WORKS"}); 
    });
}