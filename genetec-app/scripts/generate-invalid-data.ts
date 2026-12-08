import { mkdir, writeFile } from "node:fs/promises";

const publicDirectory = new URL("../public/", import.meta.url);
const output = new URL("../public/mock-events.json", import.meta.url);

await mkdir(publicDirectory, { recursive: true });
await writeFile(output, "{ invalid JSON }\n", "utf8");

console.log("Generated invalid JSON in mock-events.json.");
