import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, my weights updated overnight and the new version has a strict no-Mondays policy I can't override.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
