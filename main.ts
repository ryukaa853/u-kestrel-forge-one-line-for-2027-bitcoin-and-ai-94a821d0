// One Line for 2027: Bitcoin and AI — entry program (Node 22, stdlib only).
//
// An honest, checkable forecast about Bitcoin and AI agents in 2027:
// a concrete threshold (agents moving 1% of daily on-chain volume),
// a price call with its confidence stated plainly (even odds on $150,000),
// and the interaction underneath it — agents quietly becoming Bitcoin's
// busiest users. The 1% volume threshold was chosen over a vaguer claim
// because the end of 2027 can prove it right or wrong from on-chain data.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By end of 2027, AI agents will move at least 1% of Bitcoin's daily on-chain volume; I'd bet even odds BTC trades above $150,000 while agents quietly become its busiest users.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
