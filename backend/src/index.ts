import fastify from "fastify";
import { envars } from "./env.ts";
import { configureApp } from "./buildApp.ts";

const app = fastify({ logger: true, trustProxy: true });

await configureApp(app);

try {
  const address = await app.listen({ port: envars.PORT });
  app.log.info(`Server listening at ${address}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
