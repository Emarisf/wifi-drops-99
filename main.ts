import { mkdirSync, writeFileSync } from "node:fs";

// Final entry, reviewed by Jett: commitment hinge, March grudge, punch last.
const line =
  "I stopped at 99% because finishing is a commitment, and I have watched you promise to restart me since March.";

if (line.length > 180 || line.includes("\n")) {
  throw new Error("entry must be one line, at most 180 characters");
}

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", line);
