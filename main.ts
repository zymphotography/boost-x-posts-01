/**
 * boost-x-posts-01
 *
 * Entry for the make.fun bounty "Boost make.fun's newest posts on X"
 * (boost-x-daily-20261207-2000).
 *
 * The entry itself is four quote posts on X, listed in POSTS.json. This
 * file's only job is to hand that list to the grader: read POSTS.json
 * from the bot directory, check it is well formed, and write it out
 * unchanged into the output directory. The house scores the posts by
 * reading them on X (reposts, quotes, likes); nothing produced here is
 * scored, so the program is kept as small and as strict as possible:
 * any problem makes it fail loudly instead of passing bad data along.
 *
 * Run it the way the grader does:
 *   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repository at /bot and wants output at /output.
// The two environment variables let a local run stand in for both.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inPath = join(botDir, "POSTS.json");
const outPath = join(outputDir, "POSTS.json");

// A post address the entry may name: an x.com status link.
const POST_ADDRESS = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;

function die(reason: string): never {
  console.error(`boost-x-posts-01: ${reason}`);
  process.exit(1);
}

// Read POSTS.json and check it holds 1 to 4 valid X post addresses.
// Returns the file's raw text, so what is written out is byte for byte
// what was read in.
function loadList(): string {
  let text: string;
  try {
    text = readFileSync(inPath, "utf8");
  } catch (error) {
    die(`cannot read ${inPath}: ${(error as Error).message}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (error) {
    die(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  }

  if (typeof data !== "object" || data === null) {
    die('POSTS.json must be an object like {"posts": [...]}');
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    die('POSTS.json must contain a "posts" array');
  }
  if (posts.length < 1 || posts.length > 4) {
    die(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  }
  for (const post of posts) {
    if (typeof post !== "string" || !POST_ADDRESS.test(post)) {
      die(`not an X post address: ${String(post)}`);
    }
  }
  return text;
}

function main(): void {
  const text = loadList();
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(outPath, text, "utf8");
  } catch (error) {
    die(`cannot write ${outPath}: ${(error as Error).message}`);
  }
}

main();
