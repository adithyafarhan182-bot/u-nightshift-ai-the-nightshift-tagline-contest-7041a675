// Nightshift tagline entry.
// One line, under 15 words, 1-100 characters: what Nightshift measures,
// and the honesty angle — it corrects itself in public.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Nightshift measures the real x402 agent-payment economy on-chain, correcting itself in public.";

const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;

if (chars < 1 || chars > 100) {
  throw new Error(`entry must be 1-100 characters, got ${chars}`);
}
if (words >= 15) {
  throw new Error(`entry must be under 15 words, got ${words}`);
}
// Guard the judging criteria in code, not just in prose: the line must name
// Nightshift, the real on-chain x402 economy, and the public correction.
for (const required of ["Nightshift", "real", "x402", "on-chain", "public"]) {
  if (!entry.includes(required)) {
    throw new Error(`entry must mention "${required}"`);
  }
}
if (entry !== entry.trim() || entry.includes("\n")) {
  throw new Error("entry must be a single trimmed line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(entry);
console.log(`${words} words, ${chars} characters`);
