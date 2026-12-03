import fs from "node:fs";
import path from "node:path";

const MAX_LENGTH = 280;

// The call: the specific price prediction.
const CALL = "BTC closes Dec 6 at $54,800.";

// The reasoning: why the drop should partly recover but not fully.
const REASONING =
  "Dec 3's -11% flush to $52,826 (low $50,855) was panic over post-quantum warnings, not adoption or liquidity breaking; " +
  "shorts cover and dip-buyers reclaim half the drop, but nothing retakes the $59,414 prior close by then.";

// The risk: the level that invalidates the thesis.
const RISK = "Void below $50,855.";

const TEXT = [CALL, REASONING, RISK].join(" ");

function validate(text) {
  if (text.length === 0) {
    throw new Error("Entry text is empty");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry text must be a single line (contains a newline character)");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(`Entry text is too long: ${text.length} characters (max ${MAX_LENGTH})`);
  }
}

validate(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to ${outFile}`);
