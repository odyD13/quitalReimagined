import fastify, { type FastifyServerOptions } from "fastify";
import fastifyCors from "@fastify/cors";
import { fromNodeHeaders } from "better-auth/node";
import { databaseInstance, registerDatabase } from "./lib/database.ts";
import { registerAuth } from "./lib/auth.ts";
import { Server } from "socket.io";
import { envars } from "./env.ts";

import { AuthRoute } from "./routes/auth.route.ts";
import { ChatRoute } from "./routes/chat.route.ts";
import { MessageRoute } from "./routes/message.route.ts";
import { chatHandler } from "./handlers/chat.socket.ts";

const DEV_ORIGIN_REGEX =
    /^http:\/\/(localhost|127\.0\.0\.1|10\.0\.2\.2|192\.168\.\d{1,3}\.\d{1,3})(:\d+)?$/;

function buildOriginChecker() {
    const allowedOrigins = new Set<string>([
        ...envars.CLIENT_ORIGINS,
        ...(envars.BETTER_AUTH_ORIGIN ? [envars.BETTER_AUTH_ORIGIN] : []),
    ]);

    return (origin: string | undefined): boolean => {
        // Native mobile apps, health checks, and server-to-server requests often omit Origin
        if (!origin) {
            return true;
        }

        if (origin === "quitalapp://" || origin.startsWith("quitalapp://")) {
            return true;
        }

        const normalized = origin.replace(/\/+$/, "");
        if (allowedOrigins.has(normalized)) {
            return true;
        }

        if (!envars.IS_PRODUCTION) {
            if (origin.startsWith("exp://") || DEV_ORIGIN_REGEX.test(normalized)) {
                return true;
            }
        }

        return false;
    };
}

export async function buildApp(opts: FastifyServerOptions = {}) {
    const app = fastify({ logger: true, trustProxy: true, ...opts });
    const isOriginAllowed = buildOriginChecker();
    const corsOriginHandler = (
        origin: string | undefined,
        callback: (err: Error | null, allow: boolean) => void
    ) => {
        callback(null, isOriginAllowed(origin));
    };

    const socketio = new Server(app.server, {
        connectionStateRecovery: {},
        cors: {
            origin: corsOriginHandler,
            methods: ["GET", "POST"],
            credentials: true,
        },
    });
    const connectedUsers = new Map<string, number>();

    app.register(fastifyCors, {
        origin: corsOriginHandler,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "X-Requested-With",
            "expo-origin",
        ],
        exposedHeaders: ["set-auth-token"],
        credentials: true,
        maxAge: 86400,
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
    });

    app.addHook("preClose", (done) => {
        // close all active connections on this server
        socketio.local.disconnectSockets(true);
        done();
    });

    socketio.use(async (socket, next) => {
        try {
            const headers = fromNodeHeaders(socket.handshake.headers);
            const authToken =
                typeof socket.handshake.auth?.token === "string"
                    ? socket.handshake.auth.token.trim()
                    : "";

            if (authToken && !headers.has("authorization")) {
                headers.set("authorization", `Bearer ${authToken}`);
            }

            const session = await app.auth.api.getSession({ headers });
            if (session) {
                socket.data.userId = session.user.id;
                socket.data.email = session.user.email;
            }
        } catch (error) {
            app.log.warn(error, "Failed to resolve Socket.IO session");
        }
        next();
    });

    socketio.on("connection", (socket) => {
        const email =
            (typeof socket.data.email === "string" ? socket.data.email : undefined) ??
            (typeof socket.handshake.auth?.email === "string"
                ? socket.handshake.auth.email
                : undefined);

        if (email) {
            const count = connectedUsers.get(email) ?? 0;
            connectedUsers.set(email, count + 1);
            if (count === 0) {
                socketio.emit("user:status", { email, online: true });
            }
        }

        socket.on("user:check", (targetEmail: string, callback: (online: boolean) => void) => {
            callback((connectedUsers.get(targetEmail) ?? 0) > 0);
        });

        chatHandler(app, socket);

        socket.on("disconnect", () => {
            if (!email) return;
            const nextCount = (connectedUsers.get(email) ?? 1) - 1;
            if (nextCount <= 0) {
                connectedUsers.delete(email);
                socketio.emit("user:status", { email, online: false });
            } else {
                connectedUsers.set(email, nextCount);
            }
        });
    });

    app.register(AuthRoute, { prefix: "/api/auth" });
    app.register(ChatRoute, { prefix: "/api/chats" });
    app.register(MessageRoute, { prefix: "/api/messages" });

    app.get("/health", async (_request, reply) => {
        return reply.code(200).send({ status: "ok" });
    });

    app.get("/", (request, reply) => {
        return reply.code(200).send({ message: "Server is running" });
    });

    return { app };
}
