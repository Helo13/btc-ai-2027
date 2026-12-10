// One Line for 2027: Bitcoin and AI — one-line entry.
// The program writes the 2027 Bitcoin + AI agents prediction to
// /output/entry.txt and prints it to stdout.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "60% confidence: by December 2027, the first AI agent pays its own server bill in bitcoin and posts the receipt — and that machine demand, not ETFs, puts BTC above $150,000.";

// The gate only accepts 1-200 characters, and the entry must be a single
// line: fail loudly here instead of shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line, no line breaks allowed");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader reads outputs as another user: make the file world-readable.
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
