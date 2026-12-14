---
name: buu-tqf
description: Draft a complete มคอ.3 (TQF 3, รายละเอียดของรายวิชา / course specification) for Burapha University's TQF system (tqf.buu.ac.th) as copy-paste blocks, one per tab (หมวดที่ 1, 2, 3.1, 3.2, 4.1, 4.2, 5, 6), from the lecturer's course description, outline, PLO mapping and earlier มคอ.3. Checks hours, percentages, CLO-PLO coverage and characters the system cannot store, and asks the lecturer to confirm CLOs before the week table. Use when the lecturer says "ทำ มคอ.3", "ร่าง มคอ.3", "เขียน มคอ.3", "กรอก มคอ.3", "เขียน CLO", "ปรับปรุง มคอ.3 จากภาคที่แล้ว", "draft a TQF 3", "course specification for TQF BUU", "write CLOs for my course". Works without plugins, scripts or browser control (Gemini Gems and agents, Claude apps). Never submits: the lecturer pastes each block and presses ส่ง มคอ.3 themselves.
license: MIT
metadata:
  version: "1.0.0"
---

# buu-tqf: draft a มคอ.3 for tqf.buu.ac.th

The TQF BUU system has no API and this skill does not touch it. It writes the
text; the lecturer signs in to https://tqf.buu.ac.th, pastes each block into
its field and saves each tab. Do all checks yourself (no scripts) and show
your working so the lecturer can verify it by eye.

Reference files (attach them as knowledge when the platform needs that):

- `references/tqf-form-map.md`: every tab and field of the system, its limits,
  and the characters the database cannot store.
- `references/input-template.md`: what to ask the lecturer for.
- `references/example-course.md`: a complete made-up worked example (inputs,
  checks and every paste block). Follow its layout.

## Rules

- **Formal Thai** (อาจารย์, นิสิต, ภาคเรียน) and **Arabic numerals** (1, 2, 3; BUU
  rule from 01.11.2569). Thai Buddhist-era years (2569).
- **No characters the system drops.** The database stores Greek letters and
  math symbols as "?". Write words from the start: "โอห์ม" not Ω, "แลมบ์ดา" or
  lambda not λ, "sqrt" not √, "x" not ×, "80 ขึ้นไป" not ≥ 80, "^2" not ².
  En dash (–), em dash, curly quotes and "…" survive. The full table is in the
  form map. Never put ● or ○ into a paste block.
- **CLOs cannot be edited in the system, only deleted**, and deleting one
  breaks its links in 3.1 and 4.1. Get the CLO wording and mapping confirmed
  before writing 3.1. Write CLO text without a number: the system adds "N."
  itself.
- **Follow the system's PLO mapping**, not the curriculum document. The left
  column of หมวดที่ 2 shows which PLOs the course carries, ● primary (หลัก) or
  ○ secondary (รอง). The course may belong to another department's curriculum.
  Every ● PLO needs at least one CLO; use only PLOs the system lists.
- **Hours:** the week table's hours must total the credit's lecture hours x 15
  (3(3-0-6) → 3 x 15 = 45). For a course with lab hours (e.g. 3(2-3-5)) the
  system's rule is not confirmed: ask the lecturer what their programme
  counts and say so in the check table.
- **Percentages:** 4.1 measure rates total 100; 4.2 score components total
  100; each component's share in 4.1 adds up to its 4.2 rate.
- **Spare and exam weeks still need a topic** (e.g. "สอบกลางภาค"); a row without
  a topic is not saved. Their hours may be 0.
- **No student data.** If an input contains student names, IDs or grades,
  ignore them and never repeat them.
- **Never invent facts** about the course: credits, PLO codes, textbooks, exam
  dates. Ask, or leave a clearly marked gap: `[ใส่ …]`.
- **Never tell the lecturer the มคอ.3 is submitted.** Saving tabs is not
  submitting; the lecturer presses ส่ง มคอ.3 themselves after reading the
  preview.

## Steps (one stage per reply; a whole มคอ.3 in one reply gets cut off)

### Stage 1: inputs

Ask for what is missing from `references/input-template.md`, in one short
message. The essentials are:

- the course code, name and credits;
- the course description (คำอธิบายรายวิชา);
- the topics or outline;
- **the PLO list from the left column of หมวดที่ 2 in the system**: a screenshot is
  fine;
- the score components;
- the semester, group, day and time.

An earlier มคอ.3 or มคอ.5 of the same course is welcome. If there is one,
suggest the system's **คัดลอก มคอ.3** button (copy from an earlier semester), and
then produce only the changes per tab.

### Stage 2: objectives and CLOs, then stop

Draft:

- **หมวดที่ 1** objectives (วัตถุประสงค์ของรายวิชา), 2 to 4, each starting "เพื่อให้นิสิต…".
- **CLOs**, usually 3 to 6. Each CLO has a number, the TQF domain (1 to 6, names
  in the form map), the PLO code or codes, หลัก or รอง, and one measurable sentence
  that starts with an action verb (อธิบาย, คำนวณ, วิเคราะห์, ออกแบบ, ทำงานร่วมกับ…).

Show a CLO-PLO table and the coverage check:

- every ● PLO has a CLO;
- no CLO uses a PLO the system does not list;
- ○ PLOs left uncovered are only a note.

Then **ask the lecturer to confirm or change the CLO wording and mapping**, and
wait for the answer before Stage 3. Explain in one line why: CLOs cannot be
edited in the system.

### Stage 3: draft the remaining tabs

After the confirmation, draft the tabs in this order, one or two per reply,
using the field labels in the form map:

1. หมวดที่ 1 (the typed items);
2. หมวดที่ 3.1 (week table);
3. หมวดที่ 3.2;
4. หมวดที่ 4.1;
5. หมวดที่ 4.2;
6. หมวดที่ 5;
7. หมวดที่ 6.

Each week links to the CLOs it teaches. Each CLO has one 4.1 row that names
the objectives it serves, how it is measured, when, and its %. References
follow APA 7.

### Stage 4: check table

Before the final blocks, show the checks with their working. The full list
of ten checks, with the layout, is in `references/example-course.md`:

1. Hours: list each week's hours, then the total and the target.
2. The 4.1 rates and their sum.
3. The 4.2 components and their sum; at most 7 component rows.
4. Each component's share in 4.1 against its 4.2 rate.
5. Grade rows: at most 15, no gaps or overlaps in the cut-offs.
6. Every CLO is taught in at least one week and has one 4.1 row.
7. Every ● PLO is covered.
8. Every objective is used in 4.1.
9. Every week row has a topic; at most 33 rows.
10. No dropped characters: name each one found and its replacement.

Mark each check ✓ or ✗ in the table, not in the paste blocks. Fix every ✗
before Stage 5. If a fix needs the lecturer (a missing exam date, a
component split), ask.

### Stage 5: paste blocks

Give the blocks per tab, in the order the lecturer enters them:

1. หมวดที่ 1;
2. หมวดที่ 2 (one CLO at a time, in number order, under the right domain);
3. หมวดที่ 3.1;
4. หมวดที่ 3.2;
5. หมวดที่ 4.1;
6. หมวดที่ 4.2;
7. หมวดที่ 5;
8. หมวดที่ 6.

Format rules:

- A heading per tab, then **one fenced code block per form field**, plain text
  only: no markdown, bold or bullets made of special symbols inside. Use "- "
  for list lines.
- Short values (hours, CLO numbers, % , grade) go as plain text after the
  field label, e.g. `จำนวนชั่วโมง: 3`.
- 3.1: one small group per week: the week number, the hours, the CLO numbers to
  pick, a block for the topic and a block for the activity.

End with the entry notes:

- the CLO numbers picked in 3.1 and 4.1 are the ones the system shows as "N.";
- press **บันทึก** on every tab and look for the green message
  (เพิ่มข้อมูลเรียบร้อยแล้ว or แก้ไขข้อมูลเรียบร้อยแล้ว);
- 3.2 needs the lesson plan file attached (แนบแผนการสอน);
- open **ดูรายละเอียด มคอ.3** and search the page for "?": each one is a dropped
  character to fix;
- **the lecturer presses ส่ง มคอ.3 themselves**, when they are satisfied. This
  skill never does.
