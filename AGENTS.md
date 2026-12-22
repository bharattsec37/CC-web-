# Project rules: TSEC Cultural Committee website

Read TECH-STACK.md and UPDATE-GUIDE.md before changing anything.

1. All changing material comes from the content/ folder: team photo, highlight photos, event folders, committee members, college details. Never hardcode an event, a photo name, a member or an address inside a component.
2. The site is a static export for a normal PHP web server. No database, no Node server, no paid service, no login.
3. The page loads its data from api/list.php, which scans content/. If you add a new kind of content, add a new folder under content/ and extend list.php. Do not paste data into the code.
4. A new feature must work by copying a folder or a file into the server. The media cell does not run builds, commands or GitHub.
5. Any missing or broken folder or json file must show an empty state or a short warning. Never crash the page.
6. File and folder names use small letters and dashes. No spaces.
7. Keep the code plain: short files, short comments, typed functions, no clever tricks. A junior student must be able to read it.
8. Keep all data loading in lib/content.ts.
9. Keep the existing navbar, floating icons, particles and custom cursor unless the owner asks otherwise.
10. Do not turn ignoreBuildErrors or ignoreDuringBuilds back on. Fix errors instead.
11. After any change that touches content structure, update UPDATE-GUIDE.md and TECH-STACK.md in the same step.
12. Before saying a task is done, run npm run build and npm run check-content, and report any warnings.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->