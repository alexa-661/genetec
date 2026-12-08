import { mkdir, writeFile } from "node:fs/promises";
import { generateMockData } from "../src/utils/datagen.ts";

const output = new URL("../public/mock-events.json", import.meta.url);

const events = generateMockData(100000).sort(
  (a, b) => a.date.getTime() - b.date.getTime(),
);

await mkdir(new URL("../public/", import.meta.url), { recursive: true });
await writeFile(output, `${JSON.stringify(events)}\n`, "utf8");

console.log(`Generated ${events.length} events.`);