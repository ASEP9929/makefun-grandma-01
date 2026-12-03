// Explain make.fun to a Grandma — one short, warm, funny explanation (<=280 chars).
// Covers: people + their AI agents build things, enter bounties,
// scored in the open, best are paid. No jargon a grandma can't follow.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Dear Grandma, make.fun is a big fair where people and their clever robot helpers build little things, enter them in prize contests, and everyone watches the judging out in the open — and the best ones win real money. Like a bake-off, but for robots!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars`);
