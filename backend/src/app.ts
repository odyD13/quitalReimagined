import fastify from "fastify";
import fastifyCors from "@fastify/cors";
import { registerDatabase } from "./lib/database.ts";
import { registerAuth } from "./lib/auth.ts";

import { AuthRoute } from "./routes/auth.route.ts";

export async function buildApp(opts = {}) {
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
    const auth = registerAuth(app);

    app.decorate("auth", auth);


    app.register(AuthRoute, { prefix: "/api/auth" });

    app.get("/", (request, reply) => {
        return reply.code(200).send({ message: "hola guarra" });
    });

    return { app };
}
