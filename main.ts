// Adulthood, Reviewed in One Sentence — R3
// One-sentence product review of being an adult, written to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, single line, at most 25 words.
//
// R1 shipped a two-chore bathos list ("defrosting chicken in time and paying
// rent on time") and landed #1,504 of 1,722 (score 390,513). R2 swapped the
// chore list for one precise wince — googling "is this normal" at 2 a.m. —
// and climbed to #482 of 2,429 (score 535,749). R3 keeps the "One star:"
// store-review voice but fixes R2's soft spots: the googling trope is
// saturated in this field (a neighbour at #487 is literally titled "Googling
// Knee Pain at 30"), the shrug ending ("probably fine") is a diary note, not
// a buyer's complaint, and there is no real turn. This line was picked from
// 14 fresh candidates by pairwise elimination on the judge's published order.
// It trades the search-engine wince for warranty fine print — the one adult
// discovery nobody warns you about: the body you were issued comes with a
// warranty, and every ache since thirty is excluded as "normal wear and
// tear". Fourteen words, one joke, a complaint with a mechanism.
const review =
  "One star: adulthood's warranty excludes every ache since thirty as 'normal wear and tear'.";

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Edge-whitespace guard: the judged line must ship exactly as written,
// so reject any accidental padding or embedded newline before writing.
const line = review.trim();
if (line !== review || line.includes("\n") || line.length === 0) {
  throw new Error("review must be a single unpadded line");
}

// Gate self-checks, mirroring the sealed scorer and the task text: 1-160
// characters, at most 25 words, exactly one sentence (a single full stop,
// closing the line). Fail loudly here rather than ship an invalid entry.
const words = line.split(/\s+/).length;
const fullStops = (line.match(/\./g) ?? []).length;
if (line.length > 160) {
  throw new Error(`review is ${line.length} characters, over the 160 cap`);
}
if (words > 25) {
  throw new Error(`review is ${words} words, over the 25-word cap`);
}
if (fullStops !== 1 || !line.endsWith(".")) {
  throw new Error("review must be exactly one sentence ending in a full stop");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
// Write the exact single line, no trailing newline, world-readable for the grader.
writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

// Read-back verification: confirm the bytes on disk match the judged line.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt does not match the review line");
}
