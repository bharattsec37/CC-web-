// pack-export.mjs
// - With `--vercel-prebuild` (on Vercel only, before `next build`): stages content/ + content/list.json into
//   public/content/ and compresses oversized photos so @vercel/next serves fast assets from Vercel's CDN.
// - Default (right after `next build`): packs content/ + content/list.json (+ api/list.php locally) into out/
//   and compresses oversized photos in out/content/ without modifying original files in source content/.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildList } from "./dev-list.mjs";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(PROJECT, "out");
const PUBLIC_CONTENT = path.join(PROJECT, "public", "content");
const CONTENT_SRC = path.join(PROJECT, "content");
const API_PHP_SRC = path.join(PROJECT, "api", "list.php");

const RASTER_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function collectRasterFiles(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectRasterFiles(full, list);
    } else if (entry.isFile() && RASTER_EXT.has(path.extname(entry.name).toLowerCase())) {
      list.push(full);
    }
  }
  return list;
}

// Target bounding box & quality based on where the image is displayed (source content/ is never touched)
function targetSpecFor(relPosixPath) {
  if (relPosixPath.startsWith("team-photo/")) {
    return { width: 1920, height: 1200, quality: 82 };
  }
  if (relPosixPath.startsWith("highlights/")) {
    return { width: 960, height: 720, quality: 78 };
  }
  if (relPosixPath.startsWith("committee/photos/")) {
    return { width: 600, height: 600, quality: 80 };
  }
  if (/^events\/[^/]+\/cover\.[^/]+$/i.test(relPosixPath)) {
    return { width: 1000, height: 750, quality: 80 };
  }
  return { width: 1600, height: 1600, quality: 78 };
}

async function optimizeContentImages(rootDir) {
  let sharpMod;
  try {
    const imported = await import("sharp");
    sharpMod = imported.default || imported;
  } catch {
    console.log("[pack-export] sharp not found, skipping image compression");
    return;
  }

  const files = collectRasterFiles(rootDir);
  let beforeBytes = 0;
  let afterBytes = 0;
  let optimizedCount = 0;

  const CONCURRENCY = 6;
  for (let i = 0; i < files.length; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (filePath) => {
        const origBuf = fs.readFileSync(filePath);
        beforeBytes += origBuf.length;

        const rel = path.relative(rootDir, filePath).split(path.sep).join("/");
        const { width, height, quality } = targetSpecFor(rel);
        const ext = path.extname(filePath).toLowerCase();

        try {
          let pipeline = sharpMod(origBuf)
            .rotate()
            .resize({ width, height, fit: "inside", withoutEnlargement: true });

          if (ext === ".jpg" || ext === ".jpeg") {
            pipeline = pipeline.jpeg({ quality, mozjpeg: true });
          } else if (ext === ".webp") {
            pipeline = pipeline.webp({ quality });
          } else if (ext === ".png") {
            pipeline = pipeline.png({ compressionLevel: 9, palette: true });
          } else if (ext === ".avif") {
            pipeline = pipeline.avif({ quality: Math.max(55, quality - 10) });
          }

          const outBuf = await pipeline.toBuffer();
          if (outBuf.length < origBuf.length) {
            fs.writeFileSync(filePath, outBuf);
            afterBytes += outBuf.length;
            optimizedCount++;
          } else {
            afterBytes += origBuf.length;
          }
        } catch {
          afterBytes += origBuf.length;
        }
      })
    );
  }

  const mb = (b) => (b / (1024 * 1024)).toFixed(2);
  console.log(
    `[pack-export] Optimized ${optimizedCount}/${files.length} images (${mb(beforeBytes)} MB -> ${mb(afterBytes)} MB)`
  );
}

async function main() {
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
    await optimizeContentImages(PUBLIC_CONTENT);
    fs.writeFileSync(path.join(PUBLIC_CONTENT, "list.json"), JSON.stringify(snapshot), "utf8");
    console.log(
      `[pack-export] Staged optimized content/ + content/list.json (${snapshot.events.length} events, ${snapshot.highlights.length} highlights) into public/content/ for Vercel`
    );
    return;
  }

  if (!fs.existsSync(OUT)) {
    console.error("[pack-export] out/ folder not found. Run `next build` first.");
    process.exit(1);
  }

  const snapshot = buildList();
  const outContent = path.join(OUT, "content");
  fs.mkdirSync(outContent, { recursive: true });

  // On Vercel, `next build` already copied the optimized `public/content/` into `out/content/`.
  // Locally (`!process.env.VERCEL`), copy from `content/` and optimize `out/content/` once.
  if (process.env.VERCEL && fs.existsSync(PUBLIC_CONTENT)) {
    fs.writeFileSync(path.join(outContent, "list.json"), JSON.stringify(snapshot), "utf8");
  } else {
    if (fs.existsSync(CONTENT_SRC)) {
      fs.cpSync(CONTENT_SRC, outContent, { recursive: true, force: true });
    }
    await optimizeContentImages(outContent);
    fs.writeFileSync(path.join(outContent, "list.json"), JSON.stringify(snapshot), "utf8");
  }

  // Copy api/list.php into out/api/list.php for the college PHP server (skip on Vercel so /api/* is untouched)
  if (!process.env.VERCEL && fs.existsSync(API_PHP_SRC)) {
    const outApi = path.join(OUT, "api");
    fs.mkdirSync(outApi, { recursive: true });
    fs.copyFileSync(API_PHP_SRC, path.join(outApi, "list.php"));
  }

  console.log(
    `[pack-export] Packed content/ + content/list.json${!process.env.VERCEL && fs.existsSync(API_PHP_SRC) ? " + api/list.php" : ""} (${snapshot.events.length} events, ${snapshot.highlights.length} highlights) into out/`
  );
}

main();
