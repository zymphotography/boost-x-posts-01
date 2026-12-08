// boost-x-posts-01 — entry program for the make.fun "Boost make.fun's newest
// posts on X" bounty (boost-x-daily-20261207-2000).
//
// What this program does is deliberately tiny: it takes the POSTS.json file
// that sits at the root of this repository — the list of the four X posts
// that make up the entry — and drops an identical copy into the output
// directory the grader hands it. The posts themselves are the entry; the
// house reads them straight from X and scores their reposts, quotes and
// likes. Nothing this program writes is scored.
//
// Run it the way the grader does (outside the grader, the two environment
// variables stand in for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success and exits 0. A non-zero exit fails the
// entry before scoring, so any failure here is fatal on purpose.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SOURCE = resolve(BOT_DIR, "POSTS.json");
const TARGET = resolve(OUTPUT_DIR, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x-posts-01: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(SOURCE, "utf8");
} catch (error) {
  fail(`could not read ${SOURCE}: ${(error as Error).message}`);
}

// The list must be a JSON object with a "posts" array of at most 4
// X post addresses. Parse it here so a malformed list fails loudly
// instead of being copied through.
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (error) {
  fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  fail(`POSTS.json must hold a "posts" array of 1 to 4 addresses`);
}
for (const address of posts) {
  if (typeof address !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+$/.test(address)) {
    fail(`POSTS.json holds a bad post address: ${String(address)}`);
  }
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(TARGET, raw, "utf8");
} catch (error) {
  fail(`could not write ${TARGET}: ${(error as Error).message}`);
}
