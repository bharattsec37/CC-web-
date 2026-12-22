// dev-list.mjs - local stand-in for api/list.php, so "npm run dev" works without PHP.
// It builds the same JSON from the local content/ folder, serves /content/* files,
// and then starts "next dev". Next forwards /api/list.php and /content/* here
// (see rewrites in next.config.ts). Keep this file in step with api/list.php.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = path.join(PROJECT, "content");
const PORT = Number(process.env.DEV_API_PORT || 3001);
const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"];
const MIME = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml",
  ".pdf": "application/pdf", ".json": "application/json",
};

let warnings = [];
const warn = (msg) => warnings.push(msg);
const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

// A name is safe when it is not empty, has no "..", no slash and does not start with a dot.
const safeName = (n) => n !== "" && !n.includes("..") && !/[\\/]/.test(n) && !n.startsWith(".");
const urlPath = (parts) => parts.map(encodeURIComponent).join("/");
const text = (v) => (typeof v === "string" ? v : "");
const isImage = (n) => IMAGE_EXT.includes(path.extname(n).toLowerCase());

// Names inside a folder, sorted naturally. Empty list when the folder is missing.
function listNames(dir) {
  try {
    return fs.readdirSync(dir).filter(safeName).sort(collator.compare);
  } catch {
    return [];
  }
}
const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };

// Image URLs of one folder. "parts" is the folder path below the site root.
function listImages(parts) {
  const dir = path.join(PROJECT, ...parts);
  return listNames(dir)
    .filter((n) => isFile(path.join(dir, n)) && isImage(n))
    .map((n) => urlPath([...parts, n]));
}

// Read a json file. Returns null (and adds a warning) when missing or broken.
function readJson(file, label) {
  if (!isFile(file)) { warn(`${label} is missing`); return null; }
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    if (data && typeof data === "object") return data;
  } catch { /* falls through to the warning */ }
  warn(`${label} is not valid json`);
  return null;
}

function readEvents() {
  const base = path.join(CONTENT, "events");
  if (!isDir(base)) { warn("content/events folder is missing"); return []; }
  const events = [];
  for (const slug of listNames(base)) {
    const dir = path.join(base, slug);
    if (!isDir(dir)) continue;
    const raw = readJson(path.join(dir, "info.json"), `events/${slug}/info.json`) || {};
    const files = listNames(dir).filter((n) => isFile(path.join(dir, n)));
    const coverFile = files.find(
      (n) => isImage(n) && path.parse(n).name.toLowerCase() === "cover"
    );
    const pdfFiles = files.filter((n) => path.extname(n).toLowerCase() === ".pdf");
    const pdfName =
      pdfFiles.find((n) => n.toLowerCase() === "documentation.pdf") || pdfFiles[0] || null;
    events.push({
      slug,
      info: {
        name: text(raw.name) || slug,
        date: text(raw.date),
        venue: text(raw.venue),
        description: text(raw.description),
      },
      cover: coverFile ? urlPath(["content", "events", slug, coverFile]) : null,
      pdf: pdfName ? urlPath(["content", "events", slug, pdfName]) : null,
      pdfName,
      photos: listImages(["content", "events", slug, "photos"]),
    });
  }
  // Newest first. Events without a date go to the end.
  events.sort((a, b) => {
    if (a.info.date !== b.info.date) return a.info.date < b.info.date ? 1 : -1;
    return collator.compare(b.slug, a.slug);
  });
  return events;
}

// ---------- committee (three CSV files: faculty, te, se) ----------
const slugFromName = (name) =>
  name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function findCommitteePhoto(photo, photosDir) {
  if (!photo || !safeName(photo) || !isDir(photosDir)) return null;
  if (isFile(path.join(photosDir, photo))) return photo;
  const stem = path.parse(photo).name.toLowerCase();
  let svgFall = null;
  for (const cand of listNames(photosDir)) {
    if (isFile(path.join(photosDir, cand)) && isImage(cand) && path.parse(cand).name.toLowerCase() === stem) {
      if (path.extname(cand).toLowerCase() === ".svg") svgFall = cand;
      else return cand;
    }
  }
  return svgFall;
}

function matchHeaderCol(cell) {
  const h = cell.replace(/^\uFEFF/, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (["name", "name of staff", "full name", "member name", "student name", "faculty name"].includes(h)) return "name";
  if (["role", "post", "charge", "position", "committee role"].includes(h)) return "role";
  if (["department", "dept", "branch", "designation", "class", "division"].includes(h)) return "department";
  if (["photo", "photo name", "image", "picture", "pic", "avatar", "file"].includes(h)) return "photo";
  return null;
}

function parseCsvRows(raw) {
  const src = raw.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < src.length && src[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && i + 1 < src.length && src[i + 1] === "\n") i++;
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }
  return rows;
}

function readCommitteeCsv(group, candidates) {
  const dir = path.join(CONTENT, "committee");
  const photosDir = path.join(dir, "photos");
  if (!isDir(dir)) { warn("content/committee folder is missing"); return []; }
  const existing = listNames(dir);
  let foundFile = null;
  for (const want of candidates) {
    const hit = existing.find((a) => a.toLowerCase() === want.toLowerCase() && isFile(path.join(dir, a)));
    if (hit) { foundFile = hit; break; }
  }
  if (!foundFile) { warn(`committee/${candidates[0]} is missing`); return []; }

  let raw = "";
  try { raw = fs.readFileSync(path.join(dir, foundFile), "utf8"); }
  catch { warn(`committee/${foundFile} could not be read`); return []; }
  if (raw.trim() === "") { warn(`committee/${foundFile} is empty`); return []; }

  const rows = parseCsvRows(raw);
  let cols = null;
  let headerLine = -1;
  for (let idx = 0; idx < rows.length; idx++) {
    const map = { name: -1, role: -1, department: -1, photo: -1 };
    rows[idx].forEach((cell, cIdx) => {
      const kind = matchHeaderCol(cell);
      if (kind && map[kind] === -1) map[kind] = cIdx;
    });
    if (map.name !== -1) { cols = map; headerLine = idx; break; }
  }
  if (!cols) { warn(`committee/${foundFile} has no Name header row`); return []; }

  const members = [];
  for (let i = headerLine + 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r.some((c) => c !== "")) continue;
    const name = (r[cols.name] || "").trim();
    if (!name) { warn(`committee/${foundFile} row ${i + 1} has no name`); continue; }
    const role = cols.role !== -1 ? (r[cols.role] || "").trim() : "";
    const department = cols.department !== -1 ? (r[cols.department] || "").trim() : "";
    const photoCol = cols.photo !== -1 ? (r[cols.photo] || "").trim() : "";
    let photo;
    if (photoCol) {
      photo = path.extname(photoCol) === "" ? `${photoCol}.jpg` : photoCol;
    } else {
      const slug = slugFromName(name);
      photo = `${slug || "member"}.jpg`;
    }
    const actualPhoto = findCommitteePhoto(photo, photosDir);
    let photoUrl = null;
    if (actualPhoto) {
      photoUrl = urlPath(["content", "committee", "photos", actualPhoto]);
    } else {
      warn(`photo of ${name} (${photo}) is missing`);
    }
    members.push({ name, role, department, group, photo, photoUrl });
  }
  return members;
}

function readCommittee() {
  return {
    faculty: readCommitteeCsv("faculty", ["faculty.csv", "Faculty_Committee.csv"]),
    te: readCommitteeCsv("te", ["te.csv", "TE_Committee.csv"]),
    se: readCommitteeCsv("se", ["se.csv", "SE_Committee.csv"]),
  };
}

const textList = (v) =>
  Array.isArray(v) ? v.filter((p) => typeof p === "string" && p.trim() !== "").map((p) => p.trim()) : [];

function readCollege() {
  const raw = readJson(path.join(CONTENT, "college", "details.json"), "college/details.json");
  if (!raw) return null;
  return {
    name: text(raw.name),
    website: text(raw.website),
    address: text(raw.address),
    phones: textList(raw.phones),
    mobiles: textList(raw.mobiles),
    email: text(raw.email),
    culturalEmail: text(raw.culturalEmail),
    culturalInstagram: text(raw.culturalInstagram),
    instagram: text(raw.instagram),
    facebook: text(raw.facebook),
    youtube: text(raw.youtube),
    linkedin: text(raw.linkedin),
    mapEmbed: text(raw.mapEmbed),
    mapLink: text(raw.mapLink),
    coordinates: text(raw.coordinates),
  };
}

// Same answer as api/list.php
function buildList() {
  warnings = [];
  const result = {
    teamPhoto: null,
    teamPhotos: [],
    highlights: [],
    events: [],
    committee: { faculty: [], te: [], se: [] },
    college: null,
    warnings: [],
  };
  try {
    const team = listImages(["content", "team-photo"]);
    result.teamPhotos = team;
    result.teamPhoto = team[0] || null;
    if (!result.teamPhoto) warn("no team photo in content/team-photo");
    result.highlights = listImages(["content", "highlights"]);
    result.events = readEvents();
    result.committee = readCommittee();
    result.college = readCollege();
  } catch {
    warn("the content folder could not be read");
  }
  result.warnings = warnings;
  return result;
}

// Small file server for /content/* (images and pdf). Refuses anything outside content/.
function serveContent(urlPathname, res) {
  const rel = decodeURIComponent(urlPathname.replace(/^\/content\//, ""));
  const file = path.resolve(CONTENT, rel);
  if (rel.includes("..") || !file.startsWith(CONTENT + path.sep) || !isFile(file)) {
    res.writeHead(404); res.end("Not found"); return;
  }
  const type = MIME[path.extname(file).toLowerCase()];
  if (!type) { res.writeHead(404); res.end("Not found"); return; }
  res.writeHead(200, { "Content-Type": type });
  fs.createReadStream(file).pipe(res);
}

// Exported so scripts/pack-export.mjs can write a static JSON snapshot into out/
export { buildList };

// Only start the local dev servers when this file is executed directly (`node scripts/dev-list.mjs`)
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = http.createServer((req, res) => {
    try {
      const pathname = new URL(req.url || "/", "http://localhost").pathname;
      if (pathname === "/api/list.php" || pathname === "/content/list.json") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        res.end(JSON.stringify(buildList()));
      } else if (pathname.startsWith("/content/")) {
        serveContent(pathname, res);
      } else {
        res.writeHead(404); res.end("Not found");
      }
    } catch {
      res.writeHead(500); res.end("Error");
    }
  });

  server.listen(PORT, () => console.log(`[dev-list] content API on http://localhost:${PORT}/api/list.php`));

  // Start the Next dev server next to it. Stop both together.
  const next = spawn("npx", ["next", "dev", ...process.argv.slice(2)], { stdio: "inherit", shell: true, cwd: PROJECT });
  const stop = () => { server.close(); next.kill(); };
  next.on("exit", (code) => { server.close(); process.exit(code ?? 0); });
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}
