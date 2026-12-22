import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Update & Deploy Guide — TSEC Cultural Committee",
  description:
    "Step-by-step guide for the Media Cell, juniors, and teachers to update photos, events, committee CSVs, and deploy the TSEC Cultural Committee website.",
};

const CODE_BOX =
  "mt-2 mb-3 overflow-x-auto max-w-full rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-xs sm:text-sm text-[#fdf6e3] leading-relaxed";

const INLINE_CODE =
  "rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-[#fcd34d] break-words";

const SECTION_BOX =
  "rounded-2xl border border-white/10 bg-[#170404] p-5 sm:p-7 space-y-3";

export default function GuidePage() {
  return (
    <div className="w-full pt-[var(--navbar-height)] pb-14">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 pt-6 space-y-8 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed break-words">
        {/* Page header */}
        <header className="rounded-2xl border border-[#d97706]/35 bg-[#170404] p-5 sm:p-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#fcd34d]">
              Media Cell &amp; Handover Manual
            </span>
            <Link
              href="/"
              className="text-xs sm:text-sm font-medium text-[#fcd34d] underline underline-offset-4 hover:text-white"
            >
              &larr; Back to home page
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Complete Update &amp; Deploy Guide
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Plain step-by-step instructions for the Media Cell, junior committee members, and faculty to update content and maintain the website without touching code.
          </p>
        </header>

        {/* 1. How the site works */}
        <section aria-labelledby="s1" className={SECTION_BOX}>
          <h2 id="s1" className="text-lg sm:text-xl font-bold text-white">
            1. How the site works (in five lines)
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Every photo, event, PDF, committee member, and contact detail lives inside the <code className={INLINE_CODE}>content/</code> folder on the server.</li>
            <li>A small PHP file (<code className={INLINE_CODE}>api/list.php</code>) automatically scans <code className={INLINE_CODE}>content/</code> and sends the list to the home page.</li>
            <li>To update the live college website, the Media Cell simply copies files or folders into <code className={INLINE_CODE}>content/</code> using FTP or the server File Manager.</li>
            <li>No code change, no database, no login, and no rebuild command is needed on the college server for normal updates.</li>
            <li>New or updated files appear on the website automatically within about one minute.</li>
          </ol>
        </section>

        {/* Step-by-step: How Media Cell makes changes live on the college server */}
        <section aria-labelledby="s-live" className="rounded-2xl border border-[#d97706]/40 bg-[#170404] p-5 sm:p-7 space-y-4">
          <h2 id="s-live" className="text-lg sm:text-xl font-bold text-white">
            How the Media Cell makes changes live on the college server
          </h2>
          <p>
            Once the website is hosted on the college PHP server, there is <strong className="text-white">no &ldquo;Build&rdquo; or &ldquo;Publish&rdquo; button</strong>. Adding, replacing, or deleting a file inside the server&apos;s <code className={INLINE_CODE}>content/</code> folder makes the change live automatically. Use either <strong className="text-white">Option A (Browser File Manager)</strong> or <strong className="text-white">Option B (FileZilla / WinSCP FTP)</strong>:
          </p>

          <h3 className="pt-1 text-base sm:text-lg font-bold text-[#fcd34d]">
            Option A: Using the College Hosting File Manager in Browser (cPanel / Plesk — No extra software)
          </h3>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Log in to the server panel:</strong> Open the college hosting control panel link (such as cPanel or Plesk) and sign in with the username and password provided by the college IT / server admin.
            </li>
            <li>
              <strong className="text-white">Open the website&apos;s <code className={INLINE_CODE}>content/</code> folder:</strong> Click <strong className="text-white">File Manager</strong>, open the website root folder (usually <code className={INLINE_CODE}>public_html/</code> or the Cultural Committee subfolder such as <code className={INLINE_CODE}>public_html/cultural/</code>), and double-click <code className={INLINE_CODE}>content/</code>. You will see <code className={INLINE_CODE}>team-photo/</code>, <code className={INLINE_CODE}>highlights/</code>, <code className={INLINE_CODE}>events/</code>, <code className={INLINE_CODE}>committee/</code>, and <code className={INLINE_CODE}>college/</code>.
            </li>
            <li>
              <strong className="text-white">To ADD photos, PDFs, or a new event:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>For a single photo (team, highlight, or existing event): open that subfolder, click <strong className="text-white">Upload</strong> at the top, and select your image files from your laptop or phone.</li>
                <li>For a brand-new event: open <code className={INLINE_CODE}>content/events/</code>, click <strong className="text-white">+ Folder</strong> to create <code className={INLINE_CODE}>2026-event-name</code>, open it, upload <code className={INLINE_CODE}>info.json</code>, optional <code className={INLINE_CODE}>cover.jpg</code>, and optional <code className={INLINE_CODE}>documentation.pdf</code>, then click <strong className="text-white">+ Folder</strong> to create <code className={INLINE_CODE}>photos</code> inside it and upload all event photos there.</li>
                <li><strong className="text-white">Fast bulk tip (20+ photos):</strong> Prepare the entire <code className={INLINE_CODE}>2026-event-name/</code> folder on your laptop, compress it as a <code className={INLINE_CODE}>.zip</code> file, upload the <code className={INLINE_CODE}>.zip</code> into <code className={INLINE_CODE}>content/events/</code>, right-click it &rarr; <strong className="text-white">Extract</strong>, and then delete the <code className={INLINE_CODE}>.zip</code> file.</li>
              </ul>
            </li>
            <li>
              <strong className="text-white">To REPLACE or EDIT an existing file:</strong> Click <strong className="text-white">Upload</strong> inside the folder and tick <strong className="text-white">&ldquo;Overwrite existing files&rdquo;</strong> (for CSVs, PDFs, or photos with the same name), or right-click <code className={INLINE_CODE}>info.json</code> / <code className={INLINE_CODE}>details.json</code> &rarr; <strong className="text-white">Edit</strong> &rarr; <strong className="text-white">Save Changes</strong>.
            </li>
            <li>
              <strong className="text-white">To REMOVE (delete) a photo, PDF, or event:</strong> Right-click the exact photo file, <code className={INLINE_CODE}>.pdf</code> file, or event folder (<code className={INLINE_CODE}>content/events/2026-event-name/</code>) &rarr; click <strong className="text-white">Delete</strong> &rarr; confirm. It disappears from the live site automatically.
            </li>
            <li>
              <strong className="text-white">Check it live:</strong> Wait about 30&ndash;60 seconds, open the live college website, and press <code className={INLINE_CODE}>Ctrl + Shift + R</code> (or refresh on mobile) to confirm your update is live.
            </li>
          </ol>

          <h3 className="pt-2 text-base sm:text-lg font-bold text-[#fcd34d]">
            Option B: Using FileZilla or WinSCP (FTP / SFTP from a Laptop — Fastest for full folders)
          </h3>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Connect to the server:</strong> Open <strong className="text-white">FileZilla Client</strong> (or <strong className="text-white">WinSCP</strong>), enter the <strong className="text-white">Host</strong>, <strong className="text-white">Username</strong>, <strong className="text-white">Password</strong>, and <strong className="text-white">Port</strong> (<code className={INLINE_CODE}>21</code> for FTP or <code className={INLINE_CODE}>22</code> for SFTP, from college IT), and click <strong className="text-white">Quickconnect</strong>.
            </li>
            <li>
              <strong className="text-white">Open folders side by side:</strong> On the <strong className="text-white">Left side (Local site)</strong>, open the folder on your laptop. On the <strong className="text-white">Right side (Remote site / Server)</strong>, open the live site&apos;s <code className={INLINE_CODE}>content/</code> folder.
            </li>
            <li>
              <strong className="text-white">To ADD or UPDATE:</strong> Drag and drop your prepared photo, CSV, PDF, or whole event folder (e.g. <code className={INLINE_CODE}>2026-annual-fest/</code>) from the Left side directly into the matching subfolder inside <code className={INLINE_CODE}>content/</code> on the Right side. Choose <strong className="text-white">Overwrite</strong> if prompted.
            </li>
            <li>
              <strong className="text-white">To REMOVE (delete):</strong> On the <strong className="text-white">Right side (Server)</strong>, right-click the specific photo, PDF, or event subfolder inside <code className={INLINE_CODE}>content/</code> and click <strong className="text-white">Delete</strong>.
            </li>
            <li>
              <strong className="text-white">Check it live:</strong> Refresh the live college website after ~1 minute (<code className={INLINE_CODE}>Ctrl + Shift + R</code>) — your changes are already live.
            </li>
          </ol>
        </section>

        {/* 2. Rules for names and photo sizes */}
        <section aria-labelledby="s2" className={SECTION_BOX}>
          <h2 id="s2" className="text-lg sm:text-xl font-bold text-white">
            2. Rules for file names &amp; photo sizes
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Use small letters and dashes only:</strong> Name folders and files using lowercase letters (<code className={INLINE_CODE}>a-z</code>), digits (<code className={INLINE_CODE}>0-9</code>), and dashes (<code className={INLINE_CODE}>-</code>). Avoid spaces and capital letters (for example, write <code className={INLINE_CODE}>2026-traditional-day</code> and <code className={INLINE_CODE}>01-stage.jpg</code>, not <code className={INLINE_CODE}>Traditional Day</code>).
            </li>
            <li>
              <strong className="text-white">Allowed image formats:</strong> <code className={INLINE_CODE}>.jpg</code>, <code className={INLINE_CODE}>.jpeg</code>, <code className={INLINE_CODE}>.png</code>, <code className={INLINE_CODE}>.webp</code>, and <code className={INLINE_CODE}>.avif</code> (committee placeholders also support <code className={INLINE_CODE}>.svg</code>). Do not upload <code className={INLINE_CODE}>.heic</code> or <code className={INLINE_CODE}>.bmp</code> files.
            </li>
            <li>
              <strong className="text-white">Team, highlight &amp; event photo size:</strong> Resize to about <strong className="text-white">1600 px wide</strong> and keep each image <strong className="text-white">under 500 KB</strong> (<code className={INLINE_CODE}>.jpg</code> or <code className={INLINE_CODE}>.webp</code>) so pages open fast on mobile data.
            </li>
            <li>
              <strong className="text-white">Committee member photo size:</strong> Crop square to about <strong className="text-white">600 &times; 600 px</strong> and keep each photo <strong className="text-white">around 150 KB</strong>, with the person&apos;s face centred near the top.
            </li>
          </ol>
        </section>

        {/* 3. Team photo */}
        <section aria-labelledby="s3" className={SECTION_BOX}>
          <h2 id="s3" className="text-lg sm:text-xl font-bold text-white">
            3. Team photo &amp; slideshow (<code className={INLINE_CODE}>content/team-photo/</code>)
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Show a single team photo:</strong> Place one image (for example <code className={INLINE_CODE}>01-team.jpg</code>) inside <code className={INLINE_CODE}>content/team-photo/</code>. It stays fixed at the top of the home page.
            </li>
            <li>
              <strong className="text-white">Add multiple photos (10-second slideshow):</strong> Place two or more images inside <code className={INLINE_CODE}>content/team-photo/</code> (for example <code className={INLINE_CODE}>01-team.jpg</code>, <code className={INLINE_CODE}>02-faculty.jpg</code>, <code className={INLINE_CODE}>03-stage.jpg</code>). The hero automatically cross-fades between them every <strong className="text-white">10 seconds</strong> in natural file-name order, shows small navigation dots at the bottom, and supports left/right touch swipe on phones.
            </li>
            <li>
              <strong className="text-white">Replace a team photo:</strong> Upload the new image into <code className={INLINE_CODE}>content/team-photo/</code> and delete the old image file.
            </li>
            <li>
              <strong className="text-white">Remove a team photo:</strong> Delete that image file from <code className={INLINE_CODE}>content/team-photo/</code>. Keep at least one image in the folder so the hero does not show <code className={INLINE_CODE}>Team photo coming soon</code>.
            </li>
          </ol>
        </section>

        {/* 4. Highlights strip */}
        <section aria-labelledby="s4" className={SECTION_BOX}>
          <h2 id="s4" className="text-lg sm:text-xl font-bold text-white">
            4. Highlights strip (<code className={INLINE_CODE}>content/highlights/</code>)
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Order by file name:</strong> Images in <code className={INLINE_CODE}>content/highlights/</code> scroll in natural alphabetical/number order. Prefix names with numbers such as <code className={INLINE_CODE}>01-goonj.webp</code>, <code className={INLINE_CODE}>02-navrang.webp</code>, <code className={INLINE_CODE}>03-independence-day.jpg</code> to control the order.
            </li>
            <li>
              <strong className="text-white">Add a highlight photo:</strong> Copy the image file into <code className={INLINE_CODE}>content/highlights/</code>.
            </li>
            <li>
              <strong className="text-white">Replace a highlight photo:</strong> Upload the new image and delete the old one (or overwrite it with the same file name).
            </li>
            <li>
              <strong className="text-white">Remove a highlight photo:</strong> Delete that image file from <code className={INLINE_CODE}>content/highlights/</code>.
            </li>
          </ol>
        </section>

        {/* 5. Events */}
        <section aria-labelledby="s5" className={SECTION_BOX}>
          <h2 id="s5" className="text-lg sm:text-xl font-bold text-white">
            5. Events (<code className={INLINE_CODE}>content/events/</code>)
          </h2>

          <h3 className="pt-1 text-base sm:text-lg font-bold text-[#fcd34d]">
            5a. Add a new event
          </h3>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Create a new folder inside <code className={INLINE_CODE}>content/events/</code> named <code className={INLINE_CODE}>&lt;year&gt;-&lt;event-name&gt;</code>, for example <code className={INLINE_CODE}>content/events/2026-annual-fest/</code>.</li>
            <li>Inside that folder, create a file named <code className={INLINE_CODE}>info.json</code> with the event name, date (<code className={INLINE_CODE}>YYYY-MM-DD</code>), venue, and short description:</li>
          </ol>
          <pre className={CODE_BOX}>{`{
  "name": "Annual Cultural Fest",
  "date": "2026-09-18",
  "venue": "TSEC Main Auditorium",
  "description": "Two-day inter-departmental music, dance, and drama celebration."
}`}</pre>
          <ol start={3} className="list-decimal pl-5 space-y-2">
            <li>(Optional) Add a card cover image named <code className={INLINE_CODE}>cover.jpg</code> (or <code className={INLINE_CODE}>cover.webp</code> / <code className={INLINE_CODE}>cover.png</code> / <code className={INLINE_CODE}>cover.jpeg</code> / <code className={INLINE_CODE}>cover.avif</code>) inside the event folder. If no <code className={INLINE_CODE}>cover</code> image is added, the first image inside <code className={INLINE_CODE}>photos/</code> is automatically used as the card cover.</li>
            <li>Create a <code className={INLINE_CODE}>photos/</code> subfolder (<code className={INLINE_CODE}>content/events/2026-annual-fest/photos/</code>) and copy all event photos into it.</li>
            <li>(Optional) Copy the event PDF report (such as <code className={INLINE_CODE}>documentation.pdf</code>) directly into <code className={INLINE_CODE}>content/events/2026-annual-fest/</code>.</li>
          </ol>

          <h3 className="pt-2 text-base sm:text-lg font-bold text-[#fcd34d]">
            5b. Add or remove photos of an existing event
          </h3>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Open <code className={INLINE_CODE}>content/events/&lt;year&gt;-&lt;event-name&gt;/photos/</code>.</li>
            <li>Copy new images into <code className={INLINE_CODE}>photos/</code> to add them to the &ldquo;View Glimpses&rdquo; gallery, or delete unwanted image files from <code className={INLINE_CODE}>photos/</code> to remove them.</li>
          </ol>

          <h3 className="pt-2 text-base sm:text-lg font-bold text-[#fcd34d]">
            5c. Add or replace the event PDF report
          </h3>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Place the PDF directly inside <code className={INLINE_CODE}>content/events/&lt;year&gt;-&lt;event-name&gt;/</code> (not inside <code className={INLINE_CODE}>photos/</code>).</li>
            <li>Name it <code className={INLINE_CODE}>documentation.pdf</code> (recommended). If <code className={INLINE_CODE}>documentation.pdf</code> is present it is chosen first; otherwise any <code className={INLINE_CODE}>.pdf</code> file in that event folder is linked automatically.</li>
            <li>When an event folder has no PDF yet, its card displays a disabled <strong className="text-white">&ldquo;PDF coming soon&rdquo;</strong> button. As soon as you copy a <code className={INLINE_CODE}>.pdf</code> file into the event folder, the button automatically becomes an active <strong className="text-white">&ldquo;View PDF Documentation&rdquo;</strong> link.</li>
            <li>To replace an old PDF, delete the old <code className={INLINE_CODE}>.pdf</code> file and upload the new one.</li>
          </ol>

          <h3 className="pt-2 text-base sm:text-lg font-bold text-[#fcd34d]">
            5d. Delete an event
          </h3>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Delete the entire event folder <code className={INLINE_CODE}>content/events/&lt;year&gt;-&lt;event-name&gt;/</code>. The event card disappears from the home page automatically.</li>
          </ol>

          <h3 className="pt-2 text-base sm:text-lg font-bold text-[#fcd34d]">
            5e. How the academic year heading is decided
          </h3>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>The site reads <code className={INLINE_CODE}>date</code> (<code className={INLINE_CODE}>YYYY-MM-DD</code>) from <code className={INLINE_CODE}>info.json</code> and groups events by the <strong className="text-white">June to May</strong> academic calendar:</li>
            <li>Dates from <strong className="text-white">June (month 06) to December (month 12)</strong> are placed under <code className={INLINE_CODE}>YYYY-(YY+1)</code> (for example, <code className={INLINE_CODE}>2026-08-15</code> appears under <strong className="text-white">2026-27</strong>).</li>
            <li>Dates from <strong className="text-white">January (month 01) to May (month 05)</strong> are placed under <code className={INLINE_CODE}>(YYYY-1)-YY</code> (for example, <code className={INLINE_CODE}>2026-01-26</code> appears under <strong className="text-white">2025-26</strong>).</li>
            <li>If <code className={INLINE_CODE}>date</code> is blank, the 4-digit year at the start of the folder name is used as a fallback.</li>
          </ol>
        </section>

        {/* 6. Committee */}
        <section aria-labelledby="s6" className={SECTION_BOX}>
          <h2 id="s6" className="text-lg sm:text-xl font-bold text-white">
            6. Committee members (<code className={INLINE_CODE}>content/committee/</code>)
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Three CSV files:</strong> Members are read in row order from three spreadsheet files in <code className={INLINE_CODE}>content/committee/</code>:
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Faculty group: <code className={INLINE_CODE}>faculty.csv</code> (or <code className={INLINE_CODE}>Faculty_Committee.csv</code>)</li>
                <li>Third Year (TE) heads: <code className={INLINE_CODE}>te.csv</code> (or <code className={INLINE_CODE}>TE_Committee.csv</code>)</li>
                <li>Second Year (SE) assistants: <code className={INLINE_CODE}>se.csv</code> (or <code className={INLINE_CODE}>SE_Committee.csv</code>)</li>
              </ul>
            </li>
            <li>
              <strong className="text-white">Column names:</strong> Open the CSV in Microsoft Excel or Google Sheets. Keep a header row with columns for <strong className="text-white">Name</strong>, <strong className="text-white">Role</strong> (or <code className={INLINE_CODE}>Post</code> / <code className={INLINE_CODE}>Charge</code>), <strong className="text-white">Department</strong> (or <code className={INLINE_CODE}>Designation</code> / <code className={INLINE_CODE}>Dept</code> / <code className={INLINE_CODE}>Branch</code>), and optionally <strong className="text-white">Photo</strong> (or <code className={INLINE_CODE}>Photo Name</code> / <code className={INLINE_CODE}>Image</code>).
            </li>
            <li>
              <strong className="text-white">Save as CSV UTF-8:</strong> In Excel, click <strong className="text-white">File &rarr; Save As</strong> and select <strong className="text-white">CSV UTF-8 (Comma delimited) (*.csv)</strong>. Do not upload <code className={INLINE_CODE}>.xlsx</code> files.
            </li>
            <li>
              <strong className="text-white">Add a person:</strong> Add a new row in the right CSV file, save as CSV UTF-8, upload the CSV to <code className={INLINE_CODE}>content/committee/</code>, and upload their square photo to <code className={INLINE_CODE}>content/committee/photos/</code>.
            </li>
            <li>
              <strong className="text-white">Remove a person:</strong> Delete their row in Excel, save as CSV UTF-8, re-upload the CSV, and optionally delete their photo from <code className={INLINE_CODE}>content/committee/photos/</code>.
            </li>
            <li>
              <strong className="text-white">Change a role or department:</strong> Edit the <code className={INLINE_CODE}>Role</code> or <code className={INLINE_CODE}>Department</code> cell for that row, save as CSV UTF-8, and re-upload the CSV.
            </li>
            <li>
              <strong className="text-white">Replace a member photo:</strong> Upload the photo into <code className={INLINE_CODE}>content/committee/photos/</code> named after the person in lowercase with dashes (for example, <code className={INLINE_CODE}>Dr. Anuradha Tyagi</code> &rarr; <code className={INLINE_CODE}>dr-anuradha-tyagi.jpg</code>) or matching the exact filename in the <code className={INLINE_CODE}>Photo</code> column. Real photos (<code className={INLINE_CODE}>.jpg</code>, <code className={INLINE_CODE}>.png</code>, <code className={INLINE_CODE}>.webp</code>) automatically override <code className={INLINE_CODE}>.svg</code> dummy files with the same base name.
            </li>
            <li>
              <strong className="text-white">Placeholder behaviour when a photo is missing:</strong> If a member&apos;s photo file is not uploaded yet, the card uses a matching <code className={INLINE_CODE}>.svg</code> placeholder if one exists in <code className={INLINE_CODE}>content/committee/photos/</code>, or automatically shows a clean round initials avatar so the page never breaks.
            </li>
          </ol>
        </section>

        {/* 7. College details */}
        <section aria-labelledby="s7" className={SECTION_BOX}>
          <h2 id="s7" className="text-lg sm:text-xl font-bold text-white">
            7. College details (<code className={INLINE_CODE}>content/college/details.json</code>)
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Open <code className={INLINE_CODE}>content/college/details.json</code> in any plain text editor (Notepad or VS Code).</li>
            <li>Update any phone number, email, social link, address, or Google Maps link. Leave any unused text field as <code className={INLINE_CODE}>&quot;&quot;</code> or list field as <code className={INLINE_CODE}>[]</code> to hide it cleanly.</li>
            <li>Make sure every line inside <code className={INLINE_CODE}>{`{ ... }`}</code> uses double quotes and has a comma after every field except the last one:</li>
          </ol>
          <pre className={CODE_BOX}>{`{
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
}`}</pre>
        </section>

        {/* 8. Delete things safely */}
        <section aria-labelledby="s8" className={SECTION_BOX}>
          <h2 id="s8" className="text-lg sm:text-xl font-bold text-white">
            8. Delete things safely
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong className="text-white">One photo inside an event:</strong> Delete only that image inside <code className={INLINE_CODE}>content/events/&lt;slug&gt;/photos/</code>.</li>
            <li><strong className="text-white">One event&apos;s PDF:</strong> Delete only the <code className={INLINE_CODE}>.pdf</code> file inside <code className={INLINE_CODE}>content/events/&lt;slug&gt;/</code> (the card returns to &ldquo;PDF coming soon&rdquo;).</li>
            <li><strong className="text-white">An entire event:</strong> Delete only its subfolder <code className={INLINE_CODE}>content/events/&lt;slug&gt;/</code>.</li>
            <li><strong className="text-white">One highlight or team slide:</strong> Delete only that image file inside <code className={INLINE_CODE}>content/highlights/</code> or <code className={INLINE_CODE}>content/team-photo/</code>.</li>
            <li><strong className="text-white">One committee member:</strong> Remove their row from the CSV file in <code className={INLINE_CODE}>content/committee/</code> and delete their photo in <code className={INLINE_CODE}>content/committee/photos/</code>.</li>
            <li>
              <strong className="text-[#fcd34d]">NEVER DELETE THESE FOLDERS OR FILES:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1 text-white/90">
                <li>Never delete the <code className={INLINE_CODE}>api/</code> folder or <code className={INLINE_CODE}>api/list.php</code> (without it, the live server cannot scan <code className={INLINE_CODE}>content/</code>).</li>
                <li>Never delete the top-level <code className={INLINE_CODE}>content/</code> folder or its five main subfolders: <code className={INLINE_CODE}>content/team-photo/</code>, <code className={INLINE_CODE}>content/highlights/</code>, <code className={INLINE_CODE}>content/events/</code>, <code className={INLINE_CODE}>content/committee/</code>, and <code className={INLINE_CODE}>content/college/</code>.</li>
              </ul>
            </li>
          </ol>
        </section>

        {/* 9. Deploying on the college server */}
        <section aria-labelledby="s9" className={SECTION_BOX}>
          <h2 id="s9" className="text-lg sm:text-xl font-bold text-white">
            9. Deploying on the college PHP server
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>On a developer laptop (with Node.js installed), open a terminal inside <code className={INLINE_CODE}>tsec-cultural/</code> and run <code className={INLINE_CODE}>npm run build</code> (make sure <code className={INLINE_CODE}>VERCEL=1</code> is <strong className="text-white">not</strong> set so <code className={INLINE_CODE}>out/api/list.php</code> is included).</li>
            <li>This generates the complete static package inside the <code className={INLINE_CODE}>out/</code> folder, including <code className={INLINE_CODE}>out/api/list.php</code> and <code className={INLINE_CODE}>out/content/</code>.</li>
            <li><strong className="text-white">First-time deployment:</strong> Upload everything inside <code className={INLINE_CODE}>out/</code> to the web root folder on the college PHP server, keeping <code className={INLINE_CODE}>api/list.php</code> and <code className={INLINE_CODE}>content/</code> in place.</li>
            <li>
              <strong className="text-[#fcd34d]">Later code updates — NEVER overwrite the live <code className={INLINE_CODE}>content/</code> folder:</strong> When uploading a newer code build later, upload <code className={INLINE_CODE}>index.html</code>, <code className={INLINE_CODE}>404.html</code>, <code className={INLINE_CODE}>_next/</code>, <code className={INLINE_CODE}>images/</code>, <code className={INLINE_CODE}>guide/</code>, and <code className={INLINE_CODE}>api/list.php</code>, <strong className="text-white">skipping <code className={INLINE_CODE}>content/</code></strong> so you do not erase new events or photos that the Media Cell uploaded directly to the live server.
            </li>
            <li><strong className="text-white">Test the deployment:</strong> Open <code className={INLINE_CODE}>/api/list.php</code> in your browser on the college domain and confirm that clean JSON text appears (starting with <code className={INLINE_CODE}>{`{"teamPhoto":...`}</code>) and check the <code className={INLINE_CODE}>&quot;warnings&quot;</code> list at the bottom.</li>
          </ol>
        </section>

        {/* 10. Deploying the preview on Vercel */}
        <section aria-labelledby="s10" className={SECTION_BOX}>
          <h2 id="s10" className="text-lg sm:text-xl font-bold text-white">
            10. Deploying the preview on Vercel
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Commit your changes in Git and push them to the <code className={INLINE_CODE}>main</code> branch on GitHub.</li>
            <li>Vercel automatically detects the push and runs the build configured in <code className={INLINE_CODE}>vercel.json</code> (<code className={INLINE_CODE}>node scripts/pack-export.mjs --vercel-prebuild &amp;&amp; npm run build</code>).</li>
            <li>
              <strong className="text-white">Required Vercel Dashboard settings:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li><strong className="text-white">Root Directory:</strong> Repository root (<code className={INLINE_CODE}>./</code>, where <code className={INLINE_CODE}>package.json</code> sits).</li>
                <li><strong className="text-white">Output Directory override:</strong> Keep <strong className="text-white">OFF</strong> (default).</li>
                <li><strong className="text-white">Environment Variables:</strong> Keep <code className={INLINE_CODE}>NEXT_PUBLIC_BASE_PATH</code> empty / not set.</li>
              </ul>
            </li>
            <li><strong className="text-white">How Vercel loads data without PHP:</strong> Vercel does not run PHP, so the site automatically falls back to the static <code className={INLINE_CODE}>/content/list.json</code> snapshot generated during the build.</li>
            <li><strong className="text-white">Updating content on Vercel:</strong> Unlike the college PHP server, Vercel is a static snapshot — any photo or event change on Vercel requires committing to GitHub and letting Vercel deploy a fresh build.</li>
          </ol>
        </section>

        {/* 11. If something does not show */}
        <section aria-labelledby="s11" className={SECTION_BOX}>
          <h2 id="s11" className="text-lg sm:text-xl font-bold text-white">
            11. If something does not show (Troubleshooting checklist)
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong className="text-white">Check <code className={INLINE_CODE}>/api/list.php</code> first:</strong> Open <code className={INLINE_CODE}>/api/list.php</code> in the browser and look at <code className={INLINE_CODE}>&quot;warnings&quot;: [...]</code> at the end of the JSON — it directly names missing or broken files.</li>
            <li><strong className="text-white">Wrong file or folder name:</strong> Check that <code className={INLINE_CODE}>info.json</code>, <code className={INLINE_CODE}>details.json</code>, <code className={INLINE_CODE}>photos/</code>, and <code className={INLINE_CODE}>cover.jpg</code> are spelled accurately.</li>
            <li><strong className="text-white">Spaces or capital letters:</strong> Linux servers treat <code className={INLINE_CODE}>Photo.JPG</code> and <code className={INLINE_CODE}>photo.jpg</code> as different files. Rename files to lowercase letters and dashes with no spaces.</li>
            <li><strong className="text-white">Unsupported image format:</strong> Convert iPhone <code className={INLINE_CODE}>.heic</code> or <code className={INLINE_CODE}>.bmp</code> images to <code className={INLINE_CODE}>.jpg</code> or <code className={INLINE_CODE}>.webp</code>.</li>
            <li><strong className="text-white">Broken JSON or CSV:</strong> A missing quote or trailing comma inside <code className={INLINE_CODE}>info.json</code> or <code className={INLINE_CODE}>details.json</code>, or saving an Excel sheet as <code className={INLINE_CODE}>.xlsx</code> instead of <strong className="text-white">CSV UTF-8 (<code className={INLINE_CODE}>.csv</code>)</strong>, stops that file from being read.</li>
            <li><strong className="text-white">60-second server/browser cache:</strong> <code className={INLINE_CODE}>api/list.php</code> caches responses for about 60 seconds. Wait one minute and press <code className={INLINE_CODE}>Ctrl + Shift + R</code> to hard-refresh.</li>
            <li><strong className="text-white">PDF button still says &ldquo;PDF coming soon&rdquo;:</strong> Make sure the file ends in <code className={INLINE_CODE}>.pdf</code> and sits inside <code className={INLINE_CODE}>content/events/&lt;year&gt;-&lt;event-name&gt;/</code> itself, <strong className="text-white">not</strong> inside its <code className={INLINE_CODE}>photos/</code> subfolder.</li>
            <li><strong className="text-white">Committee photo showing initials instead of face:</strong> Check whether the CSV has a <code className={INLINE_CODE}>Photo</code> column; if it does, the file inside <code className={INLINE_CODE}>content/committee/photos/</code> must match that cell value, otherwise name it in lowercase-with-dashes matching the member&apos;s <code className={INLINE_CODE}>Name</code>.</li>
          </ol>
        </section>

        {/* 12. Handover */}
        <section aria-labelledby="s12" className={SECTION_BOX}>
          <h2 id="s12" className="text-lg sm:text-xl font-bold text-white">
            12. Handover (Contacts &amp; Note for the Next Web Head)
          </h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong className="text-white">Who to contact:</strong> Reach out to the Faculty Incharge of the Cultural Committee or the current Web &amp; Content Manager / Technical Head listed in the Core Committee section on the home page, or write to the official Cultural Committee email shown in the Contact box at the bottom of the home page.
            </li>
            <li>
              <strong className="text-white">Project folder &amp; key docs:</strong> All source code lives inside the <code className={INLINE_CODE}>tsec-cultural/</code> project folder. Read <code className={INLINE_CODE}>AGENTS.md</code>, <code className={INLINE_CODE}>TECH-STACK.md</code>, and <code className={INLINE_CODE}>UPDATE-GUIDE.md</code> before changing code.
            </li>
            <li>
              <strong className="text-white">GitHub repository:</strong>{" "}
              <a
                href="https://github.com/bharattsec37/CC-web-"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fcd34d] underline underline-offset-4 hover:text-white break-all"
              >
                https://github.com/bharattsec37/CC-web-
              </a>
            </li>
            <li>
              <strong className="text-white">Developer commands (Node.js 20+):</strong>
            </li>
          </ol>
          <pre className={CODE_BOX}>{`npm install      # Install dependencies once after cloning
npm run dev      # Run local site + local content scanner on http://localhost:3000
npm run build    # Export static site + api/list.php + content/ into out/`}</pre>
        </section>
      </div>
    </div>
  );
}
