// One Emoji for Your Wallet Today
// make.fun bounty: u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is exactly one emoji: U+1F635 U+200D U+1F4AB FACE WITH SPIRAL EYES (😵‍💫).
// Concept (E18 revision per independent critic): checked my balance and the
// room spun — the dizzy-after-checking-balance feeling every trader knows.
// E14's 🧊 pick was a late duplicate (2 passed titles + ~10 frozen titles),
// so the emoji was switched to the verified-unoccupied 😵‍💫.
// Nothing else is written: no newline, no whitespace, no words.
//
// Program (program/v1, Node 22): writes the emoji to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "😵‍💫"; // U+1F635 U+200D U+1F4AB FACE WITH SPIRAL EYES — the entire entry, 11 bytes UTF-8
const OUTPUT_PATH = "/output/entry.txt";

// Ensure the output directory exists, then write the emoji as raw
// UTF-8 bytes with no trailing newline or extra content.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EMOJI, { encoding: "utf8", flag: "w" });
