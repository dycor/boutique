import { buildServer } from "./server";

const port = Number(process.env.API_PORT ?? 3001);
const app = buildServer();

await app.listen({ port, host: "127.0.0.1" });
console.log(`API Boutique prête sur http://localhost:${port}`);
