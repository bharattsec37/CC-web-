// make-dummy-photos.mjs - generates 400x400 warm-gradient SVG placeholder avatars
// in content/committee/photos/ for any member in the three CSV files whose photo
// does not yet exist. Never overwrites an existing photo (.jpg, .png, .webp, .svg, etc.).
// Run anytime with: node scripts/make-dummy-photos.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMMITTEE_DIR = path.join(PROJECT, "content", "committee");
const PHOTOS_DIR = path.join(COMMITTEE_DIR, "photos");
const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"];

// Warm orange, crimson red, amber and purple gradient pairs matching the site palette
const PALETTES = [
  ["#d97706", "#7c2d12"],
  ["#dc2626", "#4c0519"],
  ["#b45309", "#581c87"],
  ["#ea580c", "#881337"],
  ["#9333ea", "#7f1d1d"],
  ["#c2410c", "#3b0764"],
  ["#e11d48", "#78350f"],
  ["#f59e0b", "#991b1b"],
];

const slugFromName = (name) =>
  name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function initialsOf(name) {
  // Strip honorifics like Dr., Mrs., Mr., Ms., Prof. so initials reflect the person's actual name
  const cleaned = name.replace(/^(dr|mrs|mr|ms|miss|prof|shri|smt)\.?\s+/i, "").trim();
  const parts = (cleaned || name).split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function matchHeaderCol(cell) {
  const h = cell.replace(/^\uFEFF/, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (["name", "name of staff", "full name", "member name", "student name", "faculty name"].includes(h)) return "name";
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

function makeSvg(initials, [c1, c2]) {
  const safeInit = initials.replace(/[<>&"']/g, "");
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">',
    "  <defs>",
    '    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">',
    `      <stop offset="0%" stop-color="${c1}" />`,
    `      <stop offset="100%" stop-color="${c2}" />`,
    "    </linearGradient>",
    "  </defs>",
    '  <rect width="400" height="400" fill="url(#g)" />',
    '  <circle cx="200" cy="200" r="184" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="3" />',
    '  <text x="200" y="206" text-anchor="middle" dominant-baseline="central"',
    '        fill="#ffffff" font-family="Space Grotesk, Inter, Arial, sans-serif"',
    `        font-size="132" font-weight="700" letter-spacing="4">${safeInit}</text>`,
    "</svg>",
    "",
  ].join("\n");
}

fs.mkdirSync(PHOTOS_DIR, { recursive: true });

const GROUPS = [
  ["faculty.csv", "Faculty_Committee.csv"],
  ["te.csv", "TE_Committee.csv"],
  ["se.csv", "SE_Committee.csv"],
];

const existingDirFiles = () =>
  fs.readdirSync(COMMITTEE_DIR).filter((f) => fs.statSync(path.join(COMMITTEE_DIR, f)).isFile());

const existingPhotos = () =>
  fs.readdirSync(PHOTOS_DIR).filter((f) => fs.statSync(path.join(PHOTOS_DIR, f)).isFile());

const created = [];
const skipped = [];

for (const candidates of GROUPS) {
  const dirFiles = existingDirFiles();
  let csvName = null;
  for (const want of candidates) {
    const hit = dirFiles.find((a) => a.toLowerCase() === want.toLowerCase());
    if (hit) { csvName = hit; break; }
  }
  if (!csvName) continue;

  const rows = parseCsvRows(fs.readFileSync(path.join(COMMITTEE_DIR, csvName), "utf8"));
  let cols = null;
  let headerIdx = -1;
  for (let i = 0; i < rows.length; i++) {
    const map = { name: -1, photo: -1 };
    rows[i].forEach((cell, cIdx) => {
      const k = matchHeaderCol(cell);
      if (k && map[k] === -1) map[k] = cIdx;
    });
    if (map.name !== -1) { cols = map; headerIdx = i; break; }
  }
  if (!cols) continue;

  for (let i = headerIdx + 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r.some((c) => c !== "")) continue;
    const name = (r[cols.name] || "").trim();
    if (!name) continue;

    const photoCol = cols.photo !== -1 ? (r[cols.photo] || "").trim() : "";
    let targetName;
    if (photoCol) {
      // Keep exact photo column file name; only add .svg if it had no extension
      targetName = path.extname(photoCol) === "" ? `${photoCol}.svg` : photoCol;
    } else {
      const slug = slugFromName(name) || "member";
      targetName = `${slug}.svg`;
    }

    const stem = path.parse(targetName).name.toLowerCase();
    const photos = existingPhotos();
    // Never overwrite if exact file OR any real photo with the same base name already exists
    const alreadyThere = photos.find(
      (p) =>
        p.toLowerCase() === targetName.toLowerCase() ||
        (!photoCol && IMAGE_EXT.includes(path.extname(p).toLowerCase()) && path.parse(p).name.toLowerCase() === stem)
    );

    if (alreadyThere) {
      skipped.push(`${alreadyThere} (${name})`);
      continue;
    }

    const palette = PALETTES[hashString(name) % PALETTES.length];
    const svg = makeSvg(initialsOf(name), palette);
    fs.writeFileSync(path.join(PHOTOS_DIR, targetName), svg, "utf8");
    created.push(`${targetName} -> ${name}`);
  }
}

console.log(`Created ${created.length} dummy photo(s):`);
created.forEach((c) => console.log(`  + ${c}`));
if (skipped.length > 0) {
  console.log(`Skipped ${skipped.length} existing photo(s):`);
  skipped.forEach((s) => console.log(`  = ${s}`));
}
