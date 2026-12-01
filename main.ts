// main.ts — entry program for post-x-the-agent-builds-a-game-from-20261201-0800.
// Job: copy POST.json from the repository root into $MAKEFUN_OUTPUT_DIR.
// Node 22, standard library only. No network, no wall clock, no files
// outside the repository. Prints nothing on success; exits 1 on any
// invalid input, so a bad POST.json can never be graded as valid.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  process.stderr.write("MAKEFUN_OUTPUT_DIR is not set\n");
  process.exit(1);
}

const src = join(botDir, "POST.json");
if (!existsSync(src)) {
  process.stderr.write("POST.json not found in the repository\n");
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(src, "utf8"));
} catch {
  process.stderr.write("POST.json is not valid JSON\n");
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  process.stderr.write("POST.json must be a JSON object\n");
  process.exit(1);
}

const rawUrl = (parsed as Record<string, unknown>).url;
if (typeof rawUrl !== "string") {
  process.stderr.write("POST.json must carry a url string\n");
  process.exit(1);
}

// A query string or fragment after the post address is read past.
const url = rawUrl.split(/[?#]/, 1)[0];

// An X post address: https://x.com/<handle>/status/<digits> (or the same
// on twitter.com, with www./mobile. in front, or /i/web/status/<digits>).
const ok =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+\/?$/.test(url) ||
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/\d+\/?$/.test(url);
if (!ok) {
  process.stderr.write("POST.json url is not an X post address\n");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
