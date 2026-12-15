# BUU Lecturer Skills

Skill สำหรับอาจารย์มหาวิทยาลัยบูรพา ใช้กับ Gemini Enterprise (เมนู Skills) หรือ Claude
ช่วยงาน 4 กลุ่ม โดยอาจารย์ตรวจทุกขั้นตอนก่อนนำไปใช้ (human in the loop)
ข้อความที่ต้องคัดลอกไปวางจะอยู่ในกล่องข้อความ (text block) ช่องละ 1 กล่อง กดปุ่ม Copy แล้ววางได้ทันที

1. **ร่าง มคอ. พร้อมคัดลอกไปวางในระบบ TQF** (tqf.buu.ac.th) ทีละแท็บ พร้อมตารางตรวจ
   - **มคอ.3** รายละเอียดของรายวิชา ครบ 8 แท็บ ตรวจชั่วโมง สัดส่วนคะแนน CLO–PLO และอักขระต้องห้าม
   - **มคอ.5** รายงานผลรายวิชา รายกลุ่ม ตรวจชั่วโมงสอนจริงเทียบแผน (เกิน 25% ต้องระบุสาเหตุ) จำนวนนิสิตและการกระจายเกรด
   - **มคอ.4** และ **มคอ.6** สำหรับรายวิชาฝึกงาน สหกิจศึกษา และฝึกปฏิบัติ (ยังไม่ได้เทียบกับหน้าจอกรอกจริง
     ให้ตรวจชื่อช่องกับหน้าจอของท่าน)
2. **ปฏิทินสอนประจำภาค** จากปฏิทินการศึกษาใน reg และตารางสอน เป็นไฟล์ .ics หรือ CSV สำหรับ
   Google Calendar (งดวันหยุดและช่วงสอบกลางภาค มีวันสอบ วันส่งต้นฉบับข้อสอบ และวันส่งเกรด)
3. **ชีตรายชื่อนิสิต** ใน Google Sheets จากรายชื่อที่คัดลอกจาก reg พร้อมคอลัมน์การเข้าเรียนและคะแนน
4. **เอกสาร PDF** เช่น เอกสารแผนการสอน (แนบใน มคอ.3 แท็บ 3.2) ในธีม BUU Bar สีเทาทอง พร้อมตรามหาวิทยาลัย
   (ถ้า Gemini สร้าง PDF เองไม่ได้ จะให้ไฟล์ HTML ที่อาจารย์สั่งพิมพ์เป็น PDF จาก Chrome)

## ติดตั้งใน Gemini (3 ขั้น)

1. กดปุ่มสีเขียว **Code** ด้านบน แล้วเลือก **Download ZIP**
   (หรือกดลิงก์นี้: [buu-lecturer-skills-main.zip](https://github.com/nayot/buu-lecturer-skills/archive/refs/heads/main.zip))
2. ใน Gemini Enterprise เปิด **Skills** (หรือ Customize > Skills) กด **+** หรือ **Add skill > Upload skill**
3. ลากไฟล์ zip มาวาง แล้วกด **Import** ห้ามแตกไฟล์และห้ามเปลี่ยนชื่อไฟล์ก่อน

ถ้าไม่มีเมนู Skills หรือต้องการรายละเอียด ดู [คู่มือตั้งค่า](gemini-setup.th.md)
(มีวิธีสร้าง Gem แยกตามงานแทน)

Status: 1.2.0, not yet tested in Gemini.

## Install in Claude

Unzip the download and copy the `buu-lecturer-skills-main` folder into `~/.claude/skills/` (Claude Code),
or upload the same zip as a skill in Claude.ai. Not yet tested in Claude.

## What is in the repo

The repo itself is the skill, so GitHub's Download ZIP works as is.

```
SKILL.md              # the skill: name, description, routes to the seven tasks, copy-block rule
references/
  tqf3/               # มคอ.3: guide, TQF form map, input template, example
  tqf4/               # มคอ.4 (field experience): the same four files
  tqf5/               # มคอ.5 (course report): the same four files
  tqf6/               # มคอ.6 (field-experience report): the same four files
  term-calendar/      # term calendar: guide, reg calendar notes, template, example
  roster/             # student roster: guide, sheet layout, example
  documents/          # PDF documents (เอกสารแผนการสอน) in the BUU Bar theme: guide
assets/
  gemini-agent/       # paste-in instructions for a Gem (มคอ.3, มคอ.5, calendar, roster)
  pdf-theme/          # BUU Bar theme (XeLaTeX), lesson-plan template (.tex and .html)
  logos/              # BUU emblem, BUU ENG and BUU BBS modern logos (BUU trademarks)
gemini-setup.th.md    # setup guide (Thai)
README.md, CLAUDE.md, LICENSE
```

## Rules

- The lecturer reviews every output. The skill never submits, sends or signs anything on its own
  (for example it never presses ส่ง มคอ.3 or ยืนยันส่ง มคอ.5).
- No student personal data in examples or test files (PDPA). Examples are made up.
- Formal Thai (อาจารย์, นิสิต) and Arabic numerals, as BUU documents require.

## Licence

MIT. See [LICENSE](LICENSE). The logos in `assets/logos/` are trademarks of Burapha University
and are not covered by the MIT licence (see [assets/logos/README.md](assets/logos/README.md)).
