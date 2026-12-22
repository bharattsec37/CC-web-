// pack-export.mjs - runs automatically right after `next build` (`out/` folder).
// 1. Copies content/ -> out/content/ so every photo, PDF, CSV and JSON is served on static hosts (like Vercel) and ready in out/ for the college server.
// 2. Writes out/content/list.json (built by the exact same buildList() scanner) outside /api/ so hosts without PHP (like Vercel, which reserves /api/* for Serverless Functions) display the full site.
// 3. Copies api/list.php -> out/api/list.php for the college PHP server (skipped on Vercel).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildList } from "./dev-list.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(PROJECT, "out");
const CONTENT_SRC = path.join(PROJECT, "content");
const API_PHP_SRC = path.join(PROJECT, "api", "list.php");

if (!fs.existsSync(OUT)) {
  console.error("[pack-export] out/ folder not found. Run `next build` first.");
  process.exit(1);
}

// 1. Copy content/ into out/content/ and write out/content/list.json static fallback
const snapshot = buildList();
const outContent = path.join(OUT, "content");
fs.mkdirSync(outContent, { recursive: true });
if (fs.existsSync(CONTENT_SRC)) {
  fs.cpSync(CONTENT_SRC, outContent, { recursive: true, force: true });
}
fs.writeFileSync(path.join(outContent, "list.json"), JSON.stringify(snapshot), "utf8");

// 2. Copy api/list.php into out/api/list.php for the college PHP server (skip on Vercel so /api/* is untouched)
if (!process.env.VERCEL && fs.existsSync(API_PHP_SRC)) {
  const outApi = path.join(OUT, "api");
  fs.mkdirSync(outApi, { recursive: true });
  fs.copyFileSync(API_PHP_SRC, path.join(outApi, "list.php"));
}

console.log(
  `[pack-export] Packed content/ + content/list.json${!process.env.VERCEL && fs.existsSync(API_PHP_SRC) ? " + api/list.php" : ""} (${snapshot.events.length} events, ${snapshot.highlights.length} highlights) into out/`
);
