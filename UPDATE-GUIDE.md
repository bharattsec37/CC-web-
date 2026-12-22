# Update & Deploy Guide (Media Cell, Juniors & Teachers)

> The same complete guide is also built into the website at **`/guide`** (linked as **"Update guide"** at the bottom of the home page). Keep this file and `app/guide/page.tsx` in sync.

## 1. How the site works (in five lines)
1. Every photo, event, PDF, committee member, and contact detail lives inside the `content/` folder on the server.
2. `api/list.php` automatically scans `content/` and sends the list to the home page.
3. To update the live college website, the Media Cell simply copies files or folders into `content/` using FTP or the server File Manager.
4. No code change, no database, no login, and no rebuild command is needed on the college server for normal updates.
5. New or updated files appear on the website automatically within about one minute.

## How the Media Cell makes changes live on the college server

Once hosted on the college PHP server, there is **no "Build" or "Publish" button**. Adding, replacing, or deleting a file inside the server's `content/` folder makes the change live automatically. Use either **Option A (Browser File Manager)** or **Option B (FileZilla / WinSCP FTP)**:

### Option A: Using the College Hosting File Manager in Browser (cPanel / Plesk — No extra software)
1. **Log in to the server panel:** Open the college hosting control panel link (such as cPanel or Plesk) and sign in with the username and password provided by the college IT / server admin.
2. **Open the website's `content/` folder:** Click **File Manager**, open the website root folder (usually `public_html/` or a subfolder like `public_html/cultural/`), and double-click `content/`. You will see `team-photo/`, `highlights/`, `events/`, `committee/`, and `college/`.
3. **To ADD photos, PDFs, or a new event:**
   - *Single photo (team, highlight, or existing event):* Open that subfolder, click **Upload** at the top, and select the images from your laptop or phone.
   - *Brand-new event:* Open `content/events/`, click **+ Folder** to create `2026-event-name`, open it, upload `info.json`, optional `cover.jpg`, and optional `documentation.pdf`, then click **+ Folder** to create `photos` inside it and upload all event photos there.
   - *Fast bulk tip (20+ photos):* Prepare the entire `2026-event-name/` folder on your laptop, compress it as a `.zip` file, upload the `.zip` into `content/events/`, right-click → **Extract**, and delete the `.zip` file.
4. **To REPLACE or EDIT an existing file:** Click **Upload** inside the folder and tick **"Overwrite existing files"** (for CSVs, PDFs, or same-name photos), or right-click `info.json` / `details.json` → **Edit** → **Save Changes**.
5. **To REMOVE (delete) a photo, PDF, or event:** Right-click the exact photo file, `.pdf` file, or event folder (`content/events/2026-event-name/`) → click **Delete** → confirm. It disappears from the live site automatically.
6. **Check it live:** Wait about 30–60 seconds, open the live college website, and press `Ctrl + Shift + R` (or refresh on mobile) to confirm your update is live.

### Option B: Using FileZilla or WinSCP (FTP / SFTP from a Laptop — Fastest for full folders)
1. **Connect to the server:** Open **FileZilla Client** (or **WinSCP**), enter the **Host**, **Username**, **Password**, and **Port** (`21` for FTP or `22` for SFTP, from college IT), and click **Quickconnect**.
2. **Open folders side by side:** On the **Left side (Local site)**, open the folder on your laptop. On the **Right side (Remote site / Server)**, open the live site's `content/` folder.
3. **To ADD or UPDATE:** Drag and drop your prepared photo, CSV, PDF, or whole event folder (e.g. `2026-annual-fest/`) from the Left side directly into the matching subfolder inside `content/` on the Right side. Choose **Overwrite** if prompted.
4. **To REMOVE (delete):** On the **Right side (Server)**, right-click the specific photo, PDF, or event subfolder inside `content/` and click **Delete**.
5. **Check it live:** Refresh the live college website after ~1 minute (`Ctrl + Shift + R`) — your changes are already live.

## 2. Rules for file names & photo sizes
1. **Small letters and dashes only:** Use lowercase letters (`a-z`), numbers (`0-9`), and dashes (`-`). No spaces and no capital letters (e.g. `2026-traditional-day`, `01-stage.jpg`).
2. **Allowed image formats:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (committee placeholders also support `.svg`). Do not upload `.heic` or `.bmp`.
3. **Team, highlight & event photos:** About **1600 px wide** and **under 500 KB** (`.jpg` or `.webp`).
4. **Committee member photos:** Square **600 × 600 px** and **around 150 KB**, with the face centred near the top.

## 3. Team photo & slideshow (`content/team-photo/`)
1. **Single photo:** Put one image in `content/team-photo/`. It stays fixed at the top of the home page.
2. **Multiple photos (10-second slideshow):** Put two or more images in `content/team-photo/` (for example `01-team.jpg`, `02-faculty.jpg`, `03-stage.jpg`). The hero automatically cross-fades between them every **10 seconds** in natural file-name order, shows small dots at the bottom, and supports left/right touch swipe.
3. **Replace:** Upload the new image into `content/team-photo/` and delete the old file.
4. **Remove:** Delete the image file from `content/team-photo/` (keep at least one image so the hero does not show `Team photo coming soon`).

## 4. Highlights strip (`content/highlights/`)
1. **Order by file name:** Images scroll in natural file-name order (use prefixes like `01-goonj.webp`, `02-navrang.webp`).
2. **Add:** Copy an image into `content/highlights/`.
3. **Replace:** Upload the new image and delete or overwrite the old one.
4. **Remove:** Delete the image from `content/highlights/`.

## 5. Events (`content/events/`)

### 5a. Add an event
1. Create a folder `content/events/<year>-<event-name>/`, for example `content/events/2026-annual-fest/`.
2. Add `info.json` inside that folder:
   ```json
   {
     "name": "Annual Cultural Fest",
     "date": "2026-09-18",
     "venue": "TSEC Main Auditorium",
     "description": "Two-day inter-departmental music, dance, and drama celebration."
   }
   ```
3. (Optional) Add `cover.jpg` (or `.jpeg`, `.png`, `.webp`, `.avif`). Without it, the first image in `photos/` is used as the card cover.
4. Create `photos/` inside the event folder and copy all event photos into it.
5. (Optional) Copy `documentation.pdf` (or any `.pdf`) directly into the event folder.

### 5b. Add or remove photos of an event
1. Open `content/events/<year>-<event-name>/photos/`.
2. Copy new images in or delete unwanted image files.

### 5c. Add or replace the PDF
1. Place the PDF directly inside `content/events/<year>-<event-name>/` (not inside `photos/`).
2. `documentation.pdf` is chosen first if present; otherwise the first `.pdf` by file name is linked.
3. A card with no PDF shows a disabled **"PDF coming soon"** button and automatically becomes active as soon as a `.pdf` file is copied into the event folder.
4. To replace a PDF, delete the old `.pdf` and upload the new one.

### 5d. Delete an event
1. Delete its whole folder `content/events/<year>-<event-name>/`.

### 5e. How the academic year heading is decided
1. Events are grouped into **June to May** academic years from `date` (`YYYY-MM-DD`):
   - **June (`06`) to December (`12`):** `YYYY-(YY+1)` (e.g. `2026-08-15` → `2026-27`).
   - **January (`01`) to May (`05`):** `(YYYY-1)-YY` (e.g. `2026-01-26` → `2025-26`).
   - If `date` is empty, the 4-digit year prefix of the folder name is used.

## 6. Committee (`content/committee/`)
1. **Three CSV files** (kept in display row order):
   - Faculty: `faculty.csv` or `Faculty_Committee.csv`
   - TE Heads: `te.csv` or `TE_Committee.csv`
   - SE Assistants: `se.csv` or `SE_Committee.csv`
2. **Columns:** Keep a header row with **Name**, **Role** (`Post` / `Charge`), **Department** (`Designation` / `Dept` / `Branch`), and optional **Photo** (`Photo Name` / `Image`).
3. **Save format:** In Excel, click **File → Save As → CSV UTF-8 (Comma delimited) (`*.csv`)**.
4. **Add / remove / change role:** Add a row, delete a row, or edit the `Role` cell in Excel, save as CSV UTF-8, and upload to `content/committee/`.
5. **Replace a photo & placeholder behaviour:** Upload member photos to `content/committee/photos/` in lowercase with dashes (`dr-anuradha-tyagi.jpg`, `bharat-patel.jpg`) or matching the `Photo` column. Real `.jpg`/`.png`/`.webp` photos take priority over `.svg` dummy placeholders; if no file exists, the card shows a clean round initials avatar automatically.

## 7. College details (`content/college/details.json`)
Edit `content/college/details.json` (leave any field `""` or `[]` to hide it):
```json
{
  "name": "Example Engineering College",
  "website": "https://www.example.edu/",
  "address": "Campus Road, Mumbai - 400101.",
  "phones": ["022-00000000"],
  "mobiles": ["+91-9000000000"],
  "email": "office@example.edu",
  "culturalEmail": "cultural@example.edu",
  "culturalInstagram": "https://www.instagram.com/example.cultural/",
  "instagram": "https://www.instagram.com/examplecollege/",
  "facebook": "",
  "youtube": "",
  "linkedin": "",
  "mapEmbed": "https://www.google.com/maps/embed?pb=...",
  "mapLink": "https://www.google.com/maps/search/?api=1&query=...",
  "coordinates": "Latitude: 19.00000 | Longitude: 72.00000"
}
```

## 8. Delete things safely
- Delete individual event photos inside `content/events/<slug>/photos/`, individual PDFs inside `content/events/<slug>/`, whole events by deleting `content/events/<slug>/`, individual highlight/team photos inside their folder, or committee members by removing their CSV row.
- **NEVER delete** `api/` or `api/list.php`, and **NEVER delete** `content/` or its five main folders (`team-photo/`, `highlights/`, `events/`, `committee/`, `college/`).

## 9. Deploying on the college PHP server
1. On a developer machine, run `npm run build` (without `VERCEL=1`).
2. Upload `out/` to the college PHP server (keeping `out/api/list.php` and `content/`).
3. **Never overwrite the live `content/` folder** when uploading future site code updates so Media Cell uploads are preserved.
4. **Test:** Open `/api/list.php` in the browser and verify JSON appears with `"warnings": []`.

## 10. Deploying the preview on Vercel
1. Push to GitHub (`main`); Vercel runs `node scripts/pack-export.mjs --vercel-prebuild && npm run build`.
2. **Vercel settings:** Root Directory = repo root (`./`), Output Directory override = **OFF**, `NEXT_PUBLIC_BASE_PATH` = empty.
3. Because Vercel cannot run PHP, the site loads the static `/content/list.json` snapshot built during deployment; every content change on Vercel requires a new push and deploy.

## 11. If something does not show
1. Open `/api/list.php` and check `"warnings"`.
2. Check for wrong file names, spaces or capital letters, unsupported formats (`.heic`/`.bmp`), broken JSON quotes/commas, Excel files saved as `.xlsx` instead of CSV UTF-8, ~60-second cache (`Ctrl + Shift + R`), PDF placed inside `photos/` instead of the event folder, or mismatched `Photo` column names.

## 12. Handover
- **Contacts:** Faculty Incharge of the Cultural Committee, current Web & Content Manager listed in Core Committee, or official Cultural Committee email in the Contact footer.
- **Project folder:** `tsec-cultural/` (read `AGENTS.md`, `TECH-STACK.md`, `UPDATE-GUIDE.md`).
- **GitHub repository:** `https://github.com/bharattsec37/CC-web-`
- **Commands:** `npm install`, `npm run dev`, `npm run build`.
