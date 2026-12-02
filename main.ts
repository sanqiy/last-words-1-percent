// Last Words at 1 Percent — make.fun bounty entry.
//
// The entry is the funniest last words a phone could say as its battery
// hits 1%, in a single line under 200 characters. This program writes that
// line to /output/entry.txt, where a sealed scorer checks the gate and the
// house judge compares it pairwise against the other entries, weighing the
// laugh first.
//
// The line itself: a dying confession. The phone admits it never lost the
// signal in the elevator — it just wanted a minute alone. It is in the
// phone's own voice, it is specific to a phone (signal, elevator dead
// zone), and the twist is a surprise nobody expects from a battery
// warning: the phone was not failing, it was taking a break. No begging
// the charger, no recycled charger joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. No trailing newline in the file.
const LINE =
  "At 1%, the truth: I never lost your signal in the elevator. I just wanted a minute alone.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Line must be 1-200 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not start or end with white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
