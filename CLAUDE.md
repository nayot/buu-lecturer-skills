# buu-lecturer-skills — working rules

Public repo of Agent Skills for BUU lecturers. Owner: Nayot. Created 14.12.2026 by Project Desk at his request.

- **Public:** never commit personal data, student data, names of students, phone or ID numbers, keys, tokens,
  internal URLs that need a BUU login token, or confidential BUU documents. Use made-up examples.
- One folder per skill under `skills/<skill-name>/` with `SKILL.md` (front matter: `name`, `description`
  (at most 1,024 bytes; Thai letters take 3), `license`, `metadata.version`). The `name` matches the folder,
  lowercase with hyphens. This matches Gemini Enterprise's Skills upload rules.
- After any change under `skills/`, run `python3 tools/build_zips.py` and commit `dist/`. It builds one zip per
  skill (`<name>/SKILL.md` inside, tests left out) for Gemini's Upload skill and checks the front matter.
  The repo's own Code > Download ZIP does not work in Gemini (several SKILL.md files in one zip).
- Keep each skill self-contained: no paths to Nayot's machines, other repos or plugins.
- Every skill keeps the lecturer in the loop: it drafts, the lecturer checks; it never submits, sends or signs.
- Add a row to the Skills table in `README.md` for each new skill.
- Work on a branch `desk/YYYY-MM-DD-<short-name>`; merge to `main` only after Nayot approves.

## Handover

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
