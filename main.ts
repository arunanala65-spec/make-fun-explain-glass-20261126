import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "It was parked on the patrol route my tail takes every time I turn, so I moved it to the floor where uninvited things belong.";

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Gate failed: entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate failed: entry must not be only whitespace");
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("Gate failed: entry must be one complete sentence");
  }
  const inner = text.trim().slice(0, -1);
  if (/[.!?]/.test(inner)) {
    throw new Error("Gate failed: entry must be a single sentence");
  }
  if (/\b(sorry|apolog\w*|my fault|accident\w*|forgive)\b/i.test(text)) {
    throw new Error("Gate failed: entry must not apologise or confess");
  }
}

validateGate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
