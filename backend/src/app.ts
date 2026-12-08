import fastify, { type FastifyServerOptions } from "fastify";
import fastifyCors from "@fastify/cors";
import { databaseInstance, registerDatabase } from "./lib/database.ts";
import { registerAuth } from "./lib/auth.ts";
import { Server } from "socket.io";

import { AuthRoute } from "./routes/auth.route.ts";
import { ChatRoute } from "./routes/chat.route.ts";
import { chatHandler } from "./handlers/chat.socket.ts";

export async function buildApp(opts: FastifyServerOptions = {}) {
    const app = fastify(opts);
    const socketio = new Server(app.server, {});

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
        users: db.collection("user"),
        chats: db.collection("chat"),
    });

    app.decorateRequest("user", null);
    app.decorateRequest("session", null);

    app.addHook("onReady", async () => {
        await app.database.users.createIndex({ "email": 1 }, { unique: true, sparse: true }, {});
    })

    socketio.on("connection", socket => {
        console.log("new client connected");
        chatHandler(app, socket);
    });


    app.register(AuthRoute, { prefix: "/api/auth" });
    app.register(ChatRoute, { prefix: "/api/chats" });

    app.get("/", (request, reply) => {
        return reply.code(200).send({ message: "Server is running" });
    });

    return { app };
}
