import { envars } from "./env.ts";
import { buildApp } from "./buildApp.ts";

const { app } = await buildApp();

try {
  const address = await app.listen({ port: envars.PORT });
  app.log.info(`Server listening at ${address}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
