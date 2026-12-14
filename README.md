# BUU Lecturer Skills

ชุด Agent Skills สำหรับอาจารย์มหาวิทยาลัยบูรพา ช่วยงานในหน้าที่อาจารย์ เช่น
จัดทำ มคอ.3 และ มคอ.5 ออกข้อสอบและ rubric ตรวจงานและให้ feedback
โดยอาจารย์ตรวจทุกขั้นตอนก่อนนำไปใช้ (human in the loop)

Agent Skills for Burapha University (BUU) lecturers: course documents, exams,
grading and other academic duties. Each skill is a folder with a `SKILL.md`
in the open [Agent Skills](https://agentskills.io) format.

## ติดตั้งใน Gemini Enterprise (เมนู Skills)

1. ดาวน์โหลดไฟล์ zip จากตารางด้านล่าง (คอลัมน์ ดาวน์โหลด แล้วกดปุ่มดาวน์โหลดในหน้าไฟล์)
2. ใน Gemini Enterprise เปิด Skills (หรือ Customize > Skills) กด + หรือ Add skill > Upload skill
3. ลากไฟล์ zip มาวาง กด Import ห้ามแตกไฟล์ก่อน

**อย่าใช้ปุ่ม Code > Download ZIP** ของทั้งที่เก็บ ไฟล์นั้นซ้อนโฟลเดอร์หลายชั้น
Gemini จึงขึ้นว่าหา SKILL.md ไม่พบ ถ้าไม่มีเมนู Skills ใช้คู่มือตั้งค่า (สร้าง Gem แยกตามงานแทน)

## Skills

| Skill | งาน | ดาวน์โหลด | สถานะ |
|---|---|---|---|
| [buu-lecturer-skill](skills/buu-lecturer-skill/) | skill เดียว 3 งาน: (1) ร่าง มคอ.3 ครบ 8 แท็บสำหรับวางในระบบ TQF (tqf.buu.ac.th) พร้อมตรวจชั่วโมง สัดส่วนคะแนน CLO–PLO และอักขระต้องห้าม (2) ทำปฏิทินสอนประจำภาคจากปฏิทินการศึกษาใน reg และตารางสอน เป็นไฟล์ .ics หรือ CSV สำหรับ Google Calendar (งดวันหยุดและช่วงสอบกลางภาค มีวันสอบ วันส่งต้นฉบับข้อสอบ และวันส่งเกรด) (3) ทำชีตรายชื่อนิสิตใน Google Sheets จากรายชื่อที่คัดลอกจาก reg พร้อมคอลัมน์การเข้าเรียนและคะแนน ([คู่มือตั้งค่า](skills/buu-lecturer-skill/gemini-setup.th.md)) | [buu-lecturer-skill.zip](dist/buu-lecturer-skill.zip) | 1.0.0, ยังไม่ได้ทดสอบบน Gemini |

## Layout

```
skills/
  <skill-name>/
    SKILL.md        # name, description, steps and rules
    references/     # optional: templates, examples, forms
    scripts/        # optional: helper scripts
```

## Using a skill

- **Claude Code / Claude apps:** copy the skill folder into `~/.claude/skills/`
  (or upload it as a skill in Claude.ai).
- **Gemini Enterprise with Skills turned on:** upload `dist/<skill-name>.zip`
  (one skill per zip; rebuild with `python3 tools/build_zips.py`).
- **Other agents (for example a Gemini Gem or no-code agent):** paste the body
  of `SKILL.md` into the agent's instructions and attach its reference files
  as knowledge. Plugins and MCP are not available on AiPASS seats.

## Rules for every skill

- The lecturer reviews every output. A skill never submits, sends or signs
  anything on its own (for example it never presses ส่ง มคอ.3).
- No student personal data in examples or test files (PDPA).
- Formal Thai (อาจารย์, นิสิต) and Arabic numerals, as BUU documents require.

## Licence

MIT. See [LICENSE](LICENSE).
