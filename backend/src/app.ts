import fastify, { type FastifyServerOptions } from "fastify";
import fastifyCors from "@fastify/cors";
import { databaseInstance, registerDatabase } from "./lib/database.ts";
import { registerAuth } from "./lib/auth.ts";
import { Server } from "socket.io";

import { AuthRoute } from "./routes/auth.route.ts";
import { ChatRoute } from "./routes/chat.route.ts";
import { MessageRoute } from "./routes/message.route.ts";
import { chatHandler } from "./handlers/chat.socket.ts";

export async function buildApp(opts: FastifyServerOptions = {}) {
    const app = fastify(opts);
    const socketio = new Server(app.server, {
        connectionStateRecovery: {}
    });
    const connectedUsers = new Set<string>();


    app.register(fastifyCors, {
        origin: "*",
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
        messages: db.collection("message"),
    });

    app.decorateRequest("user", null);
    app.decorateRequest("session", null);

    app.addHook("onReady", async () => {
        await app.database.users.createIndex({ "email": 1 }, { unique: true, sparse: true }, {});
        await app.database.messages.createIndex({ "chatID": 1, "createdAt": 1 });
    })

    app.addHook("preClose", (done) => {
        // close all active connections on this server
        socketio.local.disconnectSockets(true);
        done();
    });


    socketio.on("connection", socket => {
        console.log("new client connected");
        const email = socket.handshake.auth.email as string;
        if (email) {
            connectedUsers.add(email);
            socketio.emit("user:status", { email, online: true });
        }

        socket.on("user:check", (targetEmail: string, callback: (online: boolean) => void) => {
            callback(connectedUsers.has(targetEmail));
        });

        chatHandler(app, socket);


        socket.on("disconnect", () => {
            connectedUsers.delete(email);
            socketio.emit("user:status", { email, online: false });
        });
    });

    app.register(AuthRoute, { prefix: "/api/auth" });
    app.register(ChatRoute, { prefix: "/api/chats" });
    app.register(MessageRoute, { prefix: "/api/messages" });

    app.get("/", (request, reply) => {
        return reply.code(200).send({ message: "Server is running" });
    });

    return { app };
}
