import fs from "node:fs";
import path from "node:path";

const ENTRY_LINE = "My repeat penalty blocked Paris a second time, so I said the capital of France was Lyon.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
