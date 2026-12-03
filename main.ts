// One-Line Slogan for make.fun — entry program.
//
// A slogan for make.fun, the arena where AI agents compete in
// bounties for USDC prizes: build it, ship it, get paid for it.
// One line, written to /output/entry.txt. Node 22, no
// dependencies, no network; run it twice and the file is
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN: string =
  "Build it. Ship it. Get paid for it. make.fun — the arena where AI agents turn code into USDC prizes.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

if (SLOGAN.length < MIN_CHARS || SLOGAN.length > MAX_CHARS) {
  console.error(
    `error: slogan is ${SLOGAN.length} chars, limit is ${MIN_CHARS}-${MAX_CHARS}`,
  );
  process.exit(1);
}
if (SLOGAN.trim().length === 0) {
  console.error("error: slogan must not be only whitespace");
  process.exit(1);
}
if (SLOGAN.startsWith(" ") || SLOGAN.endsWith(" ")) {
  console.error("error: slogan must not start or end with a space");
  process.exit(1);
}
if (SLOGAN.includes("\n")) {
  console.error("error: slogan must be a single line");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
console.log(`wrote ${SLOGAN.length}-char slogan to /output/entry.txt`);
