// pack-export.mjs - runs automatically right after `next build` (`out/` folder).
// 1. Copies content/ -> out/content/ so every photo, PDF, CSV and JSON is served on static hosts (like Vercel) and ready in out/ for the college server.
// 2. Copies api/list.php -> out/api/list.php for the college PHP server.
// 3. Writes out/api/list.json (built by the exact same buildList() scanner) so hosts without PHP (like Vercel) still display the full site.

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

// 1. Copy content/ into out/content/
const outContent = path.join(OUT, "content");
if (fs.existsSync(CONTENT_SRC)) {
  fs.cpSync(CONTENT_SRC, outContent, { recursive: true, force: true });
}

// 2. Copy api/list.php and write api/list.json into out/api/
const outApi = path.join(OUT, "api");
fs.mkdirSync(outApi, { recursive: true });
if (fs.existsSync(API_PHP_SRC)) {
  fs.copyFileSync(API_PHP_SRC, path.join(outApi, "list.php"));
}

const snapshot = buildList();
fs.writeFileSync(path.join(outApi, "list.json"), JSON.stringify(snapshot), "utf8");

console.log(
  `[pack-export] Packed content/ + api/list.php + api/list.json (${snapshot.events.length} events, ${snapshot.highlights.length} highlights) into out/`
);
