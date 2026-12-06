import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import type { FastifyInstance } from "fastify";
import { databaseInstance } from "./database.ts";
import { expo } from "@better-auth/expo";

export function registerAuth(app: FastifyInstance) {
    const db = databaseInstance(app);

    return betterAuth({
        database: mongodbAdapter(db, { client: db.client }),
        emailAndPassword: {
            enabled: true,
        },
        plugins: [expo()],
        trustedOrigins: [
            "quitalapp://",
            ...(process.env.NODE_ENV === "development"
                ? ["exp://", "exp://**", "exp://192.168.*.*:*/**"]
                : []),
        ],
    });
}