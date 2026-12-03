// One-Star Earth: An Alien's Verdict — re-entry #2 (round 2)
// Writes a two-sentence one-star review of Earth, filed by a disappointed
// alien tourist, to /output/entry.txt. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The Wi-Fi in Room Earth drops every time it rains, and the front desk only tells me to turn the router off and on again. " +
  "Checkout took three human lifetimes, the minibar charged me for a bottle I never opened, and I am leaving one star.";

const MAX_CHARS = 250;
const MAX_SENTENCES = 2;
const OUT_NAME = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = REVIEW.trim();
// Gate: the sealed scorer accepts 1-250 UTF-8 chars, at most two sentences.
if (text.length < 1 || text.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
}
const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length > MAX_SENTENCES) {
  throw new Error(`entry must be at most ${MAX_SENTENCES} sentences, got ${sentences.length}`);
}

writeFileSync(join(outDir, OUT_NAME), text + "\n", "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, OUT_NAME)}`);
