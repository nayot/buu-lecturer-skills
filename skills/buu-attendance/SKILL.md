---
name: buu-attendance
description: Fill a Burapha University lecturer's roster Sheet (made with buu-roster) from the class attendance app at eng-ai.buu.ac.th/attendance. Reads the app's report email (รายงานการเข้าเรียน / Attendance report) or its CSV download, matches students by email to student IDs, and gives one date column to paste, with lists of absent students, partial check-ins and unknown emails. An optional Google Apps Script bound to the roster Sheet does the same every hour from Gmail. Use when the lecturer says "เช็คชื่อ", "บันทึกการเข้าเรียน", "เติมการเข้าเรียนลงชีต", "นำผลเช็คชื่อเข้าชีตรายชื่อ", "attendance to roster", "fill attendance". Works without plugins or browser control (Gemini Gems and agents, Claude apps). Never adds or removes students and never sends mail.
license: MIT
metadata:
  version: "1.0.0"
---

# buu-attendance: attendance app to roster Sheet

The attendance app (https://eng-ai.buu.ac.th/attendance) records, for each
class session, who checked in at each check (เช็คชื่อเข้าเรียน, เช็คชื่อระหว่างคาบ N,
เช็คชื่อออก) with their **name, email and time. It does not record the
student ID.** Matching to the roster is by email. The app has no public API;
its results leave it in two ways, and this skill reads either:

- **Report email**: sent to the lecturer when the session closes if
  "ส่งรายชื่อผู้เข้าเรียนให้ฉันทางอีเมลเมื่อปิดคาบ" was ticked, or any time from the
  report page with "ส่งรายชื่อนี้ทางอีเมล". Subject
  `รายงานการเข้าเรียน: <ชื่อคาบ> (<วัน เดือน ปี>)` (Thai app) or
  `Attendance report: <title> (<date>)` (English). Its text has a table
  `| # | ชื่อ | อีเมล | <one column per check> | จำนวนครั้ง |`, times as HH:MM:SS
  and "-" for a missed check.
- **CSV download** (ดาวน์โหลด CSV on the report page): columns `No.`, ชื่อ, อีเมล,
  one column per check with `YYYY-MM-DD HH:MM:SS` (empty if missed), จำนวนครั้ง
  (e.g. `1/2`).

When starting a session, the lecturer types the course code and group in
**ชื่อวิชา** (e.g. `99999901 กลุ่ม 1`): it becomes the report title, and the
title is how reports are told apart when the lecturer teaches several courses.

If the lecturer edits check-ins by hand on the report page after the email
went out, the **CSV is the source of truth**; or press ส่งรายชื่อนี้ทางอีเมล again
to send an updated email (the optional script replaces that session's column).

Reference files:

- `references/sheet-layout.md`: the roster Sheet layout (same file as in
  buu-roster). Columns are found by header name: รหัสนิสิต, สถานะ, อีเมล,
  การเข้าเรียน.
- `references/example.md`: a made-up session, its report email and CSV, the
  roster, the column to paste and the check table.
- `apps-script/Code.gs`: the optional script; `apps-script/README.th.md` sets
  it up; `apps-script/test/` runs its parsing and matching in Node.

## What is automatic and what is manual

| Step | Gemini or chat agent | Optional Apps Script |
|---|---|---|
| Students check in | Students, in the app | Students, in the app |
| Report leaves the app | Automatic email on close if ticked; or the lecturer presses ส่งรายชื่อนี้ทางอีเมล or ดาวน์โหลด CSV | Same |
| Find the report | Agent searches Gmail if it has the Gmail connector; otherwise the lecturer pastes the email text or attaches the CSV | Automatic, every hour |
| Match and flag | Agent | Automatic; lists go to the tab บันทึกการนำเข้า |
| Write the column | **Lecturer pastes** the column the agent gives | Automatic |
| Fix unknown emails, add or remove students | Lecturer | Lecturer (then re-send the email) |

## Privacy

Names and emails are student personal data (PDPA). Work only in the
lecturer's university account. Never repeat the list beyond what the check
table needs (IDs and the unknown emails). The script stores no keys and
sends nothing.

## Matching rules

1. Normalise emails to lower case. A roster email cell may hold several
   addresses separated by commas (a student's personal address added by the
   lecturer).
2. A report row matches the roster row whose อีเมล contains its email.
3. If not, and the email is `<8 digits>@go.buu.ac.th` and that ID is in the
   roster with an **empty** email cell, match by the ID.
4. Anything else is **unknown**: list name and email; never add a row, never
   match by name alone.
5. Present: **at least one check** by default (`any`). If the lecturer asks
   for every check (`all`), a student who missed one is 0. Either way, list
   partial students (e.g. `99000002 1/2`).
6. Values: `1` present, `0` absent, `-` for a W student who did not attend
   (not counted), empty for a row without an ID.
7. Column header: the session date as `YYYY-MM-DD` (Christian era; convert
   from the Thai subject date, พ.ศ. − 543). A second session on the same date
   gets ` (2)`.

The `@go.buu.ac.th` = student ID pattern is **assumed**. Before the first
real use, compare one real report with the roster: if students sign in with
another address, add it to their อีเมล cell.

## Steps (Gemini or chat agent)

### Stage 1: inputs

Ask in one message for what is missing:

- **The roster columns**, in Sheet order: copy columns รหัสนิสิต, สถานะ, อีเมล
  from row 1 to the last student (or read them through a Sheets connector).
- **The report**: which session(s), by date or title. With the Gmail
  connector, search `subject:รายงานการเข้าเรียน` (and `Attendance report`);
  otherwise ask the lecturer to paste the email text or attach the CSV.
- Present rule if not the default (`any`).
- The existing date headers after การเข้าเรียน, if any (to avoid a duplicate).

### Stage 2: check table

For each session show:

1. Session title, date and time from the report; the header to use.
2. Checks held (phase names) and rows in the report.
3. Present count, absent count, W not attending.
4. Absent students: IDs.
5. Partial check-ins: ID and n/m.
6. Unknown emails: name and email, with the likely reason (personal
   address, another group, typo) and what to do (add the address to the
   student's อีเมล cell, or ignore).
7. Totals: present + absent + W + empty rows = roster rows.

### Stage 3: paste block

One code block per session: the header on the first line, then one value per
roster row, in roster order, nothing else. Tell the lecturer: click row 1 of
the first empty column right of การเข้าเรียน (or of the last date column) and
paste; the values fill down. Then the มา, ขาด and ร้อยละ formulas update.

If the agent can write to Sheets through a connector, it may write the
column itself **after the lecturer confirms the check table**, in the first
empty column after การเข้าเรียน, never over an existing column.

## Optional: Apps Script (automatic)

`apps-script/Code.gs`, bound to the roster Sheet. Hourly time trigger; reads
the report emails in the lecturer's Gmail (search
`subject:("รายงานการเข้าเรียน" OR "Attendance report") newer_than:14d`), keeps
only titles containing `TITLE_FILTER` (required, e.g. `99999901 กลุ่ม 1`), and
applies the rules above. Settings live in Script Properties: TITLE_FILTER,
PRESENT_RULE (`any`/`all`), LOOKBACK_DAYS, SHEET_NAME. **No API key**: the app
has none, and the script needs only the lecturer's own Gmail and Sheet.
Every import is logged in the tab บันทึกการนำเข้า (session, column, present
count, partial, unknown emails, absent IDs); an email already logged is
skipped, and a re-sent report for the same session replaces its column.
A report whose table cannot be read is logged as "อ่านตารางไม่ได้ ตรวจอีเมลนี้หรือใช้ CSV"
and nothing is written (use the CSV route for that session). Past column Z
the script inserts columns (a new Sheet has only 26).

Tested: the parsing, matching and column logic against an email and a CSV
rendered from the app's own template code, and the import loop against
stand-ins for the Sheet and Gmail. **Not run inside Apps Script or against
real Gmail yet**, and the university's Workspace admin may block Apps Script
or its Gmail permission.

Setup steps are in `apps-script/README.th.md`.

## Rules

- Never add, delete or reorder roster rows; never overwrite an existing
  date column except the same session's (same title, date and start time).
- Never invent attendance: a session without a report is left out.
- Never send, forward or reply to email.
- Made-up data only in examples.
