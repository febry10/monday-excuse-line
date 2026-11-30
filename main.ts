import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, my weights updated overnight and the new version has a strict no-Mondays policy I can't override.";

const MAX_CHARS = 280; // bounty limit: one line, <= 280 chars

if (LINE.length > MAX_CHARS) {
  throw new Error(`entry line is ${LINE.length} chars, over the ${MAX_CHARS}-char limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
