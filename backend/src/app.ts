import fastify, { type FastifyServerOptions } from "fastify";
import fastifyCors from "@fastify/cors";
import { databaseInstance, registerDatabase } from "./lib/database.ts";
import { registerAuth } from "./lib/auth.ts";

import { AuthRoute } from "./routes/auth.route.ts";
import { ChatRoute } from "./routes/chat.route.ts";

export async function buildApp(opts: FastifyServerOptions = {}) {
    const app = fastify(opts);

    app.register(fastifyCors, {
        origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "X-Requested-With"
        ],
        credentials: true,
        maxAge: 86400
    });

    await registerDatabase(app);
    const db = databaseInstance(app);
    const auth = registerAuth(app);

    app.decorate("auth", auth);
    app.decorate("database", {
        users: db.collection("users"),
        conversations: db.collection("chats"),
    });
    app.decorateRequest("user", null);
    app.decorateRequest("session", null);



    app.register(AuthRoute, { prefix: "/api/auth" });
    app.register(ChatRoute, { prefix: "/api" });

    app.get("/", (request, reply) => {
        return reply.code(200).send({ message: "hola guarra" });
    });

    return { app };
}
