// Boost X daily 2026-12-27 entry program.
// Reads POSTS.json beside this file (repo root) and writes a deterministic
// posts.txt listing the count and URLs into the output directory named by
// process.env.MAKEFUN_OUTPUT_DIR or argv[2]. Output is never written into
// the repo directory. Node 22, standard library only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const raw = readFileSync(postsPath, "utf8");
const posts: unknown = JSON.parse(raw);
if (!Array.isArray(posts) || !posts.every((p) => typeof p === "string")) {
  throw new Error("POSTS.json must be a JSON array of strings");
}

const outputDirArg = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2];
if (!outputDirArg) {
  throw new Error(
    "Output directory required: set MAKEFUN_OUTPUT_DIR or pass it as argv[2]",
  );
}
const outputDir = resolve(outputDirArg);
if (outputDir === resolve(here)) {
  throw new Error("Output directory must not be the repo directory");
}

mkdirSync(outputDir, { recursive: true });

const lines = [`count: ${posts.length}`, ...posts];
const content = lines.join("\n") + "\n";
writeFileSync(join(outputDir, "posts.txt"), content, "utf8");

console.log(`count: ${posts.length}`);
