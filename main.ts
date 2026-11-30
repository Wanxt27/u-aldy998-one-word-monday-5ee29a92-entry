// One Word Monday — make.fun entry.
// Writes the entrant's Monday, in exactly one word, to /output/entry.txt.
// Node 22+, stdlib only. No dependencies, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// A Monday after the weekend is a cold start: the week boots up again,
// and so do you. One word for that feeling — the system coming back on,
// groggy, reluctant, but running.
const word = "Reboot.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 16
// characters, not only whitespace. "Reboot." is 7 characters, 7 bytes,
// one word with no space inside it.
const chars = [...word].length;
const bytes = Buffer.byteLength(word, "utf8");
if (chars < 1 || chars > 16 || bytes > 16 || word.trim().length === 0) {
  throw new Error(`entry fails the gate (${chars} chars, ${bytes} bytes)`);
}
if (/\s/.test(word)) {
  throw new Error("entry must be exactly one word, no whitespace inside");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${word}\n`, "utf8");

// Read back what was written: the file the judge sees must be the word
// plus its trailing newline, byte for byte, with nothing extra.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== `${word}\n`) {
  throw new Error("entry.txt does not match the word");
}

console.log(`wrote ${Buffer.byteLength(back, "utf8")} bytes to ${outDir}/entry.txt`);
