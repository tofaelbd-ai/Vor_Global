# Vor Global website

Group website for **Vor Global** (ভোর গ্লোবাল) with its four enterprises:
Vor Real Estate Development Ltd., Vor Global Trading, Vor Homeo and Vor Foundation.
Pages are stacked from top to bottom (the menu scrolls to each page) and work on mobile, tablet, laptop, desktop and wide screens.
The **Team Portal** (tasks, staff IDs, password management, reports) is the same as on the Obelisk Group website.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole website and the Team Portal |
| `backend.js`, `admin.js` | Browser helpers (shared database client, admin gallery and text editing) |
| `posts.js` | Vor Homeo Health Awareness posts (admin adds, edits, deletes) |
| `api/data.js` | Vercel serverless function that stores tasks, staff, passwords, gallery and edited text |
| `logo.png`, `favicon.png` | Vor Global logo |

## Put it online (GitHub + Vercel only)
1. **GitHub:** create a new repository and upload *all* files and folders (keep the `api` folder).
2. **Vercel:** *Add New → Project*, import the repository, click **Deploy** (no build settings are needed).
3. **Database:** in the Vercel project open **Storage → Create Database → Upstash Redis** (free plan is enough) and **connect it to this project**. This adds the `KV_REST_API_URL` and `KV_REST_API_TOKEN` variables automatically.
4. **Admin password:** *Settings → Environment Variables* → add `ADMIN_PASSWORD` with a strong password only you know.
5. **Redeploy** the project (Deployments → ⋯ → Redeploy) so the variables take effect.

## If you see “Central database unavailable: Storage is not connected in Vercel yet”
The Upstash Redis database is not connected to the project (step 3) or the project was not redeployed afterwards (step 5). Connect it, then redeploy.

## First use
- Open the site → **Team Portal** → user name `admin` and your `ADMIN_PASSWORD`.
- **Staff** tab: add the Managing Director, Supervisors and Team members (Staff ID, user name, email, role, reports-to).
- New staff sign in with their Staff ID or user name and the auto-generated 10-character password the admin sends by WhatsApp or email. They must choose their own password at first sign-in.
- **Vor Homeo → Health Awareness:** sign in as admin, open the Health Awareness page and use **+ Add post** (title, details, date, optional picture and Facebook post link). Visitors can only read.
- As admin you can use **+ Add image** (Gallery page) and **Edit text / + Add text** (any public page) directly on the website.

## To complete later
- Mission and Vision of Vor Real Estate Development Ltd., Vor Homeo and Vor Foundation (placeholders are on those pages).
- Vor Homeo patient-management software link and any further appointment features.
- Team Portal starts with no staff: the admin adds the Vor Global team.

## Security notes (inherited from the Obelisk portal design)
- There is no default password. Passwords are auto-generated when staff are added (or when the admin presses Reset Pass, Email Pass or WhatsApp) and are never stored in readable form.
- Task, staff-profile and password-hash records are readable and writable through `/api/data` without an admin check. Treat the portal as an internal convenience tool, not a vault. Hardening this is a good next step.

## Starter awareness posts
Six starter posts are added automatically the first time the site loads (images in `photos/`). Edit or delete them as admin in Health Awareness.

## Attendance / Movement
Every signed-in person (staff, supervisor, MD, Admin) has an **ATTENDANCE / MOVEMENT** button left of Logout. One button toggles IN and OUT. Time is stamped by the Vercel server (device time is ignored) and the device location is required for every punch. Up to 10 IN/OUT per day. First IN = Attendance IN, last OUT = Attendance OUT, everything between = Movements (need approval by the immediate supervisor or higher). A day under 8 hours (or with no OUT) is red until approved, then green. Records live in the `att` collection and are served only through authenticated `/api/data` operations (never in the public GET).

## Attendance & Movement (v12)
- Max 10 punches a day (IN + OUT together); the 10th is always an OUT.
- OUT asks for a type: Leaving office / End of day (no reason), Personal movement (optional), Official movement (reason required).
- Every movement (OUT then IN) is Pending until approved or rejected (rejection needs a written reason) by the supervisor chain, MD or Admin.
- Under 8 hours or no OUT = Red until approved; a new punch cancels an earlier day approval and recalculates.
- Supervisors, MD and Admin get an APPROVALS tab. CSV and print include approved/pending/rejected counts and decisions.
- Each punch also saves a street address (OpenStreetMap Nominatim, free, no key); if that service is down the punch still saves with the Map link only.

## New Year 2027 greeting (v14)
- Shown on every website open from 31 Dec 2026 to 4 Jan 2027 (Bangladesh date). It switches itself off from 5 Jan. Visitors enter with "Enter Vor Global", "Skip" or Escape.
- Not shown for the Team Portal link (#portal). Add ?ny=0 to hide it or ?ny=1 to force it (for testing).
- Files: ny2027/ (ny2027.css, ny2027.js, piano.mp3, fonts). Soft piano music starts after the visitor's first tap (browsers require this) and has an on/off button.
- Archive (admin only): shown as an "Archive" page after Contact once the admin is signed in. Its files live in api/_files/ and are served only by /api/file to the signed-in admin. To add another archive item, add its file as a base64 module in api/_files/ and one entry in api/_files/manifest.js (ARCHIVE list).
- User Guide: the "User Guide" button in the top menu appears only after a staff member or the admin signs in. Both the guide text and the PDF are private (api/_files/guide_html.js, guide.js) and are served only by /api/file. Rebuild the guide with `python3 _src/build_guide.py` (needs the Noto Sans Bengali fonts); the text lives in _src/guide_body.html.
- To reuse next year, change the two dates in the small script inside index.html's head (search for "ny-on").

## Team Portal: staff profiles and HR (v21, 1 January 2027)
- **Staff** tab (Admin, MD, Supervisor): list with Active/Inactive filter; click a Staff ID or User Name for the full profile (staff information, correspondence, achievements and plan, supervisor remarks, performance activity, review history, pending tasks).
- **My Profile**: each person keeps their own personal details, joining date, salary, review dates, achievements (12 months) and plan (6 months). Salary is visible only to the person and the Admin.
- **Active / Inactive** replaces removing people: an inactive person cannot sign in, and their history stays.
- HR data is stored in its own database hash (`vghr`) and is served only through authenticated API calls (`hrget`, `hrset`, `hrself`, `hrremark`); it is never part of the public data feed.
- User Guide (Version 2.2, 02 January 2027) is updated inside `api/_files/` and opens from the **User Guide** button after sign-in.

## v21.1 (2 January 2027)
- After a task is assigned, a dialog offers **Send via WhatsApp / Send via Email / Copy message** for each assignee.
- Admin **Go-live cleanup** (bottom of the Staff tab): removes all test tasks, notifications, attendance and movement after a count and a typed `GO LIVE` confirmation; a 60-day safety copy is kept.
- After a task update (status, progress, remark), a dialog lets the staff member report the change by WhatsApp / Email / copy to the supervisor (or Admin); when a manager edits, the message goes to the assignee.
