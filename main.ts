// The Microwave's Best Excuse — entry program.
// Writes one single-line excuse (<= 280 chars) to <outputDir>/entry.txt.
// The grader mounts /output as a bind mount, so we never remove the
// output directory itself: only its children are cleared.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My magnetron went on strike, so now I just spin your dinner and call it a warm-up.";

function clearChildren(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function validate(line: string): void {
  // Gate: UTF-8 text of 1 to 280 characters, not only white space,
  // and a single line — no second sentence doing the work.
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry is ${line.length} chars, must be 1-280`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  clearChildren(outputDir);
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
