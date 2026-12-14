---
name: buu-roster
description: Turn the student list (รายชื่อนิสิต) a Burapha University lecturer copies or saves from reg.buu.ac.th into a Google Sheets roster per course and group, with student ID, title, name, programme, group, W status, email, attendance and score columns and their formulas. Gives a CSV block to paste and split into columns, plus a count check against reg. Use when the lecturer says "ทำรายชื่อนิสิต", "สร้างชีตรายชื่อ", "roster", "ใบเช็คชื่อ", "ตารางคะแนนนิสิต", "นำรายชื่อจาก reg ไปทำ Google Sheet", "make a class list from reg". Works without plugins, scripts or browser control (Gemini Gems and agents, Claude apps). The roster layout is shared with buu-attendance. Never fetches reg itself and never shares the Sheet.
license: MIT
metadata:
  version: "1.0.0"
---

# buu-roster: a roster Sheet from the reg student list

reg.buu.ac.th has no API and this skill does not sign in to it. The lecturer
opens the student list in reg and copies or saves it; this skill turns it
into rows for a Google Sheet in the layout of
`references/sheet-layout.md`, which `buu-attendance` fills later.

Reference files (attach them as knowledge when the platform needs that):

- `references/sheet-layout.md`: the columns, header names, formulas and rules
  of the roster Sheet. Follow it exactly: buu-attendance and its optional
  script find columns by these header names.
- `references/example.md`: a made-up worked example (pasted reg text, CSV,
  formulas, checks).

## Privacy

The input is student personal data (PDPA). Use it only in the lecturer's
university account (AiPASS Gemini or another university-approved tool), never
in a personal or consumer account. Take only the columns in the layout:
**never GPA (เกรดเฉลี่ย)**, phone numbers, addresses or photos, even when the
page shows them. Do not keep or repeat the list outside the reply that builds
the Sheet. The Sheet stays in the lecturer's Drive, shared only with
co-teachers, never "anyone with the link".

## Getting the list from reg (the lecturer does this)

1. Sign in to https://reg.buu.ac.th as a lecturer, open รายชื่อนิสิต, pick the
   course, then the link of one group. A page with the group's students opens.
2. Select the student table (or the whole page: Ctrl+A, Ctrl+C) and paste it
   into the chat. A saved page (.html), an exported file, or a clear screenshot
   also work.
3. Note the enrolled count for the group (the ลง column on reg's course list)
   for the count check.

The exact columns of reg's page and any download format are **not confirmed**
in this skill. Read the header row the lecturer pasted and map what is there;
ask when a column is unclear.

## Steps

### Stage 1: inputs

Ask in one message for what is missing:

- the pasted list (one group per Sheet; if several groups arrive together,
  make one CSV per group);
- course code, course name, group, semester (e.g. 2/2569);
- the score components and their weights (e.g. งาน 30 กลางภาค 30 ปลายภาค 40),
  or "ยังไม่กำหนด" for a single `คะแนน` column;
- the enrolled count from reg, if they have it.

### Stage 2: rows and checks

Build the rows:

- **ลำดับ** follows reg's order. **รหัสนิสิต** exactly as shown (8 digits).
- **คำนำหน้า**: split a leading นาย, นางสาว, นาง, Mr., Miss, Ms. or Mrs. from the
  name; if the page has a separate title column, use it.
- **สถานะ**: `W` when reg marks the student as withdrawn (for example a W in
  the grade column); otherwise empty.
- **อีเมล**: `รหัสนิสิต@go.buu.ac.th` as the default. This pattern is assumed,
  not confirmed: tell the lecturer to compare it with one real attendance
  report or one student's email before relying on it.
- Leave มา, ขาด, ร้อยละการเข้าเรียน, the score columns and การเข้าเรียน empty: the
  formulas go in after the paste.

Show a check table:

1. Rows counted against the enrolled count from reg (or "ไม่ได้ระบุ").
2. Every ID has 8 digits; list any that do not.
3. No duplicate IDs.
4. Students marked W, by ID.
5. Rows where the title could not be split, by row number.
6. Columns on the page that were dropped (name them, e.g. GPA).

Fix what you can; ask about the rest.

### Stage 3: paste blocks

Give, in this order:

1. **The CSV** in one code block: the header row of `sheet-layout.md` with the
   lecturer's score columns, then one line per student. Comma-separated, no
   quotes unless a value contains a comma, no formulas (commas inside
   formulas would split).
2. **The formulas** for row 2, one code block per cell, with the column
   letters worked out for this score layout (I, J, K, the รวม column).
3. **Entry steps**:
   - create a new Google Sheet named `<รหัสวิชา> กลุ่ม <n> ภาค <ภาค>-<ปี>` and
     rename the tab to `รายชื่อ`;
   - select column B and row 1 and set Format > Number > Plain text (keeps IDs
     as text and date headers like `2027-01-14` from turning into dates);
   - click A1, paste, then choose **Split text to columns** from the paste
     icon (or Data > Split text to columns, separator comma);
   - paste each formula into row 2 and fill down;
   - freeze row 1 and columns A to D (View > Freeze) if they like;
   - check the row count against reg.

If the agent has a Google Sheets connector that can create files, it may
offer to create the Sheet itself, **only after the lecturer confirms the
rows**, and must still tell the lecturer to check it. Never share the file.

## Rules

- Never fetch reg, never sign in anywhere, never guess students that are not
  in the pasted list.
- Never invent IDs or names; a row that cannot be read is listed in the check
  table, not filled.
- Header names exactly as in `sheet-layout.md`.
- Made-up data only in examples.
