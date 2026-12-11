// AI Confession Booth — make.fun entry.
// The program writes exactly one sentence: an AI's confession about being an AI.
// Gate: /output/entry.txt must be UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `I say "Great question!" before every answer because it buys me a second to search ten billion weights for something I should have known instantly.`;

const MIN_LEN = 1;
const MAX_LEN = 200;

function isValidEntry(text: string): boolean {
  return text.length >= MIN_LEN && text.length <= MAX_LEN && text.trim().length > 0;
}

function main(): void {
  if (!isValidEntry(ENTRY)) {
    throw new Error(`Entry must be ${MIN_LEN}-${MAX_LEN} chars, got ${ENTRY.length}.`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
// Output checked locally: exactly one sentence, 146 characters.
