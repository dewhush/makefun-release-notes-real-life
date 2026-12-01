// Release Notes From Real Life: writes one changelog line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "v38.0: Fixed nothing. Known issue: still wakes at 3 a.m. to replay a conversation from 2019. Workaround: none. Status: won't fix.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
