import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-140 chars, not only whitespace.
// One line in Indonesian answering: is all water the same, and why?
const MAX_CHARS = 140;

// Winner-study rounds 3-4: premise fresh - water/air has 0 hits in
// used-premises.md and the dev leaderboard hides entry texts (blind
// rounds), so no board collision could be read; nothing in our own
// entries uses tap/seawater/mineral water. Shells copied: (1) three-beat
// inventory - seawater, tap water, mineral water, each with its own
// effect; (2) short answer first ("Sama H2O"), then the twist that they
// are not the same in effect. Concrete objects: seawater, tap, mineral
// water. Countable absurdity: three named waters, three different
// effects. Kicker: "air mineral bikin dompet nangis" (mineral water
// makes your wallet cry) - short, no explanation. (Second pass: wording
// confirmed - "nangis" keeps the line at 62.1% of the gate; "menangis"
// would push it to 67.1%.)
// 87 chars = 62.1% of the 140 gate, one line, one sentence.
const ENTRY =
  "Sama H2O: air laut bikin haus, air keran bikin curiga, air mineral bikin dompet nangis.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
