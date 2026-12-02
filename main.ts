import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

function loadLine() {
  const dir = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(dir, "line.txt"), "utf8").trim();
}

function main() {
  const line = loadLine();
  if (!line) throw new Error("line.txt is empty");
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (line.length > 280) {
    throw new Error(`entry is ${line.length} chars, over the 280 limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
