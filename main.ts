// Boost make.fun's newest posts on X — entry program.
//
// The entry itself is the list of X posts named in POSTS.json beside this
// file. This program's only job is to carry that list into the output
// directory the grader reads, byte for byte, so the submitted list and the
// graded list are the same bytes.
//
// Contract honoured here:
//   - Node 22 standard library only; nothing is installed before it runs.
//   - No network, no wall clock, no randomness: two runs on the same
//     POSTS.json write identical output and both exit 0.
//   - Reads only POSTS.json inside the bot directory and writes only
//     POSTS.json inside the output directory.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// Read the list exactly as submitted. The bytes are copied verbatim; the
// parse below is only a shape check so a malformed list fails loudly here
// instead of silently reaching the grader.
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !("posts" in parsed) ||
  !Array.isArray((parsed as { posts: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = (parsed as { posts: unknown[] }).posts;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || post.length === 0) {
    throw new Error("every entry in posts must be a non-empty string");
  }
  // Each named post is one of the entrant's own X addresses. The house
  // refuses a list that names the same post twice, so catch that here.
  if (seen.has(post)) {
    throw new Error("POSTS.json names the same post twice");
  }
  seen.add(post);
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error("every entry in posts must be an x.com status address");
  }
}
if (posts.length > 4) {
  throw new Error("POSTS.json may name at most 4 posts");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw, "utf8");
