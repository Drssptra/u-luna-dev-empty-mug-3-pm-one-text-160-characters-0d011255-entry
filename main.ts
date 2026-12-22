// Empty Mug, 3 PM: one text message from a desk mug begging for a refill.
// The judged artifact is the single text written to /output/entry.txt
// (1-160 characters). Locally, where /output may not exist, it falls
// back to ./entry.txt so the same run can be checked by hand.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "3pm. Still empty. You've refilled your water bottle twice and called it 'hydration.' I'm a mug, not a coaster with a handle. Coffee, please - I beg in ceramic.";

function save(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, { encoding: "utf8", mode: 0o644 });
}

try {
  save("/output/entry.txt");
} catch {
  save("./entry.txt");
}

console.log(text);
console.log(`[${text.length} characters]`);
