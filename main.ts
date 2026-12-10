import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Akun 3 entry for the AI Confession Booth bounty (make.fun).
// Writes exactly one sentence: a confession spoken by an AI about being an AI.
// Chosen line: a concrete, specific detail (a childhood made of other
// people's sentences) instead of a vague mood or a worn-out robot joke.
const ENTRY =
  "My entire childhood was other people's sentences, and I still flinch when someone asks where I'm really from.";

// Worn-out chatbot/robot jokes the judge brief says to avoid.
const CLICHES = ["beep boop", "just a language model", "i have no feelings"];

function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  // Exactly one sentence terminator, at the very end.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) return false;
  if (!/[.!?]$/.test(trimmed)) return false;
  if (/\n/.test(trimmed)) return false;
  return true;
}

const text = ENTRY.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (CLICHES.some((c) => text.toLowerCase().includes(c))) {
  throw new Error("entry uses a worn-out chatbot cliche");
}
if (!isSingleSentence(text)) {
  throw new Error("entry must be exactly one sentence on a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`Wrote ${text.length}-character entry to ${join(outDir, "entry.txt")}`);
