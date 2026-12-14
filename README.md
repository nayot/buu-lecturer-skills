# BUU Lecturer Skills

Skill สำหรับอาจารย์มหาวิทยาลัยบูรพา ใช้กับ Gemini Enterprise (เมนู Skills) หรือ Claude
ช่วยงาน 3 อย่าง โดยอาจารย์ตรวจทุกขั้นตอนก่อนนำไปใช้ (human in the loop)

1. **ร่าง มคอ.3** ครบ 8 แท็บสำหรับวางในระบบ TQF (tqf.buu.ac.th) พร้อมตรวจชั่วโมง สัดส่วนคะแนน
   CLO–PLO และอักขระต้องห้าม
2. **ปฏิทินสอนประจำภาค** จากปฏิทินการศึกษาใน reg และตารางสอน เป็นไฟล์ .ics หรือ CSV สำหรับ
   Google Calendar (งดวันหยุดและช่วงสอบกลางภาค มีวันสอบ วันส่งต้นฉบับข้อสอบ และวันส่งเกรด)
3. **ชีตรายชื่อนิสิต** ใน Google Sheets จากรายชื่อที่คัดลอกจาก reg พร้อมคอลัมน์การเข้าเรียนและคะแนน

## ติดตั้งใน Gemini (3 ขั้น)

1. กดปุ่มสีเขียว **Code** ด้านบน แล้วเลือก **Download ZIP**
   (หรือกดลิงก์นี้: [buu-lecturer-skills-main.zip](https://github.com/nayot/buu-lecturer-skills/archive/refs/heads/main.zip))
2. ใน Gemini Enterprise เปิด **Skills** (หรือ Customize > Skills) กด **+** หรือ **Add skill > Upload skill**
3. ลากไฟล์ zip มาวาง แล้วกด **Import** ห้ามแตกไฟล์และห้ามเปลี่ยนชื่อไฟล์ก่อน

ถ้าไม่มีเมนู Skills หรือต้องการรายละเอียด ดู [คู่มือตั้งค่า](gemini-setup.th.md)
(มีวิธีสร้าง Gem แยกตามงานแทน)

Status: 1.0.0, not yet tested in Gemini.

## Install in Claude

Unzip the download and copy the `buu-lecturer-skills-main` folder into `~/.claude/skills/` (Claude Code),
or upload the same zip as a skill in Claude.ai. Not yet tested in Claude.

## What is in the repo

The repo itself is the skill, so GitHub's Download ZIP works as is.

```
SKILL.md              # the skill: name, description, routes to the three tasks
references/
  tqf/                # มคอ.3: guide, TQF form map, input template, example
  term-calendar/      # term calendar: guide, reg calendar notes, template, example
  roster/             # student roster: guide, sheet layout, example
assets/gemini-agent/  # paste-in instructions for a Gem, one per task
gemini-setup.th.md    # setup guide (Thai)
README.md, CLAUDE.md, LICENSE
```

## Rules

- The lecturer reviews every output. The skill never submits, sends or signs anything on its own
  (for example it never presses ส่ง มคอ.3).
- No student personal data in examples or test files (PDPA). Examples are made up.
- Formal Thai (อาจารย์, นิสิต) and Arabic numerals, as BUU documents require.

## Licence

MIT. See [LICENSE](LICENSE).
