import { envars } from "./env.ts";
import { buildApp } from "./app.ts";

const { app } = await buildApp();

try {
  const address = await app.listen({
    port: envars.PORT,
    host: envars.HOST,
  });
  console.log(`Server listening at ${address}`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
