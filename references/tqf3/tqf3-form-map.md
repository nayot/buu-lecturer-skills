# TQF BUU form map (มคอ.3 in tqf.buu.ac.th)

What the lecturer sees and fills, tab by tab. Each item is marked:

- **[seen]**: noted on the live system on 1 November 2026.
- **[inferred]**: the wording or behaviour was not read on the live form. Use
  the label on the lecturer's screen if it differs, and tell the skill's
  maintainer.

## Getting to the form [seen]

1. Sign in at https://tqf.buu.ac.th, then go to the left menu **อาจารย์ → มคอ.3**.
2. Set **ปีการศึกษา** and **ภาค**, then press **ค้นหา**.
3. If the course is missing, open the link **"คลิกที่นี่ หากไม่มีรายวิชาปรากฏ…"**,
   choose the year and semester, press **ปรับปรุงรายวิชาจากระบบทะเบียน** (it imports
   the lecturer's courses from the registration system), then search again.
   All groups of a course share one มคอ.3.
4. Click the course's **บันทึก มคอ.3** icon. The course page has the tabs
   **หมวดที่ 1, 2, 3.1, 3.2, 4.1, 4.2, 5, 6**, plus:
   - **ดูรายละเอียด มคอ.3**: a preview of everything saved;
   - **คัดลอก มคอ.3**: copy from an earlier semester of the same course.
5. Each tab has its own **บันทึก** button. After saving, a message appears:
   เพิ่มข้อมูลเรียบร้อยแล้ว or แก้ไขข้อมูลเรียบร้อยแล้ว.

## หมวดที่ 1 ข้อมูลของรายวิชา

| Item | What goes in | Who fills it |
|---|---|---|
| 1, 2, 4, 8 | Course code and name, credits, instructors and other registration data | The system, from registration [seen]. Check them; don't paste. |
| Instructor list | The course's instructors | The system [seen] |
| 3 | Curriculum and course type, e.g. "หลักสูตร… สาขาวิชา… หลักสูตรปรับปรุง พ.ศ. 25xx เป็นวิชาในหมวดวิชาเฉพาะ กลุ่มวิชาแกน" | Lecturer, typed [seen] |
| 5 | Not covered by the notes this map is based on | Leave as the system shows it |
| 6 | The person responsible (ผู้รับผิดชอบ): title, name, role (ประธานรายวิชา / อาจารย์ผู้สอน), department, e-mail | Lecturer, typed [seen] |
| 7 | Semester, year of study, group, day and time: "ภาคเรียนที่ 2/2569 ชั้นปีที่ 2 กลุ่ม 01 วันจันทร์ 09:00–11:50 น." | Lecturer, typed [seen] |
| 9 | Place of study | Lecturer, typed [seen] |
| 10 | Date prepared: picked in a date picker, Thai year (dd/mm/25xx) | Lecturer, picked [seen] |
| Objectives (วัตถุประสงค์ของรายวิชา) | Press **+++เพิ่มวัตถุประสงค์ของรายวิชา**, type **ลำดับ** (1, 2, …) and the text, then **บันทึก**. The page reloads after each objective. | Lecturer, one at a time [seen] |

The exact Thai labels of items 3, 6, 7, 9 and 10 are [inferred] from their
content.

## หมวดที่ 2 ผลลัพธ์การเรียนรู้ของรายวิชา (CLOs)

- **Left column [seen]:** the curriculum the system maps the course to (it can
  be another department's), with each PLO marked ● primary (หลัก) or
  ○ secondary (รอง). This list is the one to follow.
- **Domains [seen].** Each has its own **เพิ่มผลการเรียนรู้ของรายวิชา** link:
  1. คุณธรรม จริยธรรม
  2. ความรู้
  3. ทักษะทางปัญญา
  4. ทักษะความสัมพันธ์ระหว่างบุคคลและความรับผิดชอบ
  5. ทักษะการวิเคราะห์เชิงตัวเลข การสื่อสารและการใช้เทคโนโลยีสารสนเทศ
  6. ทักษะทางวิชาชีพและความเป็นผู้ประกอบการ
- **One form per CLO [seen]:**
  - **ลำดับที่**: the CLO number;
  - **รายละเอียด**: the CLO text, without "CLO 1" or "1." (the system shows it
    as "N. text");
  - a radio button: **หลัก** or **รอง**.
- **Choosing หลัก or รอง [inferred]:** choose หลัก when the CLO serves a ● PLO, and
  รอง when it serves a ○ PLO.
- **No edit [seen].** A CLO can only be deleted, and deleting it breaks its
  links in 3.1 and 4.1. Add CLOs in number order, after the lecturer has
  confirmed them.

## หมวดที่ 3.1 กำหนดการสอน (week table)

- **33 rows [seen]**, labelled สัปดาห์ที่ 1 to 33. Use only as many as the course
  needs.
- **Per row [seen]:**
  - topic or details;
  - teaching activity and media;
  - hours (a number);
  - the CLOs taught that week, picked from a list whose options read
    "N. <CLO text>".
- **Column labels [inferred]**, from the content: หัวข้อ/รายละเอียด,
  กิจกรรมการเรียนการสอน/สื่อที่ใช้, จำนวนชั่วโมง, ผลลัพธ์การเรียนรู้ (CLO).
- **A row with an empty topic is not saved [seen].** Exam and spare weeks need a
  topic text; their hours may be 0.
- **One บันทึก saves all rows [seen].**
- **Total hours [seen for lecture credits]:** the credit's lecture hours x 15,
  e.g. 3(3-0-6) → 45. For lab hours the rule is **not confirmed**: ask the
  lecturer.

## หมวดที่ 3.2 แผนการสอน

- **แนบแผนการสอน [seen]:** a file upload for the lesson plan (PDF). After saving,
  a ไฟล์แนบ link shows.
- **A text box for advising hours [seen]**, e.g. "สัปดาห์ละ 2 ชั่วโมง วันพุธ
  13:00–15:00 น. ที่ห้องพักอาจารย์ และทางอีเมล". The exact label is [inferred].

## หมวดที่ 4.1 การวัดผล

- **One row per CLO [seen]**, created from หมวดที่ 2. The row shows the CLO text
  without its number.
- **Per row [seen]:**
  - the objectives it serves, picked from a list of "N. …" from หมวดที่ 1;
  - how it is measured (วิธีการวัด), several lines are fine;
  - when (ช่วงเวลา);
  - its share (สัดส่วน, %).
- The rows' % add up to **100**.
- **How the % is typed is not known [inferred].** In the page the % is a hidden field, so the lecturer may set it
  through another control on the row, or the system may compute it. Give the % anyway, and enter it wherever
  the row offers it.
- **Labels [inferred]:** the Thai labels of the objective picker and the %
  field.

## หมวดที่ 4.2 องค์ประกอบคะแนนและเกณฑ์การตัดเกรด

- **Score components [seen]:** 7 rows, each a name and a %. Together they make
  **100**.
- **Grade scale [seen]:** 15 rows, each a grade and a score range. Write
  "80 ขึ้นไป", "75–79", "ต่ำกว่า 50". Never use ≥ or ≤.

## หมวดที่ 5 ทรัพยากรประกอบการเรียนการสอน

- **Two text boxes [seen]:**
  - **ตำราหลัก**: the main textbook or textbooks;
  - **เอกสารแนะนำ**: recommended reading and online sources.
- APA 7 style.

## หมวดที่ 6 การประเมินและปรับปรุงรายวิชา

- **Three text boxes [seen]:**
  - ปัญหาที่พบ: problems from the last offering;
  - ประเด็นที่ปรับปรุง: what changes this time;
  - การทวนสอบ: how results are verified, e.g. a committee reviewing the exams
    and the grading.
- Their exact labels are [inferred].

## Characters the database cannot store [seen]

The database keeps Thai and Latin text. Greek letters, math symbols and
accented letters come back as "?". En dash (–), em dash (—), curly quotes and
"…" survive.

| Don't write | Write |
|---|---|
| Ω | โอห์ม (or ohm) |
| μ | ไมโคร (or micro) |
| λ  η  δ  π  σ  ε  ω  ρ  θ  φ  α  β  τ  γ  Γ  Λ  Φ | the name in Thai or English: แลมบ์ดา / lambda, pi, sigma, theta, alpha, Gamma… |
| ∇ | grad |
| × | x |
| · | . |
| − (minus sign) | - (hyphen) |
| ≥ / ≤ | "ขึ้นไป", "ไม่เกิน", or >= / <= |
| ≈ / ≠ | "ประมาณ" / "ไม่เท่ากับ" |
| √ | sqrt |
| ² ³ | ^2 ^3, or "กำลังสอง" |
| ½ | 1/2 |
| ° | องศา |
| ∞ | อนันต์ / infinity |
| ∂  ∫ | d, "อินทิกรัล" |
| é ü ö ñ š č … | the plain letter: e, u, o, n, s, c |
| ● ○ ✓ ✗ and emoji | leave out |

After saving, open **ดูรายละเอียด มคอ.3** and search the page for "?". Each one
marks a dropped character: fix the text and save that tab again.

## Submitting

**ส่ง มคอ.3** sends the document to the programme. It is a separate action from
saving the tabs [seen]. Only the lecturer presses it, after reading the
preview.
