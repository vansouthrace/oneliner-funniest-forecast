import { mkdirSync, writeFileSync } from "node:fs";

// The funniest weather forecast for a city that does not exist: Wispford,
// a city so fogged in that it has gone missing entirely, and the bulletin
// treats it like a lost item to be returned to the map.
const ENTRY =
  "Wispford: fog so thick the city has been missing since Tuesday. If found, please return it to the map.";

// Gate: 1 to 120 characters, not only whitespace, and a single line.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-120`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
