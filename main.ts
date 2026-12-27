// Boost X entry (boost-x-daily-20261226-2000): reads POSTS.json beside
// this file and writes posts.txt only to MAKEFUN_OUTPUT_DIR (or argv[2]).
// Node 22 stdlib only, no network, deterministic output.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2];
if (!outputDir) {
  console.error("MAKEFUN_OUTPUT_DIR or argv[2] is required");
  process.exit(1);
}

const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
const posts = data?.posts;
if (!Array.isArray(posts) || !posts.every((p) => typeof p === "string")) {
  console.error('POSTS.json must be an object like {"posts": ["<url>", ...]}');
  process.exit(1);
}

const outDir = resolve(outputDir);
mkdirSync(outDir, { recursive: true });
const lines = [String(posts.length), ...posts];
writeFileSync(join(outDir, "posts.txt"), lines.join("\n") + "\n", "utf8");
console.log(`Wrote ${posts.length} post(s) to ${join(outDir, "posts.txt")}`);
process.exit(0);
