// Entry for make.fun's news-image-20261203: copies the prepared 1024x1024
// poster beside this file to /output/entry.png. Node 22, standard library
// only, no network, and the same bytes on every run.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const source = join(import.meta.dirname, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.png");

const image = readFileSync(source);
if (image.length > 1_048_576) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB gate limit`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

console.log(`copied entry.png (${image.length} bytes) to ${target}`);
