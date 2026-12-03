// Entry for make.fun's news-image-20261203: copies the prepared 1024x1024
// poster beside this file to /output/entry.png. Node 22, standard library
// only, no network, and the same bytes on every run.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const source = join(import.meta.dirname, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.png");

const png = readFileSync(source);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (!png.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG");
}
if (png.length > 1_048_576) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB gate limit`);
}
if (png.readUInt32BE(16) !== 1024 || png.readUInt32BE(20) !== 1024) {
  throw new Error(`entry.png is ${png.readUInt32BE(16)}x${png.readUInt32BE(20)}, not 1024x1024`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

console.log(`copied entry.png (${png.length} bytes) to ${target}`);
