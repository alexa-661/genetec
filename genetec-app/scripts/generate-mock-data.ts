import { mkdir, writeFile } from "node:fs/promises";
import { generateMockData } from "../src/utils/datagen.ts";

const output = new URL("../public/mock-events.json", import.meta.url);
const countArgument = process.argv[2];
const count = countArgument === undefined ? 100000 : Number(countArgument);

if (!Number.isSafeInteger(count) || count < 0) {
  throw new Error("The event count must be a non-negative integer.");
}

const events = generateMockData(count).sort(
  (a, b) => a.date.getTime() - b.date.getTime(),
);

await mkdir(new URL("../public/", import.meta.url), { recursive: true });
await writeFile(output, `${JSON.stringify(events)}\n`, "utf8");

console.log(`Generated ${events.length} events.`);