// Release Notes From Real Life: writes one changelog line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "v38.1: No fixes. Known issue: wakes at 3 a.m. to replay a 2019 conversation word for word. Workaround: none found in 7 years. Status: won't fix, can't fix.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
