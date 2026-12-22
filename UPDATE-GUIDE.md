# Update guide (for the media cell)

Copy folders and files into the `content/` folder on the server with a file manager or FTP. Nothing else is needed. The site shows the change within about a minute.

Rules for names: small letters, dashes, no spaces. Images: jpg, jpeg, png, webp, avif.

## Team photo
Put one image in `content/team-photo/`. If there are several, the first by name is used.

## Highlights (scrolling strip)
Put images in `content/highlights/`.

## Events
Make a folder `content/events/<year>-<event-name>/`, for example `2026-goonj`:

- `info.json`: `name`, `date` (YYYY-MM-DD), `venue`, `description`. Events are grouped automatically by academic year (June to May) from `date`.
- `photos/`: the event photos (shown in the interactive cascade "View Glimpses" carousel and full-screen lightbox; aim for ~1600px wide, under 500 KB each)
- `cover.jpg` (or `cover.jpeg`, `cover.png`, `cover.webp`, `cover.avif`): optional card picture. Without it, the first photo in `photos/` is used.
- PDF report (optional): put `documentation.pdf` or any `.pdf` file (for example `goonj2k26.pdf`) inside the event folder. If `documentation.pdf` exists it is chosen first; otherwise the only `.pdf` (or first `.pdf` in natural order) is linked automatically. Without a PDF, the card shows a disabled "PDF coming soon" button until one is copied in.

## Committee
Committee members are read from three Excel CSV files inside `content/committee/` (keep row order as you want them displayed):

1. **Faculty:** `faculty.csv` or `Faculty_Committee.csv`
2. **TE (Student Heads):** `te.csv` or `TE_Committee.csv`
3. **SE (Student Assistants):** `se.csv` or `SE_Committee.csv`

### Editing in Excel & saving
1. Open the file in Microsoft Excel (or Google Sheets).
2. Keep a header row with columns for **Name**, **Role** (or `Post` / `Charge`), **Department** (or `Designation` / `Dept` / `Branch`), and optionally **Photo** (or `Photo Name` / `Image`). Title rows above the header row and blank lines are skipped automatically.
3. In Excel, click **File → Save As** and choose **CSV UTF-8 (Comma delimited) (`*.csv`)**. Upload the saved CSV to `content/committee/`.

### Member photos & replacing dummy placeholders
- Put member photos in `content/committee/photos/`.
- Naming rule: lowercase letters and dashes, no spaces (for example `ashwin-malvya.jpg`).
  - If your CSV has a `photo` column, the file name in `content/committee/photos/` must match that column value exactly (e.g. `ashwin-malvya.jpg`).
  - If your CSV has no `photo` column, name the photo after the person in lowercase with dashes (`Dr. Anuradha Tyagi` → `dr-anuradha-tyagi.jpg`, `Bharat Patel` → `bharat-patel.jpg`).
- Recommended photo size: **about 600 × 600 pixels square, around 150 KB** (`.jpg`, `.webp`, or `.png`), with the face centred near the top.
- **Replacing a dummy placeholder:** Dummy placeholders (`*.svg`) sit in `content/committee/photos/`. To replace one, simply copy your real photo into `content/committee/photos/` with the matching name (e.g. `bharat-patel.jpg`, or overwrite the exact file named in the `photo` column) and delete the `.svg` dummy if you want — real `.jpg`/`.png`/`.webp` photos automatically take priority over `.svg` placeholders, and missing photos fall back to a clean round initials avatar.

## College details
Edit `content/college/details.json` (`name`, `website`, `address`, `phones`, `mobiles`, `email`, `culturalEmail`, `culturalInstagram`, `instagram`, `facebook`, `youtube`, `linkedin`, `mapEmbed`, `mapLink`, `coordinates`). Leave any field empty (`""` or `[]`) to hide it.

## If something does not show
Open `/api/list.php` in the browser. The `warnings` list says what is missing or broken.
