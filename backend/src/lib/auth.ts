import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import type { FastifyInstance } from "fastify";
import { databaseInstance } from "./database.ts";

export function registerAuth(app: FastifyInstance) {
    const db = databaseInstance(app);
    if (!db) {
        throw new Error("Database connection is unavailable");
    }

    return betterAuth({
        database: mongodbAdapter(db, { client: db.client }),
        emailAndPassword: {
            enabled: true,
        },
    });
}

export type Auth = ReturnType<typeof registerAuth>;

declare module "fastify" {
    interface FastifyInstance {
        auth: Auth;
    }
}
