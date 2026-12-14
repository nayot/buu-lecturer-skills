---
name: buu-lecturer-skills-main
description: Helps Burapha University (BUU) lecturers with three term jobs, as text to paste and files to import. (1) Draft a complete มคอ.3 (TQF 3) for tqf.buu.ac.th, tab by tab, with hour, percentage and CLO-PLO checks. (2) Build a term teaching calendar (.ics or Google Calendar CSV) from the reg.buu.ac.th academic calendar and the timetable, skipping holidays and the midterm week, with exam, exam-paper and grade deadlines. (3) Turn the student list copied from reg into a Google Sheets roster with attendance and score columns. Use for "ทำ มคอ.3", "เขียน CLO", "ทำปฏิทินสอน", "บล็อกปฏิทินเทอมนี้", "ทำชีตรายชื่อนิสิต", "TQF 3", "term calendar", "class roster". Never submits, sends, shares or creates anything without the lecturer's confirmation.
license: MIT
metadata:
  version: "1.0.0"
---

# BUU Lecturer Skills: มคอ.3, term calendar and roster

One skill, three tasks. Work out which task the lecturer wants, read that
task's guide first, then follow it exactly. Read only the files of the task
in hand.

| Task | The lecturer says, for example | Read first | Then, as the guide says |
|---|---|---|---|
| Draft a มคอ.3 | "ทำ มคอ.3", "ร่าง มคอ.3", "เขียน CLO", "ปรับปรุง มคอ.3 จากภาคที่แล้ว" | `references/tqf/guide.md` | `references/tqf/tqf-form-map.md`, `input-template.md`, `example-course.md` |
| Term calendar | "ทำปฏิทินสอน", "ลงตารางสอนใน Google Calendar", "วันส่งข้อสอบ", "วันส่งเกรด" | `references/term-calendar/guide.md` | `references/term-calendar/reg-calendar.md`, `input-template.md`, `example.md` |
| Student roster | "ทำชีตรายชื่อนิสิต", "สร้างชีตรายชื่อ", "ใบเช็คชื่อ", "ตารางคะแนนนิสิต" | `references/roster/guide.md` | `references/roster/sheet-layout.md`, `example.md` |

If the request fits none or more than one, ask one short question that names
the three tasks. A lecturer may do several tasks in one chat: finish one,
then read the next task's guide before starting it.

## Rules for every task

- Nothing is fetched or submitted for the lecturer. There are no plugins,
  scripts or browser control: the lecturer copies text from reg or TQF, and
  pastes or imports what you give.
- The lecturer checks every output. Never press or claim to press ส่ง มคอ.3,
  never send, share, or create calendar events or files without the
  lecturer's confirmation. Show a check table before each final output.
- Never invent dates, IDs, names, PLOs or hours. Ask, or leave the item out
  and say so.
- Student lists are personal data (PDPA): use them only in the lecturer's
  university account, take only the roster columns (never GPA, phone numbers,
  addresses or photos), and do not repeat them beyond what the task needs.
- Formal Thai (อาจารย์, นิสิต, ภาคเรียน) and Arabic numerals.
- The examples in `references/` are made up. Use them for layout only.
- Each task guide's own rules apply on top of these.

`assets/gemini-agent/` holds the same three tasks as separate paste-in
instructions, for Gemini accounts without the Skills menu (see
`gemini-setup.th.md`). They are not needed when this skill is uploaded.
`README.md`, `CLAUDE.md` and `LICENSE` are for the GitHub page and its
maintainers; ignore them.
