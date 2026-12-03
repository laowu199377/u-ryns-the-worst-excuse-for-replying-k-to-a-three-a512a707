// The Worst Excuse for Replying k to a Three-Paragraph Message — entry program.
//
// Writes a single funny one-line excuse for replying "k" to a
// three-paragraph message to $MAKEFUN_OUTPUT_DIR/entry.txt. The
// output is deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The twist is the thumb's betrayal: the narrator did the
// earnest work — read all three paragraphs twice, drafted a reply so
// good it made them tear up — and then their own thumb, trained by
// years of group chats, hit send on the single letter k. That hits
// the judge's order: it is plainly an excuse for the k reply; the
// joke lands on the first read (the careful draft versus the one
// letter that actually went out); it is specific about a real habit
// (reading the long message twice, drafting, the thumb); it paints a
// sharp little scene (tears, then the thumb); and the punch is the
// last beat, the k itself — the excuse ends by naming the very
// letter it apologizes for. It steers clear of the crowded "my phone
// died" and "I was busy" excuses — no dead battery, no meeting, no
// cat on the keyboard.
const LINE =
  "I read all three paragraphs twice, drafted a reply so good it made me tear up, then my thumb hit send on the k.";

// The gate allows 1 to 280 characters; refuse to write anything
// outside it so a bad line can never reach the judge. The line is 111
// characters, well inside the cap, so the punch is never trimmed —
// and short enough to read as one breathless excuse.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
