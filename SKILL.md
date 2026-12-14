---
name: buu-lecturer-skills-main
description: Helps Burapha University (BUU) lecturers with term jobs, as copy-ready text blocks and files. (1) Draft ready-to-paste TQF forms for tqf.buu.ac.th, tab by tab, with checks - มคอ.3 course spec, มคอ.5 course report, มคอ.4 field-experience spec, มคอ.6 field-experience report. (2) Build a term teaching calendar (.ics or CSV) from the reg.buu.ac.th calendar and the timetable, skipping holidays and midterms, with exam and grade deadlines. (3) Turn the student list from reg into a Google Sheets roster. (4) Make PDF documents such as a lesson plan in the BUU grey-gold theme with the BUU emblem. Use for "ทำ มคอ.3", "ทำ มคอ.5", "มคอ.4", "มคอ.6", "เขียน CLO", "ทำปฏิทินสอน", "ทำชีตรายชื่อนิสิต", "ทำเอกสารแผนการสอน", "TQF 3", "TQF 5", "term calendar", "class roster". Never submits, sends, shares or creates anything without the lecturer's confirmation.
license: MIT
metadata:
  version: "1.2.0"
---

# BUU Lecturer Skills: มคอ.3–6, term calendar, roster and PDF documents

One skill, seven tasks. Work out which task the lecturer wants, read that
task's guide first, then follow it exactly. Read only the files of the task
in hand.

| Task | The lecturer says, for example | Read first | Then, as the guide says |
|---|---|---|---|
| Draft a มคอ.3 (course spec) | "ทำ มคอ.3", "ร่าง มคอ.3", "เขียน CLO", "ปรับปรุง มคอ.3 จากภาคที่แล้ว" | `references/tqf3/guide.md` | `references/tqf3/tqf3-form-map.md`, `input-template.md`, `example-course.md` |
| Draft a มคอ.5 (course report, end of term) | "ทำ มคอ.5", "รายงานผลรายวิชา", "TQF 5" | `references/tqf5/guide.md` | `references/tqf5/tqf5-form-map.md`, `input-template.md`, `example.md` |
| Draft a มคอ.4 (field-experience spec: ฝึกงาน, สหกิจศึกษา, ฝึกปฏิบัติ) | "ทำ มคอ.4", "มคอ.4 ฝึกงาน", "TQF 4" | `references/tqf4/guide.md` | `references/tqf4/tqf4-form-map.md`, `input-template.md`, `example.md` |
| Draft a มคอ.6 (field-experience report) | "ทำ มคอ.6", "รายงานผลการฝึกงาน", "TQF 6" | `references/tqf6/guide.md` | `references/tqf6/tqf6-form-map.md`, `input-template.md`, `example.md` |
| Term calendar | "ทำปฏิทินสอน", "ลงตารางสอนใน Google Calendar", "วันส่งข้อสอบ", "วันส่งเกรด" | `references/term-calendar/guide.md` | `references/term-calendar/reg-calendar.md`, `input-template.md`, `example.md` |
| Student roster | "ทำชีตรายชื่อนิสิต", "สร้างชีตรายชื่อ", "ใบเช็คชื่อ", "ตารางคะแนนนิสิต" | `references/roster/guide.md` | `references/roster/sheet-layout.md`, `example.md` |
| PDF document (เอกสารแผนการสอน, course outline, handout) | "ทำเอกสารแผนการสอน", "ทำแผนการสอนเป็น PDF", "ทำเอกสาร PDF" | `references/documents/guide.md` | `assets/pdf-theme/` (theme and template), `assets/logos/` |

If the request fits none or more than one, ask one short question that names
the tasks. A lecturer may do several tasks in one chat: finish one,
then read the next task's guide before starting it.

## Rules for every task

- Nothing is fetched or submitted for the lecturer. There are no plugins or
  browser control: the lecturer copies text from reg or TQF, and pastes or
  imports what you give. Code runs only to build a PDF, where you can run it.
- The lecturer checks every output. Never press or claim to press ส่ง มคอ.3,
  ยืนยันส่ง มคอ.4/5/6 or ปิดกลุ่ม; never send, share, or create calendar events
  or files without the lecturer's confirmation. Show a check table before
  each final output.
- The มคอ.4 and มคอ.6 guides were written without seeing their live edit
  forms: tell the lecturer to match each block to the label on their screen.
- Never invent dates, IDs, names, PLOs or hours. Ask, or leave the item out
  and say so.
- Student lists are personal data (PDPA): use them only in the lecturer's
  university account, take only the roster columns (never GPA, phone numbers,
  addresses or photos), and do not repeat them beyond what the task needs.
- Formal Thai (อาจารย์, นิสิต, ภาคเรียน) and Arabic numerals.
- The examples in `references/` are made up. Use them for layout only.
- Each task guide's own rules apply on top of these.

## Copy-ready text blocks (every task)

Everything the lecturer will paste goes in a fenced code block marked `text`
(```` ```text ````), so the chat shows a Copy button:

- **One block per form field or box**, even for a single number: ลำดับ,
  hours, %, a grade, a score range. Never several fields in one block.
- **The label outside**, on the line above the block, as the screen shows it.
  Inside: only the value, plain text, no markdown or bold; "- " for list
  lines; only characters the system stores (see each form map).
- **Picks are not pasted:** a radio button, list, tick box or date picker goes
  on a plain line above the blocks, e.g. `CLO 1 ใต้ ด้านที่ 2 ความรู้ (เลือก: หลัก)`.
- **A file to import** (.ics, CSV) is one block for the whole file; each
  spreadsheet formula has its own block.
- Check tables, questions and notes stay outside the blocks.

`assets/gemini-agent/` holds paste-in instructions for มคอ.3, มคอ.5, the term
calendar and the roster, for Gemini accounts without the Skills menu (see
`gemini-setup.th.md`). They are not needed when this skill is uploaded.
`assets/logos/` holds the BUU emblem and the BUU ENG and BUU BBS modern logos
(Burapha University trademarks, not under the MIT licence; see its
`README.md`). `README.md`, `CLAUDE.md` and `LICENSE` are for the GitHub page
and its maintainers; ignore them.
