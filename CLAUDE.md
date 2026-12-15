# buu-lecturer-skills — working rules

Public repo of an Agent Skill for BUU lecturers. Owner: Nayot. Created 14.12.2026 by Project Desk at his request.

- **Public:** never commit personal data, student data, names of students, phone or ID numbers, keys, tokens,
  internal URLs that need a BUU login token, or confidential BUU documents. Use made-up examples.
- **The repo root is the skill.** GitHub's Code > Download ZIP of `main` gives `buu-lecturer-skills-main/SKILL.md`,
  which Gemini Enterprise's Upload skill accepts. So:
  - `SKILL.md` front matter keeps `name: buu-lecturer-skills-main` (Gemini requires the name to match the zip's
    folder), `description` at most 1,024 bytes (Thai letters take 3), `license`, `metadata.version`.
  - Never add a second `SKILL.md` anywhere in the repo, and no built zips (`dist/`).
  - Stay within Gemini's limits: at most 100 files, 500 KB zipped, 1 MB per file.
  - A download of another branch or tag gets a different folder name; tell users to use `main` only.
  - Check before merging: `git archive --format=zip --prefix=buu-lecturer-skills-main/ -o x.zip HEAD`, then confirm
    one `SKILL.md`, the name, the description size and the limits.
- New tasks go in `references/<task>/guide.md` plus a row in SKILL.md's router table, not a new skill.
- Keep the skill self-contained: no paths to Nayot's machines, other repos or plugins.
- The skill keeps the lecturer in the loop: it drafts, the lecturer checks; it never submits, sends or signs.
- Work on a branch `desk/YYYY-MM-DD-<short-name>`; merge to `main` only after Nayot approves.

## Handover

- 15.12.2026: 1.2.1 on branch `desk/2026-12-15-plain-pdf` (OpenBot Code Desk). Nayot: "The pdf creator skill doesn't
  seem to work. Roll back to the plain theme without colour nor logos." (What failed was not said.) Removed the BUU Bar
  theme (`buu-bar-theme.tex`) and `assets/logos/`; the templates moved to `assets/templates/` and are plain: black
  text, thin black table lines, no images, no colour; the HTML prints with the browser's default settings (no
  emblem file to keep next to it, no margins None or background graphics). The guide adds "your own document or PDF
  tool" to route 1. The copy-ready text blocks of 1.2.0 stay. Not tested in Gemini. Approved by Nayot and
  merged to `main` 15.12.2026.
- 14.12.2026: 1.2.0 on branch `desk/2026-12-14-branding` (OpenBot Code Desk), at Nayot's request: (1) every value to
  paste goes in its own ```` ```text ```` block, short values too (rule in SKILL.md "Copy-ready text blocks"; the
  tqf3–6 guides, the two TQF Gem files and all examples follow it; picks such as หลัก/รอง stay a plain line);
  (2) `assets/logos/`: BUU emblem (from the BUU brand kit, 310 x 320), BUU|ENG modern (1200 px) and BUU|BBS modern
  (262 x 74, the only copy found, low resolution); BUU trademarks, excluded from MIT in LICENSE and README;
  (3) `references/documents/guide.md` + `assets/pdf-theme/` for PDFs such as เอกสารแผนการสอน in the "BUU Bar" grey-gold
  theme with the emblem. No written "BUU Bar" spec was found; it follows the grey + gold colour bars of Nayot's own
  documents (Teaching Desk's buueng-theme, the 15 Dec workshop programme): grey bar with a gold line on the top and
  bottom edges, emblem title block, gold rules, light grey table heads, Sarabun. The .tex compiles with xelatex (2 pages,
  fonts embedded); the .html prints in headless Chromium. The description grew to 1,006 bytes (limit 1,024): shorten
  the calendar clause again before adding words. Not tested in Gemini. Approved by Nayot and merged to `main`
  15.12.2026 (OpenBot Code Desk).
- 14.12.2026: 1.1.1 on branch `desk/2026-12-14-tqf3-fields` (OpenBot Code Desk), at Nayot's question whether the
  skill has every มคอ.3 field. The live edit form could not be opened (the term's มคอ.3 were already sent, and a sent
  one opens as a read-only rendered view), so the form map's labels now come from that view, tagged [view] next to the 1 November
  edit-form notes [seen]. Item 5 is the objectives; printed labels for items 3, 6, 7, 8, 9, 10, the 3.1 columns
  (with a new ผู้สอน column whose source is unknown), the advising-hours item, 4.1, 4.2, 5 and 6; the example's
  paste-block labels follow them. Still open: the หลัก/รอง rule in หมวด 2, how a lecturer sets the hidden 4.1 %,
  and the edit form's own labels. Check them with a lecturer whose มคอ.3 is still open. Not merged.
- 14.12.2026: 1.1.0 on branch `desk/2026-12-14-tqf-4-5-6` (OpenBot Code Desk), at Nayot's request for ready-to-copy
  มคอ.3–6. `references/tqf/` became `references/tqf3/` (form map `tqf3-form-map.md`, Gem file
  `tqf3-instructions.md`); new `references/tqf4/`, `tqf5/`, `tqf6/` (guide, form map, input template, example) and
  `assets/gemini-agent/tqf5-instructions.md`. Sources, read only, nothing saved on the site: มคอ.5 from the live edit
  form (u59), 14.12.2026; มคอ.4 from the live public read view of one course (ค้นหารายละเอียดรายวิชา (มคอ.3-4)), edit
  form not seen; มคอ.6 not seen live, written from the 2013 system manual `manual-tqf3_6-2556.pdf`, which the live
  มคอ.4 and มคอ.5 already differ from. To do: compare the มคอ.4 and มคอ.6 edit forms with a lecturer who has a
  field-experience course; confirm the ร้อยละ base in มคอ.5 tab 3.1 and the grade rows; no Gem file yet for มคอ.4/6.
  Not yet tested in Gemini. Not merged.
- 14.12.2026: At Nayot's request ("click download into zip straight away") the skill moved from
  `skills/buu-lecturer-skill/` to the repo root and was renamed `buu-lecturer-skills-main` to match GitHub's zip
  folder; `dist/` and `tools/build_zips.py` were removed. Not yet tested in Gemini (OpenBot Code Desk).
- 14.12.2026: At Nayot's request `buu-tqf`, `buu-term-calendar` and `buu-roster` were merged into one skill,
  `buu-lecturer-skill` 1.0.0: a short SKILL.md routes to `references/<task>/guide.md` (the old SKILL.md bodies);
  the old paste-in Gem instructions live in `assets/gemini-agent/`. `buu-attendance` (and its Apps Script) was
  removed from the repo; it is in git history at commit 1a5131d. The notes below about the shared sheet layout and
  the Apps Script no longer apply.
- 14.12.2026: `buu-term-calendar`, `buu-roster` and `buu-attendance` 1.0.0 drafted on branch
  `desk/2026-12-14-teaching-ops` (OpenBot Code Desk) for the 14 Jan workshop. The roster layout is shared:
  `skills/buu-roster/references/sheet-layout.md` and `skills/buu-attendance/references/sheet-layout.md` must stay
  identical. The attendance Apps Script is tested in Node only (`node skills/buu-attendance/apps-script/test/code.test.js`);
  its fixtures were rendered from the attendance app's own email template. Unconfirmed: reg's student-list format,
  student email = ID@go.buu.ac.th, the open-ended `=COUNTIF(P2:2,1)` formula in a real Sheet, Gemini's Calendar and
  Sheets write access, Apps Script permission at BUU. Approved by Nayot and merged to `main` the same day (Project Desk).
- 14.12.2026: `buu-tqf` 1.0.0 drafted on branch `desk/2026-12-14-buu-tqf` from the tqf3 skill, rewritten for Gemini
  (copy-paste blocks, no browser scripts) (OpenBot Code Desk). Approved by Nayot and merged to `main` the same day
  (Project Desk). Not yet tested in Gemini; some TQF field labels are inferred (see the form map).
- 14.12.2026: Repo created (public, MIT) with README, CLAUDE.md, empty `skills/`.
