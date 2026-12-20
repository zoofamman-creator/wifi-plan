import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const TEXT =
  "The moment the Wi-Fi dies completely, I will declare a blanket-fort holiday, distribute snacks, and appoint myself minister of naps.";

if (TEXT.length === 0) {
  throw new Error("Output text must not be empty.");
}

if (TEXT.length > 160) {
  throw new Error(`Output text must be at most 160 characters (got ${TEXT.length}).`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, TEXT, "utf8");
