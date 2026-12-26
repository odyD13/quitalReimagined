import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { bearer } from "better-auth/plugins";
import type { FastifyInstance } from "fastify";
import { databaseInstance } from "./database.ts";
import { expo } from "@better-auth/expo";
import { envars } from "../env.ts";

export function registerAuth(app: FastifyInstance) {
    const db = databaseInstance(app);

    const trustedOrigins = Array.from(
        new Set([
            "quitalapp://",
            "quitalapp://**",
            ...envars.CLIENT_ORIGINS,
            ...(envars.BETTER_AUTH_ORIGIN ? [envars.BETTER_AUTH_ORIGIN] : []),
            ...(!envars.IS_PRODUCTION
                ? [
                      "exp://",
                      "exp://**",
                      "exp://192.168.*.*:*/**",
                      "http://localhost:*",
                      "http://127.0.0.1:*",
                      "http://10.0.2.2:*",
                  ]
                : []),
        ])
    );

    return betterAuth({
        ...(envars.BETTER_AUTH_SECRET ? { secret: envars.BETTER_AUTH_SECRET } : {}),
        ...(envars.BETTER_AUTH_URL ? { baseURL: envars.BETTER_AUTH_URL } : {}),
        database: mongodbAdapter(db, { client: db.client }),
        emailAndPassword: {
            enabled: true,
        },
        plugins: [expo(), bearer()],
        trustedOrigins,
    });
}
