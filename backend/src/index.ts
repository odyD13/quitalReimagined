import fastify from "fastify";
import { envars } from "./env.ts";
import { configureApp } from "./buildApp.ts";

const app = fastify({ logger: true, trustProxy: true });

app.register(configureApp);

app.listen({ port: envars.PORT }, (err, address) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  app.log.info(`Server listening at ${address}`);
});
