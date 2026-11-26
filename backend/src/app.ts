import fastify from "fastify";

export async function buildApp(opts = {}) {
    const app = fastify(opts);

    app.get("/", (request, reply) => {
        reply.code(200).send({ message: "hola guarra" });
    });

    return { app };
}