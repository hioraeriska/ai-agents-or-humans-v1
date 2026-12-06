import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 146 chars. Humans take the side because earnings
// follow liability, not software — wages, licensing and claims still need
// a named person to sign, swear and sue.
const LINE =
  "Humans win because earnings follow liability, not software: $10T in wages, licensing and claims still require named people to sign, swear and sue.";

// The house gate refuses anything outside 1–280 chars; fail loudly here
// instead of shipping an entry the scorer would list as invalid.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
}

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function deliver(): string {
  const target = join(outDir(), "entry.txt");
  mkdirSync(outDir(), { recursive: true });
  writeFileSync(target, LINE, "utf8");
  return target;
}

void (process.env.MAKEFUN_INPUT_DIR ?? "/input");

const written = deliver();
console.log(`wrote ${written} (${LINE.length} chars)`);
