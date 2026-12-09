import { mkdirSync, writeFileSync } from "node:fs";

// Wi-Fi Password Punchline Sprint — one line, written verbatim to /output/entry.txt.
// Final line (100 characters): the contrast is memory — family forgets a birthday
// yet can recite the 24-character Wi-Fi password from memory.
const LINE =
  "My family forgot my birthday again, but they can recite our 24-character Wi-Fi password from memory.";

// Gate check: exactly one line, 1–140 characters, UTF-8 text.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Invalid entry line (${LINE.length} chars): must be one line of 1–140 characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
