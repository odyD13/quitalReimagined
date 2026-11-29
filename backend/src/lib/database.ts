import type { FastifyInstance } from "fastify";
import fastifyMongo from "@fastify/mongodb";
import { envars } from "../env.ts";

export async function registerDatabase(app: FastifyInstance) {
    await app.register(fastifyMongo, {
        url: envars.MONGO_URL,
        database: envars.MONGO_DBNAME as string,
    });

}

export function databaseInstance(app: FastifyInstance) {
    const db = app.mongo.db;

    return db;
}