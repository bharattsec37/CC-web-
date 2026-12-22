// pack-export.mjs
// - With `--vercel-prebuild` (on Vercel only, before `next build`): stages content/ + content/list.json into
//   public/content/ inside Vercel's ephemeral build container so @vercel/next serves /content/* on Vercel's CDN.
// - Default (right after `next build`): packs content/ + content/list.json (+ api/list.php locally) into out/.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildList } from "./dev-list.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(PROJECT, "out");
const PUBLIC_CONTENT = path.join(PROJECT, "public", "content");
const CONTENT_SRC = path.join(PROJECT, "content");
const API_PHP_SRC = path.join(PROJECT, "api", "list.php");

if (process.argv.includes("--vercel-prebuild")) {
  if (!process.env.VERCEL) {
    console.error("[pack-export] --vercel-prebuild is only intended for Vercel ephemeral build containers (VERCEL=1).");
    process.exit(1);
  }
  const snapshot = buildList();
  fs.mkdirSync(PUBLIC_CONTENT, { recursive: true });
  if (fs.existsSync(CONTENT_SRC)) {
    fs.cpSync(CONTENT_SRC, PUBLIC_CONTENT, { recursive: true, force: true });
  }
  fs.writeFileSync(path.join(PUBLIC_CONTENT, "list.json"), JSON.stringify(snapshot), "utf8");
  console.log(
    `[pack-export] Staged content/ + content/list.json (${snapshot.events.length} events, ${snapshot.highlights.length} highlights) into public/content/ for Vercel`
  );
  process.exit(0);
}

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
