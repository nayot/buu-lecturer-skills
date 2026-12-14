---
name: buu-term-calendar
description: Build a Burapha University lecturer's term calendar from the BUU academic calendar (ปฏิทินการศึกษา on reg.buu.ac.th) and their teaching timetable, as an .ics file or a Google Calendar CSV to import into a separate calendar. Weekly class blocks skip holidays and the midterm week and stop before finals; all-day items for term start and end, midterm and final exam periods, each course's exams, exam-paper due dates (default 7 days before the exam), last day of grade submission and the มคอ.5 deadline. Shows every class date in a check table. Use when the lecturer says "ทำปฏิทินสอน", "ลงตารางสอนใน Google Calendar", "บล็อกปฏิทินเทอมนี้", "ปฏิทินการศึกษา", "วันส่งข้อสอบ", "วันส่งเกรด", "term calendar", "block my teaching calendar". Works without plugins, scripts or browser control (Gemini Gems and agents, Claude apps). Never creates events without the lecturer's confirmation.
version: 1.0.0
---

# buu-term-calendar: a term calendar from reg and the timetable

The BUU academic calendar is a public page on reg.buu.ac.th, but this skill
does not fetch it: the lecturer copies it (or takes a screenshot) and pastes
it. The skill gives a calendar file the lecturer imports into a **new,
separate calendar** (e.g. `สอน 2/2569`), so the whole term can be removed at
once by deleting that calendar.

Reference files (attach them as knowledge when the platform needs that):

- `references/reg-calendar.md`: how to open the reg calendar, which items to
  take, and the dates seen for 2/2569.
- `references/input-template.md`: what to ask the lecturer for.
- `references/example.md`: a complete made-up worked example (inputs, check
  table, .ics and CSV). Follow its layout.

## Rules

- **Never invent dates.** reg's calendar has no public holidays and no มคอ.5
  deadline; each course's exam date comes from the exam schedule or the
  faculty. Ask, or leave the item out and say so.
- **Exam paper due** (ส่งต้นฉบับข้อสอบ): default 7 days before the exam, labelled
  as a default; use the faculty's rule when the lecturer gives one.
- **พ.ศ. to ค.ศ.**: subtract 543 (2570 → 2027). Show each conversion in the check
  table. reg writes dates like `23 ม.ค. 2570 0:00 น.`.
- **Weekdays without calculation.** Do not work out weekdays from dates. Ask
  the lecturer for the date of the first class of each slot (e.g. "พฤหัสบดี 26
  พ.ย. 2569") and step by 7 days; every date in the chain has the same weekday.
  A holiday affects a class only if its date is in the chain. An exam-paper due
  date 7 days before the exam falls on the exam's weekday.
- **Weekly classes** run from the first class date up to the day before the
  final exam period. Skip dates that are holidays or inside the midterm period.
  Make-up classes are added only if the lecturer gives them.
- **Date ranges are inclusive** on reg. In .ics an all-day `DTEND` is the day
  **after** the last day.
- Use the lecturer's ชุดปฏิทิน (calendar set). Sets differ (by year, campus,
  programme); for 2/2569 the teaching dates were the same in the sets checked,
  but registration dates differ.
- **Never create events without confirmation.** If the agent has a calendar
  connector that can create events, it may offer to, only after the lecturer
  confirms the check table, one test event first, and only in the calendar the
  lecturer names.

## Steps (one stage per reply)

### Stage 1: inputs

Ask for what is missing from `references/input-template.md` in one message:

- the reg calendar for the term (paste or screenshot) and the ชุดปฏิทิน;
- each teaching slot: course code, group, weekday, start and end time, room,
  **the date of the first class**;
- holidays in the term (university announcement);
- each course's midterm and final exam date, time and room, if known;
- the exam-paper rule if not 7 days; the มคอ.5 deadline; optional items
  (last day for W, add/drop period, มคอ.3 deadline);
- the output: `.ics` (default) or Google Calendar CSV.

### Stage 2: check table

Show, with the working:

1. Each reg item used: the reg text, the Christian-era date(s), the event to
   create.
2. Per slot: every date in the 7-day chain with its weekday name, numbered
   classes, and skipped dates with the reason (which holiday, or midterm
   period). The number of classes (state it; many 3-credit courses meet 15
   times, but do not force a number).
3. Holidays not on a class date, named, so the lecturer sees they were
   considered.
4. Exam items: exam date and time; paper due = exam − 7 days (same weekday).
5. Items left out for lack of a date (e.g. มคอ.5 if not given).

Ask the lecturer to confirm or correct, then go on.

### Stage 3: the file

**.ics** (default), in one code block:

- `BEGIN:VCALENDAR`, `VERSION:2.0`, `PRODID`, `CALSCALE:GREGORIAN`, a
  `VTIMEZONE` for `Asia/Bangkok` (+0700, no daylight saving).
- One `VEVENT` per teaching slot: `DTSTART;TZID=Asia/Bangkok:` first class,
  `DTEND` same day end time, `RRULE:FREQ=WEEKLY;BYDAY=<MO..SU>;UNTIL=<last
  class date>T235959Z`, one `EXDATE;TZID=Asia/Bangkok:` with every skipped
  date at the start time, `SUMMARY:สอน <รหัสวิชา> กลุ่ม <n>`, `LOCATION`.
- All-day `VEVENT`s (`DTSTART;VALUE=DATE:`, `DTEND;VALUE=DATE:` + 1 day) for
  the term and deadline items, `TRANSP:TRANSPARENT` so they do not block
  meeting slots; timed `VEVENT`s for exams.
- Every `VEVENT` has a stable unique `UID` (e.g.
  `25692-99999901-1-class@buu-term-calendar.example`) and a `DTSTAMP`.
- Keep `SUMMARY` short; no `VALARM` (Google uses the calendar's own
  notifications).

**Google Calendar CSV** (fallback, or when asked): header `Subject,Start
Date,Start Time,End Date,End Time,All Day Event,Description,Location`; dates
`MM/DD/YYYY`, times `1:00 PM`; one row **per class date** (no recurrence in
CSV), numbered `(ครั้งที่ n)`; all-day rows with `True`.

Then the import steps:

1. Make the file: paste the block into Notepad (Windows) or TextEdit in plain
   text mode (Mac), save as `term.ics` (or `term.csv`), encoding UTF-8; in Notepad choose
   "All files" as the type, or it saves `term.ics.txt`. For CSV
   without a text editor: paste into a new Google Sheet at A1, Split text to
   columns, then File > Download > CSV.
2. On a computer (import is not in the phone app), open Google Calendar >
   Settings > Add calendar > Create new calendar, name it e.g. `สอน 2/2569`.
3. Settings > Import & export > Import: pick the file and the new calendar.
4. Check a few weeks by eye, especially the weeks around holidays and the
   midterm period. To undo, delete the `สอน 2/2569` calendar.

Outlook and Microsoft 365 also import `.ics` (Add calendar > Upload from
file).
